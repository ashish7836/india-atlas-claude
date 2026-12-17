/* ---- view switch + dashboard ---- */
let view="dash";
const SC={op:"#16a34a",part:"#0d9488",uc:"#f59e0b",prop:"#8b5cf6"};
const GST={op:"In force / signed",part:"Partly in force",uc:"Being implemented / negotiated",prop:"Offered / proposed"};
const pill=(s,c,it)=>`<span class="pl" style="--c:${SC[s]}"><i class="glyph g-${s}"></i>${it&&it.t.includes("gsu")?"Operating company":(c==="global"?GST:ST)[s]}</span>`;
const sxOf=i=>(i.t.find(x=>x.startsWith("sx:"))||"sx:Other").slice(3);
function setView(v){view=v;document.body.className="v-"+v;$("vDash").classList.toggle("on",v==="dash");$("vMap").classList.toggle("on",v==="map");closeSug();if(v==="map")map.invalidateSize()}
function goMap(o={}){
 on.cats=new Set(o.cats||[]);on.kinds=new Set(o.kinds||[]);on.st=new Set(o.st||Object.keys(ST));on.state=null;on.place=null;on.q="";$("q").value="";setDist();drawRing();
 setView("map");render();
 if(o.state!=null)setState(o.state,true);
 else if(o.id){const it=byId[o.id];if(it.nol){select(o.id,false);toast("National programme: no map marker")}else select(o.id)}
 else{closeCard();home()}}
const cntBy=f=>items.filter(f).length;
const ds={def:{tab:"all",st:"all"},su:{f:"all"},ev:{f:"all"},pl:{f:"all"}};
const j=o=>esc(JSON.stringify(o)).replace(/"/g,"&quot;");
const chips=(sec,key,opts,cur)=>`<div class="chips">${opts.map(([v,l,n])=>`<button class="ch ${cur===v?"on":""}" data-tab="${sec}:${key}:${v}">${l}<b>${n}</b></button>`).join("")}</div>`;
const nm=it=>it.n.replace(/ \(startup\)$/,"");
function card(it){
 const kt=it.t.filter(k=>KIND[k]).map(k=>`<span class="kt">${KIND[k]}</span>`).join("");
 return `<article class="gc pc2" data-open="${it.id}" style="--c:${CATS[it.c][1]}"><div class="h">${icb(it.c)}<div><b>${esc(nm(it))}</b><small>${it.t.includes("gsu")?"Global · "+esc(sxOf(it)):CATS[it.c][0]} · ${esc(it.nol&&it.c!=="global"&&!it.t.includes("startup")?"National":it.st)}</small></div></div><p>${esc(it.d)}</p><div class="ft">${esc(it.f)}</div><div class="mt">${pill(it.s,it.c,it)}${kt}${it.nol&&!it.t.includes("startup")&&it.c!=="global"?'<span class="kt">No fixed site</span>':""}</div></article>`}
const ordS={prop:0,uc:1,part:2,op:3};
const byS=(a,b)=>ordS[a.s]-ordS[b.s]||a.n.localeCompare(b.n);

function secOver(){
 const T=items.length,stc={op:0,part:0,uc:0,prop:0};items.forEach(i=>stc[i.s]++);
 const deals=cntBy(i=>i.t.includes("deal")),su=cntBy(i=>i.t.includes("startup"));
 const k=(l,v,s,c,go)=>`<button class="gc kpi" style="--c:${c}" data-go="${j(go)}"><small>${l}</small><b data-n="${v}">0</b><span>${s}</span></button>`;
 const C=2*Math.PI*54;let off=0;
 const seg=["op","part","uc","prop"].map(s=>{const L=stc[s]/T*C,r=`<circle cx="70" cy="70" r="54" fill="none" stroke="${SC[s]}" stroke-width="16" stroke-dasharray="${L} ${C-L}" stroke-dashoffset="${-off}" transform="rotate(-90 70 70)"/>`;off+=L;return r}).join("");
 const sc=Object.keys(CATS).map(c=>[c,cntBy(i=>i.c===c)]).sort((a,b)=>b[1]-a[1]).slice(0,12),mx=sc[0][1];
 const sn=stNames.map((n,i)=>[i,n,cntBy(x=>x.si===i)]).sort((a,b)=>b[2]-a[2]).slice(0,10),mn=sn[0][2];
 $("s-over").innerHTML=`<div class="gc hero"><span class="live"><i></i>Data as of ${ASOF}</span><h1>India Builds 2026</h1><p>${T} new cities, factories, corridors, defence programmes, startups and civil projects across ${stNames.length} states and UTs, in one view, from today's factories to next-generation technology such as 6G, quantum, small nuclear reactors and electric air taxis. Click any card or tile to read its details here; a map button on each one shows it on the map.</p><div class="hstats"><div><b>${Object.keys(CATS).length}</b><span>sectors</span></div><div><b>${stNames.length}</b><span>states and UTs</span></div><div><b>${deals}</b><span>defence deals</span></div><div><b>${su}</b><span>startups</span></div><div><b>${cntBy(i=>i.s==="prop")}</b><span>proposed projects</span></div></div><button class="btn p" data-go="{}">Open the map →</button><button class="btn" data-go="${j({kinds:["deal"]})}">Defence deals</button><button class="btn" data-go="${j({kinds:["startup"]})}">Startups</button></div>
 <div class="kpis">${k("Projects tracked",T,"across all sectors","#6366f1",{})}${k("Operational",stc.op+stc.part,"open or partly open","#16a34a",{st:["op","part"]})}${k("Under construction",stc.uc,"built, contracted or under way","#f59e0b",{st:["uc"]})}${k("Proposed / approved",stc.prop,"planned, cleared or on paper","#8b5cf6",{st:["prop"]})}${k("Defence deals & procurement",deals,"Army · Navy · Air Force","#ef4444",{kinds:["deal"]})}${k("Startups",su,"space, AI, drones, EV and more","#f59e0b",{kinds:["startup"]})}</div>
 <div class="two2"><div class="gc pan"><h3>Where projects stand</h3><div class="donut"><svg viewBox="0 0 140 140" aria-label="Status split">${seg}<text x="70" y="68" text-anchor="middle" font-size="26" font-weight="700">${T}</text><text x="70" y="86" text-anchor="middle" font-size="11" opacity=".6">projects</text></svg><div class="lg">${["op","part","uc","prop"].map(s=>`<button style="--c:${SC[s]}" data-go="${j({st:[s]})}"><i></i>${ST[s]}<b>${stc[s]}</b></button>`).join("")}</div></div><h3 style="margin-top:20px">Top states and UTs</h3><div class="bars">${sn.map(([i,n,c])=>`<button class="br noic" style="--c:var(--acc)" data-go="${j({state:i})}"><span>${esc(n)}</span><span class="tr"><i style="width:${c/mn*100}%"></i></span><em>${c}</em></button>`).join("")}</div></div>
 <div class="gc pan"><h3>Biggest sectors</h3><div class="bars">${sc.map(([c,n])=>`<button class="br" style="--c:${CATS[c][1]}" data-go="${j({cats:[c]})}">${icb(c)}<span>${CATS[c][0]}</span><span class="tr"><i style="width:${n/mx*100}%"></i></span><em>${n}</em></button>`).join("")}</div></div></div>
`}

function secSect(){
 $("s-sect").innerHTML=`<h2>All ${Object.keys(CATS).length} sectors</h2><p class="sub">Every sector in the atlas, with its status mix. Tap a tile to list that sector here, with a button to see it on the map.</p>`+GROUPS.map(g=>`<div class="grph">${g[0]}</div><div class="tiles">${g[1].map(k=>{const L=items.filter(i=>i.c===k),n=L.length||1;return `<button class="gc tile" style="--c:${CATS[k][1]}" data-go="${j({cats:[k]})}"><div class="r1">${icb(k)}<b>${CATS[k][0]}</b><em>${L.length}</em></div><div class="sb">${["op","part","uc","prop"].map(s=>`<i style="width:${L.filter(i=>i.s===s).length/n*100}%;background:${SC[s]}"></i>`).join("")}</div></button>`}).join("")}</div>`).join("")}

function secDef(){
 const base=items.filter(i=>i.c==="def"||i.t.includes("deal")),sv=["army","navy","iaf"];
 const tabs=[["all","All defence",base],["army","Army",base.filter(i=>i.t.includes("army"))],["navy","Navy",base.filter(i=>i.t.includes("navy"))],["iaf","Air Force",base.filter(i=>i.t.includes("iaf"))],["ind","Industry & corridors",base.filter(i=>!i.t.some(x=>sv.includes(x)||x==="deal"))]];
 const cur=tabs.find(t=>t[0]===ds.def.tab)[2];
 const sts=[["all","All",cur.length],["prop","Proposed / AoN",cur.filter(i=>i.s==="prop").length],["uc","Contracted / building",cur.filter(i=>i.s==="uc").length],["op","Delivered / operational",cur.filter(i=>i.s==="op"||i.s==="part").length]];
 const sf=ds.def.st,list=cur.filter(i=>sf==="all"||(sf==="op"?i.s==="op"||i.s==="part":i.s===sf)).sort(byS);
 const dl=base.filter(i=>i.t.includes("deal"));
 $("s-def").innerHTML=`<h2>Defence and deals</h2><p class="sub">Programmes for all three services: approved, ongoing and proposed. Includes the large procurements in the news, such as the 114-aircraft Rafale MRFA, the Medium Transport Aircraft, the Navy's corvettes, submarines and Rafale M, Tejas Mk1A, and the Defence Acquisition Council approvals of 2026.</p>
 <div class="kpis">${[["Army","army","#65a30d"],["Navy","navy","#2563eb"],["Air Force","iaf","#38bdf8"],["All deals tracked","deal","#ef4444"]].map(([l,k,c])=>`<button class="gc kpi" style="--c:${c}" data-go="${j({kinds:[k]})}"><small>${l}</small><b data-n="${dl.filter(i=>k==="deal"||i.t.includes(k)).length}">0</b><span>${dl.filter(i=>(k==="deal"||i.t.includes(k))&&i.s==="prop").length} awaiting contract</span></button>`).join("")}</div>
 <div class="note"><b>Reading the status:</b> “Proposed / AoN” means the Defence Acquisition Council has given Acceptance of Necessity. That starts the buying process but is not a signed contract. Values and dates are as reported and can change.</div>
 ${chips("def","tab",tabs.map(t=>[t[0],t[1],t[2].length]),ds.def.tab)}${chips("def","st",sts,sf)}
 <div class="cards">${list.map(card).join("")||'<div class="note">Nothing in this view.</div>'}</div>`}

function secSu(){
 const L=items.filter(i=>i.t.includes("startup")),cs={};L.forEach(i=>cs[i.c]=(cs[i.c]||0)+1);
 const f=ds.su.f,list=L.filter(i=>f==="all"||i.c===f).sort((a,b)=>nm(a).localeCompare(nm(b)));
 $("s-su").innerHTML=`<h2>Startups across fields</h2><p class="sub">Indian startups and startup hubs by field, from rockets and chips to farms and fintech. India has thousands of registered startups, about 440 of them in space alone, so this is a broad selection, not a complete register. Funding amounts are left out because they change quickly. Startups from other countries are under Global startups.</p>
 ${chips("su","f",[["all","All fields",L.length]].concat(Object.entries(cs).sort((a,b)=>b[1]-a[1]).map(([c,n])=>[c,CATS[c][0],n])),f)}
 <div class="cards">${list.map(card).join("")}</div>`}

function secEv(){
 const L=items.filter(i=>i.c==="ev"),F=[["all","All EV",L],["pol","Policy & charging",L.filter(i=>i.nol)],["plant","Plants & vehicles",L.filter(i=>!i.nol&&!i.t.includes("startup"))],["su","Startups",L.filter(i=>i.t.includes("startup"))]];
 const list=F.find(x=>x[0]===ds.ev.f)[2].slice().sort(byS);
 $("s-ev").innerHTML=`<h2>Electric vehicles and batteries</h2><p class="sub">Factories, e-bus and charging programmes, battery makers and EV startups. PM E-DRIVE, the central scheme, targets about 72,300 public chargers, and public charging stations counted 52,718 by July 2026.</p>
 ${chips("ev","f",F.map(x=>[x[0],x[1],x[2].length]),ds.ev.f)}<div class="cards">${list.map(card).join("")}</div>
 <p style="margin-top:12px"><button class="btn" data-map="${j({cats:["ev"]})}">See EV sites on the map →</button></p>`}

function secPl(){
 const F=[["all","Everything",()=>true],["air","Airports",i=>i.c==="air"],["port","Ports & waterways",i=>i.c==="port"],["rail","Rail & stations",i=>["rail","hsr","rrts"].includes(i.c)],["metro","Metro",i=>i.c==="metro"],["city","Cities & corridors",i=>["city","tech","corr"].includes(i.c)],["redev","Redevelopment",i=>i.t.includes("redev")]];
 const fn=F.find(x=>x[0]===ds.pl.f)[2],L=items.filter(fn);
 const cols=[["prop","Proposed & approved",["prop"]],["uc","Planned & ongoing",["uc","part"]],["op","Completed",["op"]]];
 $("s-pl").innerHTML=`<h2>Pipeline board</h2><p class="sub">Every project by stage. Filter to airports, ports, stations, metro, cities or redevelopment.</p>
 ${chips("pl","f",F.map(x=>[x[0],x[1],items.filter(x[2]).length]),ds.pl.f)}
 <div class="board">${cols.map(([k,t,ss])=>{const r=L.filter(i=>ss.includes(i.s)).sort((a,b)=>a.n.localeCompare(b.n));return `<div class="gc col" style="--c:${SC[k]}"><h4><i></i>${t}<b>${r.length}</b></h4><div class="rows">${r.map(i=>`<div class="rw" data-open="${i.id}" style="--c:${CATS[i.c][1]}">${icb(i.c)}<div><b>${esc(nm(i))}</b><small>${CATS[i.c][0]} · ${esc(i.nol&&i.c!=="global"?"National":i.st)}</small></div></div>`).join("")||'<small style="color:var(--mute);padding:8px">Nothing here yet.</small>'}</div></div>`}).join("")}</div>`}

const TECH=[["all","All tech",null],["semi","Semiconductors",["semi"]],["ai","AI & data",["ai","digital"]],["quantum","Quantum",["quantum"]],["space","Space & aerospace",["space","aero"]],["tele","Telecom 5G/6G",["tele"]],["nuc","Nuclear, fusion & hydrogen",["nuc","h2","science"]],["bio","Biotech",["bio"]],["nx","Next-gen & emerging",["nextgen"]],["robot","Robotics & automation",["robot"]],["adv","Materials & manufacturing",["adv"]],["cyber","Cyber & trust",["cyber"]],["agri","Agri-tech",["agri"]],["climate","Climate & storage",["climate"]],["geo","Geospatial & XR",["geo","xr"]],["health","Health-tech",["health"]],["fin","Fintech & logistics",["fin","logi","skills"]]];
const ALLT=[...new Set(TECH.flatMap(t=>t[2]||[]))];ds.tech={f:"all"};
function secTech(){
 const f=TECH.find(t=>t[0]===ds.tech.f),cs=f[2]||ALLT,L=items.filter(i=>cs.includes(i.c));
 const cols=[["op","Present: operating",["op","part"]],["uc","Being built or tested",["uc"]],["prop","Proposed and next-gen",["prop"]]];
 $("s-tech").innerHTML=`<h2>Tech radar</h2><p class="sub">Every technology programme by maturity, from what runs today to what is only planned. Includes 6G, quantum, space stations, small modular reactors, fusion research, electric air taxis and hyperloop research.</p>
 ${chips("tech","f",TECH.map(t=>[t[0],t[1],t[2]?items.filter(i=>t[2].includes(i.c)).length:items.filter(i=>ALLT.includes(i.c)).length]),ds.tech.f)}
 <div class="board">${cols.map(([k,t,ss])=>{const r=L.filter(i=>ss.includes(i.s)).sort((a,b)=>a.n.localeCompare(b.n));return `<div class="gc col" style="--c:${SC[k]}"><h4><i></i>${t}<b>${r.length}</b></h4><div class="rows">${r.map(i=>`<div class="rw" data-open="${i.id}" style="--c:${CATS[i.c][1]}">${icb(i.c)}<div><b>${esc(nm(i))}</b><small>${CATS[i.c][0]} · ${esc(i.nol&&i.c!=="global"?"National":i.st)}</small></div></div>`).join("")||'<small style="color:var(--mute);padding:8px">Nothing here yet.</small>'}</div></div>`}).join("")}</div>`}
const agOf=i=>(i.t.find(x=>x.startsWith("ag:"))||"ag:Other").slice(3);
ds.lab={f:"all"};ds.glob={f:"all"};ds.gsu={sx:"all",c:"all"};
function secLab(){
 const L=items.filter(i=>i.c==="lab"),ag={};L.forEach(i=>ag[agOf(i)]=(ag[agOf(i)]||0)+1);
 const f=ds.lab.f,list=L.filter(i=>f==="all"||agOf(i)===f).sort(byS);
 $("s-lab").innerHTML=`<h2>Government labs and agencies</h2><p class="sub">Research programmes and facilities of DRDO, ISRO, CSIR, DST, ICAR, ICMR, DBT, C-DOT and other agencies. Space and defence programmes also appear under their own sectors.</p>
 ${chips("lab","f",[["all","All agencies",L.length]].concat(Object.entries(ag).sort((a,b)=>b[1]-a[1]).map(([k,n])=>[k,k,n])),f)}<div class="cards">${list.map(card).join("")}</div>`}
function secGlob(){
 const L=items.filter(i=>i.c==="global"),cs={};L.forEach(i=>cs[i.st]=(cs[i.st]||0)+1);
 const f=ds.glob.f,list=L.filter(i=>f==="all"||i.st===f).sort(byS);
 $("s-glob").innerHTML=`<h2>Global offers and co-development</h2><p class="sub">What other countries and companies are offering or building with India: engines, weapons, research programmes, trade agreements and investment. Deals are as reported; many are not yet signed.</p>
 <div class="note"><b>Reading the status:</b> “Offered / proposed” means talks or an announced plan, not a signed contract. Check each card's note for the latest known stage.</div>
 ${chips("glob","f",[["all","All countries",L.length]].concat(Object.entries(cs).sort((a,b)=>b[1]-a[1]).map(([k,n])=>[k,k.replace(/ \(.*\)/,""),n])),f)}<div class="cards">${list.map(card).join("")}</div>`}
function secGsu(){
 const L=items.filter(i=>i.t.includes("gsu")),sx={},cs={};L.forEach(i=>{sx[sxOf(i)]=(sx[sxOf(i)]||0)+1;cs[i.st]=(cs[i.st]||0)+1});
 const a=ds.gsu.sx,b=ds.gsu.c,list=L.filter(i=>(a==="all"||sxOf(i)===a)&&(b==="all"||i.st===b)).sort((x,y)=>nm(x).localeCompare(nm(y)));
 const top=o=>Object.entries(o).sort((p,q)=>q[1]-p[1]);
 $("s-gsu").innerHTML=`<h2>Global startups</h2><p class="sub">Notable startups and private growth companies from other countries, by field. Where a company has an Indian office, partner or plant, the card says so. A company with no India link is still listed so you can see who is building the same technology elsewhere.</p>
 <div class="note"><b>Check before relying:</b> India links change quickly. Entries marked “check” were not confirmed in the sources I found. Funding amounts are left out on purpose.</div>
 ${chips("gsu","sx",[["all","All fields",L.length]].concat(top(sx).map(([k,n])=>[k,k,n])),a)}
 ${chips("gsu","c",[["all","All countries",L.length]].concat(top(cs).map(([k,n])=>[k,k,n])),b)}
 <div class="cards">${list.map(card).join("")||'<div class="note">Nothing in this view.</div>'}</div>`}
const SECS={gsu:secGsu,lab:secLab,glob:secGlob,tech:secTech,def:secDef,su:secSu,ev:secEv,pl:secPl};
function buildDash(){
 secOver();secSect();secDef();secSu();secGsu();secTech();secLab();secGlob();secEv();secPl();
 $("s-foot").textContent="Compiled from official releases (PIB, Ministry of Defence, DAC, ministries) and news reports up to mid-December 2026. Status labels, values and dates are as reported and change often; Acceptance of Necessity is not a signed contract. Startup and deal lists are selections, not complete records.";
 document.querySelectorAll("#dash .kpi b").forEach(b=>countUp(b,+b.dataset.n))}
$("dash").addEventListener("click",e=>{
 const g=e.target.closest("[data-go]");if(g){goMap(JSON.parse(g.dataset.go));return}
 const o=e.target.closest("[data-open]");if(o){goMap({id:o.dataset.open});return}
 const t=e.target.closest("[data-tab]");if(t){const[s,k,v]=t.dataset.tab.split(":");ds[s][k]=v;if(s==="def"&&k==="tab")ds.def.st="all";const y=$("dmain").scrollTop;SECS[s]();$("dmain").scrollTop=y;return}
 const a=e.target.closest(".dnav a[data-sec]");if(a)$(a.dataset.sec).scrollIntoView({behavior:"smooth",block:"start"})});
$("dmain").addEventListener("scroll",()=>{let cur="s-over";document.querySelectorAll("#dmain .ds").forEach(s=>{if(s.offsetTop-$("dmain").scrollTop<140)cur=s.id});document.querySelectorAll(".dnav a").forEach(a=>a.classList.toggle("on",a.dataset.sec===cur))});
$("vDash").onclick=()=>setView("dash");$("vMap").onclick=()=>setView("map");

const ASOF_PROMPT=()=>`Update my "India Builds: Infrastructure & Strategic Projects Atlas 2026" artifact (open it from my artifacts). Its data was last refreshed on ${ASOF}. Today is ${new Date().toDateString()}.

1. Web-search for everything that changed since ${ASOF}: new contracts, Defence Acquisition Council approvals, launches and slipped dates, cabinet approvals, new factories and fabs, new metro, rail, airport, port and city projects, startup milestones, and new next-gen tech programmes (6G, quantum, AI, space, nuclear, EV).
2. Edit the data in place: fix statuses (proposed, under construction, operational), details and facts; add new entries with latitude/longitude and the right sector; keep the same data format and keep every sector and tag.
3. Use hedged wording where sources are reports, and say clearly when something is only approved (AoN) and not yet a signed contract.
4. Update the "Data as of" date, republish to the SAME artifact as a new version, then list what changed with source links.`;
$("bUpd").onclick=()=>{$("asof").textContent=ASOF;$("cnt").textContent=items.length+" entries · "+Object.keys(CATS).length+" sectors";$("updTa").value=ASOF_PROMPT();$("updModal").classList.add("on")};
$("updCopy").onclick=()=>{const t=$("updTa");t.select();try{navigator.clipboard.writeText(t.value).then(()=>toast("Update prompt copied"),()=>{document.execCommand("copy");toast("Copied")})}catch(e){document.execCommand("copy");toast("Copied")}};
$("updClose").onclick=()=>$("updModal").classList.remove("on");$("updModal").onclick=e=>{if(e.target===$("updModal"))$("updModal").classList.remove("on")};

/* ===== v7: in-dashboard detail drawer (no jump to the map) ===== */
const dr=document.createElement("div");dr.id="drw";
dr.innerHTML='<div class="dbk"></div><aside class="dpn" role="dialog" aria-modal="true" aria-label="Details"><div class="dh"></div><div class="db"></div></aside>';
document.body.appendChild(dr);
let dst=[],dls={o:{},q:"",s:"all",title:""};
const SFULL={op:"Operational / delivered",part:"Partly operational",uc:"Under construction / contracted",prop:"Proposed / approved"};
const filt=o=>items.filter(i=>(!o.cats||!o.cats.length||o.cats.includes(i.c))&&(!o.kinds||!o.kinds.length||o.kinds.some(k=>i.t.includes(k)))&&(!o.st||o.st.includes(i.s))&&(o.state==null||i.si===o.state));
function drTitle(o){
 if(o.state!=null)return stNames[o.state];
 if(o.cats&&o.cats.length)return o.cats.map(c=>CATS[c][0]).join(" + ");
 if(o.kinds&&o.kinds.length)return o.kinds.map(k=>KIND[k]).join(" + ")+(o.kinds.includes("deal")?"s":"");
 if(o.st&&o.st.length)return o.st.length>1?"Operational and partly operational":SFULL[o.st[0]];
 return "All projects"}
function drShow(){dr.classList.add("on");document.documentElement.classList.add("nosc")}
function drClose(){dr.classList.remove("on");document.documentElement.classList.remove("nosc");dst=[]}
const ico=(sv)=>`<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${sv}</svg>`;
const I_X='<path d="M6 6l12 12M18 6L6 18"/>',I_BACK='<path d="M15 5l-7 7 7 7"/>',I_MAP='<path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2-6-2zM9 4v14M15 6v14"/>',I_COPY='<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 012-2h9"/>';
function openList(o){
 dst=[{t:"list"}];dls={o,q:"",s:"all",title:drTitle(o)};drList();drShow()}
function drList(){
 const base=filt(dls.o),sc={all:base.length};base.forEach(i=>sc[i.s]=(sc[i.s]||0)+1);
 const q=dls.q.toLowerCase(),list=base.filter(i=>(dls.s==="all"||i.s===dls.s)&&(!q||(i.n+" "+i.st+" "+i.d).toLowerCase().includes(q))).sort(byS);
 const canMap=base.some(i=>!i.nol);
 dr.querySelector(".dh").innerHTML=`<div class="dtt"><small>Browsing in the dashboard</small><h3>${esc(dls.title)}</h3></div>${canMap?`<button class="dbt p" data-dr="map" title="Show on the map">${ico(I_MAP)}<span>Show on map</span></button>`:""}<button class="dbt ic" data-dr="x" aria-label="Close">${ico(I_X)}</button>`;
 dr.querySelector(".db").innerHTML=`<input class="dsr" id="dq" placeholder="Search in ${base.length} entries" value="${esc(dls.q)}" autocomplete="off">
 <div class="chips">${[["all","All"],["op","Operational"],["part","Partly"],["uc","Building"],["prop","Proposed"]].filter(([k])=>k==="all"||sc[k]).map(([k,l])=>`<button class="ch ${dls.s===k?"on":""}" data-dr="s:${k}">${l}<b>${sc[k]||0}</b></button>`).join("")}</div>
 <div class="drl">${list.map(i=>`<button class="dri" data-dr="i:${i.id}" style="--c:${CATS[i.c][1]}">${icb(i.c)}<span><b>${esc(nm(i))}</b><small>${i.t.includes("gsu")?"Global · "+esc(sxOf(i)):CATS[i.c][0]} · ${esc(i.st)}</small></span>${pill(i.s,i.c,i)}</button>`).join("")||'<div class="note">Nothing matches.</div>'}</div>`;
 const inp=$("dq");inp.oninput=()=>{dls.q=inp.value;const p=inp.selectionStart;drList();const n=$("dq");n.focus();n.setSelectionRange(p,p)}}
function openItem(id,push=true){
 const it=byId[id];if(!it)return;
 if(push){if(!dr.classList.contains("on"))dst=[];dst.push({t:"item",id})}
 const c=CATS[it.c],tags=it.t.filter(k=>KIND[k]);
 const rel=items.filter(o=>o!==it&&o.c===it.c).sort((a,b)=>(b.st===it.st)-(a.st===it.st)||byS(a,b)).slice(0,6);
 const loc=it.nol?(it.st==="National"||/^National/.test(it.st)?"National programme":it.st):it.st;
 const meta=[["Sector",c[0]],["Where",loc],["Status",it.t.includes("gsu")?"Operating company":(it.c==="global"?GST:SFULL)[it.s]]].concat(tags.length?[["Type",tags.map(k=>KIND[k]).join(", ")]]:[]).concat(it.nol?[]:[["Coordinates",it.ll?it.ll[0].toFixed(3)+", "+it.ll[1].toFixed(3):"line route"]]);
 dr.querySelector(".dh").innerHTML=`${dst.length>1?`<button class="dbt ic" data-dr="back" aria-label="Back">${ico(I_BACK)}</button>`:""}<div class="dtt"><small>${esc(c[0])}</small></div>${it.nol?"":`<button class="dbt p" data-dr="map1:${id}" title="Show on the map">${ico(I_MAP)}<span>Show on map</span></button>`}<button class="dbt ic" data-dr="x" aria-label="Close">${ico(I_X)}</button>`;
 dr.querySelector(".db").innerHTML=`<div class="dhero" style="--c:${c[1]}">${icb(it.c,"big")}<div><h2>${esc(nm(it))}</h2><div class="dtg">${pill(it.s,it.c,it)}${tags.map(k=>`<span class="kt" style="--k:${KC[k]}">${KIND[k]}</span>`).join("")}</div></div></div>
 <p class="dds">${esc(it.d)}</p>
 ${it.f?`<div class="dfc"><h6>Key facts and status</h6><p>${esc(it.f)}</p></div>`:""}
 <div class="dmt">${meta.map(([k,v])=>`<div><small>${k}</small><b>${esc(v)}</b></div>`).join("")}</div>
 <div class="dac">${it.nol?`<span class="dnote">${it.t.includes("startup")?"Headquarters not confirmed in the sources, so there is no map marker.":"Not tied to one Indian site, so there is no map marker."}</span>`:`<button class="dbt p big" data-dr="map1:${id}">${ico(I_MAP)}<span>Show on the map</span></button>`}<button class="dbt" data-dr="copy:${id}">${ico(I_COPY)}<span>Copy summary</span></button></div>
 ${rel.length?`<h6 class="drh">More in ${esc(c[0])}</h6><div class="drl">${rel.map(i=>`<button class="dri" data-dr="i:${i.id}" style="--c:${CATS[i.c][1]}">${icb(i.c)}<span><b>${esc(nm(i))}</b><small>${esc(i.st)}</small></span>${pill(i.s,i.c,i)}</button>`).join("")}</div>`:""}`;
 dr.querySelector(".db").scrollTop=0;drShow()}
dr.addEventListener("click",e=>{
 if(e.target.classList.contains("dbk")){drClose();return}
 const b=e.target.closest("[data-dr]");if(!b)return;const v=b.dataset.dr;
 if(v==="x")drClose();
 else if(v==="back"){dst.pop();const p=dst[dst.length-1];if(p&&p.t==="item"){dst.pop();openItem(p.id)}else if(p){drList()}else drClose()}
 else if(v==="map"){const o=dls.o;drClose();goMap(o)}
 else if(v.startsWith("map1:")){const id=v.slice(5);drClose();goMap({id})}
 else if(v.startsWith("s:")){dls.s=v.slice(2);drList()}
 else if(v.startsWith("i:"))openItem(v.slice(2));
 else if(v.startsWith("copy:")){const it=byId[v.slice(5)],t=`${nm(it)} (${CATS[it.c][0]}, ${it.st})\n${it.d}\n${it.f||""}`;try{navigator.clipboard.writeText(t).then(()=>toast("Summary copied"),()=>toast("Copy not allowed here"))}catch(x){toast("Copy not allowed here")}}});
addEventListener("keydown",e=>{if(e.key==="Escape"&&dr.classList.contains("on")){e.stopPropagation();drClose()}},true);
/* dashboard clicks now open the drawer; only [data-map] jumps to the map */
$("dash").addEventListener("click",e=>{
 const m=e.target.closest("[data-map]");if(m){e.stopImmediatePropagation();goMap(JSON.parse(m.dataset.map));return}
 const g=e.target.closest("[data-go]");if(g){e.stopImmediatePropagation();openList(JSON.parse(g.dataset.go));return}
 const o=e.target.closest("[data-open]");if(o){e.stopImmediatePropagation();openItem(o.dataset.open)}},true);
