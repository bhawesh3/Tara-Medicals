const input=document.getElementById("medicineSearch");
const results=document.getElementById("searchResults");
function sendEnquiry(){const name=input.value.trim();if(!name){results.textContent="Please enter a medicine or product name.";input.focus();return;}const message="Hello Tara Medicals, I would like to check the availability of "+name+". Please let me know.";window.open("https://wa.me/919305861236?text="+encodeURIComponent(message),"_blank","noopener");}
document.getElementById("searchButton").addEventListener("click",sendEnquiry);
input.addEventListener("keydown",event=>{if(event.key==="Enter")sendEnquiry();});
document.getElementById("year").textContent=new Date().getFullYear();
const menu=document.querySelector(".menu-toggle"),nav=document.querySelector(".main-nav");
menu.addEventListener("click",()=>{const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(open));menu.textContent=open?"×":"☰";});
nav.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{nav.classList.remove("open");menu.setAttribute("aria-expanded","false");menu.textContent="☰";}));

// Licence details and stock come from data.json (edited through admin.html)
const LABELS={shopName:"Pharmacy name",proprietor:"Proprietor",address:"Address",phone:"Phone",hours:"Opening hours",licence20:"Drug licence (Form 20)",licence21:"Drug licence (Form 21)",validTill:"Licence valid till",gstin:"GSTIN",pharmacist:"Registered pharmacist",pharmacistReg:"Pharmacist registration no."};
let stock=[];
function el(tag,text,cls){const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n;}
const FEATURED={licence20:"Retail sale of drugs",licence21:"Retail sale of Schedule C & C(1) drugs",gstin:"Goods & Services Tax"};
function renderDetails(details){const value=key=>details[key]||"To be updated";
document.getElementById("licNos").replaceChildren(...Object.entries(FEATURED).map(([key,note])=>{const card=el("div",undefined,"lic-no");card.append(el("small",LABELS[key]),el("b",value(key)),el("span",note));return card;}));
document.getElementById("detailGrid").replaceChildren(...Object.entries(LABELS).filter(([key])=>!(key in FEATURED)).map(([key,label])=>{const row=el("div");row.append(el("dt",label),el("dd",value(key)));return row;}));}
function renderStock(){const q=document.getElementById("stockFilter").value.trim().toLowerCase();const rows=stock.filter(i=>(i.name+" "+i.category).toLowerCase().includes(q)).map(item=>{const tr=el("tr");const status=el("td");status.append(el("span",item.status,"badge "+(item.status==="In stock"?"ok":item.status==="Low stock"?"low":"out")));const link=el("a","Enquire \u2197");link.href="https://wa.me/919305861236?text="+encodeURIComponent("Hello Tara Medicals, I would like to enquire about "+item.name+".");link.target="_blank";link.rel="noopener";const action=el("td");action.append(link);tr.append(el("td",item.name),el("td",item.category),status,action);return tr;});
if(!rows.length){const tr=el("tr"),td=el("td",stock.length?"No match found. Please ask us on WhatsApp.":"Stock list will be updated soon. Please ask us on WhatsApp.");td.colSpan=4;tr.append(td);rows.push(tr);}
document.getElementById("stockBody").replaceChildren(...rows);}
document.getElementById("stockFilter").addEventListener("input",renderStock);
fetch("data.json",{cache:"no-cache"}).then(r=>{if(!r.ok)throw new Error(r.status);return r.json();}).then(data=>{stock=data.stock||[];renderDetails(data.details||{});if(/demo/i.test(data.updated||""))document.getElementById("licNote").textContent="Sample details for this demo. Not actual licence information.";if(data.updated)document.getElementById("stockUpdated").textContent="Last updated: "+data.updated+". Please confirm availability before visiting.";renderStock();}).catch(()=>{renderDetails({});renderStock();});
