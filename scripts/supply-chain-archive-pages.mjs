import {readFile,writeFile} from 'node:fs/promises';
// Only deployed metadata changes. The archived source, data and UI remain intact.
export default function supplyChainArchivePages(){return {name:'supply-chain-archive-metadata',hooks:{
 'astro:build:done':async({dir})=>{
  for(const date of ['20260817','20261201']){
   const route=`intelligence/supply-chain-map/historical/${date}/`;
   const file=new URL(route+'index.html',dir),url='https://iamrobin.ai/'+route;
   const source=await readFile(file,'utf8');
   const html=source.replace(/(<meta name="robots" content=")[^"]+("\s*\/?>)/,'$1noindex, follow$2')
    .replace(/(<link rel="canonical" href=")[^"]+(")/,`$1${url}$2`)
    .replace(/(<meta property="og:url" content=")[^"]+(")/,`$1${url}$2`);
   await writeFile(file,html);
  }
 }
}};}
