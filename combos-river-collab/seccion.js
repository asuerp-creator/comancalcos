// INICIO custom: combos-river-collab
// Seccion "Combos River Campeon" (collab con @Riverfans_ y @lucas.concepts), justo debajo del slider principal. v1 (17/12/2026)
// Se carga desde Codigos externos con una sola linea <script src=...jsdelivr...>
// Se agrega como ULTIMO HIJO de la seccion del slider (igual que hacia zona-80), asi no compite con
// barra-confianza, que se ubica como hermana inmediata del slider.
(function(){
/* ===================== EDITA SOLO ESTE BLOQUE ===================== */
var KICKER = "Otra vez diciembre, otra vez campe\u00f3n";
var TITULO = "COMBOS RIVER CAMPE\u00d3N";
var CHIP   = "COMAN CALCOS \u00d7 @RIVERFANS_ \u00d7 @LUCAS.CONCEPTS";
var TEXTO  = "Los armamos junto a @Riverfans_ y @lucas.concepts: los pibes con la copa, el festejo, la 38 y el 9-12-18. Eleg\u00ed el tuyo.";
var FOTOS_TXT = "As\u00ed quedan en la cancha";
// id producto, id variante, handle, nombre corto, cantidad, precio, precio tachado, chapita, imagen (img/)
var P = [
  [389076440, 1662511972, "combo-river-campeon-x-riverfans_-y-lucas-concepts-13-stickers-ckz17",
   "Combo River Campe\u00f3n", "13 stickers", "28.080", "35.100", "20% OFF", "p1.webp"],
  [389076462, 1662512019, "combo-mayorista-river-campeon-x-riverfans_-y-lucas-concepts-48-stickers-8n9ku",
   "Combo Mayorista River", "48 stickers \u00b7 la colecci\u00f3n completa", "103.680", "129.600", "20% OFF", "p2.webp"]
];
var FOTOS = ["c1.webp","c2.webp","c3.webp"];
/* =================== FIN DEL BLOQUE EDITABLE ====================== */

if(location.pathname.replace(/\/+$/,"")!=="") return; // solo en la home

var BASE=(function(){try{var e=document.currentScript;if(e&&e.src)return e.src.replace(/[^\/]+$/,"");}catch(x){}return "";})();

var CSS="/* INICIO custom: combos-river-collab */"
+".mn-rvc{position:relative;overflow:hidden;overflow-x:clip;margin:0 0 28px;padding:30px 0 26px;color:#111;"
+"background-color:#f3f1ec;background-image:"
+"linear-gradient(118deg,transparent 0 64%,#111 64% 64.6%,#D6001C 64.6% 81.4%,#111 81.4% 82%,transparent 82%),"
+"repeating-linear-gradient(0deg,rgba(0,0,0,.018) 0 2px,transparent 2px 4px)}"
+".mn-rvc__in{position:relative;max-width:1180px;margin:0 auto;padding:0 16px}"
+".mn-rvc__head{text-align:center;margin:0 auto 18px;max-width:640px}"
+".mn-rvc__chip{display:inline-block;background:#111;color:#fff;font:700 10.5px/1 Poppins,sans-serif;letter-spacing:.06em;"
+"padding:7px 12px;border-radius:14px;margin-bottom:12px;line-height:1.35}"
+".mn-rvc__kick{display:table;margin:0 auto 6px;background:#fff;border-radius:6px;padding:4px 8px;color:#D6001C;font:700 13px/1.2 Poppins,sans-serif;text-transform:uppercase;letter-spacing:.04em}"
+".mn-rvc__t{margin:0 0 10px;font-family:MnAnton,Montserrat,sans-serif;font-weight:400;font-size:clamp(34px,9.5vw,64px);"
+"line-height:.95;color:#111;text-wrap:balance;-webkit-text-stroke:.14em #f3f1ec;paint-order:stroke fill}"
+".mn-rvc__p{margin:0 auto;font:400 14px/1.45 Poppins,sans-serif;color:#333;max-width:520px;background:rgba(243,241,236,.82);border-radius:8px;padding:2px 6px}"
+".mn-rvc__grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}"
+".mn-rvc__card{position:relative;display:flex;flex-direction:column;background:#fff;border-radius:14px;overflow:hidden;"
+"box-shadow:0 10px 26px rgba(0,0,0,.14);border:2px solid #111}"
+".mn-rvc__ph{display:block;position:relative;aspect-ratio:1/1;background:#eee}"
+".mn-rvc__ph img{display:block;width:100%;height:100%;object-fit:cover}"
+".mn-rvc__off{position:absolute;top:8px;left:8px;background:#D6001C;color:#fff;font:700 12px/1 Poppins,sans-serif;padding:6px 8px;border-radius:6px;transform:rotate(-4deg)}"
+".mn-rvc__b{display:flex;flex-direction:column;gap:4px;padding:10px 10px 12px;flex:1}"
+".mn-rvc__n{margin:0;font:800 14px/1.2 Montserrat,sans-serif;color:#111;text-transform:uppercase}"
+".mn-rvc__q{font:400 12px/1.3 Poppins,sans-serif;color:#555}"
+".mn-rvc__pr{margin-top:auto;padding-top:4px;font:700 18px/1.1 Poppins,sans-serif;color:#111}"
+".mn-rvc__pr s{display:block;font-weight:400;font-size:12px;color:#888}"
+".mn-rvc__f{margin:6px 0 0}"
+".mn-rvc__buy{display:block;width:100%;border:0;border-radius:9px;background:#D6001C;color:#fff;font:700 13px/1 Poppins,sans-serif;"
+"padding:12px 6px;cursor:pointer;transition:background .2s}"
+".mn-rvc__buy:hover,.mn-rvc__buy:focus{background:#a80016;color:#fff}"
+".mn-rvc__ver{display:block;text-align:center;margin-top:7px;font:600 12px/1 Poppins,sans-serif;color:#111;text-decoration:underline}"
+".mn-rvc__ft{margin-top:22px}"
+".mn-rvc__fl{display:table;margin:0 auto 10px;background:#fff;border-radius:6px;padding:5px 9px;text-align:center;font:700 12px/1 Poppins,sans-serif;text-transform:uppercase;letter-spacing:.05em;color:#111}"
+".mn-rvc__fs{display:flex;gap:10px;overflow-x:auto;scroll-snap-type:x mandatory;padding:4px 2px 8px;-webkit-overflow-scrolling:touch;scrollbar-width:none}"
+".mn-rvc__fs::-webkit-scrollbar{display:none}"
+".mn-rvc__fs img{flex:0 0 46%;width:46%;aspect-ratio:9/16;height:auto;object-fit:cover;border-radius:12px;scroll-snap-align:center;"
+"border:3px solid #fff;box-shadow:0 6px 16px rgba(0,0,0,.18);background:#ddd}"
+"@media (min-width:768px){"
+".mn-rvc{padding:48px 0 44px;margin-bottom:40px}"
+".mn-rvc__in{display:grid;grid-template-columns:1.35fr 1fr;gap:20px 40px;align-items:center}"
+".mn-rvc__head{grid-column:1 / -1}"
+".mn-rvc__grid{gap:20px}"
+".mn-rvc__b{padding:14px 16px 16px}"
+".mn-rvc__n{font-size:18px}.mn-rvc__q{font-size:13px}.mn-rvc__pr{font-size:24px}.mn-rvc__pr s{font-size:14px}"
+".mn-rvc__buy{font-size:14px;padding:14px 8px}"
+".mn-rvc__ft{margin-top:0}"
+".mn-rvc__fs{overflow:visible;justify-content:center;gap:0;padding:10px 0}"
+".mn-rvc__fs img{flex:0 0 34%;width:34%}"
+".mn-rvc__fs img:nth-child(1){transform:rotate(-7deg) translateX(14%)}"
+".mn-rvc__fs img:nth-child(2){transform:translateY(-14px);position:relative;z-index:1}"
+".mn-rvc__fs img:nth-child(3){transform:rotate(7deg) translateX(-14%)}}"
+"/* FIN custom */";

function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;"}[c];});}

function card(p){
  var url="/productos/"+p[2]+"/";
  return "<article class=\"mn-rvc__card\">"
   +"<a class=\"mn-rvc__ph\" href=\""+url+"\"><img src=\""+BASE+"img/"+p[8]+"\" width=\"640\" height=\"640\" alt=\""+esc(p[3]+" - "+p[4])+"\" loading=\"eager\">"
   +(p[7]?"<span class=\"mn-rvc__off\">"+esc(p[7])+"</span>":"")+"</a>"
   +"<div class=\"mn-rvc__b\"><h3 class=\"mn-rvc__n\">"+esc(p[3])+"</h3><span class=\"mn-rvc__q\">"+esc(p[4])+"</span>"
   +"<div class=\"mn-rvc__pr\">"+(p[6]?"<s>$"+esc(p[6])+"</s>":"")+"$"+esc(p[5])+"</div>"
   +"<form class=\"mn-rvc__f js-product-form\" method=\"post\" action=\"/comprar/\">"
   +"<input type=\"hidden\" name=\"add_to_cart\" value=\""+p[0]+"\"><input type=\"hidden\" name=\"variant_id\" value=\""+p[1]+"\"><input type=\"hidden\" name=\"quantity\" value=\"1\">"
   +"<button type=\"submit\" class=\"mn-rvc__buy js-addtocart js-prod-submit-form\" data-mini=\""+BASE+"img/"+p[8]+"\" data-nom=\""+esc(p[3]+" - "+p[4].split(" ")[0]+" stickers")+"\" data-pr=\""+esc(p[5])+"\">Agregar al carrito</button>"
   +"</form><a class=\"mn-rvc__ver\" href=\""+url+"\">Ver combo</a></div></article>";
}

function build(){
  var st=document.createElement("style");st.id="mn-rvc-css";st.textContent=CSS;document.head.appendChild(st);
  var cards="";for(var i=0;i<P.length;i++)cards+=card(P[i]);
  var fotos="";for(var j=0;j<FOTOS.length;j++)fotos+="<img src=\""+BASE+"img/"+FOTOS[j]+"\" width=\"450\" height=\"800\" alt=\"Sticker de River en la cancha\" loading=\"lazy\">";
  var s=document.createElement("section");
  s.id="mn-rvc";s.className="mn-rvc";s.setAttribute("aria-label",TITULO);
  s.innerHTML="<div class=\"mn-rvc__in\"><div class=\"mn-rvc__head\"><span class=\"mn-rvc__chip\">"+esc(CHIP)+"</span>"
   +"<span class=\"mn-rvc__kick\">"+esc(KICKER)+"</span><h2 class=\"mn-rvc__t\">"+esc(TITULO)+"</h2><p class=\"mn-rvc__p\">"+esc(TEXTO)+"</p></div>"
   +"<div class=\"mn-rvc__grid\">"+cards+"</div>"
   +"<div class=\"mn-rvc__ft\"><span class=\"mn-rvc__fl\">"+esc(FOTOS_TXT)+"</span><div class=\"mn-rvc__fs\">"+fotos+"</div></div></div>";
  // Aviso "Agregado al carrito": el tema deja datos del producto anterior; se pisan 6 s (mismo arreglo que combos.js)
  s.addEventListener("click",function(ev){
    var b=ev.target.closest?ev.target.closest(".mn-rvc__buy"):null;if(!b)return;
    var url=b.getAttribute("data-mini")||"",nom=b.getAttribute("data-nom")||"",pr=b.getAttribute("data-pr")||"";
    var precio=pr?("$"+pr+(pr.indexOf(",")<0?",00":"")):"";
    var fin=Date.now()+6000;
    function poner(cls,val){var es=document.querySelectorAll("."+cls),ok=es.length>0;
      for(var i=0;i<es.length;i++){if(es[i].textContent!==val){es[i].textContent=val;ok=false;}}return ok;}
    function ponerImg(){var es=document.querySelectorAll(".js-cart-notification-item-img"),ok=es.length>0;
      for(var i=0;i<es.length;i++){if(es[i].getAttribute("srcset")){es[i].removeAttribute("srcset");ok=false;}
        if(es[i].getAttribute("src")!==url){es[i].src=url;es[i].alt=nom;ok=false;}}return ok;}
    var iv=setInterval(function(){var a=ponerImg(),b1=poner("js-cart-notification-item-name",nom),
      c=poner("js-cart-notification-item-quantity","1"),d=poner("js-cart-notification-item-price",precio);
      if((a&&b1&&c&&d)||Date.now()>fin)clearInterval(iv);},120);
  });
  return s;
}

function init(){
  if(document.getElementById("mn-rvc"))return true;
  var sl=document.querySelector("[data-store=\"home-slider\"]");
  if(!sl)return false;
  sl.appendChild(build());
  return true;
}

function run(){
  if(init())return;
  var mo=new MutationObserver(function(){if(init())mo.disconnect();});
  mo.observe(document.documentElement,{childList:true,subtree:true});
  setTimeout(function(){mo.disconnect();},15000);
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",run);else run();
window.addEventListener("pageshow",function(){init();});
})();
// FIN custom
