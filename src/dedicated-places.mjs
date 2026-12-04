// Google Maps candidate discovery, intentionally not connected to a public route yet.
// The caller must enforce budget, rate limiting, privacy consent and attribution.
export async function discoverCandidates({query,point,openOnly=true},key,fetcher=fetch){
 if(typeof key!=="string"||!key)throw new Error("Places not configured");
 if(typeof query!=="string"||query.length>120)throw new Error("Invalid search");
 const valid=Array.isArray(point)&&point.length===2&&point.every(Number.isFinite)&&Math.abs(point[0])<=90&&Math.abs(point[1])<=180;
 if(!valid&&!query.trim())throw new Error("Location required");
 const body={textQuery:"gluten free restaurants and bakeries"+(query.trim()?" in "+query.trim():""),pageSize:10,openNow:openOnly};
 if(valid&&!query.trim())body.locationBias={circle:{center:{latitude:Math.round(point[0]*100)/100,longitude:Math.round(point[1]*100)/100},radius:16000}};
 const res=await fetcher("https://places.googleapis.com/v1/places:searchText",{method:"POST",headers:{"Content-Type":"application/json","X-Goog-Api-Key":key,"X-Goog-FieldMask":"places.id,places.displayName,places.formattedAddress,places.businessStatus,places.currentOpeningHours,places.googleMapsUri,places.attributions"},body:JSON.stringify(body),signal:AbortSignal.timeout(10000)});
 if(!res.ok)throw new Error("Places search unavailable");
 const data=await res.json();
 return (data.places||[]).filter(p=>p.businessStatus==="OPERATIONAL"&&(!openOnly||p.currentOpeningHours?.openNow===true)).map(p=>({id:p.id,name:p.displayName?.text,address:p.formattedAddress,mapsUrl:p.googleMapsUri,openNow:p.currentOpeningHours?.openNow??null,attributions:p.attributions||[],classification:"unverified",provider:"Google Maps"}));
}
