const LABELS={shopName:"Pharmacy name",proprietor:"Proprietor",address:"Address",phone:"Phone",hours:"Opening hours",licence20:"Drug licence (Form 20)",licence21:"Drug licence (Form 21)",validTill:"Licence valid till",gstin:"GSTIN",pharmacist:"Registered pharmacist",pharmacistReg:"Pharmacist registration no."};
const KEY="taraAdminDraft",STATUSES=["In stock","Low stock","Out of stock"];
let data;
const $=id=>document.getElementById(id);
function save(){try{localStorage.setItem(KEY,JSON.stringify(data));}catch(e){}}
function draft(){try{return JSON.parse(localStorage.getItem(KEY));}catch(e){return null;}}
function renderRows(){$("rows").replaceChildren(...data.stock.map((item,i)=>{const tr=document.createElement("tr");const cell=node=>{const td=document.createElement("td");td.append(node);tr.append(td);};cell(item.name);cell(item.category);const select=document.createElement("select");select.append(...STATUSES.map(s=>new Option(s)));select.value=item.status;select.onchange=()=>{item.status=select.value;save();};cell(select);const remove=document.createElement("button");remove.textContent="Remove";remove.className="remove";remove.onclick=()=>{data.stock.splice(i,1);save();renderRows();};cell(remove);return tr;}));}
function renderDetails(){$("detailsForm").replaceChildren(...Object.entries(LABELS).map(([key,label])=>{const wrap=document.createElement("label");wrap.textContent=label;const input=document.createElement("input");input.value=data.details[key]||"";input.oninput=()=>{data.details[key]=input.value.trim();save();};wrap.append(input);return wrap;}));}
$("addForm").onsubmit=e=>{e.preventDefault();const name=$("name").value.trim();if(!name)return;data.stock.push({name,category:$("category").value.trim(),status:$("status").value});save();renderRows();e.target.reset();};
$("detailsForm").onsubmit=e=>e.preventDefault();
$("download").onclick=()=>{data.updated=new Date().toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"});save();const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:"application/json"}));a.download="data.json";a.click();URL.revokeObjectURL(a.href);};
$("discard").onclick=()=>{try{localStorage.removeItem(KEY);}catch(e){}location.reload();};
fetch("data.json",{cache:"no-cache"}).then(r=>{if(!r.ok)throw new Error(r.status);return r.json();}).then(published=>{data=draft()||published;renderRows();renderDetails();}).catch(()=>{document.querySelector("h1").textContent="Could not load data.json. Please reload.";});
