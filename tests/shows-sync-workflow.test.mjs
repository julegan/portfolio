import assert from "node:assert/strict";
import {existsSync, readFileSync, readdirSync} from "node:fs";
import {test} from "node:test";
import {join} from "node:path";
import {fileURLToPath} from "node:url";

const dir=fileURLToPath(new URL("../.github/workflows/",import.meta.url));

test("The legacy Portfolio sync is retired, not scheduled or manually dispatchable",()=>{
  assert.equal(existsSync(join(dir,"sync-shows.yml")),false,
    "Remove the complete legacy workflow instead of leaving a manually runnable publishing job");
  assert.equal(existsSync(join(dir,"sync-shows.yaml")),false);
});

test("No active Portfolio workflow fetches or publishes the canonical SHOWS snapshot",()=>{
  const workflows=readdirSync(dir).filter(name=>/\.ya?ml$/.test(name));
  assert(workflows.length>0,"Retain normal Portfolio quality checks");
  for(const name of workflows){
    const content=readFileSync(join(dir,name),"utf8");
    for(const marker of [
      "raw.githubusercontent.com/julegan/shows/main/events.js",
      "scripts/trusted-shows-sync.cjs",
      "automation/shows-sync-",
      "Publish latest approved SHOWS events",
      "Publish trusted, append-only SHOWS event snapshot",
      "portfolio-shows-sync"
    ]) assert(!content.includes(marker),name+" must not reactivate the legacy sync: "+marker);
  }
});

test("The existing fallback and validation-only workflows remain available",()=>{
  for(const file of ["../../dist/projects/shows/index.html","../../dist/projects/shows/events.js"]){
    assert(existsSync(join(dir,file)),"Keep the retained fallback: "+file);
  }
  for(const name of ["accessibility.yml","security.yml","tubes.yml"]){
    assert(existsSync(join(dir,name)),"Keep Portfolio validation: "+name);
  }
});
