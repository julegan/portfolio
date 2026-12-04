import {results,mapsUrl,externalSearch,directionsUrl} from "./model.mjs";
const $=id=>document.getElementById(id);
let records=[],metros={},point=null,query="",located=false,ready=false,mode="idle",requestId=0;
const make=(tag,text,cls)=>{const el=document.createElement(tag);if(text)el.textContent=text;if(cls)el.className=cls;return el;};
function link(label,url,cls){const a=make("a",label,cls);a.href=url;a.rel="noreferrer";return a;}
function clock(min){return new Intl.DateTimeFormat("en-US",{timeZone:"UTC",hour:"numeric",minute:"2-digit"}).format(new Date(Date.UTC(2026,0,1,0,min)));}
function card(k){
 const el=make("article",null,"kitchen"), body=make("div",null,"content");
 el.append(make("div",k.food,"food"),body);
 body.append(make("p",k.classification==="dedicated"?"Dedicated gluten-free kitchen":k.classification==="all-gf-menu"?"Entire GF food menu · facility unconfirmed":"Labeled GF options · cross-contact unconfirmed","classification"),make("h3",k.name),make("p",k.type+(k.distance===null?" · Distance not verified":" · "+k.distance.toFixed(1)+" mi (straight line)"),"meta"),make("p",k.address,"meta"));
 const h=k.availability;body.append(make("p",h.state==="scheduled-open"?"Published hours: open until "+clock(h.end)+(h.remaining<=30?" · Closing soon":""):h.state==="scheduled-closed"?"Scheduled closed":"Hours unconfirmed","hours"));
 const actions=make("div",null,"actions");actions.append(link("Get directions",directionsUrl(k),"action"),link("Menu / photos",k.menu,"action"),link("Google Maps",mapsUrl(k),"action"));body.append(actions);
 if(k.serviceNote)body.append(make("p",k.serviceNote,"meta"));
 const detail=make("details");detail.append(make("summary","Kitchen evidence"),make("p",k.evidence),make("p","Source checked "+k.checked+". Not real-time verification.","meta"),link("Kitchen source",k.source),make("p"),link("Published hours",k.hoursSource));body.append(detail);return el;
}
function render(force=false){
 if(!ready||mode==="idle"||mode==="locating")return;
 const options={point,query,openOnly:$("open").checked,dedicatedOnly:$("dedicated").checked,metros};
 const list=results(records,options);
 const all=options.openOnly?results(records,{...options,openOnly:false}):list;
 const extras=options.openOnly?all.filter(k=>k.availability.state!=="scheduled-open"):[];
 const priorOpen=new Set([...$("results").querySelectorAll("article[data-id] details[open]")].map(el=>el.closest("article").dataset.id));
 const focused=document.activeElement;
 // Avoid destroying focused controls on the minute timer.
 if($("results").contains(focused)&&!force)return;
 $("results").replaceChildren(...list.map(k=>{const el=card(k);el.dataset.id=k.id;if(priorOpen.has(k.id))el.querySelector("details").open=true;return el;}));
 $("context").textContent=(located?"Near your location":query?"Search: "+query:"Choose a city")+" · "+list.length+" matching source-checked listings";
 if(!list.length)$("results").append(make("p",extras.length?"No source-checked kitchens with published hours indicating they are open.":"No matching source-checked listings. Coverage is incomplete; this does not mean no suitable kitchens exist."));
 const broader=$("show-all");broader.hidden=!extras.length;broader.textContent="Show "+extras.length+" closed or unknown-hours options";
 const ext=$("external");ext.hidden=false;ext.href=externalSearch(query||"near me");
}
function locate(){
 const id=++requestId;mode="locating";$("show-all").hidden=true;$("locate").disabled=true;$("context").textContent="Finding your location…";
 if(!navigator.geolocation){failed();return;}
 navigator.geolocation.getCurrentPosition(p=>{if(id!==requestId)return;point=[p.coords.latitude,p.coords.longitude];query="";$("place").value="";located=true;mode="results";$("locate").disabled=false;render(true);},failed,{timeout:10000,maximumAge:0});
 function failed(){if(id!==requestId)return;mode="idle";located=false;point=null;$("locate").disabled=false;$("context").textContent="Location unavailable. Search a city or try again.";$("results").replaceChildren();$("external").hidden=true;}
}
$("locate").addEventListener("click",locate);
$("search").addEventListener("submit",e=>{e.preventDefault();const value=$("place").value.trim();if(!value){$("context").textContent="Enter a city or place.";return;}++requestId;$("locate").disabled=false;query=value;point=null;located=false;mode="results";render(true);});
$("show-all").addEventListener("click",()=>{$("open").checked=false;render(true);$("results-title").focus();});
for(const id of ["open","dedicated"])$(id).addEventListener("change",()=>render(true));
document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible"){if(located&&mode!=="locating")locate();else render();}});
setInterval(render,60000);
try{const response=await fetch("./kitchens.json",{cache:"no-cache"});if(!response.ok)throw Error();records=await response.json();const areas=await fetch("./metros.json",{cache:"no-cache"});if(!areas.ok)throw Error();metros=await areas.json();ready=true;if(mode==="results")render();else if(mode==="idle"){try{const p=await navigator.permissions?.query({name:"geolocation"});if(p?.state==="granted"&&mode==="idle")locate();}catch{}}}
catch{$("context").textContent="The kitchen directory could not load. Try reloading the page.";$("locate").disabled=true;}
