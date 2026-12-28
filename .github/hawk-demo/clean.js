(async()=>{
const {id,brand,forms,photo,paths}=window.batch
const path=location.pathname.replace(/\/$/,'')||'/',es=/^\/es(\/|$)/.test(path),home=path==='/'||path==='/es'
const t=(en,sp)=>es?sp:en
const base=es?'/es/':'/'
const $=s=>document.querySelector(s)
const titles=[
['Clear drains.','Smooth mornings.','Desagües limpios.','Mañanas sin atascos.'],
['A fresh start','for your yard.','Un nuevo aire','para tu jardín.'],
['After the cut,','a clean yard.','Después de la poda,','un patio limpio.'],
['Cleaner coils.','Cooler days.','Equipos limpios.','Días más frescos.']
][id]
const area=['Hialeah','Tallahassee','Miami','Tampa Bay'][id]
const jobs=[
[['Sink drains','Desagües de lavabo'],['Shower drains','Desagües de ducha'],['Kitchen lines','Líneas de cocina']],
[['Leaf pickup · 100 ft²','Hojas · 100 pies²'],['Garden beds','Canteros'],['Sprinkler heads','Aspersores']],
[['Branch piles','Pilas de ramas'],['Palm crowns','Copas de palmeras'],['Stump sites','Áreas de tocones']],
[['Indoor units','Unidades interiores'],['Outdoor units','Unidades exteriores'],['Drain lines','Líneas de drenaje']]
][id]
const service=[['Drain cleaning','Limpieza de desagües'],['Yard cleanup','Limpieza de jardines'],['Tree debris cleanup','Limpieza tras la poda'],['AC cleaning','Limpieza de aire acondicionado']][id][+es]
const url='https://crm.hawkguru.com/f/'+forms[+es]
const other=es?path.slice(3).replace('/servicios','/services').replace('/cotizacion-gratis','/free-quote')||'/':'/es'+(id===0?path.replace('/services','/servicios').replace('/free-quote','/cotizacion-gratis'):path)
const lang=paths.includes(other.replace(/\/$/,'')||'/')?other:es?'/':'/es/'
if(id===2&&!es){
 const mounted=()=>new Promise(resolve=>{
 const check=setInterval(()=>{
 const el=document.querySelector('main h1')||document.querySelector('main')
 if(el&&Object.keys(el).some(k=>k.startsWith('__reactFiber'))){clearInterval(check);resolve()}
 },50)
 })
 await mounted()
}
const bar=document.createElement('div')
bar.className='hgBar'
bar.innerHTML='<a href="'+lang+'" id="hgLanguage">'+t('Español','English')+'</a> · '+t('Demo only · Calls and forms go to Hawk Guru, no emergency dispatch.','Demo · Llamadas y formularios para Hawk Guru, sin atención de emergencias.')+' <a href="tel:+13055751475">305-575-1475</a>'
document.body.prepend(bar)
$('#hgLanguage').onclick=e=>{if(location.hash==='#clean')e.currentTarget.hash='clean'}
const dialog=document.createElement('dialog')
dialog.id='hgDialog'
dialog.innerHTML='<div><button autofocus aria-label="'+t('Close','Cerrar')+'">×</button><b>Hawk Guru Agency</b><p></p><a target="_blank" rel="noopener">'+t('Open form separately','Abrir en otra pestaña')+' ↗</a></div><iframe title="Hawk Guru Agency"></iframe>'
document.body.append(dialog)
dialog.querySelector('button').onclick=()=>dialog.close()
const key='clean'+id
function open(){
 const plan=JSON.parse(sessionStorage.getItem(key+'plan')||'{}')
 const u=new URL(url)
 for(const [k,v] of Object.entries({...plan,page:path}))u.searchParams.set(k,v)
 dialog.querySelector('a').href=u.href
 dialog.querySelector('p').textContent=brand+' · '+(plan.service||t('Website demo','Demo web'))+(plan.budget&&plan.budget!=='TBD'?' · USD '+plan.budget:'')
 u.searchParams.set('embed',1);u.searchParams.set('header',0)
 dialog.querySelector('iframe').src=u.href
 dialog.showModal()
}
function init(){
 const old=$('main h1')?.closest('section')||$('h1')?.closest('section')
 if(home&&!old&&!$('.localES'))return false
 if(home){
 const wrap=document.createElement('div')
 wrap.className='hg hg'+id
 wrap.innerHTML='<div class="hgHero"><div><b>'+brand+' &nbsp; / &nbsp; '+area+', FL</b><div class="hgTitle">'+titles[es?2:0]+' <em>'+titles[es?3:1]+'</em></div><p>'+[
 t('Count the drains in your kitchen and bathrooms. Build a cleaning plan room by room.','Cuenta los desagües de cocina y baños. Planifica la limpieza por espacio.'),
 t('Plan leaf pickup, bed cleanup and sprinkler care in one visit.','Planifica la recogida de hojas, la limpieza de canteros y el cuidado del riego.'),
 t('Organize palm cleanup and branch removal before the next haul.','Organiza la limpieza de palmeras y el retiro de ramas antes de la próxima recogida.'),
 t('Plan a cleaning schedule for your indoor units, outdoor equipment and drain lines.','Organiza la limpieza de unidades interiores, equipos exteriores y drenajes.')
 ][id]+'</p><a class="hgGo" href="#clean">'+t('Cleaning calculator','Calculadora de limpieza')+' ↓</a></div><img src="'+photo+'" alt="'+service+'"/></div>'+
 '<div id="clean"><div><b>'+t('CLEANING CALCULATOR','CALCULADORA DE LIMPIEZA')+'</b><div class="hgHead">'+service+'</div><p>'+t('Use your own prices in USD. Multiply units by price, then multiply the subtotal by visits. Leave rates blank to request pricing.','Usa tus precios en USD. Multiplica las unidades por su precio y el subtotal por las visitas. Deja los precios en blanco para consultar.')+'</p><form id="hgCalc"><div class="hgRow"><b>'+t('Task','Tarea')+'</b><b>'+t('Units','Unidades')+'</b><b>USD / '+t('unit','unidad')+'</b></div>'+
 jobs.map(([a,b],i)=>'<div class="hgRow"><label for="q'+i+'">'+t(a,b)+'</label><input id="q'+i+'" name="q'+i+'" type="number" min="0" max="9999" required value="'+(i?0:1)+'"><input aria-label="'+t(a,b)+' USD" name="p'+i+'" type="number" step=".01" min="0" max="100000" placeholder="—"></div>').join('')+
 '<div class="hgRow"><label for="visits">'+t('Visits','Visitas')+'</label><input name="visits" id="visits" type="number" min="1" max="365" value="1" required></div></form></div><aside><b>'+t('YOUR CLEANING PLAN','TU PLAN DE LIMPIEZA')+'</b><p id="hgSummary"></p><output aria-live="polite"></output><p>'+t('Planning only. Rates are yours and do not constitute a contractor quote.','Cálculo orientativo con tus precios. No constituye una oferta del contratista.')+'</p><button class="hgGo" id="hgSend">'+t('Review with Hawk Guru','Consultar con Hawk Guru')+' ↗</button><button id="hgReset">'+t('Reset','Reiniciar')+'</button></aside></div>'
 const target=old||$('.localES')
 target.before(wrap)
 if(old){
 const more=document.createElement('details')
 more.className='hgMore'
 more.innerHTML='<summary>'+brand+' · '+t('View original service overview','Ver presentación de servicios')+' ↓</summary>'
 old.before(more);more.append(old)
 }
 const form=$('#hgCalc'),state=JSON.parse(sessionStorage.getItem(key)||'{}')
 for(const el of form.elements)if(state[el.name]!=null)el.value=state[el.name]
 function update(){
 const d=Object.fromEntries(new FormData(form)),labels=[],qty=[],names=[]
 sessionStorage.setItem(key,JSON.stringify(d))
 let total=0,missing=false
 jobs.forEach(([a,b],i)=>{
 const n=Number(d['q'+i]),price=d['p'+i]
 if(n>0){labels.push(n+' × '+t(a,b));names.push(t(a,b));qty.push(n);missing||=price==='';total+=n*Math.round(price*100)}
 })
 total=total*d.visits/100
 const valid=labels.length>0&&form.checkValidity()
 $('#hgSend').disabled=!valid
 $('#hgSummary').textContent=valid?labels.join(' · ')+' / '+d.visits+' '+t('visit(s)','visita(s)'):t('Check quantities and select at least one task.','Verifica las cantidades y selecciona al menos una tarea.')
 $('.hg output').textContent=!valid?'—':missing?t('Price pending','Precio pendiente'):total.toLocaleString(es?'es-US':'en-US',{style:'currency',currency:'USD'})
 if(valid)sessionStorage.setItem(key+'plan',JSON.stringify({service:names.join(', '),quantity:qty.join(', '),budget:missing?'TBD':total.toFixed(2),frequency:d.visits}))
 else sessionStorage.removeItem(key+'plan')
 }
 form.oninput=update;form.onsubmit=e=>e.preventDefault()
 $('#hgReset').onclick=()=>{form.reset();update()}
 $('#hgSend').onclick=open;update()
 if(location.hash==='#clean')setTimeout(()=>$('#clean').scrollIntoView(),200)
 }
 return true
}
function contacts(){
 for(const a of document.querySelectorAll('a[href^="tel:"],a[href^="sms:"]')){
 if(a.dataset.agency)continue; a.dataset.agency='1'
 a.href='tel:+13055751475'
 a.setAttribute('aria-label','Hawk Guru 305-575-1475')
 if(/\d{3}/.test(a.textContent))a.textContent='305-575-1475'
 }
 for(const e of document.querySelectorAll('form:not(#hgCalc),iframe[src*="crm.hawkguru.com"]:not(#hgDialog iframe),a[href^="mailto:"],a[href*="wa.me"],a[href*="calendly.com"]')){
 if(e.closest('#hgDialog')||e.dataset.replaced)continue
 e.dataset.replaced='1';e.style.setProperty('display','none','important')
 const btn=document.createElement('button');btn.className='hgContact';btn.textContent=t('Contact Hawk Guru','Contactar a Hawk Guru')+' ↗';btn.onclick=open;e.before(btn)
 }
}
document.addEventListener('click',e=>{
 const a=e.target.closest('a')
 if(!a||a.closest('#hgDialog'))return
 if(a.hasAttribute('data-hg')||/crm.hawkguru.com|book.hawkguru.com/.test(a.href)){e.preventDefault();e.stopImmediatePropagation();open();return}
 if(a.origin===location.origin&&a.pathname!==location.pathname&&!a.target){e.preventDefault();e.stopImmediatePropagation();location.assign(a.href)}
},true)
document.addEventListener('submit',e=>{e.preventDefault();e.stopImmediatePropagation();if(e.target.id!=='hgCalc')open()},true)
let attempts=0
const run=setInterval(()=>{if(init()||++attempts>80){clearInterval(run);contacts();new MutationObserver(contacts).observe(document.body,{childList:true,subtree:true})}},100)
})()

