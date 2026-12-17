import worker from '../../src/worker.mjs';
import {createEnv} from '../../src/netlify-adapter.mjs';
export const config={path:'/api/*'};
export default async (req,context)=>{
 const path=new URL(req.url).pathname;
 try{
  const e=createEnv(context), pending=[];
  const result=await worker.fetch(req,e,{waitUntil:p=>pending.push(p)});
  await Promise.allSettled(pending);
  return result;
 }catch(error){
  console.error('API configuration or dependency error',error?.name);
  if(path==='/api/payment/config')return Response.json({enabled:false,testMode:true,unitCents:3500,shippingCents:0});
  return Response.json({detail:'Service momentanément indisponible.'},{status:503})
 }
}
