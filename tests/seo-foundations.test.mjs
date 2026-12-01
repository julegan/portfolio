import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {join} from "node:path";

const root=join(process.cwd(),"dist");
const pages=[
  ["index.html","https://julieowens.me/"],
  ["projects/index.html","https://julieowens.me/projects/"],
  ["projects/shows/index.html","https://julieowens.me/projects/shows/"],
  ["projects/draping-mirror/index.html","https://julieowens.me/projects/draping-mirror/"],
  ["projects/color-lab/index.html","https://julieowens.me/projects/color-lab/"],
  ["projects/tubes/index.html","https://julieowens.me/projects/tubes/"],
  ["projects/svg-hopper/index.html","https://julieowens.me/projects/svg-hopper/"],
  ["projects/chaos/index.html","https://julieowens.me/projects/chaos/"],
  ["projects/possible-realities/index.html","https://julieowens.me/projects/possible-realities/"],
  ["projects/relationships/index.html","https://julieowens.me/projects/relationships/"],
  ["projects/without-coordinates/index.html","https://julieowens.me/projects/without-coordinates/"]
];

test("public pages have descriptions, canonicals and sitemap entries",()=>{
  const sitemap=readFileSync(join(root,"sitemap.xml"),"utf8");
  const robots=readFileSync(join(root,"robots.txt"),"utf8");
  assert(robots.includes("Sitemap: https://julieowens.me/sitemap.xml"));
  for(const [page,url] of pages){
    const html=readFileSync(join(root,page),"utf8");
    assert.match(html,/<meta name="description" content="[^"]+"/,page+" description");
    assert(html.includes('<link rel="canonical" href="'+url+'">'),page+" canonical");
    assert(sitemap.includes("<loc>"+url+"</loc>"),page+" sitemap");
  }
});
