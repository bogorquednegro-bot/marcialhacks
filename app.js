/* ====== PON AQUÍ TU NÚMERO DE WHATSAPP: código de país + número, sin + ni espacios (ej. 5215512345678) ====== */
var WHATSAPP="526692659262";
var BINANCE="1210953275",MP="722969010937047147",HOLDER="Ángel Valdez";
var P=[{id:"lv",n:"Panel Lv Team",p:[[7,10],[15,15],[30,20],[0,30]]},{id:"esp",n:"Panel ESP",p:[[7,10],[15,20],[30,25]]},{id:"bas",n:"Panel Básico",p:[[7,15],[15,18],[30,23]]},{id:"sup",n:"Panel Supreme",p:[[7,10],[15,18],[30,25],[0,40]]},{id:"byp",n:"Bypass UID",p:[[15,15],[30,25]]}];
var ADMIN_PASS="marcial2026"; // CAMBIA ESTA CONTRASEÑA
var email="",isAdmin=false,S={},SOLD=[];
try{S=JSON.parse(localStorage.getItem("mc_stock")||"{}");SOLD=JSON.parse(localStorage.getItem("mc_sold")||"[]")}catch(e){}
function sv(){try{localStorage.setItem("mc_stock",JSON.stringify(S));localStorage.setItem("mc_sold",JSON.stringify(SOLD))}catch(e){toast("No se pudo guardar en este navegador")}}
function hasAdm(){try{return localStorage.getItem("mc_adm")=="1"}catch(e){return false}}
function pname(id){return P.filter(function(x){return x.id==id})[0].n}
try{email=localStorage.getItem("mc_email")||""}catch(e){}
function $(i){return document.getElementById(i)}
function lab(d){return d?d+" días":"Permanente"}
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function ok(e){return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e)}
function toast(m){var t=$("toast");t.textContent=m;t.className="on";clearTimeout(toast.t);toast.t=setTimeout(function(){t.className=""},2800)}
function modal(h){$("box").innerHTML=h;$("modal").className="modal on"}
function close(){$("modal").className="modal"}
function nav(){var h="";
  if(isAdmin)h='<button data-a="home">Tienda</button><button data-a="aout">Salir admin</button>';
  else{if(email)h+='<span class="tag">'+esc(email)+'</span><button data-a="logout">Cambiar correo</button>';if(hasAdm())h+='<button data-a="adm">🔒 Admin</button>'}
  $("nav").innerHTML=h}
function render(){
  nav();
  if(isAdmin)return admin();
  if(!email){$("app").innerHTML='<section class="hero"><h1 class="logo">MARCIAL</h1><p>Ingresa tu correo electrónico para entrar a la tienda.</p><div style="max-width:380px;margin:auto"><input id="em" type="email" placeholder="tucorreo@ejemplo.com"><button class="pri" style="width:100%;margin-top:8px" data-a="enter">Entrar</button><p style="font-size:12px"><a data-a="terms">Términos y condiciones</a></p></div></section>';return}
  var h='<section class="hero"><h1 class="logo">MARCIAL</h1><p>Plataforma de llaves para Free Fire. Elige tu plan, paga y recibe tu llave por WhatsApp.</p></section><div class="grid">';
  P.forEach(function(x,i){h+='<div class="card" style="animation-delay:'+i*.08+'s"><h3>'+x.n+'</h3>';
    x.p.forEach(function(pl){h+='<button class="plan" data-a="buy" data-p="'+x.id+'" data-d="'+pl[0]+'"><span>'+lab(pl[0])+'</span><b>$'+pl[1]+' USD</b></button>'});h+='</div>'});
  $("app").innerHTML=h+'</div>'}
function copy(t){try{navigator.clipboard.writeText(t).then(function(){toast("Copiado")},function(){toast("Copia: "+t)})}catch(e){toast("Copia: "+t)}}
function buy(pid,d){
  var x=P.filter(function(q){return q.id==pid})[0],pr=x.p.filter(function(q){return q[0]==d})[0][1];
  modal('<h3>'+x.n+' · '+lab(d)+'</h3><p>Precio: <b>$'+pr+' USD</b></p><p style="color:var(--mu)">1. Paga por uno de estos medios:</p>'
  +'<div class="pay"><b>Binance (ID):</b> '+BINANCE+' <button data-a="cp" data-t="'+BINANCE+'">Copiar</button></div>'
  +'<div class="pay"><b>Mercado Pago (solo transferencia):</b> '+MP+'<br>Titular: '+HOLDER+' <button data-a="cp" data-t="'+MP+'">Copiar</button></div>'
  +'<p style="color:var(--mu)">2. Elige con qué pagaste y escríbeme por WhatsApp con tu comprobante. Yo verifico el pago y te envío tu llave.</p>'
  +'<label style="font-size:13px;color:var(--mu)">Correo electrónico para tu key</label><input id="ke" type="email" value="'+esc(email)+'" placeholder="correo@ejemplo.com"><select id="mt"><option>Binance</option><option>Mercado Pago</option></select>'
  +'<button class="pri" style="width:100%" data-a="wa" data-n="'+esc(x.n)+'" data-d="'+d+'" data-m="'+pr+'">Comprar por WhatsApp</button><button style="width:100%;margin-top:8px" data-a="close">Cerrar</button>')}
function wa(n,d,m){
  if(!/^\d{8,15}$/.test(WHATSAPP))return toast("Falta configurar el número de WhatsApp");
  var ke=$("ke").value.trim().toLowerCase();if(!ok(ke))return toast("Escribe el correo donde quieres recibir tu key");
  var t="Hola Marcial, quiero comprar:\n"+n+" · "+lab(+d)+" · $"+m+" USD\nCorreo para mi key: "+ke+"\nPago por: "+$("mt").value+"\nTe envío el comprobante a continuación.";
  window.open("https://wa.me/"+WHATSAPP+"?text="+encodeURIComponent(t),"_blank")}
function terms(){modal('<h3>Términos y condiciones</h3><div style="font-size:14px;color:var(--mu);line-height:1.5"><p>1. Todas las ventas son finales. No hay reembolsos una vez entregada la llave.</p><p>2. El pago se realiza por Binance o Mercado Pago y debe ser verificado por el administrador antes de entregar la llave.</p><p>3. Cada llave es de uso personal; compartirla puede causar su bloqueo sin reposición.</p><p>4. Usa el servicio bajo tu propia responsabilidad. Marcial no se hace responsable por sanciones, baneos o pérdida de cuentas en el juego.</p><p>5. Pagos falsos o comprobantes alterados implican bloqueo permanente.</p><p>6. Marcial no está afiliado a Garena ni a Free Fire.</p></div><button class="pri" style="width:100%;margin-top:12px" data-a="close">Aceptar</button>')}
function enter(){var e=$("em").value.trim().toLowerCase();if(!ok(e))return toast("Escribe un correo válido");email=e;try{localStorage.setItem("mc_email",e)}catch(x){}render()}
function adminLogin(){modal('<h3>Acceso administrador</h3><input id="pw" type="password" placeholder="Contraseña"><button class="pri" style="width:100%" data-a="alogin">Entrar</button>')}
function admin(){
  var h='<h2 class="logo">Panel administrador</h2><div class="card"><h3>Agregar llaves</h3><select id="sp">';
  P.forEach(function(x){x.p.forEach(function(pl){var k=x.id+"_"+pl[0];h+='<option value="'+k+'">'+x.n+' · '+lab(pl[0])+' ('+(S[k]||[]).length+')</option>'})});
  h+='</select><textarea id="sk" rows="6" placeholder="Una llave por línea"></textarea><button class="pri" data-a="addk">Agregar llaves</button> <button data-a="bk">Copiar respaldo</button><p style="color:var(--mu);font-size:13px">Vendidas: '+SOLD.length+'</p></div>'+mailCard();
  P.forEach(function(x){x.p.forEach(function(pl){var k=x.id+"_"+pl[0],a=S[k]||[];if(!a.length)return;
    h+='<div class="card" style="margin-top:14px"><h3>'+x.n+' · '+lab(pl[0])+' ('+a.length+')</h3>';
    a.forEach(function(key,i){h+='<div class="item row"><span class="key">'+esc(key)+'</span><span><button data-a="ckey" data-s="'+k+'" data-i="'+i+'">Copiar</button> <button data-a="sold" data-s="'+k+'" data-i="'+i+'">Vendida</button></span></div>'});h+='</div>'})});
  var last=SOLD.filter(function(q){return q.e}).slice(-5).reverse();
  if(last.length){h+='<div class="card" style="margin-top:14px"><h3>Últimas enviadas por correo</h3>';last.forEach(function(q){h+='<div class="item"><span class="tag">'+esc(q.e)+'</span><br><span class="key">'+esc(q.k)+'</span></div>'});h+='</div>'}
  $("app").innerHTML=h}
function mailCard(){var o="";P.forEach(function(x){x.p.forEach(function(pl){var k=x.id+"_"+pl[0],n=(S[k]||[]).length;if(n)o+='<option value="'+k+'">'+x.n+' · '+lab(pl[0])+' ('+n+')</option>'})});
  return '<div class="card" style="margin-top:14px"><h3>Enviar llave por correo</h3>'+(o?'<select id="ms">'+o+'</select><input id="me" type="email" placeholder="Correo del cliente"><button class="pri" data-a="mail">Enviar llave por correo</button><p style="color:var(--mu);font-size:13px">Se abre tu app de correo con el mensaje listo; solo toca Enviar.</p>':'<p>No tienes llaves en stock.</p>')+'</div>'}
function sendMail(){var v=$("ms")&&$("ms").value,e=$("me")&&$("me").value.trim();if(!v)return toast("Elige un plan con llaves");if(!ok(e))return toast("Correo inválido");
  var pid=v.split("_")[0],dd=+v.split("_")[1],k=S[v].shift();SOLD.push({k:k,s:v,t:Date.now(),e:e});sv();render();
  var sub="Tu llave Marcial · "+pname(pid)+" "+lab(dd),body="Hola,\n\nGracias por tu compra en Marcial.\n\n"+pname(pid)+" · "+lab(dd)+"\nTu llave: "+k+"\n\nCualquier duda escríbenos por WhatsApp.\n\nMarcial";
  location.href="mailto:"+e+"?subject="+encodeURIComponent(sub)+"&body="+encodeURIComponent(body)}
function addKeys(){var v=$("sp").value,l=$("sk").value.split("\n").map(function(t){return t.trim()}).filter(Boolean);if(!l.length)return toast("Pega al menos una llave");S[v]=(S[v]||[]).concat(l);sv();render();toast(l.length+" llaves agregadas")}
function route(){if(location.hash=="#admin"&&!isAdmin){render();adminLogin()}else render()}
document.addEventListener("click",function(ev){
  if(ev.target.id=="modal")return close();
  var el=ev.target.closest("[data-a]");if(!el)return;var a=el.dataset.a,d=el.dataset;
  var m={alogin:function(){if($("pw").value===ADMIN_PASS){isAdmin=true;try{localStorage.setItem("mc_adm","1")}catch(x){}close();render()}else toast("Contraseña incorrecta")},adm:adminLogin,home:function(){isAdmin=false;location.hash="";render()},aout:function(){isAdmin=false;location.hash="";render()},addk:addKeys,mail:sendMail,
   ckey:function(){copy(S[d.s][+d.i])},sold:function(){var k=S[d.s].splice(+d.i,1)[0];SOLD.push({k:k,s:d.s,t:Date.now()});sv();render();toast("Marcada como vendida")},bk:function(){copy(JSON.stringify(S))},enter:enter,logout:function(){email="";try{localStorage.removeItem("mc_email")}catch(x){}render()},terms:terms,close:close,buy:function(){buy(d.p,+d.d)},cp:function(){copy(d.t)},wa:function(){wa(d.n,d.d,d.m)}};
  if(m[a])m[a]()});
document.addEventListener("keydown",function(e){if(e.key=="Enter"){if($("em"))enter();else if($("pw"))$("pw").nextElementSibling.click()}});
document.addEventListener("mousemove",function(e){var c=e.target.closest&&e.target.closest(".grid .card");if(!c)return;var r=c.getBoundingClientRect();c.style.setProperty("--ry",((e.clientX-r.left)/r.width-.5)*8+"deg");c.style.setProperty("--rx",-((e.clientY-r.top)/r.height-.5)*8+"deg")});
document.addEventListener("mouseout",function(e){var c=e.target.closest&&e.target.closest(".grid .card");if(c){c.style.setProperty("--rx","0deg");c.style.setProperty("--ry","0deg")}});
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("button");if(!b)return;var r=b.getBoundingClientRect(),s=document.createElement("span"),z=Math.max(r.width,r.height);s.className="rp";s.style.cssText="width:"+z+"px;height:"+z+"px;left:"+(e.clientX-r.left-z/2)+"px;top:"+(e.clientY-r.top-z/2)+"px";b.appendChild(s);setTimeout(function(){s.remove()},650)});
var fab=document.createElement("a");fab.className="fab";fab.href="https://wa.me/"+WHATSAPP+"?text="+encodeURIComponent("Hola Marcial, tengo una consulta");fab.target="_blank";fab.rel="noopener";fab.setAttribute("aria-label","WhatsApp");fab.textContent="💬";document.body.appendChild(fab);
window.addEventListener("hashchange",route);route();
