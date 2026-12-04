const DAY = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
export const validPoint = p => Array.isArray(p) && p.length === 2 && p.every(Number.isFinite) && Math.abs(p[0]) <= 90 && Math.abs(p[1]) <= 180;
export function miles(a,b){
  if(!validPoint(a)||!validPoint(b)) return null;
  const rad = x => x*Math.PI/180;
  const d = Math.sin(rad(b[0]-a[0])/2)**2 + Math.cos(rad(a[0]))*Math.cos(rad(b[0]))*Math.sin(rad(b[1]-a[1])/2)**2;
  return 3958.76*2*Math.asin(Math.sqrt(Math.min(1,d)));
}
export function hours(k,now=new Date()){
  if(!k.hours || k.status!=="listed") return {state:"unknown"};
  const age=(+now-Date.parse(k.checked+"T00:00:00Z"))/86400000;
  if(!Number.isFinite(age)||age < -1||age>30) return {state:"unknown"};
  const parts=Object.fromEntries(new Intl.DateTimeFormat("en-US",{timeZone:k.zone,weekday:"short",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(now).map(p=>[p.type,p.value]));
  const day=DAY.indexOf(parts.weekday), minute=Number(parts.hour)*60+Number(parts.minute);
  const intervals=k.hours[day];
  if(!Array.isArray(intervals)) return {state:"unknown"};
  const period=intervals.find(([start,end])=>minute>=start&&minute<end);
  return period ? {state:"scheduled-open",end:period[1],remaining:period[1]-minute} : {state:"scheduled-closed"};
}
export function results(records,{point=null,query="",openOnly=true,dedicatedOnly=false,now=new Date()}={}){
  const q=query.trim().toLowerCase();
  const active=records.filter(k=>k.status==="listed"&&["dedicated","labeled"].includes(k.classification));
  const ranked=active.map(k=>({...k,distance:miles(point,k.coordinates),availability:hours(k,now)}));
  // Without an independently sourced coordinate, never imply a measured distance.
  const nearbyCities=new Set(ranked.filter(k=>k.distance!==null&&k.distance<=25).map(k=>k.city));
  return ranked.filter(k=>(!q||[k.city,k.address,k.name,k.type].join(" ").toLowerCase().includes(q))&&
    (!point||(k.distance!==null?k.distance<=25:nearbyCities.has(k.city)))&&
    (!dedicatedOnly||k.classification==="dedicated")&&(!openOnly||k.availability.state==="scheduled-open"))
    .sort((a,b)=>Number(b.classification==="dedicated")-Number(a.classification==="dedicated")||(a.distance??Infinity)-(b.distance??Infinity)||a.name.localeCompare(b.name));
}
export const mapsUrl = k => "https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(k.name+" "+k.address);
export const externalSearch = q => "https://www.google.com/maps/search/?api=1&query="+encodeURIComponent("gluten free restaurants "+q);
