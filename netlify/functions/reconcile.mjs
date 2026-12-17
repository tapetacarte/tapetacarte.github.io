import worker from '../../src/worker.mjs';
import {createEnv} from '../../src/netlify-adapter.mjs';
export const config={schedule:'*/10 * * * *'};
export default async (_req,context)=>{
 const pending=[];await worker.scheduled(null,createEnv(context),{waitUntil:p=>pending.push(p)});
 await Promise.allSettled(pending);return new Response('OK');
}
