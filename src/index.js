const json=(data,status=200)=>new Response(JSON.stringify(data),{status,headers:{"Content-Type":"application/json; charset=utf-8","Cache-Control":"no-store"}});
async function body(req){try{return await req.json()}catch{return null}}
async function isAdmin(req,env){
  // Require Cloudflare Access assertion. Before production, validate its JWT signature,
  // issuer and AUD against your Cloudflare Access application. Never rely on header presence alone.
  const assertion=req.headers.get("Cf-Access-Jwt-Assertion");
  if(!assertion)return false;
  // Placeholder fail-closed until Access JWT verification is configured.
  // Replace with cryptographic JWT verification and allow only env.ADMIN_EMAIL.
  return false;
}
export default {
 async fetch(req,env){
  const url=new URL(req.url),p=url.pathname;
  if(!p.startsWith("/api/"))return env.ASSETS.fetch(req);
  if(req.method==="OPTIONS")return new Response(null,{headers:{"Access-Control-Allow-Origin":url.origin,"Access-Control-Allow-Methods":"GET,POST,PUT,OPTIONS","Access-Control-Allow-Headers":"Content-Type"}});
  try{
   if(p==="/api/public"&&req.method==="GET"){
    const [settings,courses,notices]=await Promise.all([
      env.DB.prepare("SELECT key,value FROM settings").all(),
      env.DB.prepare("SELECT id,title,description FROM courses WHERE active=1 ORDER BY sort_order,id").all(),
      env.DB.prepare("SELECT id,title,body,created_at FROM notices WHERE published=1 ORDER BY id DESC LIMIT 20").all()
    ]);
    return json({settings:Object.fromEntries(settings.results.map(x=>[x.key,x.value])),courses:courses.results,notices:notices.results});
   }
   if(p==="/api/admissions"&&req.method==="POST"){
    const d=await body(req);if(!d||!d.student_name||!d.father_name||!d.phone||!d.class_name)return json({error:"Required fields missing"},400);
    const clean=k=>String(d[k]||"").trim().slice(0,k==="message"?500:120);
    await env.DB.prepare("INSERT INTO admissions(student_name,father_name,phone,class_name,city,message) VALUES(?,?,?,?,?,?)")
      .bind(clean("student_name"),clean("father_name"),clean("phone"),clean("class_name"),clean("city"),clean("message")).run();
    return json({ok:true},201);
   }
   if(p.startsWith("/api/admin/")){
    if(!await isAdmin(req,env))return json({error:"Admin access is not configured. Protect this app with Cloudflare Access and complete JWT verification first."},403);
    if(p==="/api/admin/all"&&req.method==="GET"){
      const [s,c,n,a]=await Promise.all([
       env.DB.prepare("SELECT key,value FROM settings").all(),
       env.DB.prepare("SELECT * FROM courses ORDER BY sort_order,id").all(),
       env.DB.prepare("SELECT * FROM notices ORDER BY id DESC").all(),
       env.DB.prepare("SELECT * FROM admissions ORDER BY id DESC LIMIT 500").all()]);
      return json({settings:Object.fromEntries(s.results.map(x=>[x.key,x.value])),courses:c.results,notices:n.results,admissions:a.results});
    }
    if(p==="/api/admin/settings"&&req.method==="PUT"){
      const d=await body(req);if(!d||typeof d!=="object")return json({error:"Invalid settings"},400);
      const allowed=["academy_name","tagline","address","phone","whatsapp","email","facebook","instagram","tiktok","youtube","logo_url"];
      const stmts=allowed.filter(k=>k in d).map(k=>env.DB.prepare("INSERT INTO settings(key,value,updated_at) VALUES(?,?,CURRENT_TIMESTAMP) ON CONFLICT(key) DO UPDATE SET value=excluded.value,updated_at=CURRENT_TIMESTAMP").bind(k,String(d[k]).slice(0,2000)));
      if(stmts.length)await env.DB.batch(stmts);return json({ok:true});
    }
    if(p==="/api/admin/courses"&&req.method==="POST"){
      const d=await body(req);if(!d?.title)return json({error:"Title required"},400);
      await env.DB.prepare("INSERT INTO courses(title,description) VALUES(?,?)").bind(String(d.title).slice(0,150),String(d.description||"").slice(0,1000)).run();return json({ok:true},201);
    }
    if(p==="/api/admin/notices"&&req.method==="POST"){
      const d=await body(req);if(!d?.title||!d?.body)return json({error:"Title and body required"},400);
      await env.DB.prepare("INSERT INTO notices(title,body) VALUES(?,?)").bind(String(d.title).slice(0,150),String(d.body).slice(0,2000)).run();return json({ok:true},201);
    }
   }
   return json({error:"Not found"},404);
  }catch(e){return json({error:"Server error"},500);}
 }
};
