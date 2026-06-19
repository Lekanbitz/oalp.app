import { useState } from "react";

const GOOGLE_FONTS = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400;1,600&family=Inter:wght@300;400;500;600&display=swap');
`;

const STYLES = `
* { box-sizing: border-box; margin: 0; padding: 0; }
body { font-family: 'Inter', sans-serif; background: #F5F0E8; color: #0D1B2A; }
:root {
  --navy: #0D1B2A; --ivory: #F5F0E8; --ivory-dark: #EDE7D9;
  --gold: #C9973A; --gold-light: #E8C97A; --slate: #4A5568;
  --red: #C0392B; --white: #FFFFFF; --border: #D4C9B0;
}
.app { display: flex; min-height: 100vh; }
.sidebar {
  width: 240px; min-height: 100vh; background: var(--navy);
  display: flex; flex-direction: column; flex-shrink: 0;
  position: fixed; top: 0; left: 0; bottom: 0; z-index: 100;
}
.sidebar-logo { padding: 28px 24px 20px; border-bottom: 1px solid rgba(201,151,58,0.3); }
.sidebar-logo .firm-name {
  font-family: 'Cormorant Garamond', serif; font-size: 16px;
  font-weight: 700; color: var(--gold); line-height: 1.2; letter-spacing: 0.02em;
}
.sidebar-logo .firm-type {
  font-size: 10px; color: rgba(245,240,232,0.45);
  letter-spacing: 0.12em; text-transform: uppercase; margin-top: 4px;
}
.sidebar-nav { padding: 16px 12px; flex: 1; }
.nav-section-label {
  font-size: 9px; letter-spacing: 0.15em; text-transform: uppercase;
  color: rgba(245,240,232,0.3); padding: 8px 12px 4px; font-weight: 500;
}
.nav-item {
  display: flex; align-items: center; gap: 10px; padding: 10px 12px;
  border-radius: 6px; cursor: pointer; color: rgba(245,240,232,0.6);
  font-size: 13.5px; font-weight: 400; transition: all 0.15s; margin-bottom: 2px;
  border: none; background: none; width: 100%; text-align: left;
}
.nav-item:hover { background: rgba(201,151,58,0.1); color: var(--ivory); }
.nav-item.active { background: rgba(201,151,58,0.18); color: var(--gold); font-weight: 500; }
.nav-item .nav-icon { font-size: 15px; width: 18px; text-align: center; }
.sidebar-footer {
  padding: 16px 24px; border-top: 1px solid rgba(201,151,58,0.15);
  font-size: 11px; color: rgba(245,240,232,0.3);
}
.main { margin-left: 240px; flex: 1; display: flex; flex-direction: column; }
.topbar {
  background: var(--white); border-bottom: 1px solid var(--border);
  padding: 14px 32px; display: flex; align-items: center;
  justify-content: space-between; position: sticky; top: 0; z-index: 50;
}
.topbar-title { font-family: 'Cormorant Garamond', serif; font-size: 22px; font-weight: 600; color: var(--navy); }
.topbar-date { font-size: 12px; color: var(--slate); }
.content { padding: 28px 32px; flex: 1; }

/* CAUSE LIST */
.cause-list-banner {
  background: var(--navy); border-left: 4px solid var(--gold);
  border-radius: 8px; padding: 16px 24px; margin-bottom: 28px;
  display: flex; align-items: center; gap: 20px;
  overflow: hidden; position: relative;
}
.cause-list-banner::before {
  content: 'CAUSE LIST'; position: absolute; right: -10px; top: 50%;
  transform: translateY(-50%) rotate(90deg); font-size: 9px;
  letter-spacing: 0.25em; color: rgba(201,151,58,0.15); font-weight: 700; pointer-events: none;
}
.cause-list-label { font-size: 9px; letter-spacing: 0.18em; text-transform: uppercase; color: var(--gold); font-weight: 600; white-space: nowrap; }
.cause-list-items { display: flex; gap: 24px; overflow-x: auto; flex: 1; scrollbar-width: none; }
.cause-list-items::-webkit-scrollbar { display: none; }
.cause-item { display: flex; flex-direction: column; gap: 2px; min-width: fit-content; }
.cause-item-suit { font-size: 11px; color: var(--gold-light); font-weight: 500; white-space: nowrap; }
.cause-item-court { font-size: 10px; color: rgba(245,240,232,0.5); white-space: nowrap; }
.cause-item-date { font-size: 10px; color: var(--ivory); font-weight: 500; background: rgba(201,151,58,0.25); padding: 1px 6px; border-radius: 3px; width: fit-content; }

/* STATS */
.stats-row { display: grid; grid-template-columns: repeat(4,1fr); gap: 16px; margin-bottom: 28px; }
.stat-card { background: var(--white); border: 1px solid var(--border); border-radius: 8px; padding: 18px 20px; }
.stat-card.urgent { border-left: 3px solid var(--red); }
.stat-label { font-size: 11px; letter-spacing: 0.08em; text-transform: uppercase; color: var(--slate); margin-bottom: 8px; }
.stat-value { font-family: 'Cormorant Garamond', serif; font-size: 36px; font-weight: 700; color: var(--navy); line-height: 1; }
.stat-sub { font-size: 11px; color: var(--slate); margin-top: 4px; }

/* LAYOUT */
.two-col { display: grid; grid-template-columns: 1.4fr 1fr; gap: 20px; margin-bottom: 28px; }
.card { background: var(--white); border: 1px solid var(--border); border-radius: 8px; overflow: hidden; }
.card-header { padding: 16px 20px; border-bottom: 1px solid var(--border); display: flex; align-items: center; justify-content: space-between; }
.card-title { font-family: 'Cormorant Garamond', serif; font-size: 17px; font-weight: 600; color: var(--navy); }
.card-body { padding: 0; }

/* TABLE */
.matter-table { width: 100%; border-collapse: collapse; }
.matter-table th { font-size: 10px; letter-spacing: 0.1em; text-transform: uppercase; color: var(--slate); padding: 10px 20px; background: var(--ivory); border-bottom: 1px solid var(--border); text-align: left; font-weight: 500; }
.matter-table td { padding: 12px 20px; border-bottom: 1px solid #F0EAE0; font-size: 13px; }
.matter-table tr:last-child td { border-bottom: none; }
.matter-table tr:hover td { background: #FAF7F2; }
.suit-no { font-weight: 500; color: var(--navy); font-size: 12px; font-family: 'Cormorant Garamond', serif; }
.parties { color: var(--slate); font-size: 12px; max-width: 200px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.court-badge { font-size: 10px; padding: 2px 8px; border-radius: 4px; background: #EDE7D9; color: var(--navy); font-weight: 500; white-space: nowrap; }
.status-badge { font-size: 10px; padding: 2px 8px; border-radius: 4px; font-weight: 500; }
.status-active { background: #EBF5EB; color: #2D6A2D; }
.status-urgent { background: #FDEEEE; color: var(--red); }
.status-pending { background: #FEF3E2; color: #92600A; }
.next-date { font-size: 12px; color: var(--slate); }
.next-date.soon { color: var(--red); font-weight: 500; }

/* TEMPLATES */
.template-list { padding: 8px 0; }
.template-item { display: flex; align-items: center; gap: 12px; padding: 12px 20px; cursor: pointer; transition: background 0.1s; border-bottom: 1px solid #F0EAE0; }
.template-item:last-child { border-bottom: none; }
.template-item:hover { background: var(--ivory); }
.template-icon { width: 34px; height: 34px; border-radius: 6px; background: var(--ivory-dark); display: flex; align-items: center; justify-content: center; font-size: 16px; flex-shrink: 0; }
.template-name { font-size: 13px; font-weight: 500; color: var(--navy); }
.template-desc { font-size: 11px; color: var(--slate); margin-top: 1px; }
.template-arrow { margin-left: auto; color: var(--gold); font-size: 16px; }

/* BUTTONS */
.btn { padding: 8px 16px; border-radius: 6px; font-size: 13px; font-weight: 500; cursor: pointer; border: none; transition: all 0.15s; font-family: 'Inter', sans-serif; }
.btn-primary { background: var(--gold); color: var(--navy); }
.btn-primary:hover { background: #B8852E; }
.btn-primary:disabled { opacity: 0.6; cursor: not-allowed; }
.btn-outline { background: none; border: 1px solid var(--border); color: var(--slate); }
.btn-outline:hover { border-color: var(--gold); color: var(--navy); }
.btn-sm { padding: 6px 12px; font-size: 12px; }

/* DRAFTER */
.drafter-layout { display: grid; grid-template-columns: 280px 1fr; gap: 0; min-height: 70vh; }
.drafter-sidebar { background: var(--ivory); border-right: 1px solid var(--border); padding: 20px; }
.drafter-sidebar h4 { font-size: 11px; letter-spacing: 0.12em; text-transform: uppercase; color: var(--slate); margin-bottom: 12px; font-weight: 500; }
.field-group { margin-bottom: 16px; }
.field-label { font-size: 12px; color: var(--navy); font-weight: 500; margin-bottom: 5px; display: block; }
.field-input, .field-select, .field-textarea { width: 100%; padding: 8px 10px; border: 1px solid var(--border); border-radius: 5px; font-size: 12.5px; font-family: 'Inter', sans-serif; background: var(--white); color: var(--navy); outline: none; transition: border 0.15s; }
.field-input:focus, .field-select:focus, .field-textarea:focus { border-color: var(--gold); }
.field-textarea { resize: vertical; min-height: 70px; }
.drafter-output { padding: 24px 28px; }
.draft-area { background: var(--ivory); border: 1px solid var(--border); border-radius: 6px; padding: 28px 32px; font-family: 'Cormorant Garamond', serif; font-size: 15px; line-height: 1.8; color: var(--navy); min-height: 400px; white-space: pre-wrap; }
.draft-placeholder { color: var(--slate); font-style: italic; font-size: 14px; text-align: center; padding-top: 80px; }
.generating-indicator { display: flex; align-items: center; gap: 8px; color: var(--gold); font-size: 13px; margin-bottom: 12px; }
.dot-pulse { display: flex; gap: 4px; }
.dot-pulse span { width: 6px; height: 6px; border-radius: 50%; background: var(--gold); animation: pulse 1.2s infinite; }
.dot-pulse span:nth-child(2) { animation-delay: 0.2s; }
.dot-pulse span:nth-child(3) { animation-delay: 0.4s; }
@keyframes pulse { 0%,80%,100%{opacity:0.2} 40%{opacity:1} }

/* MATTER DETAIL */
.matter-detail-header { background: var(--navy); color: var(--ivory); padding: 24px 28px; border-radius: 8px; margin-bottom: 20px; }
.matter-detail-suit { font-family: 'Cormorant Garamond', serif; font-size: 13px; color: var(--gold); letter-spacing: 0.05em; margin-bottom: 6px; }
.matter-detail-title { font-family: 'Cormorant Garamond', serif; font-size: 22px; font-weight: 600; line-height: 1.3; }
.matter-detail-meta { display: flex; gap: 16px; margin-top: 12px; flex-wrap: wrap; }
.detail-pill { font-size: 11px; padding: 3px 10px; border-radius: 12px; background: rgba(201,151,58,0.2); color: var(--gold-light); }
.timeline { padding: 0 4px; }
.timeline-item { display: flex; gap: 16px; padding: 12px 0; border-bottom: 1px solid var(--border); }
.timeline-item:last-child { border-bottom: none; }
.timeline-date { font-size: 11px; color: var(--slate); min-width: 80px; padding-top: 2px; }
.timeline-content { flex: 1; }
.timeline-event { font-size: 13px; font-weight: 500; color: var(--navy); }
.timeline-note { font-size: 12px; color: var(--slate); margin-top: 2px; }
.timeline-dot { width: 8px; height: 8px; border-radius: 50%; background: var(--gold); margin-top: 5px; flex-shrink: 0; }

/* TOAST */
.toast { position: fixed; bottom: 24px; right: 24px; background: var(--navy); color: var(--ivory); padding: 12px 20px; border-radius: 8px; font-size: 13px; border-left: 3px solid var(--gold); box-shadow: 0 8px 24px rgba(0,0,0,0.2); z-index: 999; animation: slideIn 0.3s ease; }
@keyframes slideIn { from{transform:translateY(10px);opacity:0} to{transform:translateY(0);opacity:1} }

@media (max-width: 900px) {
  .sidebar { width: 180px; } .main { margin-left: 180px; }
  .stats-row { grid-template-columns: repeat(2,1fr); }
  .two-col { grid-template-columns: 1fr; }
  .drafter-layout { grid-template-columns: 1fr; }
}
`;

const MATTERS = [
  { id:1, suitNo:"HCF/126/2024", court:"Ogun State H.C.", parties:"Multiple Claimants v. O.O.U & Ors", role:"Counsel for 5th Defendant", status:"urgent", nextDate:"2026-07-03", nextAction:"Written Address & Supporting Affidavit",
    timeline:[
      {date:"May 2024",event:"Suit Filed",note:"Land dispute — 1,311 hectares, Ifo LGA"},
      {date:"Nov 2024",event:"Entered Appearance",note:"Olalekan & Akinsola LP engaged for OOU"},
      {date:"Mar 2026",event:"Interlocutory Injunction Filed",note:"Opposing party seeks to restrain OOU"},
      {date:"Jun 2026",event:"Written Address Due",note:"Supporting Affidavit & Written Address in opposition"},
    ]},
  { id:2, suitNo:"FHC/LAG/CS/932/2026", court:"Federal High Court", parties:"Igiebor v. Hontars Ltd", role:"Counsel for Respondent", status:"active", nextDate:"2026-07-14", nextAction:"Objection to arbitrator appointment",
    timeline:[
      {date:"2025",event:"JDA Dispute Arises",note:"Joint development agreement performance dispute"},
      {date:"Feb 2026",event:"Application Filed",note:"Applicant seeks court-appointed arbitrator"},
      {date:"Jun 2026",event:"Preliminary Objection",note:"Jurisdictional competence, pathological clause, COI challenge"},
    ]},
  { id:3, suitNo:"MCIK/161/MISC/2026", court:"Magistrate Court Ikeja", parties:"Akanbi v. Nombank MFB", role:"Counsel for Applicant", status:"active", nextDate:"2026-07-22", nextAction:"Reply Affidavit — response stage",
    timeline:[
      {date:"Jan 2026",event:"Suit Filed",note:"Unauthorized fraudulent fund transfer"},
      {date:"Apr 2026",event:"Counter Affidavit Received",note:"Nombank MFB litigation officer deposed"},
      {date:"Jun 2026",event:"Reply Affidavit Filed",note:"Competence & substantive challenges raised"},
    ]},
  { id:4, suitNo:"MCIK/SCC/197/2026", court:"Lagos State H.C. Ikeja", parties:"Client matter", role:"Counsel for Claimant", status:"pending", nextDate:"2026-08-05", nextAction:"Motion on Notice — Writ renewal",
    timeline:[
      {date:"Jun 2026",event:"Application Prepared",note:"Motion on Notice, Affidavit, Written Address for writ renewal"},
    ]},
];

const TEMPLATES = [
  {icon:"📋",name:"Motion on Notice",desc:"General interlocutory application",type:"motion"},
  {icon:"📜",name:"Supporting Affidavit",desc:"Deponent affidavit for any application",type:"affidavit"},
  {icon:"⚖️",name:"Written Address",desc:"Argument in support of or against a motion",type:"address"},
  {icon:"✉️",name:"Originating Summons",desc:"Commencement by originating summons",type:"originating"},
  {icon:"🏛️",name:"Counter-Affidavit",desc:"In opposition to an affidavit",type:"counter"},
  {icon:"📝",name:"Statement of Claim",desc:"Pleadings — claimant's case",type:"claim"},
  {icon:"🔏",name:"Settlement Agreement",desc:"Out-of-court settlement terms",type:"settlement"},
  {icon:"📑",name:"Notice of Appeal",desc:"Appeal from lower court decision",type:"appeal"},
];

const DOC_TYPES = [
  {value:"motion",label:"Motion on Notice"},
  {value:"affidavit",label:"Supporting Affidavit"},
  {value:"address",label:"Written Address"},
  {value:"counter",label:"Counter-Affidavit"},
  {value:"letter",label:"Legal Correspondence"},
  {value:"claim",label:"Statement of Claim"},
];

function formatDate(d) {
  if (!d) return "—";
  return new Date(d).toLocaleDateString("en-GB",{day:"2-digit",month:"short",year:"numeric"});
}
function daysUntil(d) { return Math.ceil((new Date(d)-new Date())/86400000); }

function StatusBadge({status}) {
  const map={active:["status-active","Active"],urgent:["status-urgent","Urgent"],pending:["status-pending","Pending"]};
  const [cls,label]=map[status]||["status-pending",status];
  return <span className={`status-badge ${cls}`}>{label}</span>;
}

function Dashboard({matters,onViewMatter,onDraft}) {
  const urgent=matters.filter(m=>m.status==="urgent").length;
  const nextUp=[...matters].sort((a,b)=>new Date(a.nextDate)-new Date(b.nextDate))[0];
  return (
    <>
      <div className="cause-list-banner">
        <div className="cause-list-label">Matter<br/>Diary</div>
        <div className="cause-list-items">
          {matters.map(m=>(
            <div className="cause-item" key={m.id}>
              <span className="cause-item-suit">{m.suitNo}</span>
              <span className="cause-item-court">{m.court}</span>
              <span className="cause-item-date">{formatDate(m.nextDate)}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="stats-row">
        <div className="stat-card">
          <div className="stat-label">Active Matters</div>
          <div className="stat-value">{matters.length}</div>
          <div className="stat-sub">across 3 courts</div>
        </div>
        <div className="stat-card urgent">
          <div className="stat-label">Urgent Files</div>
          <div className="stat-value" style={{color:"#C0392B"}}>{urgent}</div>
          <div className="stat-sub">require immediate action</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Next Hearing</div>
          <div className="stat-value" style={{fontSize:26}}>{nextUp?formatDate(nextUp.nextDate):"—"}</div>
          <div className="stat-sub">{nextUp?.court}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Days to Next</div>
          <div className="stat-value">{nextUp?daysUntil(nextUp.nextDate):"—"}</div>
          <div className="stat-sub">days remaining</div>
        </div>
      </div>

      <div className="two-col">
        <div className="card">
          <div className="card-header">
            <span className="card-title">Matter Register</span>
            <button className="btn btn-outline btn-sm">+ Add Matter</button>
          </div>
          <div className="card-body">
            <table className="matter-table">
              <thead><tr><th>Suit No.</th><th>Parties</th><th>Court</th><th>Status</th><th>Next Date</th></tr></thead>
              <tbody>
                {matters.map(m=>(
                  <tr key={m.id} style={{cursor:"pointer"}} onClick={()=>onViewMatter(m)}>
                    <td><span className="suit-no">{m.suitNo}</span></td>
                    <td><span className="parties">{m.parties}</span></td>
                    <td><span className="court-badge">{m.court}</span></td>
                    <td><StatusBadge status={m.status}/></td>
                    <td><span className={`next-date${daysUntil(m.nextDate)<=14?" soon":""}`}>{formatDate(m.nextDate)}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className="card">
          <div className="card-header"><span className="card-title">Document Templates</span></div>
          <div className="card-body">
            <div className="template-list">
              {TEMPLATES.slice(0,6).map(t=>(
                <div className="template-item" key={t.type} onClick={()=>onDraft(t.type)}>
                  <div className="template-icon">{t.icon}</div>
                  <div><div className="template-name">{t.name}</div><div className="template-desc">{t.desc}</div></div>
                  <span className="template-arrow">›</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

function MatterDetail({matter,onBack,onDraft}) {
  return (
    <>
      <button className="btn btn-outline btn-sm" style={{marginBottom:16}} onClick={onBack}>← Back</button>
      <div className="matter-detail-header">
        <div className="matter-detail-suit">{matter.suitNo}</div>
        <div className="matter-detail-title">{matter.parties}</div>
        <div className="matter-detail-meta">
          <span className="detail-pill">{matter.court}</span>
          <span className="detail-pill">{matter.role}</span>
          <span className="detail-pill">Next: {formatDate(matter.nextDate)}</span>
        </div>
      </div>
      <div className="two-col">
        <div className="card">
          <div className="card-header"><span className="card-title">Case Timeline</span></div>
          <div className="card-body" style={{padding:"8px 20px"}}>
            <div className="timeline">
              {matter.timeline.map((t,i)=>(
                <div className="timeline-item" key={i}>
                  <div className="timeline-date">{t.date}</div>
                  <div className="timeline-dot"></div>
                  <div className="timeline-content">
                    <div className="timeline-event">{t.event}</div>
                    <div className="timeline-note">{t.note}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="card">
          <div className="card-header"><span className="card-title">Immediate Action</span></div>
          <div className="card-body" style={{padding:20}}>
            <div style={{background:"#FEF3E2",borderRadius:6,padding:16,marginBottom:16,borderLeft:"3px solid #C9973A"}}>
              <div style={{fontSize:11,letterSpacing:"0.1em",textTransform:"uppercase",color:"#92600A",marginBottom:4}}>Next Step</div>
              <div style={{fontSize:14,fontWeight:500,color:"#0D1B2A"}}>{matter.nextAction}</div>
              <div style={{fontSize:12,color:"#92600A",marginTop:6}}>Due: {formatDate(matter.nextDate)} ({daysUntil(matter.nextDate)} days)</div>
            </div>
            <button className="btn btn-primary" style={{width:"100%",marginBottom:8}} onClick={()=>onDraft("address")}>Draft Written Address</button>
            <button className="btn btn-outline" style={{width:"100%",marginBottom:8}} onClick={()=>onDraft("affidavit")}>Draft Affidavit</button>
            <button className="btn btn-outline" style={{width:"100%"}} onClick={()=>onDraft("motion")}>Draft Motion on Notice</button>
          </div>
        </div>
      </div>
    </>
  );
}

function Drafter({initialType,onToast}) {
  const [docType,setDocType]=useState(initialType||"motion");
  const [form,setForm]=useState({suitNo:"",court:"",claimant:"",defendant:"",reliefs:"",facts:"",applicantRole:"Defendant",deponent:"",position:""});
  const [draft,setDraft]=useState("");
  const [generating,setGenerating]=useState(false);

  function setField(k,v){setForm(f=>({...f,[k]:v}));}

  function buildPrompt() {
    const ps = {
      motion:`You are a Nigerian litigation lawyer. Draft a formal Motion on Notice for use in a Nigerian court (${form.court||"Lagos State High Court"}).\nSuit No: ${form.suitNo||"SUIT/XXX/2026"}\nClaimant: ${form.claimant||"[Claimant]"}\nDefendant: ${form.defendant||"[Defendant]"}\nReliefs sought: ${form.reliefs||"An order restraining the Respondent from interfering with the Applicant's property"}\nUse proper Nigerian court formatting. Include: heading, suit number, parties, prayers, and signature block. Be formal, precise, and follow Nigerian Rules of Court conventions.`,
      affidavit:`You are a Nigerian litigation lawyer. Draft a Supporting Affidavit for a Nigerian court application.\nSuit No: ${form.suitNo||"SUIT/XXX/2026"}\nCourt: ${form.court||"Lagos State High Court"}\nDeponent: ${form.deponent||"[Name of Deponent]"} — ${form.position||"[Position/Title]"}\nKey facts to depose: ${form.facts||"[Insert key facts]"}\nFormat as a proper Nigerian affidavit with numbered paragraphs and jurat.`,
      address:`You are a senior Nigerian litigation lawyer. Draft a Written Address in support of an application.\nSuit No: ${form.suitNo||"SUIT/XXX/2026"}\nCourt: ${form.court||"Ogun State High Court"}\nClient's role: ${form.applicantRole}\nIssue for determination: ${form.reliefs||"Whether the Applicant is entitled to an interlocutory injunction"}\nArguments: ${form.facts||"[Insert key arguments]"}\nUse proper Nigerian legal brief format: Issues for Determination, Arguments, Conclusion. Cite relevant Nigerian statutes and cases.`,
      counter:`You are a Nigerian litigation lawyer. Draft a Counter-Affidavit.\nSuit No: ${form.suitNo||"SUIT/XXX/2026"}\nCourt: ${form.court||"Lagos State High Court"}\nDeponent: ${form.deponent||"[Name]"}, ${form.position||"[Position]"}\nGrounds to counter: ${form.facts||"[Facts in opposition]"}\nDraft in proper Nigerian counter-affidavit format with numbered paragraphs and jurat.`,
      letter:`Draft formal legal correspondence on behalf of Olalekan & Akinsola LP.\nAddressee: ${form.defendant||"[Recipient]"}\nSubject: ${form.reliefs||"[Subject]"}\nDetails: ${form.facts||"[Details]"}\nUse formal Nigerian legal letter conventions with letterhead reference, date placeholder, reference line, and complimentary close.`,
      claim:`Draft a Statement of Claim for a Nigerian High Court.\nSuit No: ${form.suitNo||"SUIT/XXX/2026"}\nClaimant: ${form.claimant||"[Claimant]"}\nDefendant: ${form.defendant||"[Defendant]"}\nFacts and reliefs: ${form.facts||"[Summary of claim]"}\nFormat as formal Nigerian pleadings with numbered paragraphs.`,
    };
    return ps[docType]||ps.motion;
  }

  async function generate() {
    setGenerating(true);
    setDraft("");
    try {
      // ✅ Calls the secure Vercel serverless function — API key never exposed
      const res = await fetch("/api/draft", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: buildPrompt() }),
      });
      const data = await res.json();
      if (data.error) throw new Error(JSON.stringify(data.error));
      setDraft(data.text || "No draft returned.");
      onToast("Draft generated successfully");
    } catch(e) {
      setDraft("Error generating draft. Please check your connection and try again.\n\n" + e.message);
    }
    setGenerating(false);
  }

  function copyDraft() {
    navigator.clipboard.writeText(draft);
    onToast("Draft copied to clipboard");
  }

  return (
    <div className="card">
      <div className="card-header">
        <span className="card-title">AI Document Drafter</span>
        <select className="field-select" style={{width:"auto",fontSize:13}} value={docType} onChange={e=>setDocType(e.target.value)}>
          {DOC_TYPES.map(d=><option key={d.value} value={d.value}>{d.label}</option>)}
        </select>
      </div>
      <div className="drafter-layout">
        <div className="drafter-sidebar">
          <h4>Document Details</h4>
          <div className="field-group"><label className="field-label">Suit Number</label><input className="field-input" placeholder="e.g. HCF/126/2024" value={form.suitNo} onChange={e=>setField("suitNo",e.target.value)}/></div>
          <div className="field-group"><label className="field-label">Court</label><input className="field-input" placeholder="e.g. Ogun State High Court" value={form.court} onChange={e=>setField("court",e.target.value)}/></div>
          {["motion","address","claim","originating"].includes(docType)&&<>
            <div className="field-group"><label className="field-label">Claimant / Applicant</label><input className="field-input" placeholder="Full name or entity" value={form.claimant} onChange={e=>setField("claimant",e.target.value)}/></div>
            <div className="field-group"><label className="field-label">Defendant / Respondent</label><input className="field-input" placeholder="Full name or entity" value={form.defendant} onChange={e=>setField("defendant",e.target.value)}/></div>
            <div className="field-group"><label className="field-label">Our Client's Role</label>
              <select className="field-select" value={form.applicantRole} onChange={e=>setField("applicantRole",e.target.value)}>
                <option>Claimant / Applicant</option><option>Defendant / Respondent</option><option>3rd Party</option><option>5th Defendant</option>
              </select>
            </div>
          </>}
          {["affidavit","counter"].includes(docType)&&<>
            <div className="field-group"><label className="field-label">Deponent Name</label><input className="field-input" placeholder="Full name" value={form.deponent} onChange={e=>setField("deponent",e.target.value)}/></div>
            <div className="field-group"><label className="field-label">Deponent Position</label><input className="field-input" placeholder="e.g. Legal Practitioner" value={form.position} onChange={e=>setField("position",e.target.value)}/></div>
          </>}
          <div className="field-group">
            <label className="field-label">{docType==="motion"?"Reliefs / Prayers":docType==="address"?"Issue(s) for Determination":docType==="letter"?"Subject Matter":"Key Facts / Summary"}</label>
            <textarea className="field-textarea" placeholder="Summarise the core of what this document should address…" value={form.reliefs} onChange={e=>setField("reliefs",e.target.value)}/>
          </div>
          <div className="field-group">
            <label className="field-label">Background Facts / Arguments</label>
            <textarea className="field-textarea" style={{minHeight:90}} placeholder="Key facts, grounds, or arguments to include…" value={form.facts} onChange={e=>setField("facts",e.target.value)}/>
          </div>
          <button className="btn btn-primary" style={{width:"100%"}} onClick={generate} disabled={generating}>
            {generating?"Generating…":"Generate Draft"}
          </button>
        </div>
        <div className="drafter-output">
          {generating&&<div className="generating-indicator"><div className="dot-pulse"><span/><span/><span/></div>Drafting document…</div>}
          {draft?(
            <>
              <div style={{display:"flex",justifyContent:"flex-end",gap:8,marginBottom:12}}>
                <button className="btn btn-outline btn-sm" onClick={copyDraft}>Copy Draft</button>
              </div>
              <div className="draft-area">{draft}</div>
            </>
          ):!generating&&(
            <div className="draft-area"><div className="draft-placeholder">Fill in the details on the left, then click <strong>Generate Draft</strong> to produce your document.</div></div>
          )}
        </div>
      </div>
    </div>
  );
}

function Templates({onDraft}) {
  return (
    <div className="card">
      <div className="card-header"><span className="card-title">All Document Templates</span></div>
      <div className="card-body">
        <div className="template-list">
          {TEMPLATES.map(t=>(
            <div className="template-item" key={t.type} onClick={()=>onDraft(t.type)}>
              <div className="template-icon">{t.icon}</div>
              <div><div className="template-name">{t.name}</div><div className="template-desc">{t.desc}</div></div>
              <span className="template-arrow">›</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [view,setView]=useState("dashboard");
  const [activeMatter,setActiveMatter]=useState(null);
  const [drafterType,setDrafterType]=useState("motion");
  const [toast,setToast]=useState(null);

  function showToast(msg){setToast(msg);setTimeout(()=>setToast(null),2800);}
  function goToDrafter(type){setDrafterType(type||"motion");setView("drafter");}
  function viewMatter(m){setActiveMatter(m);setView("matter");}

  const NAV=[
    {id:"dashboard",label:"Dashboard",icon:"⊞"},
    {id:"matters",label:"All Matters",icon:"⚖"},
    {id:"drafter",label:"Draft Document",icon:"✦"},
    {id:"templates",label:"Templates",icon:"☰"},
  ];

  return (
    <>
      <style>{GOOGLE_FONTS}{STYLES}</style>
      <div className="app">
        <aside className="sidebar">
          <div className="sidebar-logo">
            <div className="firm-name">Olalekan &<br/>Akinsola LP</div>
            <div className="firm-type">Legal Practitioners</div>
          </div>
          <nav className="sidebar-nav">
            <div className="nav-section-label">Practice</div>
            {NAV.map(n=>(
              <button key={n.id} className={`nav-item${view===n.id||(view==="matter"&&n.id==="matters")?" active":""}`}
                onClick={()=>{setView(n.id);setActiveMatter(null);}}>
                <span className="nav-icon">{n.icon}</span>{n.label}
              </button>
            ))}
          </nav>
          <div className="sidebar-footer">Lagos · Ogun · Federal<br/>© 2026 Olalekan & Akinsola</div>
        </aside>
        <main className="main">
          <div className="topbar">
            <span className="topbar-title">
              {view==="dashboard"&&"Dashboard"}{view==="matters"&&"All Matters"}
              {view==="drafter"&&"Draft Document"}{view==="templates"&&"Templates"}
              {view==="matter"&&activeMatter?.suitNo}
            </span>
            <span className="topbar-date">{new Date().toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long",year:"numeric"})}</span>
          </div>
          <div className="content">
            {(view==="dashboard"||view==="matters")&&<Dashboard matters={MATTERS} onViewMatter={viewMatter} onDraft={goToDrafter}/>}
            {view==="matter"&&activeMatter&&<MatterDetail matter={activeMatter} onBack={()=>setView("matters")} onDraft={goToDrafter}/>}
            {view==="drafter"&&<Drafter initialType={drafterType} onToast={showToast}/>}
            {view==="templates"&&<Templates onDraft={goToDrafter}/>}
          </div>
        </main>
        {toast&&<div className="toast">{toast}</div>}
      </div>
    </>
  );
}
