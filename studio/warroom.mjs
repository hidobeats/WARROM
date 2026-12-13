import {readFileSync} from 'node:fs'
import {plan,review} from './core.mjs'
const read=path=>JSON.parse(readFileSync(path,'utf8'))
const [input,result]=process.argv.slice(2)
try {
 if(!input)throw Error('node warroom.mjs brief.json [result.json]')
 const b=read(input)
 console.log(result?review(b,read(result)).report:plan(b).prompt)
} catch(e){console.error(e.message);process.exitCode=1}
