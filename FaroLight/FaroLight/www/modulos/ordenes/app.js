// =====================================================
// ADMINISTRADORES: AGREGA O MODIFICA USUARIOS AQUÍ
// Este login es local; no utiliza base de datos.
// Nota: al ser una app de navegador, estas credenciales
// pueden inspeccionarse desde el código fuente.
// =====================================================
const ADMINISTRADORES = [
  { usuario: "admin", contraseña: "FaroLight2026!" }
  // Ejemplo para agregar otro administrador:
  // ,{ usuario: "supervisor", contraseña: "OtraClave2026!" }
];

const $=id=>document.getElementById(id);
const STORAGE_KEY="farolight_ordenes_v1";
let activeOrder=null;
const money=n=>new Intl.NumberFormat("es-CL",{style:"currency",currency:"CLP",maximumFractionDigits:0}).format(Number(n)||0);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const loadOrders=()=>{try{return JSON.parse(localStorage.getItem(STORAGE_KEY)||"[]")}catch{return []}};
const saveOrders=a=>localStorage.setItem(STORAGE_KEY,JSON.stringify(a));
const nextSequence=()=>loadOrders().reduce((m,o)=>Math.max(m,Number(o.sequence)||0),0)+1;
const docNo=n=>"OC-"+String(n).padStart(6,"0");
function setNext(){ $("next").textContent=activeOrder?.document_number||docNo(nextSequence()); }
function showApp(user){$("login").classList.add("hide");$("app").classList.remove("hide");$("who").textContent="Conectado: "+user;setNext();renderHistory();}
$("loginForm").addEventListener("submit",e=>{e.preventDefault();const u=$("user").value.trim(),p=$("pass").value;const found=ADMINISTRADORES.find(x=>x.usuario===u&&x.contraseña===p);if(!found){$("loginError").textContent="Usuario o contraseña incorrectos.";return;}sessionStorage.setItem("farolight_session",u);$("loginError").textContent="";showApp(u);});
$("logout").onclick=()=>{sessionStorage.removeItem("farolight_session");$("app").classList.add("hide");$("login").classList.remove("hide");$("pass").value="";};
const session=sessionStorage.getItem("farolight_session");if(session&&ADMINISTRADORES.some(x=>x.usuario===session))showApp(session);
$("date").value=new Date(Date.now()-new Date().getTimezoneOffset()*60000).toISOString().slice(0,10);
const MAX_ITEMS=100;
function addItemRow(v={}) {
  if($("items").rows.length>=MAX_ITEMS){$("status").textContent=`Máximo ${MAX_ITEMS} líneas por orden.`;return;}
  const tr=document.createElement("tr");
  tr.innerHTML=`<td class="item-number"></td><td><input type="number" min="0" step="1" data-f="qty" value="${v.qty??""}" aria-label="Unidades"></td><td><input data-f="description" placeholder="Descripción" value="${esc(v.description||"")}"></td><td><input type="number" min="0" max="100" step=".01" data-f="discount" value="${v.discount??0}"></td><td><input type="number" min="0" step="1" data-f="price" value="${v.price??""}" placeholder="0"></td><td class="line">$0</td><td><button type="button" class="remove-row" title="Eliminar línea">×</button></td>`;
  $("items").appendChild(tr);renumberRows();recalc();
}
function renumberRows(){[...$("items").rows].forEach((r,i)=>r.querySelector(".item-number").textContent=i+1);$("itemCount").textContent=$("items").rows.length+" líneas";$("addItem").disabled=$("items").rows.length>=MAX_ITEMS;}
for(let i=0;i<10;i++)addItemRow();
$("addItem").onclick=()=>addItemRow();
$("items").addEventListener("click",e=>{if(!e.target.closest(".remove-row"))return;const tr=e.target.closest("tr");if($("items").rows.length===1){tr.querySelectorAll("input").forEach(x=>x.value=x.dataset.f==="discount"?"0":"");}else tr.remove();renumberRows();recalc();});
function rawRows(){return [...$("items").rows].map(tr=>({qty:tr.querySelector('[data-f="qty"]').value,description:tr.querySelector('[data-f="description"]').value,discount:tr.querySelector('[data-f="discount"]').value,price:tr.querySelector('[data-f="price"]').value}));}
function dataFromForm(){const items=[...document.querySelectorAll("#items tr")].map((tr,i)=>({item:i+1,qty:Number(tr.querySelector('[data-f="qty"]').value)||0,description:tr.querySelector('[data-f="description"]').value.trim(),discount:Number(tr.querySelector('[data-f="discount"]').value)||0,price:Number(tr.querySelector('[data-f="price"]').value)||0})).filter(x=>x.qty||x.description||x.price);const net=items.reduce((s,x)=>s+x.qty*x.price*(1-x.discount/100),0);return {date:$("date").value,payment:$("payment").value,company:$("company").value.trim(),rut:$("rut").value,phone:$("phone").value,address:$("address").value,contact:$("contact").value,email:$("email").value,authorized:$("authorized").value,items,net,iva:Math.round(net*.19),total:Math.round(net*1.19)};}
function recalc(){const d=dataFromForm();[...$("items").rows].forEach(tr=>{const q=Number(tr.querySelector('[data-f="qty"]').value)||0,p=Number(tr.querySelector('[data-f="price"]').value)||0,ds=Number(tr.querySelector('[data-f="discount"]').value)||0;tr.querySelector(".line").textContent=money(q*p*(1-ds/100));});$("net").textContent=money(d.net);$("iva").textContent=money(d.iva);$("total").textContent=money(d.total);}
$("items").addEventListener("input",recalc);$("orderForm").addEventListener("input",recalc);
function documentHTML(d,number="BORRADOR"){return `<article class="document"><div class="dochead"><img class="doclogo" src="assets/farolight-logo.png"><div class="doctitle"><h2>ORDEN DE COMPRA</h2><strong>${esc(number)}</strong><div class="doccompany">FaroLight SpA<br>mfarias@farolight.cl<br>+569 9 77580968</div></div></div><div class="docmeta"><span><b>FECHA:</b> ${esc(d.date)}</span><span><b>FORMA DE PAGO:</b> ${esc(d.payment)}</span></div><div class="docdata">${[["RAZÓN SOCIAL",d.company],["RUT",d.rut],["TELÉFONO",d.phone],["DIRECCIÓN",d.address],["CONTACTO",d.contact],["EMAIL",d.email]].map(([k,v])=>`<div><b>${k}:</b> ${esc(v)}</div>`).join("")}</div><table class="doctable"><thead><tr><th>Ítem</th><th>Unidades</th><th>Descripción</th><th>Dto. %</th><th>Precio unitario</th><th>Total</th></tr></thead><tbody>${d.items.map((x,i)=>`<tr><td>${i+1}</td><td>${x.qty||""}</td><td>${esc(x.description||"")}</td><td>${x.discount||0}%</td><td>${money(x.price)}</td><td>${money(x.qty*x.price*(1-x.discount/100))}</td></tr>`).join("")}</tbody></table><div class="doctotals"><div><span>TOTAL NETO</span><b>${money(d.net)}</b></div><div><span>19% IVA</span><b>${money(d.iva)}</b></div><div class="final"><span>TOTAL</span><b>${money(d.total)}</b></div></div><div class="docauth"><b>AUTORIZADA POR:</b> ${esc(d.authorized)}</div><div class="docfoot">FAROLIGHT · ILUMINACIÓN SIN LÍMITES</div></article>`;}
let displayedOrder;
function preview(d,n){displayedOrder={...d,document_number:n||"BORRADOR"};$("previewDoc").innerHTML=documentHTML(d,n);$("modal").classList.remove("hide");}
$("preview").onclick=()=>{const d=dataFromForm();if(!d.company){$("status").textContent="Completa la razón social para previsualizar.";return;}preview(d,activeOrder?.document_number||"BORRADOR");};
$("close").onclick=()=>$("modal").classList.add("hide");
function printPDF(){const content=$("previewDoc").innerHTML,w=window.open("","_blank");if(!w){alert("Permite las ventanas emergentes para generar el PDF.");return;}w.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>Orden de compra</title><link rel="stylesheet" href="styles.css"><style>body{background:white}.document{box-shadow:none;margin:0 auto}@page{size:A4;margin:10mm}</style></head><body>${content}<script>window.onload=()=>setTimeout(()=>window.print(),350)<\/script></body></html>`);w.document.close();}
$("print").onclick=async()=>{try{const o=displayedOrder;download(await makeOrderPDF(o),(o.document_number||"BORRADOR")+"_FaroLight.pdf");}catch(e){alert(e.message);}};
$("pdf").onclick=async()=>{const d=dataFromForm();if(!d.company){$("status").textContent="Completa la razón social.";return;}const o={...d,document_number:activeOrder?.document_number||"BORRADOR"};try{download(await makeOrderPDF(o),o.document_number+"_FaroLight.pdf");$("status").textContent="PDF descargado.";}catch(e){$("status").textContent=e.message;}};
function download(blob,name){if(window.faroExport)return window.faroExport(blob,name);const a=document.createElement("a"),url=URL.createObjectURL(blob);a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1500);}
async function exportExcel(d,number){
  if(!window.ExcelJS)throw Error("No se pudo cargar ExcelJS. Comprueba tu conexión a internet.");
  const res=await fetch("assets/plantilla-orden.xlsx");if(!res.ok)throw Error("No se encontró la plantilla Excel.");
  const wb=new ExcelJS.Workbook();await wb.xlsx.load(await res.arrayBuffer());const ws=wb.getWorksheet("Hoja1")||wb.worksheets[0];
  ws.getCell("G5").value=number;ws.getCell("G7").value=new Date(d.date+"T12:00:00");
  for(const [cell,value] of Object.entries({D12:d.company,D13:d.rut,D14:d.phone,D15:d.address,D16:d.contact,D17:d.email,D18:d.payment}))ws.getCell(cell).value=value;
  // La plantilla original reserva 10 líneas (filas 22-31). Se insertan filas
  // antes de los totales cuando la orden contiene más de diez productos.
  const extra=Math.max(0,d.items.length-10);
  if(extra){
    ws.insertRows(32,Array.from({length:extra},()=>[]));
    for(let r=32;r<32+extra;r++){
      ws.getRow(r).height=ws.getRow(31).height;
      for(let c=2;c<=7;c++){
        const target=ws.getRow(r).getCell(c),source=ws.getRow(31).getCell(c);
        target.style=JSON.parse(JSON.stringify(source.style));
      }
    }
  }
  for(let i=0;i<Math.max(10,d.items.length);i++){
    const x=d.items[i],r=22+i;
    ws.getCell(`B${r}`).value=x?i+1:null;
    ws.getCell(`C${r}`).value=x?.qty??null;
    ws.getCell(`D${r}`).value=x?.description??null;
    ws.getCell(`E${r}`).value=x?(x.discount||0)/100:null;
    ws.getCell(`F${r}`).value=x?.price??null;
    ws.getCell(`G${r}`).value=x?x.qty*x.price*(1-x.discount/100):null;
    ws.getCell(`D${r}`).alignment={...ws.getCell(`D${r}`).alignment,wrapText:true,vertical:"middle"};
    if(x?.description?.length>75)ws.getRow(r).height=Math.max(ws.getRow(r).height||18,36);
  }
  ws.getCell(`G${32+extra}`).value=d.net;
  ws.getCell(`G${33+extra}`).value=d.iva;
  ws.getCell(`G${34+extra}`).value=d.total;
  ws.getCell(`B${34+extra}`).value="AUTORIZADA POR :  "+d.authorized;
  const logo=await (await fetch("assets/farolight-logo.png")).arrayBuffer();
  const id=wb.addImage({buffer:logo,extension:"png"});ws.addImage(id,{tl:{col:1.05,row:.35},ext:{width:118,height:92}});
  ws.pageSetup={...ws.pageSetup,orientation:"portrait",fitToPage:true,fitToWidth:1,fitToHeight:0};
  const out=await wb.xlsx.writeBuffer();download(new Blob([out],{type:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"}),`${number}_FaroLight.xlsx`);
}
$("excel").onclick=async()=>{try{const d=dataFromForm();await exportExcel(d,activeOrder?.document_number||"BORRADOR");$("status").textContent="Excel exportado.";}catch(e){$("status").textContent=e.message;}};
// Los borradores y las órdenes emitidas comparten el mismo historial y correlativo.
// Al editar, se actualiza el registro existente en lugar de crear otro número.
function persistOrder(draft){
  const d=dataFromForm();
  if(!draft && !d.company){$("status").textContent="La razón social es obligatoria para emitir la orden.";return;}
  if(!draft && !d.items.length){$("status").textContent="Agrega al menos un producto o servicio.";return;}
  const all=loadOrders();
  const previous=activeOrder ? all.find(x=>Number(x.sequence)===Number(activeOrder.sequence)) : null;
  if(activeOrder && !previous){$("status").textContent="No se encontró esta orden en el historial. No se guardaron cambios.";return;}
  const sequence=previous?.sequence??nextSequence();
  const order={...previous,...d,sequence,document_number:docNo(sequence),created_at:previous?.created_at||new Date().toISOString(),updated_at:new Date().toISOString(),status:draft?"borrador":"emitida",draft_rows:rawRows()};
  const next=previous?all.map(x=>Number(x.sequence)===Number(sequence)?order:x):[...all,order];
  try{saveOrders(next);}catch(e){$("status").textContent="No se pudo guardar. Comprueba el espacio del navegador.";return;}
  activeOrder=order;setNext();renderHistory();
  $("status").textContent=draft?`Avances de ${order.document_number} guardados. Puedes continuar trabajando o editarla desde Historial.`:`Orden ${order.document_number} guardada correctamente. Puedes editarla desde Historial.`;
  if(!draft)preview(d,order.document_number);
}
$("draft").onclick=()=>persistOrder(true);
$("save").onclick=()=>persistOrder(false);
function setTab(panel){document.querySelectorAll(".tab").forEach(x=>x.classList.toggle("active",x.dataset.tab===panel));$("formPanel").classList.toggle("hide",panel!=="formPanel");$("historyPanel").classList.toggle("hide",panel!=="historyPanel");$("clientsPanel").classList.toggle("hide",panel!=="clientsPanel");if(panel==="historyPanel")renderHistory();if(panel==="clientsPanel")renderClients();}
function resetForm(){
  activeOrder=null;$("orderForm").reset();$("clientLookup").value="";
  $("date").value=new Date(Date.now()-new Date().getTimezoneOffset()*60000).toISOString().slice(0,10);
  $("items").innerHTML="";for(let i=0;i<10;i++)addItemRow();
  $("status").textContent="Nueva orden lista para completar.";setNext();recalc();setTab("formPanel");
}
function editOrder(o){
  activeOrder=o;$("clientLookup").value="";
  for(const id of ["date","payment","company","rut","phone","address","contact","email","authorized"]){$(id).value=o[id]??"";}
  $("items").innerHTML="";
  const rows=o.draft_rows?.length?o.draft_rows:(o.items?.length?o.items:[]);
  if(rows.length){for(const row of rows.slice(0,MAX_ITEMS))addItemRow(row);}else addItemRow();
  renumberRows();recalc();setNext();setTab("formPanel");
  $("status").textContent=`Editando ${o.document_number} (${o.status==="borrador"?"avances":"orden guardada"}). Al guardar se conserva este mismo correlativo.`;
  window.scrollTo({top:0,behavior:"smooth"});
}
$("newOrder").onclick=()=>{if(activeOrder && !confirm("¿Comenzar una nueva orden? Guarda los cambios actuales antes de continuar."))return;resetForm();};
function renderHistory(){
  const all=loadOrders().sort((a,b)=>b.sequence-a.sequence);
  $("history").innerHTML=all.length?all.map(o=>`<tr><td><b>${esc(o.document_number)}</b></td><td>${esc(o.date)}</td><td>${esc(o.company||"Sin razón social")}</td><td>${money(o.total)}</td><td>${o.status==="borrador"?"En avances":"Guardada"}</td><td><button class="secondary" data-view="${o.sequence}">Ver</button> <button class="secondary" data-edit="${o.sequence}">Editar</button> <button class="secondary" data-pdf="${o.sequence}">Descargar PDF</button></td></tr>`).join(""):'<tr><td colspan="6">Todavía no hay órdenes guardadas.</td></tr>';
  setNext();
}
async function makeOrderPDF(o){
  if(!window.jspdf?.jsPDF)throw Error("No se pudo cargar el generador PDF. Comprueba tu conexión.");
  const {jsPDF}=window.jspdf,doc=new jsPDF({unit:"mm",format:"a4"});
  try{const resp=await fetch("assets/farolight-logo.png");const blob=await resp.blob();const data=await new Promise((resolve,reject)=>{const r=new FileReader();r.onload=()=>resolve(r.result);r.onerror=reject;r.readAsDataURL(blob);});doc.addImage(data,"PNG",14,9,43,27);}catch{}
  doc.setTextColor(23,62,105);doc.setFontSize(17);doc.text("ORDEN DE COMPRA",196,18,{align:"right"});
  doc.setFontSize(12);doc.text(o.document_number,196,26,{align:"right"});
  doc.setTextColor(80,90,105);doc.setFontSize(8);doc.text("FaroLight SpA | mfarias@farolight.cl | +569 9 77580968",196,32,{align:"right"});
  doc.setDrawColor(201,155,57);doc.setLineWidth(1);doc.line(14,40,196,40);
  doc.setFontSize(9);doc.setTextColor(30,45,65);
  doc.text(`Fecha: ${o.date||""}`,14,48);doc.text(`Forma de pago: ${o.payment||""}`,105,48);
  const fields=[["Razón social",o.company],["RUT",o.rut],["Teléfono",o.phone],["Dirección",o.address],["Contacto",o.contact],["Correo",o.email]];
  let y=57;fields.forEach((f,i)=>{const x=i%2?105:14;if(i%2===0&&i>0)y+=8;doc.setFont("helvetica","bold");doc.text(f[0]+":",x,y);doc.setFont("helvetica","normal");doc.text(String(f[1]||"").slice(0,36),x+27,y);});
  const rows=(o.items||[]).map((x,i)=>[String(i+1),String(x.qty||""),x.description||"",`${x.discount||0}%`,money(x.price),money(x.qty*x.price*(1-(x.discount||0)/100))]);
  doc.autoTable({startY:86,head:[["Ítem","Unidades","Descripción","Dto.","Precio unit.","Total"]],body:rows,theme:"grid",styles:{fontSize:8,cellPadding:2},headStyles:{fillColor:[23,62,105]},columnStyles:{2:{cellWidth:62}}});
  let ty=doc.lastAutoTable.finalY+9;if(ty>255){doc.addPage();ty=20;}
  doc.setFontSize(9);doc.text("Total neto: "+money(o.net),196,ty,{align:"right"});doc.text("IVA (19%): "+money(o.iva),196,ty+6,{align:"right"});
  doc.setFont("helvetica","bold");doc.setFontSize(11);doc.text("TOTAL: "+money(o.total),196,ty+14,{align:"right"});
  doc.setFont("helvetica","normal");doc.setFontSize(9);doc.text("Autorizada por: "+(o.authorized||""),14,Math.min(ty+26,280));
  doc.setFontSize(8);doc.setTextColor(120,130,145);doc.text("FAROLIGHT - ILUMINACION SIN LIMITES",105,287,{align:"center"});
  return doc.output("blob");
}
$("history").addEventListener("click",async e=>{
  const btn=e.target.closest("[data-view],[data-edit],[data-pdf]");if(!btn)return;
  const id=Number(btn.dataset.view||btn.dataset.edit||btn.dataset.pdf);
  const o=loadOrders().find(x=>Number(x.sequence)===id);if(!o)return;
  if(btn.hasAttribute("data-edit")){editOrder(o);return;}
  if(btn.hasAttribute("data-view")){preview(o,o.document_number);return;}
  try{download(await makeOrderPDF(o),o.document_number+"_FaroLight.pdf");}catch(err){alert(err.message);}
});
$("backup").onclick=async()=>{const all=loadOrders();if(!all.length){alert("No hay órdenes en el historial para exportar.");return;}if(!window.JSZip){alert("No se pudo cargar el compresor ZIP. Comprueba tu conexión.");return;}const btn=$("backup");btn.disabled=true;btn.textContent="Preparando PDFs...";try{const zip=new JSZip();for(const o of all){zip.file(o.document_number+"_FaroLight.pdf",await makeOrderPDF(o));}const blob=await zip.generateAsync({type:"blob"});download(blob,"FaroLight_Historial_PDF.zip");}catch(err){alert("No se pudo crear el ZIP: "+err.message);}finally{btn.disabled=false;btn.textContent="Descargar todos los PDF (.zip)";}};
document.querySelectorAll(".tab").forEach(b=>b.onclick=()=>setTab(b.dataset.tab));
