(function(){
var K="moha_consent",ID=document.currentScript.getAttribute("data-id"),b=document.getElementById("cb");
b.style.cssText="display:none;position:fixed;left:0;right:0;bottom:0;background:#0e1a2b;color:#fff;padding:14px 20px calc(18px + env(safe-area-inset-bottom,0px));z-index:2147483000;flex-wrap:wrap;gap:12px;align-items:center;justify-content:center;touch-action:manipulation";
["cba","cbd"].forEach(function(i){var e=document.getElementById(i);e.style.minHeight="44px";e.style.minWidth="96px";e.style.padding="12px 24px";e.style.touchAction="manipulation"});
var ar=(document.documentElement.getAttribute("lang")||"").toLowerCase().indexOf("ar")===0,sp=b.querySelector("span");
if(sp){sp.innerHTML=ar?'نستخدم ملفات تعريف الارتباط لتحليل زيارات الموقع. لا تعمل التحليلات إلا بموافقتك. <a style="color:#e7c878" href="/ar-privacy">الخصوصية</a>':'We use cookies to analyse visits to this site. Analytics does not run unless you accept. <a style="color:#e7c878" href="/privacy">Privacy</a>';}
window.dataLayer=window.dataLayer||[];
function g(){dataLayer.push(arguments)}
function wipe(){
  window["ga-disable-"+ID]=true;
  if(window.__ga){g("consent","update",{analytics_storage:"denied"})}
  var host=location.hostname,parts=host.split("."),doms=[host,"."+host];
  if(parts.length>2)doms.push("."+parts.slice(-2).join("."),"."+parts.slice(-3).join("."));
  document.cookie.split(";").forEach(function(c){
    var n=c.split("=")[0].trim();
    if(n==="_ga"||n.indexOf("_ga_")===0){
      document.cookie=n+"=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/";
      doms.forEach(function(d){document.cookie=n+"=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/;domain="+d});
    }
  });
}
function load(){
  window["ga-disable-"+ID]=false;
  if(window.__ga){g("consent","update",{analytics_storage:"granted"});return}
  window.__ga=1;
  g("consent","default",{analytics_storage:"granted",ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied"});
  var s=document.createElement("script");s.async=1;s.src="https://www.googletagmanager.com/gtag/js?id="+ID;document.head.appendChild(s);
  g("js",new Date());
  g("config",ID,{allow_google_signals:false,allow_ad_personalization_signals:false});
}
function show(){b.style.display="flex"}
function hide(){b.style.display="none"}
var v=null;try{v=localStorage.getItem(K)}catch(e){}
if(v==="yes")load();else{window["ga-disable-"+ID]=true;if(v!=="no")show()}
function bind(el,fn){var done=0;function h(e){if(e&&e.preventDefault)e.preventDefault();if(done)return;done=1;setTimeout(function(){done=0},400);fn()}el.addEventListener("click",h);el.addEventListener("touchend",h)}
bind(document.getElementById("cba"),function(){try{localStorage.setItem(K,"yes")}catch(e){}hide();load()});
bind(document.getElementById("cbd"),function(){try{localStorage.setItem(K,"no")}catch(e){}hide();wipe()});
window.mohaCookieSettings=function(){try{localStorage.removeItem(K)}catch(e){}wipe();show()};
})();
