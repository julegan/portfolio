// Offline review helper. Reads a manually obtained OSM Overpass JSON export.
// Does not contact public OSM services, mutate the directory or assign kitchen status.
import {readFileSync} from "node:fs";
export function candidates(payload){
 if(!Array.isArray(payload?.elements))throw Error("Expected OSM elements array");
 return payload.elements.filter(e=>["node","way","relation"].includes(e.type)&&Number.isSafeInteger(e.id)&&typeof e.tags?.name==="string"&&["yes","only"].includes(e.tags["diet:gluten_free"])&&!e.tags.disused&&!e.tags.abandoned&&!e.tags["disused:amenity"]&&!e.tags["disused:shop"]&&!e.tags["abandoned:amenity"]&&["restaurant","cafe","fast_food","food_court","pub","bar","ice_cream"].includes(e.tags.amenity||"")||false)
 .map(e=>({name:e.tags.name,osmUrl:"https://www.openstreetmap.org/"+e.type+"/"+e.id,dietTag:e.tags["diet:gluten_free"],classification:"unverified",review:"Check business website, exact address, and current kitchen policy."}));
}
export function reviewExport(payload){
 const food=candidates(payload);
 // Bakeries use shop=bakery rather than amenity.
 for(const e of payload.elements){
 if(!["node","way","relation"].includes(e.type)||!Number.isSafeInteger(e.id)||typeof e.tags?.name!=="string"||e.tags.shop!=="bakery"||!["yes","only"].includes(e.tags["diet:gluten_free"])||e.tags.disused||e.tags.abandoned||e.tags["disused:shop"]||e.tags["abandoned:shop"])continue;
 const osmUrl="https://www.openstreetmap.org/"+e.type+"/"+e.id;
 if(!food.some(x=>x.osmUrl===osmUrl))food.push({name:e.tags.name,osmUrl,dietTag:e.tags["diet:gluten_free"],classification:"unverified",review:"Check business website, exact address, and current kitchen policy."});
 }
 return {attribution:"© OpenStreetMap contributors — https://www.openstreetmap.org/copyright (ODbL)",candidates:food};
}
if(process.argv[1]?.endsWith("dedicated-osm-candidates.mjs")){
 if(!process.argv[2])throw Error("Usage: node scripts/dedicated-osm-candidates.mjs export.json");
 console.log(JSON.stringify(reviewExport(JSON.parse(readFileSync(process.argv[2],"utf8"))),null,2));
}
