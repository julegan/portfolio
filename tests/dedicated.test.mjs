import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {hours,miles,results,mapsUrl,directionsUrl,evidenceCurrent,normalizeSearch} from "../dist/projects/dedicated/model.mjs";
import {dedicatedAsset,isDedicatedPath} from "../src/dedicated-headers.mjs";
const records=JSON.parse(readFileSync(new URL("../dist/projects/dedicated/kitchens.json",import.meta.url)));
const metros=JSON.parse(readFileSync(new URL("../dist/projects/dedicated/metros.json",import.meta.url)));
const now=new Date("2026-12-03T23:00:00Z");
test("seed provenance and no unsupported distances",()=>{for(const k of records){assert.match(k.source,/^https:\/\//);assert.match(k.hoursSource,/^https:\/\//);if(k.coordinates)assert.ok(k.coordinateSource);assert.match(mapsUrl(k),/^https:\/\/www.google.com\/maps\/search/);}});
test("local Thursday hours and closed boundary",()=>{assert.equal(hours(records[0],now).state,"scheduled-open");assert.equal(hours(records[0],new Date("2026-12-04T04:00:00Z")).state,"scheduled-closed");assert.equal(hours(records[0],new Date("2027-02-01")).state,"unknown");});
test("dedicated first, no invented distances, empty outside coverage",()=>{const a=results(records,{point:[45.51,-122.65],now,metros});assert.equal(a.length,4);assert.equal(a.at(-1).classification,"labeled");assert.equal(a.at(-1).distance,null);assert.equal(results(records,{point:[40,-105],now,metros,openOnly:false}).length,2);assert.equal(results(records,{query:"Tokyo",now}).length,0);assert.equal(results(records,{query:"Portland",dedicatedOnly:true,now,metros}).length,3);assert.equal(miles([0,0],[0,0]),0);});
test("metro matches without invented distance and known holiday closures",()=>{
 const d=results(records,{point:[39.74,-104.99],metros,now:new Date("2026-12-03T19:00:00Z")});assert.equal(d.length,2);assert.equal(d[0].distance,null);
 assert.equal(results(records,{query:"Boise",metros,openOnly:false}).length,1);
 assert.equal(results(records,{point:[35,139],metros,openOnly:false}).length,0);
 const oak=records.find(k=>k.id==="mariposa-oakland");assert.equal(hours(oak,new Date("2026-12-25T20:00:00Z")).state,"scheduled-closed");
 assert.equal(results(records,{query:"San Francisco",metros,dedicatedOnly:true,openOnly:false}).some(k=>k.id==="kitava-mission"),false);
});
test("closures and stale hours fail closed",()=>{assert.equal(results([{...records[0],status:"closed"}],{now}).length,0);assert.equal(results(records,{query:"Portland",now:new Date("2027-02-01")}).length,0);});
test("location permission scoped to project",async()=>{assert.equal(isDedicatedPath("/projects/dedicated/"),true);assert.equal(isDedicatedPath("/projects/dedicated-other"),false);const env={ASSETS:{fetch:async()=>new Response("ok",{headers:{"Permissions-Policy":"geolocation=()"}})}};const res=await dedicatedAsset(new Request("https://example.test/projects/dedicated/"),env);assert.match(res.headers.get("Permissions-Policy"),/geolocation=\(self\)/);assert.equal((await dedicatedAsset(new Request("https://example.test/projects/dedicated/",{method:"POST"}),env)).status,405);});

import {discoverCandidates} from "../src/dedicated-places.mjs";
test("provider results remain unverified; closed and unknown hours excluded",async()=>{
 let request;
 const fake=async(url,opts)=>{request={url,opts};return new Response(JSON.stringify({places:[{id:"a",businessStatus:"OPERATIONAL",currentOpeningHours:{openNow:true},displayName:{text:"Example"}},{id:"b",businessStatus:"CLOSED_PERMANENTLY"},{id:"c",businessStatus:"OPERATIONAL"}]}));};
 const list=await discoverCandidates({query:"",point:[45.523412,-122.67812]},"test-key",fake);
 assert.equal(list.length,1);assert.equal(list[0].classification,"unverified");assert.equal(JSON.parse(request.opts.body).locationBias.circle.center.latitude,45.52);assert.doesNotMatch(request.opts.headers["X-Goog-FieldMask"],/reviews|rating/);
 await assert.rejects(discoverCandidates({query:""}, "",fake));
});

test("multi-word search, split meal service, missing hours and independent evidence expiry",()=>{
 const mestizo=records.find(k=>k.id==="mestizo-pdx");
 assert.equal(hours(mestizo,new Date("2026-12-03T23:30:00Z")).state,"scheduled-closed");
 assert.equal(hours(mestizo,new Date("2026-12-04T01:00:00Z")).state,"scheduled-open");
 assert.equal(hours(records.find(k=>k.id==="petunias-pdx"),now).state,"unknown");
 assert.equal(results(records,{query:"Portland OR Mestizo",metros,openOnly:false,now}).length,1);
 assert.equal(normalizeSearch("Café, Portland"),"cafe portland");
 assert.equal(evidenceCurrent(mestizo,new Date("2027-04-01")),false);
 assert.equal(results(records,{query:"Portland",metros,openOnly:false,now:new Date("2027-04-01")}).length,0);
 assert.match(directionsUrl(mestizo),/^https:\/\/www.google.com\/maps\/dir\/\?api=1&destination=/);
});

import {reviewExport} from "../scripts/dedicated-osm-candidates.mjs";
test("offline OSM tags are unverified research leads, not kitchen evidence",()=>{
 const out=reviewExport({elements:[{type:"node",id:1,tags:{name:"Bakery",shop:"bakery","diet:gluten_free":"only"}},{type:"node",id:2,tags:{name:"Cafe",amenity:"cafe","diet:gluten_free":"yes"}},{type:"node",id:3,tags:{name:"Closed",amenity:"restaurant","diet:gluten_free":"only",disused:"yes"}},{type:"node",id:4,tags:{name:"Other",amenity:"restaurant"}}]});
 assert.equal(out.candidates.length,2);assert.ok(out.candidates.every(x=>x.classification==="unverified"));assert.match(out.attribution,/OpenStreetMap contributors/);
});
