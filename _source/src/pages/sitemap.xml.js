import projects from '../projects.json'
export function GET({site}) {
 const urls=['/', ...projects.map(p=>'/research/'+p.slug+'/')]
 return new Response('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+urls.map(u=>'<url><loc>'+new URL(u,site).href+'</loc></url>').join('\n')+'\n</urlset>\n',{headers:{'Content-Type':'application/xml'}})
}
