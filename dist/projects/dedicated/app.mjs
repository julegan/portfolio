import {results,mapsUrl,externalSearch} from "./model.mjs";
const $=id=>document.getElementById(id);
let records=[],point=null,query="",located=false,ready=false,mode="idle",requestId=0;
const make=(tag,text,cls)=>{const el=document.createElement(tag);if(text)el.textContent=text;if(cls)el.className=cls;return el;};
function link(label,url,cls){const a=make("a",label,cls);a.href=url;a.rel="noreferrer";return a;}
function clock(min){return new Intl.DateTimeFormat("en-US",{timeZone:"UTC",hour:"numeric",minute:"2-digit"}).format(new Date(Date.UTC(2026,0,1,0,min)));}
function card(k){
 const el=make("article",null,"kitchen"), body=make("div",null,"content");
 el.append(make("div",k.food,"food"),body);
 body.append(make("p",k.classification==="dedicated"?"Dedicated gluten-free kitchen":"Labeled GF options · cross-contact unconfirmed","classification"),make("h3",k.name),make("p",k.type+(k.distance===null?" · Distance unavailable":" · "+k.distance.toFixed(1)+" mi (straight line)"),"meta"),make("p",k.address,"meta"));
 const h=k.availability;body.append(make("p",h.state==="scheduled-open"?"Scheduled open until "+clock(h.end):h.state==="scheduled-closed"?"Scheduled closed":"Hours unconfirmed","hours"));
 const actions=make("div",null,"actions");actions.append(link("Google Maps",mapsUrl(k),"action"),link("Menu / photos",k.menu,"action"));body.append(actions);
 const detail=make("details");detail.append(make("summary","Kitchen evidence"),make("p",k.evidence),make("p","Source checked "+k.checked+". Not real-time verification.","meta"),link("Kitchen source",k.source),make("p"),link("Published hours",k.hoursSource));body.append(detail);return el;
}
function render(){
 if(!ready||mode==="idle"||mode==="locating")return;
 const list=results(records,{point,query,openOnly:$("open").checked,dedicatedOnly:$("dedicated").checked});
 $("results").replaceChildren(...list.map(card));
 $("context").textContent=(located?"Near your location":query?"Search: "+query:"Choose a city")+" · "+list.length+" matching starter listings";
 if(!list.length)$("results").append(make("p","No matching listings in the starter data. This does not mean no suitable kitchens exist. Try showing closed/unknown hours or searching Google Maps."));
 const ext=$("external");ext.hidden=false;ext.href=externalSearch(query||"near me");
}
function locate(){
 const id=++requestId;mode="locating";$("locate").disabled=true;$("context").textContent="Finding your location…";
 if(!navigator.geolocation){failed();return;}
 navigator.geolocation.getCurrentPosition(p=>{if(id!==requestId)return;point=[p.coords.latitude,p.coords.longitude];query="";$("place").value="";located=true;mode="results";$("locate").disabled=false;render();},failed,{timeout:10000,maximumAge:0});
 function failed(){if(id!==requestId)return;mode="idle";located=false;point=null;$("locate").disabled=false;$("context").textContent="Location unavailable. Search a city or try again.";$("results").replaceChildren();$("external").hidden=true;}
}
$("locate").addEventListener("click",locate);
$("search").addEventListener("submit",e=>{e.preventDefault();const value=$("place").value.trim();if(!value){$("context").textContent="Enter a city or place.";return;}++requestId;$("locate").disabled=false;query=value;point=null;located=false;mode="results";render();});
for(const id of ["open","dedicated"])$(id).addEventListener("change",render);
document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible"){if(located&&mode!=="locating")locate();else render();}});
setInterval(render,60000);
try{const response=await fetch("./kitchens.json",{cache:"no-cache"});if(!response.ok)throw Error();records=await response.json();ready=true;if(mode==="results")render();else if(mode==="idle"){try{const p=await navigator.permissions?.query({name:"geolocation"});if(p?.state==="granted"&&mode==="idle")locate();}catch{}}}
catch{$("context").textContent="The kitchen directory could not load. Try reloading the page.";$("locate").disabled=true;}
