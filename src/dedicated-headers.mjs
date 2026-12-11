export function isDedicatedPath(path){return path==="/projects/dedicated"||path.startsWith("/projects/dedicated/");}
export async function dedicatedAsset(request,env){
 if(!["GET","HEAD"].includes(request.method))return new Response("Method not allowed",{status:405,headers:{Allow:"GET, HEAD"}});
 const asset=await env.ASSETS.fetch(request);
 const response=new Response(asset.body,asset);
 response.headers.set("Permissions-Policy","camera=(), microphone=(), geolocation=(self), payment=(), usb=()");
 response.headers.set("Referrer-Policy","no-referrer");
 return response;
}
