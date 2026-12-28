const fs=require('fs'),{dirs,names,brands,forms}=require('./site.json')
const read=p=>fs.readFileSync(p,'utf8').replace(/^\uFEFF/,'')
const titles={'':'Inicio',about:'Sobre nosotros',services:'Servicios',contact:'Contacto',gallery:'Galería',reviews:'Reseñas',faq:'Preguntas frecuentes','service-areas':'Zonas de servicio',landscaping:'Paisajismo',irrigation:'Riego','lawn-maintenance':'Cuidado del césped','palm-care':'Cuidado de palmeras','tree-removal':'Tala de árboles','stump-grinding':'Trituración de tocones'}
const texts={about:'Organiza el trabajo por zonas y aclara el acceso al jardín antes de solicitar una visita.',contact:'Este formulario envía tu consulta a Hawk Guru Agency. No reserva una visita ni atiende emergencias.',gallery:'Consulta la galería original en inglés para ver las imágenes del proyecto.',reviews:'Las reseñas originales se conservan en inglés. Usa el selector de idioma para leerlas.',faq:'¿Qué incluye el cálculo? Las tareas seleccionadas por visita. ¿Necesito conocer los precios? Puedes solicitar información sin ingresarlos. ¿Se confirma una cita? No, la agencia recibe tu consulta.',landscaping:'Separa el jardín en canteros y zonas de césped. Indica qué plantas quieres conservar y qué residuos hay que retirar.',irrigation:'Anota los aspersores que necesitan limpieza y las zonas donde observas riego irregular. Separa reparaciones y mantenimiento.', 'lawn-maintenance':'Mide el área de césped en pies cuadrados y define la frecuencia de recogida de hojas y limpieza de bordes.', 'palm-care':'Cuenta las palmeras por zona y señala si se necesita retirar hojas caídas además de limpiar las copas.', 'tree-removal':'Indica cuántos árboles deseas retirar. Consulta por separado el retiro de ramas y la trituración de los tocones.', 'stump-grinding':'Cuenta los tocones y define si las astillas se quedan en el jardín o deben retirarse.'}
{ const id=0
 const src=dirs[id]+(id===2?'/out':'/dist'),dest='public-'+names[id],brand=brands[id]
 fs.cpSync(src,dest,{recursive:true});if(!id)fs.copyFileSync('pipes.svg',dest+'/pipes.svg')
 const photo=['/pipes.svg','/landscaping-hero.png','/real-crew.png',id===3?read(src+'/index.html').match(/<img src="([^"]+)"[^>]*class="person"/)[1]:''][id]
 const html=fs.readdirSync(src,{recursive:true}).filter(p=>p.endsWith('.html'))
 const paths=html.filter(p=>p.endsWith('index.html')&&!/404|_not-found/.test(p)).map(p=>'/'+p.replaceAll('\\','/').replace(/\/?index.html$/,''))
 if(id===1)for(const m of read(dirs[id]+'/src/App.tsx').matchAll(/<Route path="([^"]+)"/g))if(m[1]!=='/')paths.push(m[1])
 const pages=new Map(html.map(p=>[p,read(src+'/'+p)]))
 if(id===1)for(const path of paths.slice(1))pages.set(path.slice(1)+'/index.html',pages.get('index.html'))
 const city=id===1?'Tallahassee':'Miami'
 if(id===1||id===2)for(const p of [...paths]){
 const slug=p.split('/').pop(),title=titles[slug]||brand,summary=texts[slug]||brand+' · '+city+', Florida. '+(id===1?'Paisajismo, riego y mantenimiento de jardines.':'Árboles, palmeras, paisajismo y limpieza después de la poda.')
 const path='/es'+(p==='/'?'':p)
 paths.push(path)
 const nav=paths.filter(x=>!x.startsWith('/es')).map(x=>'<a href="/es'+(x==='/'?'':x)+'/">'+titles[x.split('/').pop()]+'</a>').join('')
 pages.set(path.slice(1)+'/index.html','<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+title+' | '+brand+'</title><style>body{margin:0}</style></head><body><nav class="localES" style="padding:10px 5vw;font-size:15px"><strong>'+brand+'</strong> · <a href="/es/">Inicio</a><a href="/es/#clean">Calculadora</a><a href="/es/contact/">Contacto</a></nav><main class="localES" id="localPage"><h1>'+(p==='/'?brand:title)+'</h1><p>'+summary+'</p><a href="#request" data-hg>Consultar con Hawk Guru ↗</a><hr>'+nav+'</main></body></html>')
 }
 const config={id,brand,photo,forms:forms[id],paths}
 fs.writeFileSync(dest+'/clean.js','window.batch='+JSON.stringify(config)+';\n'+read('clean.js').replaceAll("$('.localES')","$('#localPage')"))
 fs.copyFileSync('clean.css',dest+'/clean.css')
 for(const [p,s] of pages){
 const file=dest+'/'+p
 fs.mkdirSync(require('path').dirname(file),{recursive:true})
 let out=s.replace('</head>','<link rel="stylesheet" href="/clean.css"></head>').replace('</body>','<script src="/clean.js" defer></script></body>')
 if(id===3)out=out.replace(/<script[^>]+src="[^"]*(?:ClientRouter|crm.hawkguru.com)[^"]*"[^>]*><\/script>/g,'').replace(/<iframe[^>]*src="https:\/\/crm.hawkguru.com[^>]*>[\s\S]*?<\/iframe>/g,'<a class="hgContact" href="#request" data-hg>Hawk Guru Agency ↗</a>')
 if(id===0)out=out.replace(/(<body[\s\S]*)/,b=>b.replaceAll('tel:+13054886833','tel:+13055751475'))
 fs.writeFileSync(file,out)
 const seo=x=>JSON.stringify(x.match(/<title>.*?<\/title>|<meta [^>]*>|<link rel="canonical"[^>]*>|<script type="application\/ld\+json".*?<\/script>|<h[1-6][^>]*>.*?<\/h[1-6]>/gs))
 if(seo(s)!==seo(out))console.log('check',p)
 }
 fs.writeFileSync(dest+'/_headers','/*\n  X-Robots-Tag: noindex, nofollow\n  X-Content-Type-Options: nosniff\n')
 fs.writeFileSync(names[id]+'.json',JSON.stringify(config))
 console.log(brand,paths.length)
}


