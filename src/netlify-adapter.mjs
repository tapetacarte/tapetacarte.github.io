import {getDatabase} from '@netlify/database';
import {getStore} from '@netlify/blobs';
const env=k=>Netlify.env.get(k);
export function createEnv(context){
  let db=getDatabase(), store=getStore({name:env('TTC_MODE')==='live'?'ttc-orders-live':'ttc-orders-test',consistency:'strong'});
  const DB={prepare(sql){let n=0;let q=sql.replace(/\?/g,()=>'$'+(++n));if(q.startsWith('INSERT OR IGNORE'))q=q.replace('INSERT OR IGNORE','INSERT')+' ON CONFLICT DO NOTHING';
    return {bind(...args){const exec=()=>db.sql.unsafe(q,args).execute();return {first:async()=>(await exec())[0]??null,all:async()=>({results:await exec()}),run:exec}}}}};
  const FILES={head:async k=>{let m=await store.getMetadata(k);return m?{size:m.metadata.size}:null},
    get:async(k,options)=>{let v=await store.get(k,{type:'arrayBuffer'});if(v===null)return null;return {size:v.byteLength,arrayBuffer:async()=>options?.range?v.slice(options.range.offset,options.range.offset+options.range.length):v,body:new Blob([v]).stream()}},
    put:async(k,body,opt)=>{let b=await new Response(body).arrayBuffer();let r=await store.set(k,b,{onlyIfNew:true,metadata:{size:b.byteLength}});return r.modified?{}:null},
    delete:k=>store.delete(k)};
  return {DB,FILES,store,TTC_MODE:env('TTC_MODE')||'test',STRIPE_KEY:env('STRIPE_KEY'),STRIPE_WEBHOOK_SECRET:env('STRIPE_WEBHOOK_SECRET'),ORDER_EMAIL:env('ORDER_EMAIL')||'atti.contactpro@gmail.com',MAIL_FROM:env('MAIL_FROM'),RESEND_KEY:env('RESEND_KEY'),EMAIL_NOTIFICATIONS_READY:env('EMAIL_NOTIFICATIONS_READY'),SHIPPING_CENTS:env('SHIPPING_CENTS')||'0',PUBLIC_ORIGIN:env('PUBLIC_ORIGIN'),IP:context?.ip||'unknown'};
}
