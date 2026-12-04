import {readFileSync,appendFileSync} from "node:fs";
const rows=JSON.parse(readFileSync(new URL("../dist/projects/dedicated/kitchens.json",import.meta.url)));
const urls=new Map();
for(const k of rows.filter(k=>k.status==="listed"))for(const url of new Set([k.source,k.hoursSource,k.menu])){
 if(!urls.has(url))urls.set(url,[]);urls.get(url).push(k.id);
}
const lines=["## DEDICATED source availability","HTTP accessibility is not evidence of current gluten-free practices or closure. Review exceptions manually; no records changed.",""];
for(const [url,ids] of urls){
 let note;
 try{const u=new URL(url);if(u.protocol!=="https:"||u.username||u.password)throw Error("invalid URL");
 const res=await fetch(u,{method:"HEAD",redirect:"manual",signal:AbortSignal.timeout(8000),headers:{"User-Agent":"DEDICATED-source-availability-check/1.0"}});
 note=res.status===200?"reachable":res.status===404||res.status===410?"review: source missing":res.status>=300&&res.status<400?"review: redirected": "review: HTTP "+res.status;
 }catch{note="review: unavailable";}
 lines.push("- "+ids.join(", ")+": "+note+" — "+url);
}
const today=Date.now();
for(const k of rows)if((today-Date.parse((k.hoursChecked||k.checked)+"T00:00:00Z"))/86400000>30)lines.push("- "+k.id+": published hours require recheck.");
const report=lines.join("\n")+"\n";console.log(report);if(process.env.GITHUB_STEP_SUMMARY)appendFileSync(process.env.GITHUB_STEP_SUMMARY,report);
