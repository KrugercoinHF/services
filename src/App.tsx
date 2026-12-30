import { useMemo, useState } from "react";
import { ArrowUpRight, Bot, Check, ChevronDown, CircleHelp, Grid2X2, Image, Mail, Plus, Search, ShieldCheck, Sparkles, Workflow, X } from "lucide-react";
import { templates, type Department, type Template } from "./catalogue";

const departments: { name: Department; icon: typeof Grid2X2 }[] = [
  { name: "All creators", icon: Grid2X2 },
  { name: "Workflow apps", icon: Workflow },
  { name: "Image studio", icon: Image },
  { name: "Email studio", icon: Mail },
  { name: "Registration", icon: Plus },
  { name: "Executors", icon: ArrowUpRight }
];

export default function App() {
  const [active, setActive] = useState<Department>("All creators");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<Template | null>(null);
  const [brief, setBrief] = useState("");
  const [preview, setPreview] = useState(false);
  const [saved, setSaved] = useState(false);\n  const [gatewayToken, setGatewayToken] = useState("");\n  const [generating, setGenerating] = useState(false);\n  const [generatedOutput, setGeneratedOutput] = useState("");\n  const [generationError, setGenerationError] = useState("");

  const visible = useMemo(() => templates.filter(t =>
    (active === "All creators" || t.department === active) &&
    (t.name.toLowerCase().includes(query.toLowerCase()) || t.description.toLowerCase().includes(query.toLowerCase()))
  ), [active, query]);

  const start = (template: Template) => { setSelected(template); setBrief(""); setPreview(false); setSaved(false); setGeneratedOutput(""); setGenerationError(""); };\n\n  const generateWithNvidia = async () => {\n    if (!selected || !brief.trim() || !gatewayToken.trim()) return;\n    setGenerating(true); setGenerationError(""); setGeneratedOutput("");\n    const gatewayUrl = (import.meta.env.VITE_AI_GATEWAY_URL || "http://localhost:8000").replace(/\\/$/, "");\n    try {\n      const response = await fetch(`${gatewayUrl}/v1/chat/completions`, { method: "POST", headers: { "Content-Type": "application/json", Authorization: `Bearer ${gatewayToken}` }, body: JSON.stringify({ template_id: selected.id, template_name: selected.name, brief }) });\n      const data = await response.json();\n      if (!response.ok) throw new Error(data.detail || `Gateway request failed (${response.status})`);\n      setGeneratedOutput(data.output || "The provider returned no text."); setPreview(true);\n    } catch (error) { setGenerationError(error instanceof Error ? error.message : "Could not reach the Buddy AI gateway."); }\n    finally { setGenerating(false); }\n  };

  return <div className="app-shell">
    <aside className="sidebar">
      <div className="brand"><div className="brand-mark"><Bot size={22}/></div><div><b>buddy</b><span>CREATOR STUDIO</span></div></div>
      <div className="workspace-label">WORKSPACE</div>
      <button className="workspace"><div className="workspace-avatar">B</div><span><b>Buddy Studio</b><small>Personal workspace</small></span><ChevronDown size={15}/></button>
      <div className="nav-label">CREATE</div>
      {departments.map(({name, icon: Icon}) => <button key={name} onClick={() => setActive(name)} className={`nav-item ${active === name ? "active" : ""}`}><Icon size={17}/><span>{name}</span>{name === "All creators" && <small>50</small>}</button>)}
      <div className="sidebar-bottom"><div className="credit-card"><div className="credit-top"><Sparkles size={15}/><b>Studio credits</b><span>Preview</span></div><strong>Starter mode</strong><p>Connect an AI provider to generate live outputs.</p><button onClick={() => alert("Provider setup is not connected yet. No API key is stored in this demo.")}>Set up AI provider <ArrowUpRight size={14}/></button></div><div className="profile"><div className="profile-avatar">O</div><div><b>Workspace owner</b><small>Owner access</small></div><CircleHelp size={17}/></div></div>
    </aside>

    <main className="main">
      <header className="topbar"><div className="crumb">Workspace <span>/</span> <b>{active}</b></div><div className="top-actions"><span className="status-dot"/> All systems in preview mode <button className="help"><CircleHelp size={17}/></button></div></header>
      <section className="hero"><div className="eyebrow"><span/> YOUR IDEAS, BUILT WITH BUDDY</div><h1>What are we <em>creating</em> today?</h1><p>Tell Buddy what you need. Start with a creator, shape your idea, and turn it into something useful.</p>
        <div className="search-wrap"><Search size={19}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search 50 creators, e.g. booking app, product image, welcome email..."/><kbd>⌘ K</kbd></div>
        <div className="quick-prompts"><span>Try:</span>{["Build a booking system","Create a product poster","Write a welcome email"].map(x=><button key={x} onClick={()=>setQuery(x.split(" ").slice(-1)[0])}>{x}</button>)}</div>
      </section>
      <section className="catalogue-section"><div className="section-heading"><div><div className="eyebrow muted">THE CREATOR LIBRARY</div><h2>Explore creators <span>{visible.length}</span></h2></div><button className="sort-button">Featured <ChevronDown size={15}/></button></div>
        <div className="category-row">{departments.map(({name, icon: Icon})=><button key={name} onClick={()=>setActive(name)} className={active===name?"selected":""}><Icon size={15}/>{name}</button>)}</div>
        <div className="template-grid">{visible.map((t,i)=><button className="template-card" key={t.id} onClick={()=>start(t)}><div className={`template-icon icon-${t.department.split(" ")[0].toLowerCase()}`}>{t.icon}</div><div className="card-meta"><span>{t.department}</span><span className={t.status==="Demo"?"demo":"connected"}>{t.status}</span></div><h3>{t.name}</h3><p>{t.description}</p><div className="card-footer"><span>Open creator <ArrowUpRight size={14}/></span><small>{String(i+1).padStart(2,"0")}</small></div></button>)}</div>
        {visible.length===0 && <div className="empty">No creators match that search. Try another keyword.</div>}
      </section>
      <footer><span>Buddy Creator Studio <b>·</b> Independent workspace</span><span><ShieldCheck size={14}/> Human approval stays in control</span></footer>
    </main>

    {selected && <div className="modal-backdrop" onMouseDown={e=>{if(e.target===e.currentTarget)setSelected(null)}}><section className="builder-modal"><header><div className="modal-brand"><div className="brand-mark small"><Bot size={18}/></div><div><b>Buddy Builder</b><small>{selected.name}</small></div></div><button className="close" onClick={()=>setSelected(null)}><X size={19}/></button></header><div className="builder-content"><div className="builder-step">STEP 1 OF 3 <span>·</span> TELL BUDDY WHAT YOU NEED</div><div className="assistant-line"><div className="assistant-avatar"><Sparkles size={18}/></div><div><b>Let's build your {selected.name.toLowerCase()}.</b><p>{selected.description} Tell me a little about what you have in mind. I'll shape it into a draft you can review.</p></div></div><label htmlFor="brief">YOUR PROJECT BRIEF</label><textarea id="brief" value={brief} onChange={e=>{setBrief(e.target.value);setPreview(false);setSaved(false)}} placeholder="Describe your audience, what it should do, the style you want, and any important details..."/><div className="builder-note"><ShieldCheck size={15}/> Generation sends this brief to NVIDIA through your secured Buddy gateway. It never publishes or executes external actions.</div><div className="nvidia-connect"><div><b>NVIDIA NIM connection</b><small>Enter the Buddy gateway access token supplied by your workspace administrator. This is held in memory only.</small></div><input type="password" value={gatewayToken} onChange={e=>setGatewayToken(e.target.value)} placeholder="Buddy gateway access token" autoComplete="off"/><button className="secondary" onClick={generateWithNvidia} disabled={generating || !brief.trim() || !gatewayToken.trim()}>{generating ? "Generating..." : "Generate with NVIDIA"} <ArrowUpRight size={14}/></button></div>{generationError && <div className="generation-error">{generationError}</div>}{generatedOutput && <div className="preview-panel"><div className="preview-title"><Check size={16}/> NVIDIA draft generated</div><pre className="generated-output">{generatedOutput}</pre><small>Provider: NVIDIA NIM · Draft only · Usage details returned by provider</small></div>}{preview && !generatedOutput && <div className="preview-panel"><div className="preview-title"><Check size={16}/> Draft preview prepared</div><b>{selected.name}</b><p>{brief || "A starter draft based on the selected creator. Add more details to make it yours."}</p><small>Mode: Demo · External integrations: Not connected</small></div>}{saved && <div className="saved-note"><Check size={16}/> Draft marked as saved in this browser session. Persistent account storage is not connected yet.</div>}</div><footer className="builder-footer"><span className="mode-label"><span/> DEMO MODE</span><div><button className="secondary" onClick={()=>setPreview(true)}>Preview draft</button><button className="primary" onClick={()=>setSaved(true)} disabled={!preview}>Save draft <ArrowUpRight size={15}/></button></div></footer></section></div>}
  </div>;
}