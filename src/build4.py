t=open('template3.html').read()
def R(a,b,cnt=1):
    global t
    assert t.count(a)>=1,("missing",a[:70])
    if cnt==1: assert t.count(a)==1,("multi",a[:70],t.count(a))
    t=t.replace(a,b)

R('matchMedia("(prefers-color-scheme:dark)").matches?"dark":"light"','matchMedia("(prefers-color-scheme:light)").matches?"light":"dark"')
R('width:372px;display:flex','width:400px;display:flex')
R('.hint{position:fixed;z-index:600;left:396px;','.hint{position:fixed;z-index:600;left:424px;')
R('.panel.hide~.hint{left:14px}','')
R('</style>',open('dash.css').read()+open('dash2.css').read()+open('dash3.css').read()+'</style>')
# top bar
R('<div class="glass tools">','<div class="glass vsw" role="tablist" aria-label="View"><button id="vDash" class="on" role="tab"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="9" rx="2"/><rect x="14" y="3" width="7" height="5" rx="2"/><rect x="14" y="12" width="7" height="9" rx="2"/><rect x="3" y="16" width="7" height="5" rx="2"/></svg><span>Dashboard</span></button><button id="vMap" role="tab"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/></svg><span>Map</span></button></div>\n  <div class="glass tools">')
for i in ['bLines','bDens','bPanel','bHome']:
    R('<button class="ib%s" id="%s"'%(' on' if i in('bLines','bDens') else '',i),'<button class="ib%s mo" id="%s"'%(' on' if i in('bLines','bDens') else '',i))
R('<body>','<body class="v-dash">')
# panel html
a=t.index('<aside class="glass panel"'); b=t.index('</aside>')+len('</aside>')
t=t[:a]+'''<aside class="glass panel" id="panel">
  <div class="handle" id="handle"><i></i></div>
  <div class="phead">
    <div class="prow"><select class="sel2" id="stSel" aria-label="Choose a state"></select><a id="clrArea">All India</a><a id="resetAll">Reset</a></div>
    <div class="pbox" id="pbox"></div>
    <div class="seg" id="seg"></div>
    <div class="kinds" id="kinds"></div>
  </div>
  <div class="pcols">
    <section class="pc pcS" id="colS">
      <div class="pch">Sectors <span id="selN" style="text-transform:none;letter-spacing:0"></span><span class="sp"></span><a id="noC">Clear</a><button class="btn" id="toList">List ›</button></div>
      <div class="pcs" id="groups"></div>
    </section>
    <section class="pc pcL" id="colL">
      <div class="bar" id="bar"></div>
      <div class="pcs" id="list"></div>
    </section>
  </div>
</aside>'''+t[b:]
R('<div class="hint">Tap sector cards to combine them · click a state or search a city to focus</div>','<div class="hint">Combine sectors and kinds · list sits beside the cards, hide it any time</div>')
R('<section class="glass card" id="card"',open('dash.html').read()+'\n<section class="glass card" id="card"')
R('<meta name="claude:search" content="Interactive atlas','<meta name="claude:search" content="Dashboard and interactive atlas')
# JS
R('["semi","ai","quantum","bio","digital","science"]','["semi","ai","quantum","bio","digital","science","tele","nextgen","robot","adv","cyber","geo","xr","health"]')
R('["city","tech","corr","tex","ev"]','["city","tech","corr","tex","ev","fin","logi"]')
R('["civic","tour"]','["civic","tour","skills"]')
R('["Society",','["Research & global",["lab","global"],"pill"],["Society",')
R('["energy","h2","nuc","mine","water"]','["energy","h2","nuc","mine","water","climate","agri"]')
R('science:["Big science","#a8a29e"],','science:["Big science","#a8a29e"],robot:["Robotics & automation","#0d9488"],lab:["Govt labs & research","#7c3aed"],global:["Global offers & co-development","#0ea5e9"],geo:["Geospatial & mapping","#0891b2"],xr:["AR/VR, gaming & media tech","#9333ea"],fin:["Fintech & digital finance","#ca8a04"],health:["Health-tech & medical devices","#e11d48"],logi:["Logistics & supply-chain tech","#ea580c"],skills:["People, skills & institutes","#4f46e5"],adv:["Advanced materials & manufacturing","#0369a1"],cyber:["Cybersecurity & trust tech","#475569"],climate:["Climate tech & storage","#0f766e"],agri:["Agri-tech & food","#15803d"],tele:["Telecom, 5G & 6G","#0ea5e9"],nextgen:["Next-gen & emerging tech","#e11d48"],')
R(' tour:\'<path d="M3 21h18', ' lab:\'<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3"/><path d="M8 15h8M12 12v.01"/>\',\n global:\'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>\',\n geo:\'<circle cx="12" cy="10" r="3"/><path d="M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11z"/>\',\n xr:\'<path d="M3 8h18v8a2 2 0 0 1-2 2h-4l-2-3h-2l-2 3H5a2 2 0 0 1-2-2zM7 12v.01M17 12v.01"/>\',\n fin:\'<circle cx="12" cy="12" r="9"/><path d="M15 9.5c-.5-1-1.600-1.500-3-1.500-1.700 0-3 .8-3 2s1.300 1.700 3 2 3 .8 3 2-1.300 2-3 2c-1.400 0-2.500-.5-3-1.500M12 6v2M12 16v2"/>\',\n health:\'<path d="M12 21s-8-5-8-11a4.500 4.500 0 0 1 8-2.800A4.500 4.500 0 0 1 20 10c0 6-8 11-8 11zM12 9v5M9.500 11.500h5"/>\',\n logi:\'<path d="M2 7h12v9H2zM14 10h4l3 3v3h-7M6 19a1.500 1.500 0 1 0 0-.01M17 19a1.500 1.500 0 1 0 0-.01"/>\',\n skills:\'<path d="M2 9l10-5 10 5-10 5zM6 11v5c0 1.500 3 3 6 3s6-1.500 6-3v-5M22 9v6"/>\',\n robot:\'<rect x="5" y="8" width="14" height="11" rx="3"/><path d="M12 8V4M9 13v.01M15 13v.01M9.5 16.5h5M3 13v3M21 13v3"/>\',\n agri:\'<path d="M12 21V9M12 9c0-3 2-5 5-5 0 3-2 5-5 5zM12 13c0-3-2-5-5-5 0 3 2 5 5 5zM8 21h8"/>\',\n cyber:\'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3M12 15v2"/>\',\n adv:\'<path d="M12 3l9 5-9 5-9-5zM3 12l9 5 9-5M3 16l9 5 9-5"/>\',\n climate:\'<path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"/><circle cx="12" cy="12" r="3.5"/>\',\n tele:\'<path d="M12 11v10M8 21h8M6 8a8 8 0 0 1 12 0M8.8 10.6a4.2 4.2 0 0 1 6.4 0"/><circle class="f" cx="12" cy="8.2" r="1.3"/>\',\n nextgen:\'<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M4 7.5L12 12l8-4.5M12 12v9"/>\',\n tour:\'<path d="M3 21h18')
R('const ST={','const ASOF="15 Dec 2026";\nconst ST={')
R('<button class="ib" id="bTheme"','<button class="ib upd" id="bUpd" title="Update data" aria-label="Update data"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 11a8 8 0 0 0-14.5-4M4 4v4h4M4 13a8 8 0 0 0 14.5 4M20 20v-4h-4"/></svg><i class="dot"></i></button>\n    <button class="ib" id="bTheme"')
R('<div class="toast" id="toast"></div>','<div class="toast" id="toast"></div>\n<div class="modal" id="updModal"><div class="glass box updbox"><h3>Update this atlas</h3><div class="meta"><span>Data as of <b id="asof"></b></span><span id="cnt"></span></div><p>This page is a saved snapshot and cannot reach the internet, so it cannot pull new data by itself. To refresh it, copy the prompt below into a Claude chat with web search on. Claude will research what changed, edit the entries and republish this atlas.</p><p style="margin-bottom:4px"><b>Most likely to have changed:</b></p><ul><li>Gaganyaan first flight date (reported slip to February 2027)</li><li>Rafale MRFA and Medium Transport Aircraft contracts and Cabinet approvals</li><li>P-75I submarines and other pending Navy deals</li><li>New Defence Acquisition Council approvals</li><li>Fab, metro, airport and port milestones</li></ul><textarea id="updTa" readonly aria-label="Update prompt"></textarea><div class="row"><button class="btn p" id="updCopy" style="margin-left:0">Copy update prompt</button><button class="btn" id="updClose">Close</button></div></div></div>')
R('const ST={op:"Operational",part:"Partly operational",uc:"Under construction",prop:"Approved / proposed"};',
'''const ST={op:"Operational / delivered",part:"Partly operational",uc:"Under construction / contracted",prop:"Proposed / approved (AoN)"};
const KIND={startup:"Startup",gsu:"Global startup",deal:"Deal",redev:"Redevelopment",army:"Army",navy:"Navy",iaf:"Air Force"};
const KC={startup:"#f59e0b",gsu:"#a78bfa",deal:"#ef4444",redev:"#14b8a6",army:"#65a30d",navy:"#2563eb",iaf:"#38bdf8"};
const KINDS=Object.keys(KIND);''')
R('ev:["EV, battery & solar mfg","#84cc16"]','ev:["Electric vehicles & batteries","#84cc16"]')
R('ll:[p[3],p[4]],st:p[5],d:p[6],f:p[7]}))','ll:p[3]==null?null:[p[3],p[4]],nol:p[3]==null,t:p[8]||[],st:p[5],d:p[6],f:p[7]}))')
R('f:l[6],line:true}','f:l[6],t:l[7]||[],line:true}')
R('it.si=/^(Offshore|Indian Ocean)/.test(it.st)?-1','it.si=it.nol||/^(Offshore|Indian Ocean)/.test(it.st)?-1')
R('if(!it.line){it.dist=km(p.ll,it.ll);return}','if(it.nol){it.dist=Infinity;return}\n if(!it.line){it.dist=km(p.ll,it.ll);return}')
R('const on={cats:new Set(),','const on={cats:new Set(),kinds:new Set(),')
R('const mobile=()=>innerWidth<=820;','const mobile=()=>innerWidth<=820;\nconst wide=()=>innerWidth>=1360;let listHidden=false,pv="sec";const panelW=()=>wide()&&!listHidden?620:400;')
R('{tl:[panelHidden()?20:392,70],br:[20,20]}','{tl:[panelHidden()?20:panelW()+24,70],br:[20,20]}')
R('((panelHidden()?0:380)-400)/2','((panelHidden()?0:panelW()+12)-396)/2')
R('function flyTo(it){\n const h=innerHeight;','function flyTo(it){\n if(it.nol)return;\n const h=innerHeight;')
R('(o.skipCat||!on.cats.size||on.cats.has(it.c))&&','(o.skipCat||!on.cats.size||on.cats.has(it.c))&&(o.skipKind||!on.kinds.size||it.t.some(x=>on.kinds.has(x)))&&')
R('items.forEach(it=>{\n if(it.line){','items.forEach(it=>{\n if(it.nol)return;\n if(it.line){')
R('}else pts.push(it.lyr)});','}else if(!it.nol)pts.push(it.lyr)});')
R('if(!it)return;it.line?','if(!it||it.nol)return;it.line?')
R('const near=items.filter(o=>o!==it&&!o.line).map(','const near=it.nol?[]:items.filter(o=>o!==it&&!o.line&&!o.nol).map(')
R('}else it.lyr.setIcon(iconFor(it,true));','}else if(it.lyr)it.lyr.setIcon(iconFor(it,true));')
R('<span class="tg">${esc(it.st)}</span></div>','<span class="tg">${esc(it.st)}</span>${it.t.filter(x=>KIND[x]).map(x=>`<span class="tg">${KIND[x]}</span>`).join("")}</div>')
R(' <p>${esc(it.d)}</p>\n',' <p>${esc(it.d)}</p>${it.nol?\'<p style="color:var(--mute);font-size:12px">${it.t.includes("startup")?"Headquarters not confirmed in the sources, so no map marker.":it.t.includes("gsu")||it.c==="global"?"Based abroad or not tied to one Indian site, so no map marker.":"National programme. It is not tied to one site, so it has no map marker."}</p>\':""}\n')
# render: bar + kinds + layout
a=t.index(' $("bar").innerHTML=`<span><b>'); b=t.index('\n',a)
t=t[:a]+''' $("bar").innerHTML=`<span><b>${vis.length}</b> of ${items.length} shown</span><span><button class="btn" id="toSec">← Sectors</button> <button class="btn" id="hideList">Hide list</button></span>`;
 const kc={};items.forEach(i=>{if(match(i,{skipKind:1}))i.t.forEach(k=>kc[k]=(kc[k]||0)+1)});
 $("kinds").innerHTML=KINDS.map(k=>`<button class="kd ${on.kinds.has(k)?"on":""}" data-k="${k}" style="--c:${KC[k]}"><i class="kdot"></i>${KIND[k]}<b>${kc[k]||0}</b></button>`).join("");'''+t[b:]
R(' order=L2.map(i=>i.id)}',' order=L2.map(i=>i.id);layout()}\nfunction layout(){const p=$("panel");p.classList.toggle("two",wide());p.classList.toggle("nolist",wide()&&listHidden);p.classList.toggle("pv-list",!wide()&&pv==="list");const tl=$("toList");tl.style.display=(wide()&&!listHidden)?"none":"";tl.textContent=wide()?"Show list ›":`View ${vis.length} results →`}\naddEventListener("resize",layout);')
R('$("bar").onclick=e=>{if(e.target.id==="jump")$("list").scrollIntoView({behavior:"smooth",block:"start"})};',
'''$("bar").onclick=e=>{const b=e.target.closest("button");if(!b)return;if(b.id==="toSec"){pv="sec"}else if(b.id==="hideList"){listHidden=true}layout()};
$("toList").onclick=()=>{if(wide())listHidden=false;else pv="list";layout()};
$("kinds").onclick=e=>{const b=e.target.closest(".kd");if(!b)return;const k=b.dataset.k;on.kinds.has(k)?on.kinds.delete(k):on.kinds.add(k);render()};''')
R('$("resetAll").onclick=()=>{on.cats=new Set();','$("resetAll").onclick=()=>{on.cats=new Set();on.kinds=new Set();')
R('const a=sugList[i];if(!a)return;','const a=sugList[i];if(!a)return;setView("map");')
R('else closeSug()}});','else{closeSug();if(view==="dash"&&$("q").value.trim())setView("map")}}});')
R('!inq&&sel&&','!inq&&view==="map"&&sel&&',2)
R('setTheme(theme);render();\n{const id=location.hash.slice(1);if(byId[id])setTimeout(()=>select(id),350)}',
  open('dash.js').read()+'\nsetTheme(theme);render();buildDash();\n{const id=location.hash.slice(1);if(byId[id]){setView("map");setTimeout(()=>select(id),350)}}')
R(',oct:\'<polygon',',pill:\'<rect x="1.5" y="6" width="31" height="22" rx="11"/>\',oct:\'<polygon')
R('function pick(i){const a=sugList[i];if(!a)return;setView("map");','function pick(i){const a=sugList[i];if(!a)return;if(view==="dash"&&a.k!=="place"){$("q").value="";on.q="";closeSug();$("q").blur();if(a.k==="state")openList({state:a.i});else if(a.k==="sector")openList({cats:[a.key]});else openItem(a.id);return}setView("map");')
open('template4.html','w').write(t)
d="\n".join(open(f).read() for f in ['data.js','data2.js','data3.js','data4.js','data5.js','data6.js','data7.js','data8.js','data9.js','data10.js'])
t=t.replace('/*GEO*/',open('india.json').read()).replace('/*DATA*/',d)
open('India-Projects-Map.html','w').write(t)
print("ok",len(t))
