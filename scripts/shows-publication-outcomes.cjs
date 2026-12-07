const fs=require('node:fs');
const {parse}=require('./trusted-shows-sync.cjs');
function measure(base,canonical,accepted){
 const ids=new Set(base.map(e=>e.id)), current=new Set(accepted.map(e=>e.id));
 const additions=canonical.filter(e=>!ids.has(e.id));
 return {baselineRecords:base.length,canonicalRecords:canonical.length,newCanonicalIds:additions.length,automaticallyAccepted:additions.filter(e=>current.has(e.id)).length,remainingNewIds:additions.filter(e=>!current.has(e.id)).length};
}
if(require.main===module){
 const [base,canonical,accepted,out]=process.argv.slice(2);
 const read=p=>parse(fs.readFileSync(p,'utf8')).events;
 const m={runId:process.env.GITHUB_RUN_ID,attempt:process.env.GITHUB_RUN_ATTEMPT,...measure(read(base),read(canonical),read(accepted)),snapshotMatches:fs.readFileSync(canonical).equals(fs.readFileSync(accepted))};
 fs.writeFileSync(out,JSON.stringify(m,null,2)+'\n');
 console.log('## SHOWS portfolio sync outcomes\n\n| Measure | Value |\n|---|---:|\n'+Object.entries(m).filter(([k])=>!['runId','attempt'].includes(k)).map(([k,v])=>'| '+k+' | '+v+' |').join('\n')+'\n\nSnapshot acceptance is not Cloudflare deployment verification. Pending IDs may recur.');
}
module.exports={measure};
