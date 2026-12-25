"use strict";
/* תוכנת טפסי כיבוי אש — גרסת הדגמה ציבורית. נתונים פיקטיביים, הכול בדפדפן. */
const $=s=>document.querySelector(s);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

/* ---------- bidi: סדר חזותי לטקסט עברי מעורב ---------- */
function visualOrder(text){
  const s=String(text??"");
  const cls=[...s].map(ch=>{
    const c=ch.codePointAt(0);
    if(c>=0x590&&c<=0x5ff)return"R";
    if(/[A-Za-z]/.test(ch))return"L";
    if(/[0-9]/.test(ch))return"EN";
    return"N";
  });
  const res=cls.slice();
  for(let i=0;i<s.length;i++){
    if(cls[i]!=="N")continue;
    let p=null,n=null;
    for(let j=i-1;j>=0;j--)if(cls[j]!=="N"){p=cls[j];break}
    for(let j=i+1;j<s.length;j++)if(cls[j]!=="N"){n=cls[j];break}
    if(p&&n){
      if(p===n)res[i]=p;
      else if((p==="L"&&n==="EN")||(p==="EN"&&n==="L"))res[i]="L";
      else res[i]="R";
    }else res[i]="R";
  }
  const runs=[];
  [...s].forEach((ch,i)=>{
    const t=res[i]==="EN"?"L":res[i];
    if(runs.length&&runs[runs.length-1].t===t)runs[runs.length-1].s+=ch;
    else runs.push({t,s:ch});
  });
  return runs.reverse().map(r=>r.t==="R"?[...r.s].reverse().join(""):r.s).join("");
}

/* ---------- נתוני הדגמה ---------- */
function baseJob(o){
  return Object.assign({
    id:"j"+Math.random().toString(36).slice(2,9),status:"draft",
    property:{file_no:"",asset_name:"",asset_nature:"",company_id:"",city:"",street:"",house_no:"",zip:"",po_box:""},
    contact:{name:"",role:"",mobile:"",email:""},
    maintenance:{company_name:"חברת תחזוקה לדוגמה בעמ",company_address:"רחוב הדוגמה 1 חולון",technician_name:"טכנאי לדוגמה",cert_no:"12345",cert_expiry:"31/12/2027"},
    inspection:{date:"",next_date:"",holder_name:"",asset_address:""},
    form4:{risk_level:"I",dialer_I:"owner_only",
      section3:{option:"A",cert_no:"LAB-100",lab_name:"מעבדה לדוגמה",lab_date:"10/01/2025",building_changes:"none",owner_name:"",owner_date:""},
      panel:{type:"addressable",model:"",manufacturer:""},
      detectors:[{model:"DET-100",manufacturer:"יצרן לדוגמה"},{model:"DET-200",manufacturer:"יצרן לדוגמה"}],
      dialer_phones:"050-0000001",install_date:"",
      twelve_years:{passed:true,lab_date:"10/01/2025"},
      conclusion:"ok",defects:[]},
    form5:{declarant_name:"טכנאי לדוגמה",declarant_id:"",system_type:"aerosol",other_text:"",
      valid:true,reason_not_valid:"",
      panels:[
        {number:"1",location:"לוח ראשי",amps:"250",extinguishing:"יש",ext_type:"אירוסול",gas_weight:"",status:"תקין"},
        {number:"2",location:"קומה 1",amps:"100",extinguishing:"יש",ext_type:"אירוסול",gas_weight:"",status:"תקין"},
        {number:"3",location:"קומה 2",amps:"100",extinguishing:"יש",ext_type:"אירוסול",gas_weight:"",status:"תקין"}]},
    graphics:{tech_sig:"",owner_sig:"",stamp:true}
  },o);
}
function seedJobs(){
  const a=baseJob({form:"4",employee:"1001"});
  Object.assign(a.property,{file_no:"100000001",asset_name:"מרכז קניות הדוגמה בעמ",asset_nature:"מרכז קניות",company_id:"510000001",city:"ראשון לציון",street:"רחוב ההמחשה",house_no:"10",zip:"7500001",po_box:"1001"});
  Object.assign(a.contact,{name:"דנה לדוגמה",role:"מנהלת תפעול",mobile:"050-0000001",email:"dana@example.co.il"});
  Object.assign(a.inspection,{date:"28/12/2026",next_date:"28/12/2027",holder_name:"מרכז קניות הדוגמה בעמ",asset_address:"רחוב ההמחשה 10 ראשון לציון"});
  a.form4.panel={type:"addressable",model:"DEMO-PANEL-100",manufacturer:"יצרן לדוגמה"};
  a.form4.install_date="15/03/2018";a.form4.section3.owner_name="דנה לדוגמה";a.form4.section3.owner_date="28/12/2026";
  const b=baseJob({form:"4",employee:"1002"});
  Object.assign(b.property,{file_no:"100000002",asset_name:"מלון נופש לדוגמה בעמ",asset_nature:"בית מלון",company_id:"510000002",city:"אילת",street:"שדרות ההמחשה",house_no:"25",zip:"8800002",po_box:"2002"});
  Object.assign(b.contact,{name:"יוסי לדוגמה",role:"מנהל אחזקה",mobile:"050-0000002",email:"yossi@example.co.il"});
  Object.assign(b.inspection,{date:"29/12/2026",next_date:"29/12/2027",holder_name:"מלון נופש לדוגמה בעמ",asset_address:"שדרות ההמחשה 25 אילת"});
  b.form4.panel={type:"addressable",model:"DEMO-PANEL-300",manufacturer:"יצרן לדוגמה"};
  b.form4.install_date="20/05/2019";b.form4.section3.owner_name="יוסי לדוגמה";b.form4.section3.owner_date="29/12/2026";
  b.form4.dialer_phones="050-0000002";
  b.form5.declarant_id="000000002";
  const c=baseJob({form:"4",employee:"1001"});
  Object.assign(c.property,{file_no:"100000003",asset_name:"אלפא לוגיסטיקה לדוגמה בעמ",asset_nature:"מחסן לוגיסטי",company_id:"510000003",city:"חולון",street:"רחוב התעשייה לדוגמה",house_no:"7",zip:"5800003",po_box:"3003"});
  Object.assign(c.contact,{name:"מיכל לדוגמה",role:"ממונת בטיחות",mobile:"050-0000003",email:"michal@example.co.il"});
  Object.assign(c.inspection,{date:"30/12/2026",next_date:"30/12/2027",holder_name:"אלפא לוגיסטיקה לדוגמה בעמ",asset_address:"רחוב התעשייה לדוגמה 7 חולון"});
  c.form4.panel={type:"analog",model:"DEMO-PANEL-200",manufacturer:"יצרן לדוגמה"};
  c.form4.install_date="01/06/2020";c.form4.section3.owner_name="מיכל לדוגמה";c.form4.section3.owner_date="30/12/2026";
  c.form4.dialer_phones="050-0000003";
  return[a,b,c];
}

/* ---------- מצב ---------- */
const LS="fireFormsDemoV3";
let jobs;
try{jobs=JSON.parse(localStorage.getItem(LS))||seedJobs()}catch(e){jobs=seedJobs()}
let session=null; /* {role:'tech',employee} | {role:'office'} */
let currentId=null;
function save(){try{localStorage.setItem(LS,JSON.stringify(jobs))}catch(e){}}
save();
const jobById=id=>jobs.find(j=>j.id===id);
const linkedForm5=parentId=>jobs.find(j=>j.parentId===parentId&&j.form==="5");
function createForm5(parent){
  const existing=linkedForm5(parent.id);
  if(existing)return existing;
  const j=baseJob({form:"5",employee:parent.employee,parentId:parent.id});
  j.property=JSON.parse(JSON.stringify(parent.property));
  j.contact=JSON.parse(JSON.stringify(parent.contact));
  j.maintenance=JSON.parse(JSON.stringify(parent.maintenance));
  j.inspection=JSON.parse(JSON.stringify(parent.inspection));
  j.form5.declarant_name=parent.maintenance.technician_name;
  j.form5.declarant_id=parent.form5?.declarant_id||"";
  j.graphics={tech_sig:parent.graphics?.tech_sig||"",owner_sig:"",stamp:parent.graphics?.stamp!==false};
  const idx=jobs.findIndex(x=>x.id===parent.id);
  jobs.splice(idx+1,0,j);
  save();
  return j;
}
const STATUS={draft:"טיוטה",pending5:"ממתין להשלמת טופס 5 לפני שליחה למשרד",office:"נשלח למייל המשרד — ממתין לאישור ולשמירה בפריוריטי",approved:"אושר ונשלח ללקוח"};

/* מייל הלקוח כפי שיופיע במייל שהמשרד מקבל — לשליחה מהירה ללקוח */
function customerMailLine(j){
  const email=(j.contact.email||"").trim();
  const who=[j.contact.name,j.contact.mobile].filter(Boolean).join(" · ");
  if(!email)return `<div class="hint" style="margin:10px auto;max-width:520px;text-align:center">
    <b>מייל לקוח: חסר בקריאה</b>${who?`<br><span class="small">${esc(who)}</span>`:""}</div>`;
  return `<div class="hint" style="margin:10px auto;max-width:520px;text-align:center">
    <b>מייל הלקוח לשליחה מהירה:</b>
    <a href="mailto:${esc(email)}" style="font-weight:700">${esc(email)}</a>
    ${who?`<br><span class="small">${esc(who)}</span>`:""}</div>`;
}

function toast(msg,err){
  const t=$("#toast");t.innerHTML=`<div class="toast${err?" err":""}">${esc(msg)}</div>`;
  setTimeout(()=>t.innerHTML="",3400);
}

/* ---------- מסך כניסה ---------- */
function renderLogin(){
  currentId=null;$("#bottom").innerHTML="";
  $("#app").innerHTML=`
  <h1>טפסי כיבוי אש לטכנאי</h1>
  <p class="sub">קריאות ממולאות מהביקורת הקודמת. הטכנאי מאמת, רושם תקין או ליקויים, חותם — והמשרד מאשר ושולח ללקוח את הטופס הרשמי המלא.</p>
  <div class="card">
    <h2 class="sec">כניסת טכנאי</h2>
    <label>מספר עובד</label>
    <input id="emp" inputmode="numeric" placeholder="לדוגמה 1001" autocomplete="off">
    <p class="small">להדגמה: עובד <b>1001</b> רואה 2 קריאות, עובד <b>1002</b> רואה קריאה אחת.</p>
    <button class="btn block" id="enterTech">כניסה וצפייה בקריאות שלי</button>
  </div>
  <div class="card">
    <h2 class="sec">כניסת משרד</h2>
    <p class="small">המשרד רואה את כל הקריאות, מאשר ושולח ללקוח.</p>
    <button class="btn sec block" id="enterOffice">כניסה כמשרד</button>
  </div>
  <p class="small" style="text-align:center"><button class="linkbtn" id="resetDemo">איפוס נתוני ההדגמה</button></p>`;
  $("#enterTech").onclick=()=>{
    const v=$("#emp").value.trim();
    if(!v){toast("יש להזין מספר עובד",true);return}
    session={role:"tech",employee:v};renderList();
  };
  $("#emp").addEventListener("keydown",e=>{if(e.key==="Enter")$("#enterTech").click()});
  $("#enterOffice").onclick=()=>{session={role:"office"};renderList()};
  $("#resetDemo").onclick=()=>{jobs=seedJobs();save();toast("נתוני ההדגמה אופסו")};
}

/* ---------- רשימת קריאות ---------- */
function visibleJobs(){
  /* לטכנאי מוצג תמיד רק טופס 4; טופס 5 נוצר רק בסיום, לבחירתו. משרד רואה את שני הטפסים. */
  return session.role==="office"?jobs:jobs.filter(j=>j.form==="4"&&String(j.employee)===String(session.employee));
}
function renderList(){
  currentId=null;$("#bottom").innerHTML="";
  const list=visibleJobs();
  const who=session.role==="office"?"משרד — כל הקריאות":`טכנאי מספר עובד ${esc(session.employee)}`;
  $("#app").innerHTML=`
  <div class="rowflex"><h1 style="margin:0">הקריאות שלי</h1><span class="spacer"></span>
  <button class="linkbtn" id="logout">החלפת משתמש</button></div>
  <p class="sub">${who} · ${list.length} קריאות</p>
  ${list.length?list.map(j=>`
    <div class="card job" data-open="${j.id}">
      <h3>${esc(j.property.asset_name)}</h3>
      <div class="meta">${esc(j.property.asset_nature)} · ${esc(j.inspection.asset_address)}<br>
      תאריך בדיקה: ${esc(j.inspection.date)} · טכנאי: ${esc(j.maintenance.technician_name)} (עובד ${esc(j.employee)})</div>
      ${session.role==="office"?customerMailLine(j):""}
      <div style="margin-top:8px"><span class="tag form">טופס ${j.form}</span>
      <span class="tag ${j.status}">${STATUS[j.status]}</span>
      ${j.parentId?`<span class="tag">מקושר לטופס 4 של אותו לקוח</span>`:""}
      ${j.form==="4"&&linkedForm5(j.id)?`<span class="tag office">טופס 5: ${STATUS[linkedForm5(j.id).status]}</span>`:""}</div>
      ${session.role!=="office"&&j.form==="4"&&linkedForm5(j.id)&&["draft","pending5"].includes(linkedForm5(j.id).status)
        ?`<button class="btn sec block" data-open5="${linkedForm5(j.id).id}">המשך מילוי טופס 5</button>`:""}
    </div>`).join(""):`<div class="card"><p>אין קריאות למספר העובד הזה.</p></div>`}
  <div class="card">
    <h2 class="sec">ייבוא מפריוריטי</h2>
    <p class="small">בחירת קובץ Excel/CSV שיוצא מפריוריטי מייבאת מיד קריאה ממולאת.</p>
    <label class="btn sec block" style="cursor:pointer">ייבוא Excel/CSV מפריוריטי
      <input type="file" id="csvFile" accept=".csv,.txt" hidden></label>
  </div>`;
  $("#logout").onclick=()=>{session=null;renderLogin()};
  document.querySelectorAll("[data-open]").forEach(el=>el.onclick=e=>{
    if(e.target.closest("[data-open5]"))return;
    renderEditor(el.dataset.open);
  });
  document.querySelectorAll("[data-open5]").forEach(el=>el.onclick=e=>{
    e.stopPropagation();renderEditor(el.dataset.open5);
  });
  $("#csvFile").onchange=e=>{if(e.target.files[0])importCsv(e.target.files[0])};
}

/* ---------- עורך קריאה ---------- */
function field(label,path,val,type){
  return `<div><label>${label}</label><input data-bind="${path}" value="${esc(val)}" ${type?`inputmode="${type}"`:""}></div>`;
}
function radios(name,path,val,opts){
  return `<div class="radio-row">${opts.map(([v,t])=>
    `<label><input type="radio" name="${name}" data-bind="${path}" value="${v}" ${String(val)===String(v)?"checked":""}><span>${t}</span></label>`).join("")}</div>`;
}
function getPath(o,p){return p.split(".").reduce((a,k)=>a?.[k],o)}
function setPath(o,p,v){const ks=p.split(".");let a=o;for(const k of ks.slice(0,-1))a=a[k];a[ks.at(-1)]=v}

function renderEditor(id){
  currentId=id;
  const j=jobById(id),office=session.role==="office";
  const f4=j.form==="4";
  const sections=[["sec-prop","פרטי נכס"],["sec-contact","איש קשר"],["sec-insp","פרטי בדיקה"],
    ...(f4?[["sec-panel","רכזת וגלאים"],["sec-concl","מסקנה וליקויים"]]:[["sec-panels","לוחות חשמל"],["sec-concl","תקינות"]]),
    ["sec-sign","חתימות וחותמת"]];
  $("#app").innerHTML=`
  <div class="topbar" id="topbar">
    <div class="rowflex"><button class="linkbtn" id="back">› חזרה לקריאות</button><span class="spacer"></span>
    <span class="tag form">טופס ${j.form}</span><span class="tag ${j.status}">${STATUS[j.status]}</span></div>
    <h1 style="margin:2px 0">${esc(j.property.asset_name)}</h1>
    <p class="sub" style="margin:0">${j.form==="5"
      ?"טופס 5 לאותו לקוח — פרטי הלקוח הועתקו מטופס 4. מלא לוחות, תקינות וחתימה."
      :"הפרטים מולאו מהביקורת הקודמת — אמת, תקן רק מה שהשתנה, ורשום תקין או ליקויים."}</p>
    ${office?customerMailLine(j):""}
    <div class="chips">${sections.map(([sid,t])=>`<button class="chip" data-scroll="${sid}">${t}</button>`).join("")}</div>
  </div>

  <div class="card" id="sec-prop"><h2 class="sec">פרטי נכס</h2><div class="grid">
    ${field("שם הנכס","property.asset_name",j.property.asset_name)}
    ${field("מהות הנכס","property.asset_nature",j.property.asset_nature)}
    ${field("מספר תיק ברשות הכבאות","property.file_no",j.property.file_no,"numeric")}
    ${field("ח״פ / ע״מ","property.company_id",j.property.company_id,"numeric")}
    ${field("יישוב","property.city",j.property.city)}
    ${field("רחוב","property.street",j.property.street)}
    ${field("מספר בית","property.house_no",j.property.house_no)}
    ${field("מיקוד","property.zip",j.property.zip,"numeric")}
    ${field("תא דואר","property.po_box",j.property.po_box,"numeric")}
  </div></div>

  <div class="card" id="sec-contact"><h2 class="sec">איש קשר</h2><div class="grid">
    ${field("שם","contact.name",j.contact.name)}
    ${field("תפקיד","contact.role",j.contact.role)}
    ${field("נייד","contact.mobile",j.contact.mobile,"tel")}
    ${field("מייל","contact.email",j.contact.email,"email")}
  </div></div>

  <div class="card" id="sec-insp"><h2 class="sec">פרטי בדיקה וחברה</h2><div class="grid">
    ${field("תאריך בדיקה","inspection.date",j.inspection.date)}
    ${field("תאריך תחזוקה הבא","inspection.next_date",j.inspection.next_date)}
    ${field("מחזיק הנכס","inspection.holder_name",j.inspection.holder_name)}
    ${field("כתובת הנכס","inspection.asset_address",j.inspection.asset_address)}
    ${field("חברת תחזוקה","maintenance.company_name",j.maintenance.company_name)}
    ${field("כתובת החברה","maintenance.company_address",j.maintenance.company_address)}
    ${field("שם הטכנאי","maintenance.technician_name",j.maintenance.technician_name)}
    ${field("מספר עובד","employee",j.employee,"numeric")}
    ${field("מספר אישור תו תקן","maintenance.cert_no",j.maintenance.cert_no)}
    ${field("תוקף תו תקן","maintenance.cert_expiry",j.maintenance.cert_expiry)}
  </div></div>

  ${f4?`
  <div class="card" id="sec-panel"><h2 class="sec">רכזת, חייגן וגלאים</h2>
    <label>רמת סיכון</label>${radios("risk","form4.risk_level",j.form4.risk_level,[["I","רמה I"],["II","רמה II"]])}
    <div class="grid">
    ${field("דגם רכזת","form4.panel.model",j.form4.panel.model)}
    ${field("תוצרת רכזת","form4.panel.manufacturer",j.form4.panel.manufacturer)}
    ${field("טלפונים בחייגן האוטומטי","form4.dialer_phones",j.form4.dialer_phones,"tel")}
    ${field("מועד התקנת המערכת","form4.install_date",j.form4.install_date)}
    </div>
    <label>גלאים (דגם / תוצרת)</label>
    ${j.form4.detectors.map((d,i)=>`<div class="grid">
      ${field("דגם גלאי "+(i+1),`form4.detectors.${i}.model`,d.model)}
      ${field("תוצרת",`form4.detectors.${i}.manufacturer`,d.manufacturer)}</div>`).join("")}
  </div>
  <div class="card" id="sec-concl"><h2 class="sec">מסקנה וליקויים</h2>
    <label>המערכת תקינה?</label>
    ${radios("concl","form4.conclusion",j.form4.conclusion,[["ok","תקינה"],["not_ok","לא תקינה — יש ליקויים"]])}
    <label>ליקויים (שורה לכל ליקוי, עד 4)</label>
    <textarea id="defects" placeholder="לדוגמה: גלאי במחסן דורש החלפה">${esc((j.form4.defects||[]).join("\n"))}</textarea>
  </div>`:`
  <div class="card" id="sec-panels"><h2 class="sec">לוחות חשמל</h2>
    <div style="overflow-x:auto"><table class="panels"><tr>
      <th>מס׳</th><th>מיקום</th><th>אמפר</th><th>כיבוי</th><th>סוג</th><th>משקל גז</th><th>מצב</th></tr>
    ${j.form5.panels.map((p,i)=>`<tr>
      <td><input data-bind="form5.panels.${i}.number" value="${esc(p.number)}"></td>
      <td><input data-bind="form5.panels.${i}.location" value="${esc(p.location)}"></td>
      <td><input data-bind="form5.panels.${i}.amps" value="${esc(p.amps)}"></td>
      <td><input data-bind="form5.panels.${i}.extinguishing" value="${esc(p.extinguishing)}"></td>
      <td><input data-bind="form5.panels.${i}.ext_type" value="${esc(p.ext_type)}"></td>
      <td><input data-bind="form5.panels.${i}.gas_weight" value="${esc(p.gas_weight)}"></td>
      <td><select data-bind="form5.panels.${i}.status">
        <option ${p.status==="תקין"?"selected":""}>תקין</option>
        <option ${p.status==="לא תקין"?"selected":""}>לא תקין</option></select></td></tr>`).join("")}
    </table></div>
  </div>
  <div class="card" id="sec-concl"><h2 class="sec">תקינות המערכת</h2>
    <label>סוג מערכת כיבוי</label>
    ${radios("sys","form5.system_type",j.form5.system_type,[["aerosol","אירוסול"],["gas","גז"],["other","אחר"]])}
    <label>המערכת תקינה?</label>
    ${radios("valid","form5.valid",j.form5.valid,[["true","תקינה"],["false","לא תקינה"]])}
    ${field("סיבה אם לא תקינה","form5.reason_not_valid",j.form5.reason_not_valid)}
    <div class="grid">
    ${field("שם המצהיר (טכנאי)","form5.declarant_name",j.form5.declarant_name)}
    ${field("ת״ז מצהיר","form5.declarant_id",j.form5.declarant_id,"numeric")}
    </div>
  </div>`}

  <div class="card" id="sec-sign"><h2 class="sec">חתימות וחותמת</h2>
    <label>חתימת טכנאי (חתום באצבע או בעכבר)</label>
    <canvas class="sig" id="sigTech" width="700" height="300"></canvas>
    <div class="sigrow"><span class="small">חתימה גרפית להדגמה</span>
    <button class="linkbtn" data-clear="tech_sig">נקה חתימה</button></div>
    ${f4?`<label style="margin-top:16px">חתימת בעל הנכס</label>
    <canvas class="sig" id="sigOwner" width="700" height="300"></canvas>
    <div class="sigrow"><span class="small">חתימה גרפית להדגמה</span>
    <button class="linkbtn" data-clear="owner_sig">נקה חתימה</button></div>`:""}
    <label style="margin-top:16px"><input type="checkbox" id="stampChk" style="width:auto" ${j.graphics.stamp?"checked":""}>
    הוסף חותמת חברה (חותמת הדגמה)</label>
  </div>`;

  $("#bottom").innerHTML=`<div class="bottombar">
    <button class="btn" id="btnPdf">הפק PDF מלא</button>
    ${office
      ?(j.status==="pending5"
        ?`<button class="btn ok" disabled>ממתין להשלמת טופס 5</button>`
        :`<button class="btn ok" id="btnApprove">אשר ושלח ללקוח</button>`)
      :`<button class="btn ok" id="btnSend">סיום ושליחה למשרד</button>`}
    <button class="btn sec" id="btnSave">שמור טיוטה</button>
  </div>`;

  document.querySelectorAll("[data-bind]").forEach(el=>{
    el.addEventListener("input",()=>{
      let v=el.value;
      if(el.dataset.bind==="form5.valid")v=(v==="true");
      setPath(j,el.dataset.bind,v);save();
    });
  });
  const def=$("#defects");
  if(def)def.addEventListener("input",()=>{
    j.form4.defects=def.value.split("\n").map(s=>s.trim()).filter(Boolean).slice(0,4);
    if(j.form4.defects.length&&j.form4.conclusion==="ok"){/* לא משנים מסקנה אוטומטית */}
    save();
  });
  $("#stampChk").onchange=e=>{j.graphics.stamp=e.target.checked;save()};
  initSig($("#sigTech"),j,"tech_sig");
  if(f4)initSig($("#sigOwner"),j,"owner_sig");
  document.querySelectorAll("[data-clear]").forEach(b=>b.onclick=()=>{
    j.graphics[b.dataset.clear]="";save();renderEditor(id);
  });
  document.querySelectorAll("[data-scroll]").forEach(b=>b.onclick=()=>{
    document.getElementById(b.dataset.scroll)?.scrollIntoView({behavior:"smooth",block:"start"});
  });
  $("#back").onclick=renderList;
  $("#btnSave").onclick=()=>{save();toast("הטיוטה נשמרה")};
  $("#btnPdf").onclick=async()=>{try{await openPdf(j)}catch(e){toast("הפקת ה-PDF נכשלה: "+e.message,true)}};
  const send=$("#btnSend");
  if(send)send.onclick=()=>{
    if(j.form==="4"){
      const child=linkedForm5(j.id);
      if(child&&!["office","approved"].includes(child.status)){
        /* טופס 5 נוצר וטרם הושלם — שום דבר לא נשלח עדיין */
        j.status="pending5";child.status="pending5";save();
        renderPending5(j);return;
      }
      if(child){renderSent(j);return} /* שני הטפסים כבר נשלחו יחד */
      renderAskForm5(j);return; /* קודם שואלים על טופס 5, רק אז שולחים */
    }
    /* סיום טופס 5: שני הטפסים נשלחים יחד למייל המשרד, לא בנפרד */
    const parent=j.parentId?jobById(j.parentId):null;
    const at=new Date().toISOString();
    (parent?[parent,j]:[j]).forEach(x=>{
      x.status="office";
      x.sent_to_office={email:"queued",priority:"pending",together:!!parent,at};
    });
    save();
    renderSent(j);
  };
  const appr=$("#btnApprove");
  if(appr)appr.onclick=async()=>{
    const pair=j.form==="4"&&linkedForm5(j.id)?[j,linkedForm5(j.id)]
      :j.parentId&&jobById(j.parentId)?[jobById(j.parentId),j]:[j];
    pair.forEach(x=>x.status="approved");save();
    toast("הטופס אושר ונשלח ללקוח (הדגמה)");
    try{await openPdf(j)}catch(e){}
    renderList();
  };
  window.scrollTo(0,0);
  initHideOnScroll();
}

/* ---------- סיום טופס 4: שואלים על טופס 5 לפני כל שליחה ---------- */
function renderAskForm5(j){
  currentId=null;$("#bottom").innerHTML="";window.onscroll=null;
  $("#app").innerHTML=`
  <div class="card" style="text-align:center;padding:28px 18px">
    <div style="font-size:52px;line-height:1">✓</div>
    <h1 style="margin:12px 0 8px">טופס 4 הושלם</h1>
    <p class="sub" style="margin:0 auto 14px;max-width:520px">
      טופס 4 של <b>${esc(j.property.asset_name||"הקריאה")}</b> טרם נשלח למשרד.
    </p>
    <div class="hint" style="text-align:center;margin:0 auto 14px;max-width:520px">
      <b style="font-size:17px">האם להמשיך וליצור גם טופס 5 לאותו לקוח?</b>
      <p class="small" style="margin:6px 0 0">טופס 5 ייפתח עם אותם פרטי לקוח, נכס, איש קשר וטכנאי.
      בסיום מילוי שני הטפסים הם יישלחו יחד למייל המשרד.</p>
    </div>
    <button class="btn ok block" id="askForm5Yes">כן — צור טופס 5</button>
    <button class="btn sec block" id="askForm5No" style="margin-top:10px">לא — שלח את טופס 4 למשרד</button>
  </div>`;
  $("#askForm5Yes").onclick=()=>{
    const f5=createForm5(j);
    j.status="pending5";f5.status="pending5";save();
    renderEditor(f5.id);
  };
  $("#askForm5No").onclick=()=>{
    j.status="office";
    j.sent_to_office={email:"queued",priority:"pending",together:false,at:new Date().toISOString()};
    save();
    renderSent(j);
  };
  window.scrollTo(0,0);
}

/* ---------- טופס 5 נוצר וטרם הושלם: עדיין לא נשלח כלום ---------- */
function renderPending5(j){
  currentId=null;$("#bottom").innerHTML="";window.onscroll=null;
  const child=linkedForm5(j.id);
  $("#app").innerHTML=`
  <div class="card" style="text-align:center;padding:28px 18px">
    <div style="font-size:52px;line-height:1">⏳</div>
    <h1 style="margin:12px 0 8px">ממתין להשלמת טופס 5 לפני שליחה למשרד</h1>
    <p class="sub" style="margin:0 auto 14px;max-width:520px">
      טופס 4 של <b>${esc(j.property.asset_name||"הקריאה")}</b> טרם נשלח.
      שני הטפסים יישלחו יחד למייל המשרד בסיום מילוי טופס 5.
    </p>
    <button class="btn ok block" id="pendingForm5Continue">המשך מילוי טופס 5</button>
    <button class="btn sec block" id="pendingBack" style="margin-top:10px">חזרה לקריאות שלי</button>
  </div>`;
  $("#pendingForm5Continue").onclick=()=>renderEditor(child.id);
  $("#pendingBack").onclick=renderList;
  window.scrollTo(0,0);
}

/* ---------- אישור שליחה למשרד ---------- */
function renderSent(j){
  currentId=null;$("#bottom").innerHTML="";window.onscroll=null;
  const parent=j.form==="5"&&j.parentId?jobById(j.parentId):null;
  const child=j.form==="4"?linkedForm5(j.id):null;
  const both=!!(parent||(child&&["office","approved"].includes(child.status)));
  const form4=parent||j, form5=parent?j:child;
  $("#app").innerHTML=`
  <div class="card" style="text-align:center;padding:28px 18px">
    <div style="font-size:52px;line-height:1">✓</div>
    <h1 style="margin:12px 0 8px">${both?"שני הטפסים נשלחו יחד למייל המשרד":"טופס 4 נשלח למייל המשרד"}</h1>
    <p class="sub" style="margin:0 auto 14px;max-width:520px">
      ${both
        ?`טופס 4 וטופס 5 המלאים של <b>${esc(j.property.asset_name||"הקריאה")}</b> נשלחו יחד למייל המשרד וממתינים לאישור.`
        :`טופס 4 המלא של <b>${esc(j.property.asset_name||"הקריאה")}</b> נשלח למייל המשרד וממתין לאישור.`}
      לאחר אישור המשרד ${both?"הקבצים יישמרו":"הקובץ יישמר"} בפריוריטי, בקריאה המתאימה.
    </p>
    <p class="small" style="max-width:520px;margin:0 auto 18px">
      שים לב: זו הדגמה — לא נשלח מייל אמיתי, והשמירה בפריוריטי תופעל בעתיד,
      לאחר חיבור ה-API לפריוריטי ואישור המשרד.
    </p>
    ${customerMailLine(j)}
    <button class="btn ok block" id="sentBack">חזרה לקריאות שלי</button>
    <button class="btn sec block" data-sent-pdf="${form4.id}" style="margin-top:10px">הפק PDF מלא — טופס 4</button>
    ${both?`<button class="btn sec block" data-sent-pdf="${form5.id}" style="margin-top:10px">הפק PDF מלא — טופס 5</button>`:""}
  </div>`;
  $("#sentBack").onclick=renderList;
  document.querySelectorAll("[data-sent-pdf]").forEach(b=>b.onclick=async()=>{
    try{await openPdf(jobById(b.dataset.sentPdf))}catch(e){toast("הפקת ה-PDF נכשלה: "+e.message,true)}
  });
  window.scrollTo(0,0);
}

let lastY=0;
function initHideOnScroll(){
  lastY=window.scrollY;
  window.onscroll=()=>{
    const bar=$("#topbar");if(!bar)return;
    const y=window.scrollY;
    if(y>140&&y>lastY+4)bar.classList.add("hidden");
    else if(y<lastY-4||y<60)bar.classList.remove("hidden");
    lastY=y;
  };
}

/* ---------- חתימה במגע ---------- */
function initSig(canvas,job,key){
  if(!canvas)return;
  const ctx=canvas.getContext("2d");
  ctx.lineWidth=3.2;ctx.lineCap="round";ctx.strokeStyle="#12233f";
  if(job.graphics[key]){
    const img=new Image();
    img.onload=()=>ctx.drawImage(img,0,0,canvas.width,canvas.height);
    img.src=job.graphics[key];
  }
  let drawing=false,last=null;
  const pos=e=>{
    const r=canvas.getBoundingClientRect();
    return{x:(e.clientX-r.left)*canvas.width/r.width,y:(e.clientY-r.top)*canvas.height/r.height};
  };
  canvas.addEventListener("pointerdown",e=>{drawing=true;last=pos(e);canvas.setPointerCapture(e.pointerId)});
  canvas.addEventListener("pointermove",e=>{
    if(!drawing)return;
    const p=pos(e);
    ctx.beginPath();ctx.moveTo(last.x,last.y);ctx.lineTo(p.x,p.y);ctx.stroke();
    last=p;
  });
  const end=()=>{if(drawing){drawing=false;job.graphics[key]=canvas.toDataURL("image/png");save()}};
  canvas.addEventListener("pointerup",end);
  canvas.addEventListener("pointercancel",end);
}

/* ---------- ייבוא CSV מפריוריטי: לחיצה אחת, בלי תצוגת ייבוא ---------- */
const CSV_MAP={
 "טופס":"form","מספר תיק":"property.file_no","שם נכס":"property.asset_name","מהות":"property.asset_nature",
 "חפ":"property.company_id","ח״פ":"property.company_id","יישוב":"property.city","רחוב":"property.street",
 "מספר בית":"property.house_no","מיקוד":"property.zip","תא דואר":"property.po_box",
 "איש קשר":"contact.name","תפקיד":"contact.role","נייד":"contact.mobile","מייל":"contact.email",
 "חברת תחזוקה":"maintenance.company_name","כתובת חברת התחזוקה":"maintenance.company_address",
 "טכנאי":"maintenance.technician_name","מספר עובד":"employee","מס עובד":"employee",
 "תו תקן":"maintenance.cert_no","תוקף תו תקן":"maintenance.cert_expiry",
 "תאריך בדיקה":"inspection.date","תאריך תחזוקה הבא":"inspection.next_date",
 "מחזיק":"inspection.holder_name","כתובת הנכס":"inspection.asset_address",
 "דגם רכזת":"form4.panel.model","תוצרת רכזת":"form4.panel.manufacturer",
 "מועד התקנה":"form4.install_date","ת.ז.":"form5.declarant_id","תז":"form5.declarant_id"
};
function parseCsv(text){
  text=text.replace(/^\uFEFF/,"");
  const rows=[];let row=[],cell="",q=false;
  for(let i=0;i<text.length;i++){
    const ch=text[i];
    if(q){
      if(ch==='"'){if(text[i+1]==='"'){cell+='"';i++}else q=false}
      else cell+=ch;
    }else if(ch==='"')q=true;
    else if(ch===","){row.push(cell);cell=""}
    else if(ch==="\n"||ch==="\r"){
      if(ch==="\r"&&text[i+1]==="\n")i++;
      row.push(cell);cell="";
      if(row.some(c=>c.trim()!==""))rows.push(row);
      row=[];
    }else cell+=ch;
  }
  row.push(cell);
  if(row.some(c=>c.trim()!==""))rows.push(row);
  return rows;
}
async function importCsv(file){
  try{
    const text=await file.text();
    const rows=parseCsv(text);
    if(rows.length<2)throw new Error("הקובץ ריק או חסרות שורות נתונים");
    const headers=rows[0].map(h=>h.trim());
    const created=[];
    for(const r of rows.slice(1)){
      const j=baseJob({form:"4",employee:session.role==="tech"?session.employee:""});
      headers.forEach((h,i)=>{
        const path=CSV_MAP[h];
        if(path&&r[i]!=null&&String(r[i]).trim()!=="")setPath(j,path,String(r[i]).trim());
      });
      j.form="4"; /* תמיד נפתח טופס 4; טופס 5 נוצר רק בסיום, לבחירת הטכנאי */
      if(!j.inspection.holder_name)j.inspection.holder_name=j.property.asset_name;
      if(!j.inspection.asset_address)
        j.inspection.asset_address=[j.property.street,j.property.house_no,j.property.city].filter(Boolean).join(" ");
      j.form4.section3.owner_name=j.contact.name;
      j.form4.section3.owner_date=j.inspection.date;
      jobs.unshift(j);created.push(j);
    }
    save();
    toast(created.length===1
      ?`הייבוא בוצע בהצלחה — ${created[0].property.asset_name}`
      :`הייבוא בוצע בהצלחה — נוצרו ${created.length} קריאות`);
    if(created.length===1)renderEditor(created[0].id);else renderList();
  }catch(e){
    toast("הייבוא נכשל: "+e.message,true);
  }
}

/* ---------- הפקת PDF על גבי הטופס הרשמי (pdf-lib) ---------- */
const PAGE_W=595.27,PAGE_H=841.89;
function b64ToBytes(b64){
  const bin=atob(b64);const out=new Uint8Array(bin.length);
  for(let i=0;i<bin.length;i++)out[i]=bin.charCodeAt(i);
  return out;
}
let fontBytes=null;
class Ov{
  constructor(page,font,doc){this.page=page;this.font=font;this.doc=doc}
  fit(text,size,maxW){
    if(!maxW)return size;
    while(size>6&&this.font.widthOfTextAtSize(text,size)>maxW)size-=0.5;
    return size;
  }
  draw(text,x,y,size){
    /* fontkit הופך רצפי לטינית/ספרות בתוך עברית; היפוך מקדים מתקן */
    if(/[\u0590-\u05FF]/.test(text))
      text=text.replace(/[A-Za-z0-9][A-Za-z0-9@._%+\/-]*/g,r=>[...r].reverse().join(""));
    this.page.drawText(text,{x,y,size,font:this.font,
      color:PDFLib.rgb(0.05,0.1,0.25)});
  }
  rtl(text,xRight,yTop,size=11,maxW=null){
    if(text==null||String(text).trim()==="")return;
    text=String(text);size=this.fit(text,size,maxW);
    const w=this.font.widthOfTextAtSize(text,size);
    this.draw(text,xRight-w,PAGE_H-yTop+2,size);
  }
  center(text,xC,yTop,size=11,maxW=null){
    if(text==null||String(text).trim()==="")return;
    text=String(text);size=this.fit(text,size,maxW);
    const w=this.font.widthOfTextAtSize(text,size);
    this.draw(text,xC-w/2,PAGE_H-yTop,size);
  }
  cell(text,x0,x1,yTop,size=10.5){this.center(text,(x0+x1)/2,yTop,size,x1-x0-6)}
  digitsBoxes(value,boxes,yTop,size=11){
    const digits=String(value??"").replace(/\D/g,"").slice(-boxes.length);
    if(!digits)return;
    const start=boxes.length-digits.length;
    [...digits].forEach((d,i)=>{
      const[x0,x1]=boxes[start+i];
      this.center(d,(x0+x1)/2,yTop,size);
    });
  }
  check(x,yTop,w=8,h=9){
    const yb=PAGE_H-yTop,black=PDFLib.rgb(0,0,0);
    this.page.drawLine({start:{x:x+0.8,y:yb-h*0.55},end:{x:x+w*0.38,y:yb-h+0.8},thickness:1.6,color:black});
    this.page.drawLine({start:{x:x+w*0.38,y:yb-h+0.8},end:{x:x+w-0.5,y:yb-0.8},thickness:1.6,color:black});
  }
  strike(x0,x1,yTop){
    this.page.drawLine({start:{x:x0,y:PAGE_H-yTop},end:{x:x1,y:PAGE_H-yTop},
      thickness:1.4,color:PDFLib.rgb(0,0,0)});
  }
  async image(dataUrl,x0,yTop,x1,yBottom){
    if(!dataUrl)return false;
    const img=await this.doc.embedPng(dataUrl);
    const scale=Math.min((x1-x0)/img.width,(yBottom-yTop)/img.height);
    const w=img.width*scale,h=img.height*scale;
    this.page.drawImage(img,{x:x0+(x1-x0-w)/2,y:PAGE_H-yBottom,width:w,height:h});
    return true;
  }
}
const FILE_BOXES=Array.from({length:9},(_,i)=>[411.6+i*17.13,411.6+(i+1)*17.13-0.5]);
const COMPANY_BOXES=Array.from({length:10},(_,i)=>[43.2+i*12.67,43.2+(i+1)*12.67-0.5]);
function drawPropertyTable(ov,j,rows){
  const[yv,ya,yc]=rows,p=j.property,ct=j.contact;
  ov.digitsBoxes(p.file_no,FILE_BOXES,yv);
  ov.cell(p.asset_name,298,411,yv);
  ov.cell(p.asset_nature,170,297,yv);
  ov.digitsBoxes(p.company_id,COMPANY_BOXES,yv);
  ov.cell(p.city,461,566,ya);ov.cell(p.street,281,461,ya);
  ov.cell(p.house_no,234,280,ya);ov.cell(p.zip,144,234,ya);ov.cell(p.po_box,43,143,ya);
  ov.cell(ct.name,419,566,yc);ov.cell(ct.role,362,418,yc);
  ov.cell(ct.mobile,234,362,yc);ov.cell(ct.email,43,234,yc,10);
}
function stampDataUrl(company){
  const c=document.createElement("canvas");c.width=640;c.height=230;
  const x=c.getContext("2d");
  x.strokeStyle="#1a3f9e";x.lineWidth=6;x.strokeRect(10,10,620,210);
  x.fillStyle="#1a3f9e";x.textAlign="center";
  x.font="bold 44px Arial";x.fillText(company||"חברת תחזוקה לדוגמה בעמ",320,95);
  x.font="bold 36px Arial";x.fillText("חותמת הדגמה — נתונים פיקטיביים",320,165);
  return c.toDataURL("image/png");
}
async function fillForm4(j,pages,font,doc){
  const m=j.maintenance,ins=j.inspection,f=j.form4;
  const stamp=j.graphics.stamp?stampDataUrl(m.company_name):"";
  let ov=new Ov(pages[0],font,doc);
  ov.center(ins.date,93,196,11);
  drawPropertyTable(ov,j,[315,370,425]);
  ov.rtl(ins.date,508,519,11,175);
  ov.rtl(j.property.asset_name,495,543,11,180);
  ov.rtl(ins.next_date,432,567,11,160);
  ov.rtl(ins.holder_name,465,590,11,345);
  ov.rtl(ins.asset_address,488,614,11,370);
  ov.rtl(m.company_name,456,638,11,340);
  ov.rtl(m.company_address,442,661,11,320);
  ov.rtl(m.technician_name,439,685,11,250);
  ov.rtl(m.cert_no,457,732,11,75);
  ov.rtl(m.cert_expiry,305,732,11,110);

  ov=new Ov(pages[1],font,doc);
  if(f.risk_level==="I"){
    ov.check(545,143);
    if(f.dialer_I==="owner_only")ov.check(521.5,215);
    else if(f.dialer_I==="updated_no_station")ov.check(521.5,234);
  }else if(f.risk_level==="II"){ov.check(545,160);ov.check(521.5,288)}
  const s3=f.section3;
  ov.check(552.9,505.4,7.2,7.2);
  ov.rtl(s3.cert_no,470,551,11,62);
  ov.rtl(s3.lab_name,300,551,11,52);
  ov.rtl(s3.lab_date,178,551,11,56);
  if(s3.building_changes==="none")ov.check(516.1,647.9,7.2,7.2);
  else if(s3.building_changes==="done")ov.check(515.1,665.8,7.2,7.2);
  ov.rtl(s3.owner_name,399,692,11,75);
  if(!await ov.image(j.graphics.owner_sig,218,668,281,694))
    ov.rtl(s3.owner_name,280,692,10,62);
  ov.rtl(s3.owner_date,177,692,11,56);

  ov=new Ov(pages[2],font,doc);
  const panelBoxes={zonal:604,analog:623,addressable:643,interactive:662};
  if(panelBoxes[f.panel.type])ov.check(527.5,panelBoxes[f.panel.type]);
  ov.rtl(f.panel.model,526,691,11,86);
  ov.rtl(f.panel.manufacturer,486,709,11,125);

  ov=new Ov(pages[3],font,doc);
  (f.detectors||[]).slice(0,5).forEach((d,i)=>{
    const y=[115,133,151,169,186][i];
    ov.rtl(d.model,462,y,11,98);
    ov.rtl(d.manufacturer,277,y,11,190);
  });
  ov.rtl(f.dialer_phones,315,204,11,120);
  ov.rtl(f.install_date,292,366,11,78);
  if(f.twelve_years.passed){ov.check(527.5,392);ov.rtl(f.twelve_years.lab_date,262,404,11,78)}
  else ov.check(527.5,411);
  if(f.conclusion==="ok")ov.check(527.5,468);else ov.check(527.5,488);
  (f.defects||[]).slice(0,4).forEach((d,i)=>ov.rtl(d,519,[535,552,570,588][i],11,335));
  if(!await ov.image(j.graphics.tech_sig,345,592,462,627))
    ov.rtl(m.technician_name,422,626,10,80);
  ov.rtl(ins.date,292,626,11,110);
  if(!await ov.image(stamp,235,634,420,692))
    ov.rtl(m.company_name,417,645,11,205);
}
async function fillForm5(j,pages,font,doc){
  const m=j.maintenance,ins=j.inspection,f=j.form5;
  const stamp=j.graphics.stamp?stampDataUrl(m.company_name):"";
  let ov=new Ov(pages[0],font,doc);
  ov.center(ins.date,93,205,11);
  drawPropertyTable(ov,j,[300,346,391]);
  ov.rtl(f.declarant_name||m.technician_name,447,424,11,80);
  ov.rtl(f.declarant_id,337,424,11,92);
  ov.rtl(ins.date,486,466,11,82);
  const sysBoxes={aerosol:470,gas:485,other:500};
  if(sysBoxes[f.system_type])ov.check(525.5,sysBoxes[f.system_type]);
  if(f.system_type==="other")ov.rtl(f.other_text,477,511,11,98);
  if(f.valid)ov.strike(200,255,532);
  else{ov.strike(261,299,532);ov.rtl(f.reason_not_valid,476,562,11,395)}
  ov.rtl(ins.next_date,362,588,11,285);
  ov.rtl(ins.holder_name,458,613,11,375);
  ov.rtl(ins.asset_address,482,639,11,400);
  ov.rtl(m.company_name,448,664,11,370);
  ov.rtl(m.cert_no,442,690,11,360);
  ov.rtl(m.technician_name,462,716,11,375);

  ov=new Ov(pages[1],font,doc);
  ov.rtl(j.property.file_no,304,128,11,108);
  const cols=[[466,514],[370,466],[308,370],[266,307],[215,266],[165,215],[95,164]];
  const keys=["number","location","amps","extinguishing","ext_type","gas_weight","status"];
  (f.panels||[]).slice(0,17).forEach((p,i)=>{
    const y=205.9+i*22.13+15;
    cols.forEach(([x0,x1],k)=>ov.cell(p[keys[k]],x0,x1,y,10));
  });
  if(!await ov.image(j.graphics.tech_sig,138,630,260,666))
    ov.rtl(m.technician_name,261,664,10,125);
  await ov.image(stamp,345,605,525,672);
}
async function generatePdf(j){
  const src=j.form==="4"?window.FORM4_B64:window.FORM5_B64;
  const doc=await PDFLib.PDFDocument.load(b64ToBytes(src));
  doc.registerFontkit(window.fontkit);
  if(!fontBytes)fontBytes=b64ToBytes(window.FONT_B64);
  const font=await doc.embedFont(fontBytes,{subset:true});
  const pages=doc.getPages();
  if(j.form==="4")await fillForm4(j,pages,font,doc);
  else await fillForm5(j,pages,font,doc);
  return doc.save();
}
async function openPdf(j){
  toast("מפיק PDF מלא…");
  const bytes=await generatePdf(j);
  const blob=new Blob([bytes],{type:"application/pdf"});
  const url=URL.createObjectURL(blob);
  const a=document.createElement("a");
  a.href=url;a.download=`טופס-${j.form}-${j.property.asset_name}.pdf`;
  document.body.appendChild(a);a.click();a.remove();
  window.open(url,"_blank");
  toast("ה-PDF המלא הופק — הטופס הרשמי ממולא");
}

renderLogin();
