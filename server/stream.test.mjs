import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { transform } from 'esbuild';
import { createChatHandler } from './chat.mjs';
const compiled=await transform(readFileSync(new URL('../src/chatStream.ts',import.meta.url),'utf8'),{loader:'ts',format:'esm'});
const { readChatStream }=await import('data:text/javascript;base64,'+Buffer.from(compiled.code).toString('base64'));
const env={AI_PROVIDER:'groq',AI_MODEL:'test',GROQ_API_KEY:'fake'};
const req={method:'POST',headers:{'content-type':'application/json',host:'localhost'},socket:{remoteAddress:'test'},body:{stream:true,messages:[{role:'user',content:'What does it solve?'}]}};
const encode=new TextEncoder();
function sink(){const chunks=[];return {chunks,statusCode:200,headers:{},setHeader(k,v){this.headers[k]=v;},write(s){chunks.push(s);},end(s){if(s)chunks.push(s);this.ended=true;},flushHeaders(){}};}
function responseFor(text){const bytes=encode.encode(text);return new Response(new ReadableStream({start(controller){for(let i=0;i<bytes.length;i+=3)controller.enqueue(bytes.slice(i,i+3));controller.close();}}));}

test('streams first delta before completion and preserves fragmented UTF-8',async()=>{
 let streamController, sent;
 const upstream=new ReadableStream({start(c){streamController=c;}});
 const res=sink();
 const handler=createChatHandler({env,fetchImpl:async(_,options)=>{sent=JSON.parse(options.body);return new Response(upstream);}});
 const pending=handler(req,res);
 streamController.enqueue(encode.encode('data: {"choices":[{"delta":{"content":"Hi "}}]}\n\n'));
 await new Promise(resolve=>setImmediate(resolve));
 assert.equal(res.chunks.length,1);assert.equal(res.ended,undefined);assert.equal(sent.stream,true);assert.equal(sent.max_tokens,650);
 assert.match(sent.messages[0].content,/40–80 words/);
 const rest=encode.encode('data: {"choices":[{"delta":{"content":"Naveen ✦"}}]}\r\n\r\ndata: [DONE]\n\n');
 for(let i=0;i<rest.length;i+=2)streamController.enqueue(rest.slice(i,i+2));
 streamController.close();await pending;
 let result='';await readChatStream(responseFor(res.chunks.join('')),delta=>result+=delta);
 assert.equal(result,'Hi Naveen ✦');assert.equal(res.ended,true);
 assert.match(res.headers['Content-Type'],/ndjson/);
});

test('interrupted provider stream preserves partial output and sends a safe error',async()=>{
 const res=sink();
 await createChatHandler({env,fetchImpl:async()=>responseFor('data: {"choices":[{"delta":{"content":"Partial"}}]}\n\n')})(req,res);
 const events=res.chunks.map(s=>JSON.parse(s));assert.equal(events[0].delta,'Partial');assert.match(events[1].error,/interrupted/);assert.equal(events.some(e=>e.done),false);
 let partial='';await assert.rejects(readChatStream(responseFor(res.chunks.join('')),s=>partial+=s),/interrupted/);assert.equal(partial,'Partial');
});

test('empty streams and provider error payloads never report completion or expose provider details',async()=>{
 for(const payload of ['data: [DONE]\n\n','data: {"error":{"message":"private provider secret"}}\n\n']){
   const res=sink();await createChatHandler({env,fetchImpl:async()=>responseFor(payload)})(req,res);
   assert.match(res.chunks.join(''),/error/);assert.doesNotMatch(res.chunks.join(''),/private provider|"done"/);
 }
});

test('client rejects disconnected streams and handles pre-stream HTTP failures',async()=>{
 await assert.rejects(readChatStream(responseFor('{"delta":"Hello"}\n'),()=>{}),/interrupted/);
 await assert.rejects(readChatStream(new Response(JSON.stringify({error:'Please wait a minute.'}),{status:429}),()=>{}),/wait a minute/);
});
