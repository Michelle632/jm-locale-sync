#!/usr/bin/env node
import { open } from 'node:fs/promises';
import { compareCatalogs, LIMITS } from './dist/locale.mjs';
const args=process.argv.slice(2);
const usage='Usage: node cli.mjs reference.json translation.json [--json] [--fail-on-findings]';
async function read(path){
 const file=await open(path,'r');
 try{const stat=await file.stat();if(!stat.isFile())throw new Error('Not a regular file: '+path);if(stat.size>LIMITS.characters)throw new Error('File exceeds 1 MiB: '+path);const buf=Buffer.alloc(LIMITS.characters+1);let offset=0;while(offset<buf.length){const {bytesRead}=await file.read(buf,offset,buf.length-offset,null);if(!bytesRead)break;offset+=bytesRead;}if(offset>LIMITS.characters)throw new Error('File exceeds 1 MiB: '+path);return new TextDecoder('utf-8',{fatal:true}).decode(buf.subarray(0,offset));}finally{await file.close();}
}
try{
 if(args.length===1&&args[0]==='--help'){console.log(usage);}
 else{
 const flags=new Set(args.filter(x=>x.startsWith('--'))), names=args.filter(x=>!x.startsWith('--'));
 if(names.length!==2||[...flags].some(x=>!['--json','--fail-on-findings'].includes(x)))throw new Error(usage);
 const report=compareCatalogs(await read(names[0]),await read(names[1]));
 if(flags.has('--json'))console.log(JSON.stringify(report,null,2));
 else{console.log('Matched: '+report.matched+'/'+report.sourceKeys+' | Findings: '+report.findings.length);for(const f of report.findings)console.log(f.kind+' '+JSON.stringify(f.key)+(f.kind==='placeholder'?' '+JSON.stringify({missing:f.missing,extra:f.extra}):''));}
 if(flags.has('--fail-on-findings')&&report.findings.length)process.exitCode=1;
 }
}catch(e){console.error(e.message);process.exitCode=2;}
