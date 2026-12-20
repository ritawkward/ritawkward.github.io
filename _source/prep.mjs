import { existsSync, cpSync, mkdirSync } from 'node:fs';
if (existsSync('../assets')) {
  mkdirSync('public',{recursive:true});
  for (const f of ['assets','Rita-Wang-CV.pdf','robots.txt','.nojekyll']) cpSync('../'+f,'public/'+f,{recursive:true});
}
