import {readFileSync,writeFileSync} from 'node:fs'
const read=n=>readFileSync(new URL(n,import.meta.url),'utf8')
const code=read('core.mjs').replace(/^export /gm,'')
const page=read('index.html').replace(/^import .* from '.\/core.mjs'$/m,()=>code)
writeFileSync('WARROOM.html',page)
