import http from 'node:http';import fs from 'node:fs';
const inv=new Map();
http.createServer((req,res)=>{const j=(o)=>{res.writeHead(200,{'content-type':'application/json'});res.end(JSON.stringify(o))};
if(req.url==='/api/health')return j({status:'ok',mode:process.env.FNN_RPC?'fnn-rpc':'demo-payer'});
if(req.url==='/api/invoice'&&req.method==='POST'){const id='inv-'+Math.random().toString(16).slice(2,10);const o={id,amount:'5 CKB (testnet)',invoice:'fibt1'+Math.random().toString(16).slice(2,24),status:'open'};inv.set(id,o);return j(o)}
if(req.url.startsWith('/api/pay/')){const o=inv.get(req.url.slice(9));if(o)o.status='settled';return j(o||{status:'unknown'})}
res.writeHead(200,{'content-type':'text/html'});res.end(fs.readFileSync(new URL('./index.html',import.meta.url)))})
.listen(process.env.PORT||8787,()=>console.log('BriefMeter on',process.env.PORT||8787));
