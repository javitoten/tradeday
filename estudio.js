/* ═══════════════════════════════════════════════════════════════════════════
   TradeDay · Estudio · fase 1 (20-dic-2026)
   Biblioteca + editor por bloques propio (sin librerías) + imágenes + carpetas/etiquetas
   + estados y repasos + guardado automático con control de conflictos + papelera + tutorial.
   Se monta con TDStudy.mount(root,{store,lang,premium,onUpgrade,onLangChange}).
   El almacenamiento es intercambiable: TDStudy.localStore() (laboratorio, sin cuenta)
   o TDStudy.supabaseStore(sb,user,SUPABASE_URL) (misma Supabase que la app).
   Depende de estudio-motor.js (TDModels) para el bloque «Modelo animado».
   ═══════════════════════════════════════════════════════════════════════════ */
(function(){
'use strict';

/* ───────────── textos ES / EN ───────────── */
const I={
 es:{title:'Estudio',subtitle:'Tu espacio para aprender, analizar y evolucionar.',newStudy:'Nuevo estudio',search:'Buscar en títulos y contenido…',
  all:'Todos los estudios',recent:'Recientes',fav:'Favoritos',review:'Pendientes de repasar',archived:'Archivados',trash:'Papelera',folders:'Carpetas',tags:'Etiquetas',newFolder:'Nueva carpeta',
  sortEdited:'Última edición',sortCreated:'Fecha de creación',sortTitle:'Título (A-Z)',sortReview:'Próximo repaso',anyCat:'Todas las categorías',anyStatus:'Todos los estados',
  reviewToday:'Para repasar hoy',seeAll:'Ver todos',emptyAll:'Empieza tu biblioteca',emptyAllTx:'Crea tu primer estudio: un concepto, un patrón que has visto o los apuntes de un curso.',
  emptyFilter:'Nada por aquí',emptyFilterTx:'No hay estudios con estos filtros.',emptyTrash:'La papelera está vacía',emptyTrashTx:'Los estudios eliminados se guardan aquí 30 días.',
  untitled:'Sin título',titlePh:'Título del estudio',addCover:'＋ Añadir portada',changeCover:'Cambiar portada',removeCover:'Quitar',write:'Escribe algo o pulsa «/» para ver los bloques…',
  saved:'Guardado',saving:'Guardando…',unsaved:'Sin guardar',saveErr:'No se pudo guardar',retry:'Reintentar',offline:'Sin conexión · se guardará al volver',
  back:'Estudio',status:'Estado',st_pending:'Pendiente',st_studying:'En estudio',st_review:'Repasar',st_done:'Estudiado',
  nextReview:'Próximo repaso',noReview:'Sin repaso',tomorrow:'Mañana',in3:'3 días',in7:'7 días',in14:'14 días',in30:'30 días',clear:'Quitar',
  folder:'Carpeta',noFolder:'Sin carpeta',category:'Categoría',noCat:'Sin categoría',addTag:'Añadir etiqueta…',favorite:'Favorito',
  duplicate:'Duplicar',archive:'Archivar',unarchive:'Desarchivar',toTrash:'Mover a la papelera',restore:'Restaurar',deleteForever:'Eliminar para siempre',open:'Abrir',
  confirmForever:'¿Eliminar este estudio para siempre? No se puede deshacer.',confirmEmptyTrash:'¿Vaciar la papelera? No se puede deshacer.',emptyTrashBtn:'Vaciar papelera',cancel:'Cancelar',del:'Eliminar',
  cat_technical:'Análisis técnico',cat_strategy:'Estrategia',cat_psychology:'Psicología',cat_risk:'Gestión del riesgo',cat_macro:'Macroeconomía',cat_backtesting:'Backtesting',cat_course:'Formación',cat_other:'Otros',
  g_basic:'Básicos',g_media:'Contenido',g_trading:'Trading',b_p:'Texto',b_h1:'Título',b_h2:'Subtítulo',b_li:'Lista',b_todo:'Checklist',b_call:'Destacado',b_hr:'Separador',b_img:'Imagen o captura',b_link:'Enlace',b_model:'Modelo animado',
  c_note:'Nota',c_concl:'Conclusión',c_rule:'Regla',c_warn:'Advertencia',turnInto:'Convertir en',moveUp:'Subir',moveDown:'Bajar',
  caption:'Escribe un pie de foto…',cols:'Columnas',size:'Tamaño',addImage:'＋ Imagen',setCover:'Usar como portada',fullscreen:'Ampliar',removeImg:'Quitar imagen',coverSet:'Portada actualizada',
  linkPh:'Pega un enlace (https://…)',linkTitle:'Título del enlace',addBlock:'Añadir contenido',filterPh:'Escribe para filtrar…',noResults:'Sin resultados',
  models:'Biblioteca de modelos animados',modelsSearch:'Buscar (OB, FVG, liquidez…)',view:'Ver',insert:'Insertar',allCats:'Todos',change:'Cambiar',
  uploading:'Subiendo imagen…',uploadErr:'No se pudo subir la imagen',notImage:'Solo se admiten imágenes (PNG, JPG, WebP)',tooBig:'La imagen es demasiado grande (máx. 15 MB)',dropHere:'Suelta las imágenes para añadirlas',
  conflictT:'Este estudio cambió en otro dispositivo',conflictTx:'Se guardó una versión más reciente desde otro sitio. ¿Qué quieres hacer?',useTheirs:'Usar la otra versión',keepMine:'Conservar la mía',
  draftT:'Tienes cambios sin guardar de la última vez',recover:'Recuperar',discard:'Descartar',
  deleted:'Movido a la papelera',restored:'Estudio restaurado',duplicated:'Estudio duplicado',archivedOk:'Estudio archivado',
  folderName:'Nombre de la carpeta',rename:'Cambiar nombre',deleteFolder:'Eliminar carpeta',confirmFolder:'¿Eliminar la carpeta? Los estudios no se borran.',save:'Guardar',
  props:'Organizar',help:'Ver tutorial',panel:'Propiedades',demoTag:'Ejemplo',
  wTitle:'Bienvenido a Estudio',wText:'Convierte lo que observas en el mercado en conocimiento que puedas volver a utilizar.',wCreate:'Crear mi primer estudio',wDemo:'Explorar un ejemplo',wSkip:'Omitir tutorial',
  tStep:'Paso {0} de {1}',next:'Siguiente',done:'Terminar',skip:'Salir',
  t1:'Ponle un nombre a tu estudio',t1d:'Por ejemplo: «Barrido de liquidez en Londres».',t2:'Escribe tu primera anotación',t2d:'Escribe directamente. Pulsa «/» para ver todos los bloques.',
  t3:'Añade una captura de tu gráfico',t3d:'Pégala con Cmd/Ctrl+V, arrástrala aquí o usa este botón.',t4:'Inserta un modelo animado',t4d:'Desde «＋» → Modelo animado. Puedes reproducirlo fase a fase.',
  t5:'Organiza tu estudio y programa un repaso',t5d:'Estado, carpeta, etiquetas y fecha de repaso. Todo es opcional.',
  gateT:'Estudio es parte de TradeDay Premium',gateTx:'Crea tu propia biblioteca de trading: análisis, capturas, conclusiones y 12 modelos animados: Order Block, FVG, Breaker, OTE, oferta y demanda, BOS, CHOCH y más.',gateBtn:'Ver Premium',planFree:'Plan Free',limStudies:'{0}/{1} estudios',limImages:'{0} imágenes por estudio',seePremium:'Premium: sin límites',limT:'Has llegado al límite del plan Free',limStudiesTx:'Con el plan Free puedes tener {0} estudios (además del ejemplo). Hazte Premium para crear todos los que quieras.',limImagesTx:'Con el plan Free puedes añadir {0} imágenes por estudio. Hazte Premium para subir sin límite.',limModelsTx:'Con el plan Free puedes usar {0} modelo animado (el que quieras). Hazte Premium para usar todos los modelos en todos tus estudios.',notNow:'Ahora no',goPremium:'Ver Premium',lockedModel:'Premium',limModels:'{0}/{1} modelo animado',modelsFreeNote:'Plan Free: puedes insertar {0} modelo animado en total. Míralos todos y elige.',
  undo:'Deshacer',redo:'Rehacer',copyOf:'Copia de',due:'Repasar',today:'hoy',ago:'hace {0}',min:'{0} min',h:'{0} h',d:'{0} d'},
 en:{title:'Study',subtitle:'Your space to learn, analyse and improve.',newStudy:'New study',search:'Search titles and content…',
  all:'All studies',recent:'Recent',fav:'Favourites',review:'Due for review',archived:'Archived',trash:'Trash',folders:'Folders',tags:'Tags',newFolder:'New folder',
  sortEdited:'Last edited',sortCreated:'Date created',sortTitle:'Title (A-Z)',sortReview:'Next review',anyCat:'All categories',anyStatus:'All statuses',
  reviewToday:'Review today',seeAll:'See all',emptyAll:'Start your library',emptyAllTx:'Create your first study: a concept, a pattern you spotted or notes from a course.',
  emptyFilter:'Nothing here',emptyFilterTx:'No studies match these filters.',emptyTrash:'Trash is empty',emptyTrashTx:'Deleted studies are kept here for 30 days.',
  untitled:'Untitled',titlePh:'Study title',addCover:'＋ Add cover',changeCover:'Change cover',removeCover:'Remove',write:'Write something or press "/" for blocks…',
  saved:'Saved',saving:'Saving…',unsaved:'Unsaved',saveErr:'Couldn\'t save',retry:'Retry',offline:'Offline · will save when back',
  back:'Study',status:'Status',st_pending:'To do',st_studying:'Studying',st_review:'Review',st_done:'Learned',
  nextReview:'Next review',noReview:'No review',tomorrow:'Tomorrow',in3:'3 days',in7:'7 days',in14:'14 days',in30:'30 days',clear:'Clear',
  folder:'Folder',noFolder:'No folder',category:'Category',noCat:'No category',addTag:'Add tag…',favorite:'Favourite',
  duplicate:'Duplicate',archive:'Archive',unarchive:'Unarchive',toTrash:'Move to trash',restore:'Restore',deleteForever:'Delete forever',open:'Open',
  confirmForever:'Delete this study forever? This can\'t be undone.',confirmEmptyTrash:'Empty the trash? This can\'t be undone.',emptyTrashBtn:'Empty trash',cancel:'Cancel',del:'Delete',
  cat_technical:'Technical analysis',cat_strategy:'Strategy',cat_psychology:'Psychology',cat_risk:'Risk management',cat_macro:'Macro',cat_backtesting:'Backtesting',cat_course:'Learning',cat_other:'Other',
  g_basic:'Basics',g_media:'Content',g_trading:'Trading',b_p:'Text',b_h1:'Heading',b_h2:'Subheading',b_li:'List',b_todo:'Checklist',b_call:'Callout',b_hr:'Divider',b_img:'Image or screenshot',b_link:'Link',b_model:'Animated model',
  c_note:'Note',c_concl:'Conclusion',c_rule:'Rule',c_warn:'Warning',turnInto:'Turn into',moveUp:'Move up',moveDown:'Move down',
  caption:'Write a caption…',cols:'Columns',size:'Size',addImage:'＋ Image',setCover:'Use as cover',fullscreen:'Expand',removeImg:'Remove image',coverSet:'Cover updated',
  linkPh:'Paste a link (https://…)',linkTitle:'Link title',addBlock:'Add content',filterPh:'Type to filter…',noResults:'No results',
  models:'Animated model library',modelsSearch:'Search (OB, FVG, liquidity…)',view:'View',insert:'Insert',allCats:'All',change:'Change',
  uploading:'Uploading image…',uploadErr:'Couldn\'t upload the image',notImage:'Only images are allowed (PNG, JPG, WebP)',tooBig:'Image too large (max 15 MB)',dropHere:'Drop images to add them',
  conflictT:'This study changed on another device',conflictTx:'A newer version was saved somewhere else. What do you want to do?',useTheirs:'Use the other version',keepMine:'Keep mine',
  draftT:'You have unsaved changes from last time',recover:'Recover',discard:'Discard',
  deleted:'Moved to trash',restored:'Study restored',duplicated:'Study duplicated',archivedOk:'Study archived',
  folderName:'Folder name',rename:'Rename',deleteFolder:'Delete folder',confirmFolder:'Delete the folder? Studies are not deleted.',save:'Save',
  props:'Organise',help:'Show tutorial',panel:'Properties',demoTag:'Example',
  wTitle:'Welcome to Study',wText:'Turn what you observe in the market into knowledge you can use again.',wCreate:'Create my first study',wDemo:'Explore an example',wSkip:'Skip tutorial',
  tStep:'Step {0} of {1}',next:'Next',done:'Finish',skip:'Exit',
  t1:'Give your study a name',t1d:'For example: "London liquidity sweep".',t2:'Write your first note',t2d:'Just type. Press "/" to see all blocks.',
  t3:'Add a screenshot of your chart',t3d:'Paste it with Cmd/Ctrl+V, drop it here or use this button.',t4:'Insert an animated model',t4d:'From "＋" → Animated model. Play it phase by phase.',
  t5:'Organise your study and schedule a review',t5d:'Status, folder, tags and review date. All optional.',
  gateT:'Study is part of TradeDay Premium',gateTx:'Build your own trading library: analyses, screenshots, conclusions and 12 animated models: Order Block, FVG, Breaker, OTE, supply & demand, BOS, CHOCH and more.',gateBtn:'See Premium',planFree:'Free plan',limStudies:'{0}/{1} studies',limImages:'{0} images per study',seePremium:'Premium: no limits',limT:'You\'ve reached the Free plan limit',limStudiesTx:'On the Free plan you can have {0} studies (plus the example). Go Premium to create as many as you want.',limImagesTx:'On the Free plan you can add {0} images per study. Go Premium for unlimited uploads.',limModelsTx:'On the Free plan you can use {0} animated model (any one you like). Go Premium to use every model in all your studies.',notNow:'Not now',goPremium:'See Premium',lockedModel:'Premium',limModels:'{0}/{1} animated model',modelsFreeNote:'Free plan: you can insert {0} animated model in total. Preview them all and choose.',
  undo:'Undo',redo:'Redo',copyOf:'Copy of',due:'Review',today:'today',ago:'{0} ago',min:'{0} min',h:'{0} h',d:'{0} d'}
};
let LANG='es';
const t=(k,...a)=>{let s=(I[LANG]&&I[LANG][k])||I.es[k]||k;a.forEach((v,i)=>{s=s.replace('{'+i+'}',v);});return s;};
const CATS={technical:{c:'#60A5FA',bg:'#0E1726',ab:'TA'},strategy:{c:'#4ADE80',bg:'#0C1E14',ab:'PLAN'},psychology:{c:'#F87171',bg:'#200E0E',ab:'MIND'},risk:{c:'#FBBF24',bg:'#211806',ab:'1:3'},
  macro:{c:'#22D3EE',bg:'#062027',ab:'MACRO'},backtesting:{c:'#A78BFA',bg:'#140F22',ab:'BT'},course:{c:'#F472B6',bg:'#231020',ab:'NOTES'},other:{c:'#9BA3AF',bg:'#15171C',ab:'TD'}};
const STATUS={pending:'#9BA3AF',studying:'#3B82F6',review:'#F59E0B',done:'#22C55E'};
const FOLDER_COLORS=['#22C55E','#3B82F6','#8B5CF6','#F59E0B','#EF4444','#06B6D4','#EC4899','#9BA3AF'];
const TXT_COLORS=[['g','#4ADE80'],['r','#F87171'],['a','#FBBF24'],['b','#60A5FA'],['v','#A78BFA']];
const ABBRS=['CHOCH','FVG','IFVG','BOS','MSS','AMD','OB','BSL','SSL','EQH','EQL','SMC','ICT','VWAP','RSI'];

/* ───────────── utilidades ───────────── */
const $=(s,r)=>(r||document).querySelector(s),$$=(s,r)=>[...(r||document).querySelectorAll(s)];
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid=()=>(crypto.randomUUID?crypto.randomUUID():'x'+Date.now().toString(36)+Math.random().toString(36).slice(2,10));
const bid=()=>Math.random().toString(36).slice(2,10);
const todayKey=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');};
const addDays=n=>{const d=new Date();d.setDate(d.getDate()+n);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');};
function fmtDate(k){if(!k)return'';const[y,m,d]=k.slice(0,10).split('-').map(Number);return new Date(y,m-1,d).toLocaleDateString(LANG==='en'?'en-GB':'es-ES',{day:'numeric',month:'short'});}
function ago(iso){const s=(Date.now()-new Date(iso).getTime())/1000;if(s<60)return t('today');if(s<3600)return t('ago',t('min',Math.round(s/60)));if(s<86400)return t('ago',t('h',Math.round(s/3600)));if(s<86400*7)return t('ago',t('d',Math.round(s/86400)));return fmtDate(iso);}
function toast(msg,btn,fn){$$('.st-toast').forEach(e=>e.remove());const d=document.createElement('div');d.className='st-toast';d.setAttribute('data-no-i18n','');d.innerHTML=esc(msg)+(btn?` <button class="st-btn sm" style="margin-left:8px">${esc(btn)}</button>`:'');if(btn)d.querySelector('button').onclick=()=>{d.remove();fn&&fn();};document.body.appendChild(d);setTimeout(()=>d.remove(),btn?7000:2600);}
function confirmBox(msg,okTxt){return new Promise(r=>{const d=document.createElement('div');d.className='st-conf';d.setAttribute('data-no-i18n','');d.innerHTML=`<div class="box"><div>${esc(msg)}</div><div class="acts"><button class="st-btn" data-a="0">${esc(t('cancel'))}</button><button class="st-btn pri" data-a="1" style="background:#EF4444;border-color:#EF4444;color:#fff">${esc(okTxt||t('del'))}</button></div></div>`;d.onclick=e=>{const b=e.target.closest('[data-a]');if(b||e.target===d){d.remove();r(!!(b&&b.dataset.a==='1'));}};document.body.appendChild(d);});}
function promptBox(title,val){return new Promise(r=>{const d=document.createElement('div');d.className='st-conf';d.setAttribute('data-no-i18n','');d.innerHTML=`<div class="box"><div style="font-weight:700;margin-bottom:8px">${esc(title)}</div><input class="st-sel" style="width:100%" maxlength="60" value="${esc(val||'')}"><div class="acts"><button class="st-btn" data-a="0">${esc(t('cancel'))}</button><button class="st-btn pri" data-a="1">${esc(t('save'))}</button></div></div>`;const i=d.querySelector('input');const done=ok=>{d.remove();r(ok?i.value.trim():null);};d.onclick=e=>{const b=e.target.closest('[data-a]');if(b)done(b.dataset.a==='1');else if(e.target===d)done(false);};i.onkeydown=e=>{if(e.key==='Enter')done(true);if(e.key==='Escape')done(false);};document.body.appendChild(d);setTimeout(()=>i.focus(),20);});}

/* ───────────── limpieza del texto enriquecido (lista blanca) ─────────────
   Solo se conserva: negrita, cursiva, subrayado, resaltado, enlaces http(s)/mailto, saltos de línea
   y 5 colores de la paleta (clases c-g/c-r/c-a/c-b/c-v). Todo lo demás se convierte en texto. */
const PAL=TXT_COLORS.map(([k,h])=>[k,parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)]);
function nearestColor(css){const m=String(css).match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/i)||String(css).match(/#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})/i);if(!m)return null;
  const v=m[0][0]==='#'?[parseInt(m[1],16),parseInt(m[2],16),parseInt(m[3],16)]:[+m[1],+m[2],+m[3]];let best=null,bd=1e9;PAL.forEach(p=>{const d=(p[1]-v[0])**2+(p[2]-v[1])**2+(p[3]-v[2])**2;if(d<bd){bd=d;best=p[0];}});return bd<9000?best:null;}
function safeHref(h){h=String(h||'').trim();if(/^(https?:|mailto:)/i.test(h))return h;if(/^www\./i.test(h))return'https://'+h;return null;}
function cleanInline(html){
  const tpl=document.createElement('template');tpl.innerHTML=String(html||'');const out=document.createElement('div');
  function walk(src,dst){src.childNodes.forEach(n=>{
    if(n.nodeType===3){dst.appendChild(document.createTextNode(n.nodeValue));return;}
    if(n.nodeType!==1)return;const tag=n.tagName;let el=null;
    if(tag==='BR'){dst.appendChild(document.createElement('br'));return;}
    if(tag==='B'||tag==='STRONG')el=document.createElement('b');
    else if(tag==='I'||tag==='EM')el=document.createElement('i');
    else if(tag==='U')el=document.createElement('u');
    else if(tag==='MARK')el=document.createElement('mark');
    else if(tag==='A'){const h=safeHref(n.getAttribute('href'));if(h){el=document.createElement('a');el.setAttribute('href',h);el.setAttribute('target','_blank');el.setAttribute('rel','noopener noreferrer nofollow');}}
    else if(tag==='SPAN'||tag==='FONT'){const st=n.getAttribute('style')||'',cl=n.getAttribute('class')||'';let wrap=null,inner=null;const add=e=>{if(!wrap)wrap=e;else inner.appendChild(e);inner=e;};
      if(/font-weight:\s*(bold|[6-9]00)/i.test(st))add(document.createElement('b'));
      if(/font-style:\s*italic/i.test(st))add(document.createElement('i'));
      if(/text-decoration[^;]*underline/i.test(st))add(document.createElement('u'));
      if(/background(-color)?:\s*(?!transparent|rgba\(0,\s*0,\s*0,\s*0\))[^;]+/i.test(st))add(document.createElement('mark'));
      const cm=cl.match(/\bc-([graybv])\b/);let ck=cm?cm[1]:null;if(!ck){const cc=(st.match(/(?:^|;)\s*color:\s*([^;]+)/i)||[])[1]||n.getAttribute('color');if(cc)ck=nearestColor(cc);}
      if(ck&&'grabv'.includes(ck)){const s=document.createElement('span');s.className='c-'+ck;add(s);}
      if(wrap){walk(n,inner);dst.appendChild(wrap);return;}}
    else if(tag==='DIV'||tag==='P'||tag==='LI'){if(dst.childNodes.length)dst.appendChild(document.createElement('br'));walk(n,dst);return;}
    else if(tag==='SCRIPT'||tag==='STYLE'||tag==='IFRAME'||tag==='OBJECT'||tag==='TEMPLATE'||tag==='SVG'||tag==='IMG')return;
    if(el){walk(n,el);dst.appendChild(el);}else walk(n,dst);
  });}
  walk(tpl.content,out);
  let h=out.innerHTML.replace(/(<br>)+$/,'');return h.length>20000?h.slice(0,20000):h;
}
const plain=html=>{const d=document.createElement('div');d.innerHTML=cleanInline(html).replace(/<br>/g,'\n');return d.textContent;};
function safeImgUrl(u){u=String(u||'');return /^(https:|idb:|blob:|data:image\/(png|jpe?g|webp|gif|svg\+xml))/i.test(u)?u:'';}
const TEXT_TYPES=['p','h1','h2','li','todo','call'];
function normBlock(b){ // valida un bloque al cargar o guardar
  if(!b||typeof b!=='object')return null;const id=typeof b.id==='string'&&b.id.length<40?b.id:bid();
  if(TEXT_TYPES.includes(b.type)){const o={id,type:b.type,html:cleanInline(b.html||'')};if(b.type==='todo')o.done=!!b.done;if(b.type==='call')o.style=['note','concl','rule','warn'].includes(b.style)?b.style:'note';return o;}
  if(b.type==='hr')return{id,type:'hr'};
  if(b.type==='img'){const items=(Array.isArray(b.items)?b.items:[]).slice(0,12).map(i=>({url:safeImgUrl(i&&i.url),cap:String((i&&i.cap)||'').slice(0,300)})).filter(i=>i.url);if(!items.length)return null;return{id,type:'img',items,cols:[1,2,3].includes(b.cols)?b.cols:Math.min(3,items.length),w:[50,75,100].includes(b.w)?b.w:100};}
  if(b.type==='link'){const u=safeHref(b.url);return{id,type:'link',url:u||'',title:String(b.title||'').slice(0,200)};}
  if(b.type==='model'){if(typeof b.model!=='string')return null;return{id,type:'model',model:b.model.slice(0,60),version:Number(b.version)||1,variant:b.variant==='bear'?'bear':'bull',scenario:b.scenario==='invalid'?'invalid':'react'};}
  return null;
}
function docSearchText(title,blocks){const parts=[title||''];blocks.forEach(b=>{if(TEXT_TYPES.includes(b.type))parts.push(plain(b.html));else if(b.type==='img')b.items.forEach(i=>i.cap&&parts.push(i.cap));else if(b.type==='link')parts.push(b.title||'',b.url||'');else if(b.type==='model'){const m=window.TDModels&&TDModels.get(b.model);if(m)parts.push(m.name.es,m.name.en,m.abbr);}});return parts.join('\n').slice(0,200000);}

/* ───────────── imágenes: recodificar en el navegador (WebP, sin EXIF/GPS) ───────────── */
async function encodeImage(file,maxDim,q){let bmp;try{bmp=await createImageBitmap(file);}catch(_){return null;}
  const sc=Math.min(1,maxDim/Math.max(bmp.width,bmp.height)),w=Math.max(1,Math.round(bmp.width*sc)),h=Math.max(1,Math.round(bmp.height*sc));
  const c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(bmp,0,0,w,h);if(bmp.close)bmp.close();
  let b=await new Promise(r=>c.toBlob(r,'image/webp',q));if(!b||b.type!=='image/webp')b=await new Promise(r=>c.toBlob(r,'image/jpeg',q));return b;}
async function prepImage(file){
  if(!file||!/^image\/(png|jpe?g|webp|gif)$/i.test(file.type||''))throw new Error('notImage');
  if(file.size>15*1024*1024)throw new Error('tooBig');
  const main=await encodeImage(file,2000,0.84);if(!main)throw new Error('notImage');
  const thumb=await encodeImage(file,640,0.72);return{main,thumb};
}

/* ───────────── almacenamiento: laboratorio local (localStorage + IndexedDB) ───────────── */
function idb(){return new Promise((res,rej)=>{const r=indexedDB.open('td_study_lab',1);r.onupgradeneeded=()=>r.result.createObjectStore('img');r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error);});}
async function idbOp(mode,fn){const db=await idb();return new Promise((res,rej)=>{const tx=db.transaction('img',mode),st=tx.objectStore('img');const r=fn(st);tx.oncomplete=()=>res(r&&r.result);tx.onerror=()=>rej(tx.error);});}
function localStore(){
  const K='td_study_lab_v1';const load=()=>{try{return JSON.parse(localStorage.getItem(K))||{studies:[],folders:[]};}catch(_){return{studies:[],folders:[]};}};const put=d=>localStorage.setItem(K,JSON.stringify(d));
  const urlCache=new Map();
  return{kind:'local',
    async listStudies(){return load().studies.map(s=>Object.assign({},s));},
    async getStudy(id){const s=load().studies.find(x=>x.id===id);return s?JSON.parse(JSON.stringify(s)):null;},
    async createStudy(row){const d=load(),now=new Date().toISOString();const s=Object.assign({id:uid(),title:'',cover:null,category:null,tags:[],folder_id:null,status:'pending',review_at:null,favorite:false,archived_at:null,deleted_at:null,doc:{schema:1,blocks:[]},rev:1,search_text:'',is_demo:false,created_at:now,updated_at:now},row);d.studies.push(s);put(d);return JSON.parse(JSON.stringify(s));},
    async updateStudy(id,patch,rev){const d=load(),s=d.studies.find(x=>x.id===id);if(!s)return{ok:false,error:'notfound'};if(rev!=null&&s.rev!==rev)return{ok:false,conflict:true,remote:JSON.parse(JSON.stringify(s))};Object.assign(s,patch,{rev:s.rev+1,updated_at:new Date().toISOString()});put(d);return{ok:true,rev:s.rev,row:JSON.parse(JSON.stringify(s))};},
    async deleteStudy(id){const d=load();d.studies=d.studies.filter(x=>x.id!==id);put(d);return true;},
    async listFolders(){return load().folders.slice().sort((a,b)=>a.position-b.position);},
    async createFolder(f){const d=load();const o=Object.assign({id:uid(),name:'',color:'#22C55E',position:d.folders.length,created_at:new Date().toISOString()},f);d.folders.push(o);put(d);return o;},
    async updateFolder(id,p){const d=load(),f=d.folders.find(x=>x.id===id);if(f)Object.assign(f,p);put(d);return f;},
    async deleteFolder(id){const d=load();d.folders=d.folders.filter(x=>x.id!==id);d.studies.forEach(s=>{if(s.folder_id===id)s.folder_id=null;});put(d);return true;},
    async uploadImage(file){const{main}=await prepImage(file);const key='i'+Date.now().toString(36)+Math.random().toString(36).slice(2,7);await idbOp('readwrite',st=>st.put(main,key));return{url:'idb:'+key};},
    async resolveImage(url){if(!/^idb:/.test(url))return url;if(urlCache.has(url))return urlCache.get(url);const b=await idbOp('readonly',st=>st.get(url.slice(4)));if(!b)return'';const u=URL.createObjectURL(b);urlCache.set(url,u);return u;},
    async removeImages(urls){for(const u of urls){if(/^idb:/.test(u))try{await idbOp('readwrite',st=>st.delete(u.slice(4)));}catch(_){}}},
    async countModels(exclude){let n=0;load().studies.forEach(s=>{if(s.id===exclude||s.deleted_at)return;const k=((s.doc&&s.doc.blocks)||[]).filter(b=>b&&b.type==='model').length;n+=s.is_demo?Math.max(0,k-1):k;});return n;},
    async countImages(exclude){let n=0;load().studies.forEach(s=>{if(s.id===exclude)return;const urls=new Set();((s.doc&&s.doc.blocks)||[]).forEach(b=>{if(b&&b.type==='img')(b.items||[]).forEach(i=>{if(i&&i.url&&!/^data:/.test(i.url)){n++;urls.add(i.url);}});});if(s.cover&&s.cover.type==='image'&&s.cover.url&&!/^data:/.test(s.cover.url)&&!urls.has(s.cover.url))n++;});return n;},
    async copyImages(urls){const map={};for(const u of urls){if(!/^idb:/.test(u))continue;const b=await idbOp('readonly',st=>st.get(u.slice(4)));if(!b)continue;const key='i'+Date.now().toString(36)+Math.random().toString(36).slice(2,7);await idbOp('readwrite',st=>st.put(b,key));map[u]='idb:'+key;}return map;}
  };
}

/* ───────────── almacenamiento: Supabase (mismas tablas que usará la app) ───────────── */
function supabaseStore(sb,user,SUPA_URL){
  const B='trade-images',pubBase=SUPA_URL+'/storage/v1/object/public/'+B+'/';const sig=new Map();
  const pathOf=u=>{const m=String(u||'').split('/'+B+'/')[1];return m?m.split('?')[0]:null;};
  const COLS='id,title,cover,category,tags,folder_id,status,review_at,favorite,archived_at,deleted_at,rev,is_demo,created_at,updated_at,search_text';
  return{kind:'supabase',
    async listStudies(){const out=[];for(let o=0;o<20000;o+=1000){const{data,error}=await sb.from('studies').select(COLS).eq('user_id',user.id).range(o,o+999);if(error)throw error;out.push(...(data||[]));if(!data||data.length<1000)break;}return out;},
    async getStudy(id){const{data,error}=await sb.from('studies').select('*').eq('id',id).maybeSingle();if(error)throw error;return data;},
    async createStudy(row){const{data,error}=await sb.from('studies').insert(Object.assign({user_id:user.id},row)).select('*').single();if(error)throw error;return data;},
    async updateStudy(id,patch,rev){if(rev==null){const{data:c,error:e0}=await sb.from('studies').select('rev').eq('id',id).maybeSingle();if(e0)return{ok:false,error:e0};rev=c?c.rev:0;}let q=sb.from('studies').update(Object.assign({},patch,{rev:(rev||0)+1})).eq('id',id);if(rev!=null)q=q.eq('rev',rev);const{data,error}=await q.select('*');if(error)return{ok:false,error};
      if(!data||!data.length){const{data:cur}=await sb.from('studies').select('*').eq('id',id).maybeSingle();return{ok:false,conflict:true,remote:cur};}return{ok:true,rev:data[0].rev,row:data[0]};},
    async deleteStudy(id){const{error}=await sb.from('studies').delete().eq('id',id);if(error)throw error;return true;},
    async listFolders(){const{data,error}=await sb.from('study_folders').select('*').eq('user_id',user.id).order('position');if(error)throw error;return data||[];},
    async createFolder(f){const{data,error}=await sb.from('study_folders').insert(Object.assign({user_id:user.id},f)).select('*').single();if(error)throw error;return data;},
    async updateFolder(id,p){const{data,error}=await sb.from('study_folders').update(p).eq('id',id).select('*').single();if(error)throw error;return data;},
    async deleteFolder(id){const{error}=await sb.from('study_folders').delete().eq('id',id);if(error)throw error;return true;},
    async uploadImage(file){const{main,thumb}=await prepImage(file);const st=sb.storage.from(B);const base=`${user.id}/study/${Date.now()}_${Math.random().toString(36).slice(2,8)}`;
      const ext=main.type==='image/webp'?'webp':'jpg';let mark='';
      if(thumb){const te=thumb.type==='image/webp'?'webp':'jpg';const{error:e1}=await st.upload(`${base}_t.${te}`,thumb,{contentType:thumb.type,cacheControl:'31536000'});if(!e1)mark=te==='webp'?'_m':'_mj';}
      const path=`${base}${mark}.${ext}`;const{error}=await st.upload(path,main,{contentType:main.type,cacheControl:'31536000'});if(error)throw error;return{url:pubBase+path};},
    async resolveImage(url,thumb){const p0=pathOf(url);if(!p0)return url;let p=p0;if(thumb){const m=/^(.*)_(m|mj)\.[a-z0-9]+$/i.exec(p0);if(m)p=`${m[1]}_t.${m[2]==='m'?'webp':'jpg'}`;}
      const c=sig.get(p);if(c&&c.exp>Date.now())return c.u;const{data,error}=await sb.storage.from(B).createSignedUrl(p,604800);if(error||!data){if(thumb)return this.resolveImage(url,false);return'';}sig.set(p,{u:data.signedUrl,exp:Date.now()+6*86400000});return data.signedUrl;},
    async countModels(exclude){const{data,error}=await sb.rpc('td_study_model_count',exclude?{p_exclude:exclude}:{});if(error)throw error;return data||0;},
    async countImages(exclude){const{data,error}=await sb.rpc('td_study_image_count',exclude?{p_exclude:exclude}:{});if(error)throw error;return data||0;},
    async copyImages(urls){const st=sb.storage.from(B),map={};for(const u of urls){const p=pathOf(u);if(!p||!p.startsWith(user.id+'/study/'))continue;const m=/^(.*)_(m|mj)\.([a-z0-9]+)$/i.exec(p);
        const base=`${user.id}/study/${Date.now()}_${Math.random().toString(36).slice(2,8)}`;const np=m?`${base}_${m[2]}.${m[3]}`:`${base}.${(p.split('.').pop()||'webp')}`;
        const{error}=await st.copy(p,np);if(error)throw error;if(m){const te=m[2]==='m'?'webp':'jpg';await st.copy(`${m[1]}_t.${te}`,`${base}_t.${te}`).catch(()=>{});}map[u]=pubBase+np;}return map;},
    async removeImages(urls){const ps=[];urls.forEach(u=>{const p=pathOf(u);if(p&&p.startsWith(user.id+'/study/')){ps.push(p);const m=/^(.*)_(m|mj)\.[a-z0-9]+$/i.exec(p);if(m)ps.push(`${m[1]}_t.${m[2]==='m'?'webp':'jpg'}`);}});if(ps.length)await sb.storage.from(B).remove(ps);}
  };
}

/* ═════════════════════════ APLICACIÓN ═════════════════════════ */
let ST=null;
const track=(ev,p)=>{try{ST&&ST.opts.track&&ST.opts.track(ev,p||{});}catch(_){}};
const DRAFT='td_study_draft_',OPEN='td_study_open',TOUR='td_study_tour_v1';
const lsGet=k=>{try{return JSON.parse(localStorage.getItem(k));}catch(_){return null;}};
const lsSet=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));}catch(_){}};
const lsDel=k=>{try{localStorage.removeItem(k);}catch(_){}};
const SCR=()=>(ST&&ST.opts.scroller)||null;
const scrollTo0=y=>{const e=SCR();if(e)e.scrollTop=y;else window.scrollTo(0,y);};
const scrollYNow=()=>{const e=SCR();return e?e.scrollTop:window.scrollY;};
const scrollByY=d=>{const e=SCR();if(e)e.scrollTop+=d;else window.scrollBy(0,d);};
const ssGet=k=>{try{return sessionStorage.getItem(k);}catch(_){return null;}};
const ssSet=(k,v)=>{try{v==null?sessionStorage.removeItem(k):sessionStorage.setItem(k,v);}catch(_){}};

function mount(root,opts){
  if(ST)destroy();
  LANG=opts.lang==='en'?'en':'es';
  const LIM=Object.assign({studies:2,imagesPerStudy:5,models:1},opts.limits||{});
  ST={lim:opts.premium?null:LIM,root,opts,store:opts.store,studies:[],folders:[],view:'all',folder:null,tags:new Set(),q:'',cat:'',status:'',sort:'edited',layout:lsGet('td_study_layout')||'grid',cur:null,players:new Map(),listeners:[]};
  root.classList.add('st-app');
  on(document,'selectionchange',onSelChange);
  on(window,'online',()=>{if(ST.cur&&ST.cur.dirty)save();});
  on(document,'visibilitychange',()=>{if(document.hidden&&ST.cur&&ST.cur.dirty)save();});
  on(window,'beforeunload',()=>{if(ST.cur&&ST.cur.dirty)writeDraft();});
  on(document,'keydown',onGlobalKey,true);
  {let sT;on(SCR()||window,'scroll',()=>{if(!ST||!ST.cur)return;clearTimeout(sT);sT=setTimeout(()=>ssSet('td_study_scroll',String(scrollYNow())),200);},{passive:true});}
  if(opts.gate){renderGate();return api;}
  loadAll().then(()=>{const last=ssGet(OPEN);if(last&&ST.studies.find(s=>s.id===last&&!s.deleted_at))openStudy(last,true);else renderLibrary();maybeWelcome();})
    .catch(e=>{console.error('[estudio]',e);root.innerHTML='<div class="st-empty" style="margin:40px">'+esc(t('saveErr'))+'</div>';});
  return api;
}
const api={setLang(l){LANG=l==='en'?'en':'es';if(!ST)return;if(ST.opts.gate)return renderGate();if(ST.cur)renderEditor(true);else renderLibrary();ST.players.forEach(p=>p.setLang(LANG));},destroy,openStudy:id=>openStudy(id),newStudy:()=>newStudy(),startTour:()=>showWelcome(true)};
function on(target,ev,fn,cap){target.addEventListener(ev,fn,cap);ST.listeners.push([target,ev,fn,cap]);}
function destroy(){if(!ST)return;if(ST.cur&&ST.cur.dirty){writeDraft();save();}else cleanupImages(ST.cur);ST.listeners.forEach(([t2,e,f,c])=>t2.removeEventListener(e,f,c));destroyPlayers();closePop();hideFbar();ST.root.innerHTML='';ST.root.classList.remove('st-app');ST=null;}
function destroyPlayers(){if(!ST)return;ST.players.forEach(p=>{try{p.destroy();}catch(_){}});ST.players.clear();}

async function loadAll(){
  const[st,fo]=await Promise.all([ST.store.listStudies(),ST.store.listFolders()]);ST.studies=st;ST.folders=fo;
  // papelera: borrar de verdad lo que lleva más de 30 días
  const lim=Date.now()-30*86400000;for(const s of st.filter(x=>x.deleted_at&&new Date(x.deleted_at).getTime()<lim)){try{await purgeStudy(s.id);}catch(_){}}
  ST.studies=ST.studies.filter(x=>!(x.deleted_at&&new Date(x.deleted_at).getTime()<lim));
}

/* ───────────── PANTALLA SIN PREMIUM ───────────── */
function renderGate(){
  ST.root.innerHTML=`<div class="st-gate"><span class="logo-mark" style="width:44px;height:44px;border-radius:12px;display:inline-block"></span><h2>${esc(t('gateT'))}</h2><p>${esc(t('gateTx'))}</p>
    <div class="st-mlib" style="margin:18px 0;text-align:left">${['order-block','fair-value-gap'].map(id=>{const m=window.TDModels&&TDModels.get(id);return m?`<div class="st-mcard"><canvas data-th="${id}"></canvas><div class="in"><b>${esc(m.name[LANG])} <em>${m.abbr}</em></b></div></div>`:'';}).join('')}</div>
    <button class="st-btn pri" data-a="up">${esc(t('gateBtn'))}</button></div>`;
  $$('canvas[data-th]',ST.root).forEach(c=>requestAnimationFrame(()=>TDModels.thumb(c,c.dataset.th,{lang:LANG})));
  $('[data-a="up"]',ST.root).onclick=()=>ST.opts.onUpgrade&&ST.opts.onUpgrade();
}

/* ───────────── BIBLIOTECA ───────────── */
function isDue(s){return s.review_at&&s.review_at<=todayKey()&&!s.deleted_at&&!s.archived_at;}
function visible(){
  let L=ST.studies.slice();const v=ST.view;
  if(v==='trash')L=L.filter(s=>s.deleted_at);else{L=L.filter(s=>!s.deleted_at);
    if(v==='archived')L=L.filter(s=>s.archived_at);else{L=L.filter(s=>!s.archived_at);
      if(v==='fav')L=L.filter(s=>s.favorite);if(v==='review')L=L.filter(isDue);if(v==='recent')L=L.filter(s=>Date.now()-new Date(s.updated_at).getTime()<14*86400000);if(v==='folder')L=L.filter(s=>s.folder_id===ST.folder);}}
  if(ST.tags.size)L=L.filter(s=>[...ST.tags].every(tg=>(s.tags||[]).includes(tg)));
  if(ST.cat)L=L.filter(s=>s.category===ST.cat);
  if(ST.status)L=L.filter(s=>s.status===ST.status);
  if(ST.q){const q=ST.q.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');L=L.filter(s=>((s.title||'')+' '+(s.search_text||'')+' '+(s.tags||[]).join(' ')).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').includes(q));}
  const so=ST.sort;L.sort((a,b)=>so==='title'?(a.title||'').localeCompare(b.title||''):so==='created'?b.created_at.localeCompare(a.created_at):so==='review'?String(a.review_at||'9').localeCompare(String(b.review_at||'9')):b.updated_at.localeCompare(a.updated_at));
  return L;
}
function coverHTML(s,small){
  if(s.cover&&s.cover.url)return`<img data-src="${esc(s.cover.url)}" data-th="1" alt="">`;
  const c=CATS[s.category]||CATS.other;const ti=((s.title||'')+' '+(s.tags||[]).join(' ')).toUpperCase().replace(/ORDER ?BLOCK/g,'OB').replace(/FAIR VALUE GAP/g,'FVG').replace(/BREAK OF STRUCTURE/g,'BOS').replace(/CHANGE OF CHARACTER/g,'CHOCH');const ab=ABBRS.find(a=>new RegExp('(^|[^A-Z])'+a+'([^A-Z]|$)').test(ti));
  const txt=ab||(s.category?t('cat_'+s.category):(s.title||t('untitled')));
  return`<div class="st-typo" style="color:${c.c};background-color:${c.bg};font-size:${small?14:(txt.length>28?18:txt.length>14?21:txt.length>9?26:34)}px"><span>${esc(txt)}</span></div>`;
}
function cardHTML(s){
  const tags=(s.tags||[]).slice(0,2).map(x=>`<span class="st-tag">${esc(x)}</span>`).join('');const cat=s.category?esc(t('cat_'+s.category)):'';
  return`<div class="st-card" data-id="${s.id}"><div class="st-cov">${coverHTML(s,ST.layout==='list')}<span class="st-stt"><i style="background:${STATUS[s.status]}"></i>${esc(t('st_'+s.status))}</span>${s.favorite?'<span class="st-fav">★</span>':''}${s.is_demo?`<span class="st-demo">${esc(t('demoTag'))}</span>`:''}</div>
    <div class="st-body"><div class="st-ti">${esc(s.title||t('untitled'))}</div><div class="st-meta">${cat}${cat&&tags?' · ':''}${tags}<span>· ${esc(ago(s.updated_at))}</span>${isDue(s)?`<span style="color:#FBBF24">· ↻ ${esc(t('due'))}</span>`:''}</div></div>
    <button class="st-ic st-cardmenu" data-menu="${s.id}" title="⋯">⋯</button></div>`;
}
function renderLibrary(){
  cleanupEditor();ST.cur=null;ssSet(OPEN,null);
  const S=ST.studies,live=S.filter(s=>!s.deleted_at&&!s.archived_at),allTags=[...new Set(S.filter(s=>!s.deleted_at).flatMap(s=>s.tags||[]))].sort((a,b)=>a.localeCompare(b));
  const due=live.filter(isDue);const cnt=v=>v==='all'?live.length:v==='fav'?live.filter(s=>s.favorite).length:v==='review'?due.length:v==='archived'?S.filter(s=>s.archived_at&&!s.deleted_at).length:v==='trash'?S.filter(s=>s.deleted_at).length:'';
  const nav=[['all','▤'],['recent','◷'],['fav','★'],['review','↻'],['archived','⌂'],['trash','🗑']].map(([v,i])=>{const c=cnt(v);return`<a data-v="${v}" class="${ST.view===v?'on':''}">${i} ${esc(t(v))}${c!==''&&c!==0?`<span class="c ${v==='review'?'o':''}">${c}</span>`:''}</a>`;}).join('');
  const folders=ST.folders.map(f=>`<a data-f="${f.id}" class="fold ${ST.view==='folder'&&ST.folder===f.id?'on':''}"><span class="st-dot" style="background:${esc(f.color)}"></span>${esc(f.name)}<span class="c">${live.filter(s=>s.folder_id===f.id).length||''}</span><button class="ed" data-fe="${f.id}" title="⋯">⋯</button></a>`).join('');
  const L=visible();
  const empty=ST.view==='trash'?[t('emptyTrash'),t('emptyTrashTx')]:(!live.length&&ST.view==='all'&&!ST.q?[t('emptyAll'),t('emptyAllTx')]:[t('emptyFilter'),t('emptyFilterTx')]);
  ST.root.innerHTML=`<div class="st-lib ${ST.layout==='list'?'st-list':''}">
    <aside class="st-nav">${nav}<div class="t">${esc(t('folders'))}<button data-a="newf" title="${esc(t('newFolder'))}">＋</button></div>${folders||''}
      ${allTags.length?`<div class="t">${esc(t('tags'))}</div><div class="st-tags">${allTags.map(x=>`<span class="st-tag ${ST.tags.has(x)?'on':''}" data-tag="${esc(x)}">${esc(x)}</span>`).join('')}</div>`:''}</aside>
    <main class="st-main">
      <div style="display:flex;align-items:flex-start;gap:10px"><div style="flex:1"><p class="st-h1">${esc(t('title'))}</p><p class="st-sub">${esc(t('subtitle'))}</p>${ST.lim?'<p class="st-plan" id="st-plan"></p>':''}</div><button class="st-ic" data-a="help" title="${esc(t('help'))}">?</button></div>
      <div class="st-bar"><div class="st-search">⌕<input data-a="q" placeholder="${esc(t('search'))}" value="${esc(ST.q)}"></div>
        <select class="st-sel" data-a="cat"><option value="">${esc(t('anyCat'))}</option>${Object.keys(CATS).map(k=>`<option value="${k}" ${ST.cat===k?'selected':''}>${esc(t('cat_'+k))}</option>`).join('')}</select>
        <select class="st-sel" data-a="status"><option value="">${esc(t('anyStatus'))}</option>${Object.keys(STATUS).map(k=>`<option value="${k}" ${ST.status===k?'selected':''}>${esc(t('st_'+k))}</option>`).join('')}</select>
        <select class="st-sel" data-a="sort">${[['edited','sortEdited'],['created','sortCreated'],['title','sortTitle'],['review','sortReview']].map(([k,l])=>`<option value="${k}" ${ST.sort===k?'selected':''}>⇅ ${esc(t(l))}</option>`).join('')}</select>
        <span class="st-seg"><button data-lay="grid" class="${ST.layout==='grid'?'on':''}">▦</button><button data-lay="list" class="${ST.layout==='list'?'on':''}">☰</button></span>
        ${ST.view==='trash'&&L.length?`<button class="st-btn danger" data-a="emptytrash">${esc(t('emptyTrashBtn'))}</button>`:`<button class="st-btn pri" data-a="new">＋ ${esc(t('newStudy'))}</button>`}</div>
      ${due.length&&ST.view!=='review'&&ST.view!=='trash'?`<div class="st-rev"><b>↻ ${esc(t('reviewToday'))}</b>${due.slice(0,4).map(s=>`<span class="chip" data-open="${s.id}">${esc(s.title||t('untitled'))}</span>`).join('')}<a style="margin-left:auto;color:var(--st-tx3);cursor:pointer" data-v="review">${esc(t('seeAll'))} →</a></div>`:''}
      ${L.length?`<div class="st-grid">${L.map(cardHTML).join('')}</div>`:`<div class="st-empty"><b>${esc(empty[0])}</b>${esc(empty[1])}${ST.view==='all'&&!live.length?`<div style="margin-top:14px;display:flex;gap:8px;justify-content:center;flex-wrap:wrap"><button class="st-btn pri" data-a="new">＋ ${esc(t('newStudy'))}</button><button class="st-btn" data-a="demo">${esc(t('wDemo'))}</button></div>`:''}</div>`}
    </main></div><div class="st-mbar"><button data-a="help">?</button><button data-v="review">↻</button><button class="pl" data-a="new">＋</button><button data-v="fav">★</button><button data-v="all">▤</button></div>`;
  hydrateImgs(ST.root);planChip();
  const R=ST.root;
  R.onclick=async e=>{const el=e.target.closest('[data-v],[data-f],[data-a],[data-lay],[data-tag],[data-open],[data-menu],[data-fe],.st-card');if(!el)return;
    if(el.dataset.fe){e.stopPropagation();return folderMenu(el.dataset.fe,el);}
    if(el.dataset.menu){e.stopPropagation();return cardMenu(el.dataset.menu,el);}
    if(el.dataset.v){ST.view=el.dataset.v;ST.folder=null;return renderLibrary();}
    if(el.dataset.f){ST.view='folder';ST.folder=el.dataset.f;return renderLibrary();}
    if(el.dataset.lay){ST.layout=el.dataset.lay;lsSet('td_study_layout',ST.layout);return renderLibrary();}
    if(el.dataset.tag){const g=el.dataset.tag;ST.tags.has(g)?ST.tags.delete(g):ST.tags.add(g);return renderLibrary();}
    if(el.dataset.open)return openStudy(el.dataset.open);
    const a=el.dataset.a;
    if(a==='new')return newStudy();if(a==='demo')return createDemo();if(a==='help')return showWelcome(true);if(a==='up'){track('study_upgrade_click',{kind:'chip'});return ST.opts.onUpgrade&&ST.opts.onUpgrade('chip');}
    if(a==='newf'){const n=await promptBox(t('folderName'),'');if(n){const f=await ST.store.createFolder({name:n.slice(0,60),color:FOLDER_COLORS[ST.folders.length%FOLDER_COLORS.length],position:ST.folders.length});ST.folders.push(f);renderLibrary();}return;}
    if(a==='emptytrash'){if(await confirmBox(t('confirmEmptyTrash'))){for(const s of ST.studies.filter(x=>x.deleted_at)){await purgeStudy(s.id);}ST.studies=ST.studies.filter(x=>!x.deleted_at);renderLibrary();}return;}
    if(el.classList.contains('st-card')){const s=ST.studies.find(x=>x.id===el.dataset.id);if(s&&s.deleted_at)return cardMenu(s.id,el);openStudy(el.dataset.id);}
  };
  const qi=$('[data-a="q"]',R);let qt;qi.oninput=()=>{clearTimeout(qt);qt=setTimeout(()=>{ST.q=qi.value.trim();const pos=qi.selectionStart;renderLibrary();const n=$('[data-a="q"]',ST.root);n.focus();n.setSelectionRange(pos,pos);},220);};
  ['cat','status','sort'].forEach(k=>{$(`[data-a="${k}"]`,R).onchange=e=>{ST[k]=e.target.value;renderLibrary();};});
}
async function cardMenu(id,anchor){const s=ST.studies.find(x=>x.id===id);if(!s)return;
  const items=s.deleted_at?[{icon:'↺',label:t('restore'),fn:()=>{if(!s.is_demo&&!canCreateStudy())return;patchStudy(id,{deleted_at:null},t('restored'));}},{icon:'✕',label:t('deleteForever'),cls:'dang',fn:async()=>{if(await confirmBox(t('confirmForever'))){await purgeStudy(id);ST.studies=ST.studies.filter(x=>x.id!==id);renderLibrary();}}}]
   :[{icon:'↗',label:t('open'),fn:()=>openStudy(id)},{icon:'★',label:t('favorite'),fn:()=>patchStudy(id,{favorite:!s.favorite})},{icon:'⧉',label:t('duplicate'),fn:()=>duplicateStudy(id)},
     {icon:'⌂',label:s.archived_at?t('unarchive'):t('archive'),fn:()=>patchStudy(id,{archived_at:s.archived_at?null:new Date().toISOString()},s.archived_at?null:t('archivedOk'))},{icon:'🗑',label:t('toTrash'),cls:'dang',fn:()=>patchStudy(id,{deleted_at:new Date().toISOString()},t('deleted'))}];
  pop(anchor,items);}
async function folderMenu(id,anchor){const f=ST.folders.find(x=>x.id===id);if(!f)return;
  pop(anchor,[{icon:'✎',label:t('rename'),fn:async()=>{const n=await promptBox(t('folderName'),f.name);if(n){await ST.store.updateFolder(id,{name:n.slice(0,60)});f.name=n.slice(0,60);renderLibrary();}}},
    {group:''},...FOLDER_COLORS.map(c=>({icon:`<span class="st-dot" style="background:${c}"></span>`,label:c===f.color?'✓':'',fn:async()=>{await ST.store.updateFolder(id,{color:c});f.color=c;renderLibrary();}})),
    {icon:'✕',label:t('deleteFolder'),cls:'dang',fn:async()=>{if(await confirmBox(t('confirmFolder'))){await ST.store.deleteFolder(id);ST.folders=ST.folders.filter(x=>x.id!==id);ST.studies.forEach(s=>{if(s.folder_id===id)s.folder_id=null;});if(ST.folder===id){ST.view='all';ST.folder=null;}renderLibrary();}}}]);}
async function patchStudy(id,patch,msg){const s=ST.studies.find(x=>x.id===id);if(!s)return;const r=await ST.store.updateStudy(id,patch,ST.cur&&ST.cur.row.id===id?ST.cur.rev:null);if(r.ok){Object.assign(s,patch,{rev:r.rev,updated_at:r.row?r.row.updated_at:new Date().toISOString()});if(ST.cur&&ST.cur.row.id===id){Object.assign(ST.cur.row,patch);ST.cur.rev=r.rev;}}
  if(!r.ok&&isLimitErr(r.error)){upsell('studies');if(!ST.cur)renderLibrary();return;}
  if(msg)toast(msg,patch.deleted_at?t('restore'):null,patch.deleted_at?()=>{if(!s.is_demo&&!canCreateStudy())return;patchStudy(id,{deleted_at:null},t('restored'));}:null);if(!ST.cur)renderLibrary();}
async function newStudy(){
  if(!canCreateStudy())return false;
  const folder_id=ST.view==='folder'?ST.folder:null;
  let row;try{row=await ST.store.createStudy({title:'',doc:{schema:1,blocks:[{id:bid(),type:'p',html:''}]},folder_id,status:'pending',tags:[...ST.tags]});}catch(e){if(isLimitErr(e)){upsell('studies');return false;}toast(t('saveErr'));return false;}
  ST.studies.push(metaOf(row));track('study_created');await openStudy(row.id,false,true);return true;
}
async function duplicateStudy(id){if(!canCreateStudy())return;const full=await ST.store.getStudy(id);if(!full)return;let doc=full.doc,cover=full.cover;
  const urls=[...imgUrlsOf(doc&&doc.blocks,cover)];if(ST.lim){if(urls.length>ST.lim.imagesPerStudy){upsell('images');return;}const nm=((doc&&doc.blocks)||[]).filter(b=>b.type==='model').length;if(nm&&(await modelsUsed(null))+nm>ST.lim.models){upsell('models');return;}}let copied=false;
  if(urls.length&&ST.store.copyImages){let map={};try{map=await ST.store.copyImages(urls);copied=true;}catch(e){console.warn(e);toast(t('saveErr'));return;}
    doc=JSON.parse(JSON.stringify(doc||{schema:1,blocks:[]}));(doc.blocks||[]).forEach(b=>{if(b.type==='img')b.items.forEach(i=>{if(map[i.url])i.url=map[i.url];});});if(cover&&map[cover.url])cover=Object.assign({},cover,{url:map[cover.url]});}
  let row;try{row=await ST.store.createStudy({title:(t('copyOf')+' '+(full.title||t('untitled'))).slice(0,300),doc,cover,category:full.category,tags:full.tags,folder_id:full.folder_id,status:full.status,search_text:full.search_text});}catch(e){if(copied&&ST.store.removeImages)ST.store.removeImages([...imgUrlsOf(doc.blocks,cover)]).catch(()=>{});if(isLimitErr(e)){upsell('studies');return;}toast(t('saveErr'));return;}ST.studies.push(metaOf(row));toast(t('duplicated'));if(!ST.cur)renderLibrary();}
const metaOf=r=>{const o=Object.assign({},r);delete o.doc;return o;};
/* ── Plan Free: límites (Premium = ST.lim null) ── */
const ownCount=()=>ST.studies.filter(s=>!s.is_demo&&!s.deleted_at).length;
function canCreateStudy(){if(!ST.lim)return true;if(ownCount()>=ST.lim.studies){upsell('studies');return false;}return true;}
function modelAllowed(){return true;} // Free: cualquier modelo, pero solo ST.lim.models en total
/* modelos usados: bloques de modelo en estudios propios + los añadidos al ejemplo (el suyo de serie no cuenta) */
function curModelCount(C){const n=C.blocks.filter(b=>b.type==='model').length;return C.row.is_demo?Math.max(0,n-1):n;}
async function modelsUsed(excludeId){try{return await ST.store.countModels(excludeId);}catch(e){console.warn('[estudio] contar modelos',e);return 0;}}
async function modelsLeft(){if(!ST.lim)return Infinity;return ST.lim.models-((await modelsUsed(ST.cur?ST.cur.row.id:null))+(ST.cur?curModelCount(ST.cur):0));}
function isLimitErr(e){return /td_study_limit/.test(String((e&&(e.message||e.details))||e||''));}
function upsell(kind){track('study_limit_hit',{kind});const d=document.createElement('div');d.className='st-conf';d.setAttribute('data-no-i18n','');
  const tx=kind==='images'?t('limImagesTx',ST.lim.imagesPerStudy):kind==='models'?t('limModelsTx',ST.lim.models):t('limStudiesTx',ST.lim.studies);
  d.innerHTML=`<div class="box st-up"><div class="st-up-ic">♛</div><b>${esc(t('limT'))}</b><p>${esc(tx)}</p><div class="acts"><button class="st-btn" data-a="0">${esc(t('notNow'))}</button><button class="st-btn pri" data-a="1">${esc(t('goPremium'))}</button></div></div>`;
  d.onclick=e=>{const b=e.target.closest('[data-a]');if(b||e.target===d){d.remove();if(b&&b.dataset.a==='1'){track('study_upgrade_click',{kind});ST.opts.onUpgrade&&ST.opts.onUpgrade(kind);}}};document.body.appendChild(d);}
async function imagesUsed(excludeId){try{return await ST.store.countImages(excludeId);}catch(e){console.warn('[estudio] contar imágenes',e);return 0;}}
function curImageCount(C){const urls=new Set();let n=0;C.blocks.forEach(b=>{if(b.type==='img')b.items.forEach(i=>{if(i.url&&/^data:/.test(i.url))return;n++;if(i.url)urls.add(i.url);});});if(C.row.cover&&C.row.cover.type!=='auto'&&C.row.cover.url&&!urls.has(C.row.cover.url)&&!/^data:/.test(C.row.cover.url))n++;return n;}
async function planChip(){const el=$('#st-plan',ST.root);if(!el||!ST.lim)return;const mu=await modelsUsed(null);if(!el.isConnected)return;
  el.innerHTML=`<b>${esc(t('planFree'))}</b> · ${esc(t('limStudies',Math.min(ownCount(),99),ST.lim.studies))} · ${esc(t('limImages',ST.lim.imagesPerStudy))} · ${esc(t('limModels',Math.min(mu,99),ST.lim.models))} · <a data-a="up">${esc(t('seePremium'))} →</a>`;}
/* Imágenes propias del estudio (las data: del ejemplo no cuentan) */
function imgUrlsOf(blocks,cover){const u=new Set();(blocks||[]).forEach(b=>{if(b&&b.type==='img')(b.items||[]).forEach(i=>{if(i&&i.url&&!/^data:/.test(i.url))u.add(i.url);});});if(cover&&cover.url&&!/^data:/.test(cover.url))u.add(cover.url);return u;}
async function purgeStudy(id){let full=null;try{full=await ST.store.getStudy(id);}catch(_){}await ST.store.deleteStudy(id);
  if(full&&ST.store.removeImages){const urls=[...imgUrlsOf(full.doc&&full.doc.blocks,full.cover)];if(urls.length)try{await ST.store.removeImages(urls);}catch(e){console.warn('[estudio] imágenes',e);}}}
/* Al salir de un estudio ya guardado: borra de Storage las imágenes que se quitaron durante la edición */
function cleanupImages(C){if(!C||C.dirty||!C.known||!ST||!ST.store.removeImages)return;const keep=imgUrlsOf(serializeFor(C),C.row.cover);const gone=[...C.known].filter(u=>!keep.has(u));C.known=keep;if(gone.length)ST.store.removeImages(gone).catch(e=>console.warn('[estudio] imágenes',e));}
function serializeFor(C){return C.blocks.map(b=>b.type==='img'?Object.assign({},b,{items:b.items.filter(i=>i.url)}):b);}

/* ───────────── EDITOR ───────────── */
function cleanupEditor(){destroyPlayers();closePop();hideFbar();if(ST&&ST.cur&&ST.cur.saveT)clearTimeout(ST.cur.saveT);}
async function openStudy(id,restoreScroll,focusTitle){
  if(ST.cur&&ST.cur.dirty)await save();if(ST.cur&&ST.cur.row.id!==id)cleanupImages(ST.cur);
  let row;try{row=await ST.store.getStudy(id);}catch(e){toast(t('saveErr'));return;}
  if(!row){renderLibrary();return;}
  cleanupEditor();
  const blocks=((row.doc&&row.doc.blocks)||[]).map(normBlock).filter(Boolean);if(!blocks.length)blocks.push({id:bid(),type:'p',html:''});
  ST.cur={row,blocks,rev:row.rev,dirty:false,status:'saved',hist:[],hi:-1,known:imgUrlsOf(blocks,row.cover),panel:lsGet('td_study_panel')!==false&&window.innerWidth>860};
  pushHist(true);ssSet(OPEN,id);track('study_opened',{demo:!!row.is_demo});
  renderEditor();
  const dr=lsGet(DRAFT+id);if(dr&&dr.at>new Date(row.updated_at).getTime()+1000)toast(t('draftT'),t('recover'),()=>{ST.cur.row.title=dr.t;ST.cur.blocks=(dr.b||[]).map(normBlock).filter(Boolean);Object.assign(ST.cur.row,dr.m||{});renderEditor(true);markDirty();});else if(dr)lsDel(DRAFT+id);
  if(restoreScroll){const y=+ssGet('td_study_scroll')||0;setTimeout(()=>scrollTo0(y),60);}else scrollTo0(0);
  if(focusTitle)setTimeout(()=>{const ti=$('.st-title',ST.root);ti&&ti.focus();},40);
  tourResume();
}
const userCover=r=>!!(r.cover&&r.cover.url&&r.cover.type!=='auto');
function renderEditor(keep){
  const C=ST.cur,r=C.row;destroyPlayers();
  ST.root.innerHTML=`<div class="st-ed ${C.panel?'':'nopanel'}">
    <div class="st-top"><button class="st-btn ghost sm" data-a="back">← ${esc(t('back'))}</button><span class="st-crumb">${r.folder_id&&ST.folders.find(f=>f.id===r.folder_id)?esc(ST.folders.find(f=>f.id===r.folder_id).name)+' / ':''}<b>${esc(r.title||t('untitled'))}</b></span>
      <span class="st-save" id="st-save"></span><button class="st-ic" data-a="undo" title="${esc(t('undo'))} (⌘Z)">↶</button><button class="st-ic" data-a="redo" title="${esc(t('redo'))} (⇧⌘Z)">↷</button>
      <button class="st-ic ${r.favorite?'on':''}" data-a="fav" title="${esc(t('favorite'))}">★</button><button class="st-ic" data-a="panel" title="${esc(t('panel'))}">☰</button></div>
    <div class="st-doc">${userCover(r)?`<div class="st-coverbox"><img data-src="${esc(r.cover.url)}" alt=""><div class="acts"><button data-a="cover">${esc(t('changeCover'))}</button><button data-a="nocover">${esc(t('removeCover'))}</button></div></div>`:''}
      <div class="st-col">${userCover(r)?'':`<button class="st-addcover" data-a="cover">${esc(t('addCover'))}</button>`}
        <textarea class="st-title" rows="1" maxlength="300" placeholder="${esc(t('titlePh'))}" data-no-i18n>${esc(r.title||'')}</textarea>
        <div class="st-props" id="st-props"></div>
        <div class="st-blocks" data-no-i18n></div>
        <button class="st-add" data-a="addend">＋ ${esc(t('addBlock'))}</button></div></div>
    <aside class="st-pan" id="st-pan"></aside></div>
    <div class="st-mbar"><button class="pl" data-a="addend">＋</button><button data-a="img">▧</button><button data-a="turn">Aa</button><button data-a="undo">↶</button><button data-a="panel">☰</button></div>
    <input type="file" accept="image/*" multiple hidden id="st-file">`;
  hydrateImgs(ST.root);renderBlocks();renderProps();renderPanel();setSaveUI();
  const ti=$('.st-title',ST.root);const fit=()=>{ti.style.height='auto';ti.style.height=ti.scrollHeight+'px';};fit();
  ti.oninput=()=>{C.row.title=ti.value.replace(/\n/g,' ');fit();markDirty();tourEvent('title');};
  ti.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();focusBlock(C.blocks[0].id,'start');}};
  const R=ST.root;
  R.onclick=e=>{const a=e.target.closest('[data-a]');if(!a||!R.contains(a))return;const k=a.dataset.a;
    if(k==='back')return backToLibrary();if(k==='undo')return undo();if(k==='redo')return redo();
    if(k==='fav'){C.row.favorite=!C.row.favorite;a.classList.toggle('on',C.row.favorite);markDirty();renderPanel();return;}
    if(k==='panel'){C.panel=!C.panel;lsSet('td_study_panel',C.panel);const ed=$('.st-ed',R);ed.classList.toggle('nopanel',!C.panel);ed.classList.toggle('panopen',C.panel);if(C.panel)tourEvent('panel');return;}
    if(k==='addend'){const last=C.blocks[C.blocks.length-1];return insertMenu(a,last?last.id:null,false);}
    if(k==='img'){pickImages(lastFocusId()||C.blocks[C.blocks.length-1].id);return;}
    if(k==='turn'){const id=lastFocusId();if(id)blockMenu(id,a);return;}
    if(k==='cover')return coverMenu(a);
    if(k==='nocover'){C.row.cover=null;markDirty();renderEditor(true);return;}
  };
  $('#st-file',R).onchange=e=>{const fs=[...e.target.files];e.target.value='';if(fs.length)addImages(fs,ST._pickAfter,ST._pickInto);};
  const doc=$('.st-doc',R);
  doc.addEventListener('dragover',e=>{if(e.dataTransfer&&[...e.dataTransfer.types].includes('Files')){e.preventDefault();showDrop(true);}});
  doc.addEventListener('dragleave',e=>{if(!doc.contains(e.relatedTarget))showDrop(false);});
  doc.addEventListener('drop',e=>{const fs=[...(e.dataTransfer&&e.dataTransfer.files||[])].filter(f=>/^image\//.test(f.type));showDrop(false);if(!fs.length)return;e.preventDefault();const tgt=blockAtY(e.clientY);addImages(fs,tgt);});
}
function showDrop(v){let d=$('.st-drophint');if(v&&!d){d=document.createElement('div');d.className='st-drophint';d.setAttribute('data-no-i18n','');d.textContent=t('dropHere');document.body.appendChild(d);}if(!v&&d)d.remove();}
function blockAtY(y){const els=$$('.st-blk',ST.root);let best=null;els.forEach(el=>{const r=el.getBoundingClientRect();if(r.top<y)best=el.dataset.id;});return best||(ST.cur.blocks[0]&&ST.cur.blocks[0].id);}
function lastFocusId(){return ST.cur&&ST.cur.focusId&&ST.cur.blocks.find(b=>b.id===ST.cur.focusId)?ST.cur.focusId:null;}
async function backToLibrary(){if(ST.cur&&ST.cur.dirty)await save();cleanupImages(ST.cur);ST.cur=null;renderLibrary();scrollTo0(0);}

/* props bajo el título */
function renderProps(){const C=ST.cur,r=C.row,box=$('#st-props',ST.root);if(!box)return;const f=ST.folders.find(x=>x.id===r.folder_id);
  box.innerHTML=`<button data-p="1"><span style="color:${STATUS[r.status]}">●</span> ${esc(t('st_'+r.status))}</button>${f?`<button data-p="1"><span style="color:${esc(f.color)}">■</span> ${esc(f.name)}</button>`:''}${r.category?`<button data-p="1">${esc(t('cat_'+r.category))}</button>`:''}${(r.tags||[]).slice(0,4).map(x=>`<button data-p="1">#${esc(x)}</button>`).join('')}<button data-p="1">↻ ${r.review_at?esc(fmtDate(r.review_at)):esc(t('nextReview'))}</button>`;
  box.onclick=e=>{if(e.target.closest('[data-p]')){C.panel=true;const ed=$('.st-ed',ST.root);ed.classList.remove('nopanel');ed.classList.add('panopen');tourEvent('panel');}};}
/* panel lateral (en móvil, hoja inferior) */
function renderPanel(){const C=ST.cur,r=C.row,p=$('#st-pan',ST.root);if(!p)return;const allTags=[...new Set(ST.studies.flatMap(s=>s.tags||[]))].sort();
  p.innerHTML=`<div class="r" style="display:flex;justify-content:space-between;align-items:center"><b>${esc(t('props'))}</b><button class="st-ic" data-x="1">✕</button></div>
   <div class="r"><small>${esc(t('status'))}</small><div class="st-stats">${Object.keys(STATUS).map(k=>`<button data-st="${k}" class="${r.status===k?'on':''}"><span style="color:${STATUS[k]}">●</span> ${esc(t('st_'+k))}</button>`).join('')}</div></div>
   <div class="r"><small>${esc(t('nextReview'))}</small><input type="date" data-rv value="${esc(r.review_at||'')}"><div class="st-revq">${[['tomorrow',1],['in3',3],['in7',7],['in14',14],['in30',30]].map(([k,n])=>`<button data-rq="${n}">${esc(t(k))}</button>`).join('')}<button data-rq="0">${esc(t('clear'))}</button></div></div>
   <div class="r"><small>${esc(t('folder'))}</small><select data-fo><option value="">${esc(t('noFolder'))}</option>${ST.folders.map(f=>`<option value="${f.id}" ${r.folder_id===f.id?'selected':''}>${esc(f.name)}</option>`).join('')}<option value="__new">＋ ${esc(t('newFolder'))}</option></select></div>
   <div class="r"><small>${esc(t('category'))}</small><select data-ca><option value="">${esc(t('noCat'))}</option>${Object.keys(CATS).map(k=>`<option value="${k}" ${r.category===k?'selected':''}>${esc(t('cat_'+k))}</option>`).join('')}</select></div>
   <div class="r"><small>${esc(t('tags'))}</small><div class="st-tagin">${(r.tags||[]).map(x=>`<span class="st-tag" data-rt="${esc(x)}">${esc(x)} <span class="x">✕</span></span>`).join('')}<input data-ti list="st-taglist" maxlength="30" placeholder="${esc(t('addTag'))}"></div><datalist id="st-taglist">${allTags.map(x=>`<option value="${esc(x)}">`).join('')}</datalist></div>
   <div class="r" style="display:flex;flex-direction:column;gap:6px"><button class="st-btn" data-pa="dup">⧉ ${esc(t('duplicate'))}</button><button class="st-btn" data-pa="arch">⌂ ${esc(r.archived_at?t('unarchive'):t('archive'))}</button><button class="st-btn danger" data-pa="trash">🗑 ${esc(t('toTrash'))}</button></div>`;
  p.onclick=async e=>{const el=e.target.closest('button,[data-rt]');if(!el)return;
    if(el.dataset.x){C.panel=false;$('.st-ed',ST.root).classList.add('nopanel');$('.st-ed',ST.root).classList.remove('panopen');lsSet('td_study_panel',false);return;}
    if(el.dataset.st){r.status=el.dataset.st;changed();return;}
    if(el.dataset.rq!=null){const n=+el.dataset.rq;r.review_at=n?addDays(n):null;if(n&&r.status==='done')r.status='review';changed();return;}
    if(el.dataset.rt!=null){r.tags=(r.tags||[]).filter(x=>x!==el.dataset.rt);changed();return;}
    const pa=el.dataset.pa;if(pa==='dup'){await save();duplicateStudy(r.id);}
    if(pa==='arch'){r.archived_at=r.archived_at?null:new Date().toISOString();changed();toast(r.archived_at?t('archivedOk'):t('saved'));}
    if(pa==='trash'){r.deleted_at=new Date().toISOString();await save();toast(t('deleted'));ST.cur=null;renderLibrary();}
  };
  $('[data-rv]',p).onchange=e=>{r.review_at=e.target.value||null;changed();};
  $('[data-fo]',p).onchange=async e=>{if(e.target.value==='__new'){const n=await promptBox(t('folderName'),'');if(n){const f=await ST.store.createFolder({name:n.slice(0,60),color:FOLDER_COLORS[ST.folders.length%FOLDER_COLORS.length],position:ST.folders.length});ST.folders.push(f);r.folder_id=f.id;}changed();return;}r.folder_id=e.target.value||null;changed();};
  $('[data-ca]',p).onchange=e=>{r.category=e.target.value||null;changed();};
  const ti=$('[data-ti]',p);ti.onkeydown=e=>{if((e.key==='Enter'||e.key===',')&&ti.value.trim()){e.preventDefault();const v=ti.value.trim().replace(/^#/,'').slice(0,30);r.tags=[...new Set([...(r.tags||[]),v])].slice(0,30);changed();setTimeout(()=>{const n=$('[data-ti]',ST.root);n&&n.focus();},10);}if(e.key==='Backspace'&&!ti.value&&(r.tags||[]).length){r.tags=r.tags.slice(0,-1);changed();setTimeout(()=>{const n=$('[data-ti]',ST.root);n&&n.focus();},10);}};
  ti.onchange=()=>{if(ti.value.trim()&&allTags.includes(ti.value.trim())){r.tags=[...new Set([...(r.tags||[]),ti.value.trim()])];changed();}};
  function changed(){markDirty();renderPanel();renderProps();tourEvent('organize');}
}

/* ── bloques ── */
const ICON={p:'T',h1:'H1',h2:'H2',li:'•',todo:'☑',call:'❝',hr:'—',img:'▧',link:'🔗',model:'◈'};
const CALL_IC={note:'✎',concl:'✓',rule:'§',warn:'!'};
function blockInner(b){
  const ph=t('write');
  switch(b.type){
    case'p':case'h1':case'h2':return`<div class="st-tx ${b.type}" contenteditable="true" data-ph="${esc(b.type==='p'?ph:t('b_'+b.type))}">${b.html}</div>`;
    case'li':return`<div class="st-li"><span class="bul">•</span><div class="st-tx p" contenteditable="true" data-ph="${esc(t('b_li'))}">${b.html}</div></div>`;
    case'todo':return`<div class="st-li ${b.done?'done':''}"><button class="chk ${b.done?'on':''}" data-k="chk">${b.done?'✓':''}</button><div class="st-tx p" contenteditable="true" data-ph="${esc(t('b_todo'))}">${b.html}</div></div>`;
    case'call':return`<div class="st-call ${b.style}"><span class="ic" data-k="cstyle">${CALL_IC[b.style]}</span><div class="in"><div class="lb" data-k="cstyle">${esc(t('c_'+b.style))}</div><div class="st-tx p" contenteditable="true" data-ph="${esc(ph)}">${b.html}</div></div></div>`;
    case'hr':return`<hr class="st-hr">`;
    case'img':return`<div class="st-imgs c${b.items.length===1?1:b.cols} w${b.items.length===1?b.w:100}">${b.items.map((it,i)=>`<div class="st-fig" data-i="${i}"><div class="im ${it.url?'':'ld'}">${it.url||it.local?`<img data-src="${esc(it.local||it.url)}" alt="">`:''}${!it.url?`<span style="position:absolute;inset:auto 0 8px;text-align:center;font-size:12px;color:#9BA3AF">${esc(t('uploading'))}</span>`:''}</div>
      <div class="fx"><button data-k="full" title="${esc(t('fullscreen'))}">⤢</button><button data-k="cover" title="${esc(t('setCover'))}">★</button><button data-k="rmimg" title="${esc(t('removeImg'))}">✕</button></div><div class="cap" contenteditable="true" data-ph="${esc(t('caption'))}">${esc(it.cap||'')}</div></div>`).join('')}</div>
      <div class="st-imgbar">${b.items.length>1?`<span style="font-size:11.5px;color:var(--st-tx3);align-self:center">${esc(t('cols'))}</span>${[1,2,3].map(n=>`<button data-k="cols" data-n="${n}" class="${b.cols===n?'on':''}">${n}</button>`).join('')}`:`<span style="font-size:11.5px;color:var(--st-tx3);align-self:center">${esc(t('size'))}</span>${[[50,'S'],[75,'M'],[100,'L']].map(([n,l])=>`<button data-k="w" data-n="${n}" class="${b.w===n?'on':''}">${l}</button>`).join('')}`}<button data-k="addimg">${esc(t('addImage'))}</button></div>`;
    case'link':{if(!b.url)return`<div class="st-link"><div class="fav">🔗</div><div class="in"><input data-k="url" placeholder="${esc(t('linkPh'))}"></div></div>`;let host='';try{host=new URL(b.url).hostname.replace(/^www\./,'');}catch(_){}
      return`<div class="st-link"><div class="fav">${esc((host[0]||'?').toUpperCase())}</div><div class="in"><div class="tt" contenteditable="true" data-ph="${esc(host||t('linkTitle'))}">${esc(b.title||'')}</div><a href="${esc(b.url)}" target="_blank" rel="noopener noreferrer nofollow">${esc(b.url)}</a></div></div>`;}
    case'model':return`<div class="st-model"><div class="mhost"></div></div>`;
  }return'';
}
function blockEl(b){const w=document.createElement('div');w.className='st-blk';w.dataset.id=b.id;w.dataset.type=b.type;
  w.innerHTML=`<div class="st-hand"><button class="add" data-k="add" title="${esc(t('addBlock'))}">＋</button><button class="drag" data-k="drag" title="⋮⋮">⋮⋮</button></div>`+blockInner(b);return w;}
function mountModel(b,w){const host=$('.mhost',w);if(!host||!window.TDModels)return;const old=ST.players.get(b.id);if(old)old.destroy();
  ST.players.set(b.id,TDModels.mount(host,{model:b.model,version:b.version,variant:b.variant,scenario:b.scenario,lang:LANG,onState:s=>{if(s&&s.changed){b.variant=s.variant;b.scenario=s.scenario;markDirty();}}}));}
function renderBlocks(){const C=ST.cur,box=$('.st-blocks',ST.root);destroyPlayers();box.innerHTML='';C.blocks.forEach(b=>{const w=blockEl(b);box.appendChild(w);if(b.type==='model')mountModel(b,w);});hydrateImgs(box);bindBlocks(box);}
function rerenderBlock(id,focus){const C=ST.cur,b=C.blocks.find(x=>x.id===id),old=$(`.st-blk[data-id="${id}"]`,ST.root);if(!b||!old)return;const w=blockEl(b);old.replaceWith(w);if(b.type==='model')mountModel(b,w);hydrateImgs(w);if(focus)focusBlock(id,focus);}
const txOf=id=>$(`.st-blk[data-id="${id}"] .st-tx`,ST.root);
function idx(id){return ST.cur.blocks.findIndex(b=>b.id===id);}
function insertBlock(afterId,b,focus){const C=ST.cur,i=afterId==null?C.blocks.length-1:idx(afterId);C.blocks.splice(i+1,0,b);const w=blockEl(b);const ref=afterId?$(`.st-blk[data-id="${afterId}"]`,ST.root):null;const box=$('.st-blocks',ST.root);
  if(ref)ref.after(w);else box.appendChild(w);if(b.type==='model')mountModel(b,w);hydrateImgs(w);pushHist(true);markDirty();if(focus)focusBlock(b.id,focus);track('block_added',{type:b.type});return b;}
function removeBlock(id){const C=ST.cur,i=idx(id);if(i<0)return;C.blocks.splice(i,1);const p=ST.players.get(id);if(p){p.destroy();ST.players.delete(id);}const el=$(`.st-blk[data-id="${id}"]`,ST.root);el&&el.remove();
  if(!C.blocks.length){insertBlock(null,{id:bid(),type:'p',html:''},'start');}pushHist(true);markDirty();}
function moveBlock(id,to){const C=ST.cur,i=idx(id);if(i<0)return;to=Math.max(0,Math.min(C.blocks.length-1,to));if(to===i)return;const[b]=C.blocks.splice(i,1);C.blocks.splice(to,0,b);renderBlocks();pushHist(true);markDirty();}
function convertBlock(id,type,extra){const C=ST.cur,b=C.blocks.find(x=>x.id===id);if(!b)return;const html=TEXT_TYPES.includes(b.type)?b.html:'';const nb=Object.assign({id:b.id,type,html},extra||{});if(type==='todo')nb.done=false;if(type==='call')nb.style=nb.style||'note';C.blocks[idx(id)]=normBlock(nb)||nb;rerenderBlock(id,'end');pushHist(true);markDirty();}
function focusBlock(id,pos){const el=txOf(id);if(!el){const w=$(`.st-blk[data-id="${id}"]`,ST.root);w&&w.scrollIntoView({block:'nearest'});return;}el.focus();setCaret(el,pos==='start'?0:pos==='end'?Infinity:pos);}
/* posición del cursor */
function caretOffset(el){const s=getSelection();if(!s.rangeCount)return 0;const r=s.getRangeAt(0);if(!el.contains(r.startContainer))return 0;const pre=document.createRange();pre.selectNodeContents(el);pre.setEnd(r.startContainer,r.startOffset);return pre.toString().length;}
function setCaret(el,off){const s=getSelection(),r=document.createRange();if(off===Infinity||off==null){r.selectNodeContents(el);r.collapse(false);}else{let n=0,done=false;const walk=node=>{if(done)return;if(node.nodeType===3){const L=node.nodeValue.length;if(n+L>=off){r.setStart(node,off-n);done=true;return;}n+=L;}else node.childNodes.forEach(walk);};walk(el);if(!done){r.selectNodeContents(el);r.collapse(false);}else r.collapse(true);}s.removeAllRanges();s.addRange(r);}
const textLen=el=>el.textContent.length;
const prevText=i=>{for(let j=i-1;j>=0;j--)if(TEXT_TYPES.includes(ST.cur.blocks[j].type))return ST.cur.blocks[j];return null;};
const nextText=i=>{for(let j=i+1;j<ST.cur.blocks.length;j++)if(TEXT_TYPES.includes(ST.cur.blocks[j].type))return ST.cur.blocks[j];return null;};

function bindBlocks(box){
  if(box._bound)return;box._bound=true;
  box.addEventListener('focusin',e=>{const w=e.target.closest('.st-blk');$$('.st-blk.focus',box).forEach(x=>x!==w&&x.classList.remove('focus'));if(w){w.classList.add('focus');ST.cur.focusId=w.dataset.id;}});
  box.addEventListener('input',e=>{const w=e.target.closest('.st-blk');if(!w)return;const b=ST.cur.blocks.find(x=>x.id===w.dataset.id);if(!b)return;
    if(e.target.classList.contains('st-tx')){b.html=e.target.innerHTML;if(e.target.innerHTML==='<br>'){e.target.innerHTML='';b.html='';}if(b.type==='p'&&shortcuts(b,e.target))return;slashCheck(b,e.target);markDirty();pushHist(false);if(plain(b.html).trim())tourEvent('text');}
    else if(e.target.classList.contains('cap')){const i=+e.target.closest('.st-fig').dataset.i;if(b.items[i])b.items[i].cap=e.target.textContent.slice(0,300);markDirty();pushHist(false);}
    else if(e.target.classList.contains('tt')){b.title=e.target.textContent.slice(0,200);markDirty();pushHist(false);}});
  box.addEventListener('keydown',onBlockKey);
  box.addEventListener('paste',onPaste);
  box.addEventListener('click',e=>{const k=e.target.closest('[data-k]');const w=e.target.closest('.st-blk');if(!w)return;const id=w.dataset.id,b=ST.cur.blocks.find(x=>x.id===id);if(!b)return;
    if(!k){if(e.target.closest('.im')){const f=e.target.closest('.st-fig'),it=b.items[+f.dataset.i];if(it&&it.url)lightbox(it.url);}return;}
    const kk=k.dataset.k;
    if(kk==='add')return insertMenu(k,id,false);
    if(kk==='chk'){b.done=!b.done;rerenderBlock(id);markDirty();pushHist(true);return;}
    if(kk==='cstyle'){const o=['note','concl','rule','warn'];b.style=o[(o.indexOf(b.style)+1)%4];rerenderBlock(id,'end');markDirty();pushHist(true);return;}
    if(kk==='full'){const it=b.items[+k.closest('.st-fig').dataset.i];if(it&&it.url)lightbox(it.url);return;}
    if(kk==='cover'){const it=b.items[+k.closest('.st-fig').dataset.i];if(it&&it.url){ST.cur.row.cover={type:'image',url:it.url};markDirty();renderEditor(true);toast(t('coverSet'));}return;}
    if(kk==='rmimg'){const i=+k.closest('.st-fig').dataset.i;b.items.splice(i,1);if(!b.items.length)removeBlock(id);else{b.cols=Math.min(b.cols,b.items.length);rerenderBlock(id);pushHist(true);markDirty();}return;}
    if(kk==='cols'){b.cols=+k.dataset.n;rerenderBlock(id);markDirty();pushHist(true);return;}
    if(kk==='w'){b.w=+k.dataset.n;rerenderBlock(id);markDirty();pushHist(true);return;}
    if(kk==='addimg'){pickImages(id,id);return;}
  });
  box.addEventListener('keydown',e=>{if(e.target.dataset&&e.target.dataset.k==='url'&&e.key==='Enter'){e.preventDefault();const w=e.target.closest('.st-blk'),b=ST.cur.blocks.find(x=>x.id===w.dataset.id);const u=safeHref(e.target.value);if(!u){e.target.style.borderColor='#EF4444';return;}b.url=u;rerenderBlock(b.id);markDirty();pushHist(true);const n=insertBlock(b.id,{id:bid(),type:'p',html:''},'start');}});
  box.addEventListener('pointerdown',onDragStart);
}
function shortcuts(b,el){const txt=el.textContent;const map=[[/^##\s/,'h2'],[/^#\s/,'h1'],[/^[-*•]\s/,'li'],[/^\[ ?\]\s/,'todo'],[/^>\s/,'call']];
  for(const[re,type]of map){if(re.test(txt)){const m=txt.match(re)[0].length;b.html=cleanInline(el.innerHTML);let cut=m;b.html=b.html.replace(/^(?:&nbsp;|[#\-*•\[\]> ])+/,()=>'');convertBlock(b.id,type);focusBlock(b.id,'start');return true;}}
  if(txt==='---'){b.html='';convertBlock(b.id,'hr');insertBlock(b.id,{id:bid(),type:'p',html:''},'start');return true;}
  return false;}
function caretRect(el){const s=getSelection();if(s.rangeCount){const r=s.getRangeAt(0).getBoundingClientRect();if(r&&(r.width||r.height||r.left))return{left:r.left,top:r.top,bottom:r.bottom};}return el.getBoundingClientRect();}
function slashCheck(b,el){const txt=el.textContent;if(txt.startsWith('/')&&txt.length<=24&&!/\s/.test(txt.slice(1))){insertMenu(ST.pop&&ST.pop.slash?el:caretRect(el),b.id,true,txt.slice(1));}else if(ST.pop&&ST.pop.slash)closePop();}
function onBlockKey(e){
  const el=e.target;if(!el.classList||!el.classList.contains('st-tx'))return;const w=el.closest('.st-blk'),id=w.dataset.id,C=ST.cur,i=idx(id),b=C.blocks[i];
  if(ST.pop&&ST.pop.slash&&['ArrowDown','ArrowUp','Enter','Escape','Tab'].includes(e.key)){e.preventDefault();ST.pop.key(e.key);return;}
  if(e.key==='Enter'&&e.shiftKey){e.preventDefault();document.execCommand('insertLineBreak');return;}
  if(e.key==='Enter'&&!e.isComposing){e.preventDefault();
    if((b.type==='li'||b.type==='todo'||b.type==='call')&&!el.textContent.trim()){convertBlock(id,'p');return;}
    const s=getSelection();if(!s.rangeCount)return;const r=s.getRangeAt(0);r.deleteContents();const tail=document.createRange();tail.selectNodeContents(el);tail.setStart(r.startContainer,r.startOffset);const frag=tail.extractContents();const d=document.createElement('div');d.appendChild(frag);
    b.html=el.innerHTML;const nt=(b.type==='li'||b.type==='todo')?b.type:'p';const nb={id:bid(),type:nt,html:cleanInline(d.innerHTML)};if(nt==='todo')nb.done=false;
    if(caretOffset(el)===0&&!el.textContent&&d.textContent){/* cursor al principio: el bloque nuevo queda arriba */}
    insertBlock(id,nb,'start');return;}
  if(e.key==='Backspace'&&getSelection().isCollapsed&&caretOffset(el)===0){
    if(b.type!=='p'){e.preventDefault();convertBlock(id,'p');focusBlock(id,'start');return;}
    const pv=prevText(i);
    if(!el.textContent&&C.blocks.length>1){e.preventDefault();removeBlock(id);if(pv)focusBlock(pv.id,'end');return;}
    if(pv&&C.blocks[i-1]===pv){e.preventDefault();const pel=txOf(pv.id);const off=textLen(pel);pv.html=cleanInline(pv.html)+(pv.html&&b.html?'':'')+cleanInline(b.html);pel.innerHTML=pv.html;removeBlock(id);focusBlock(pv.id,off);return;}
  }
  if(e.key==='Delete'&&getSelection().isCollapsed&&caretOffset(el)>=textLen(el)){const nx=C.blocks[i+1];if(nx&&TEXT_TYPES.includes(nx.type)){e.preventDefault();const off=textLen(el);b.html=cleanInline(el.innerHTML)+cleanInline(nx.html);el.innerHTML=b.html;removeBlock(nx.id);focusBlock(id,off);return;}}
  if(e.key==='ArrowUp'&&caretOffset(el)===0){const pv=prevText(i);if(pv){e.preventDefault();focusBlock(pv.id,'end');}}
  if(e.key==='ArrowDown'&&caretOffset(el)>=textLen(el)){const nx=nextText(i);if(nx){e.preventDefault();focusBlock(nx.id,'start');}}
  if(e.key==='Tab'){e.preventDefault();}
}
function onPaste(e){
  const el=e.target.closest('.st-tx,.cap,.tt');if(!el)return;const cd=e.clipboardData;if(!cd)return;const w=el.closest('.st-blk');
  const files=[...(cd.files||[])].filter(f=>/^image\//.test(f.type));if(files.length){e.preventDefault();addImages(files,w.dataset.id);return;}
  e.preventDefault();const txt=cd.getData('text/plain')||'';const html=cd.getData('text/html');
  if(!el.classList.contains('st-tx')){document.execCommand('insertText',false,txt.replace(/\s+/g,' '));return;}
  const lines=txt.replace(/\r/g,'').split('\n');
  if(lines.length>1&&lines.filter(l=>l.trim()).length>1){document.execCommand('insertText',false,lines[0]);let after=w.dataset.id;
    lines.slice(1).forEach(l=>{if(!l.trim())return;let type='p',tx=l;if(/^\s*[-*•]\s+/.test(l)){type='li';tx=l.replace(/^\s*[-*•]\s+/,'');}else if(/^\s*\[( |x)?\]\s+/i.test(l)){type='todo';tx=l.replace(/^\s*\[( |x)?\]\s+/i,'');}else if(/^#{1,2}\s/.test(l)){type=l.startsWith('##')?'h2':'h1';tx=l.replace(/^#{1,2}\s/,'');}
      const nb={id:bid(),type,html:esc(tx)};if(type==='todo')nb.done=false;insertBlock(after,nb,null);after=nb.id;});
    focusBlock(after,'end');return;}
  if(html)document.execCommand('insertHTML',false,cleanInline(html).replace(/<br>/g,' '));else document.execCommand('insertText',false,txt);
}
/* reordenar arrastrando el asa ⋮⋮ (ratón y dedo) */
function onDragStart(e){const h=e.target.closest('[data-k="drag"]');if(!h)return;e.preventDefault();const w=h.closest('.st-blk'),id=w.dataset.id;const y0=e.clientY;let moving=false,target=null,after=false;
  const els=()=>$$('.st-blk',ST.root);
  const mv=ev=>{if(!moving&&Math.abs(ev.clientY-y0)>5){moving=true;w.classList.add('dragging');}if(!moving)return;els().forEach(x=>x.classList.remove('drop-before','drop-after'));
    let best=null;els().forEach(x=>{const r=x.getBoundingClientRect();if(ev.clientY>r.top-2)best=x;});if(!best)best=els()[0];const r=best.getBoundingClientRect();after=ev.clientY>r.top+r.height/2;target=best;best.classList.add(after?'drop-after':'drop-before');
    if(ev.clientY<60)scrollByY(-12);if(ev.clientY>window.innerHeight-60)scrollByY(12);};
  const up=()=>{window.removeEventListener('pointermove',mv);window.removeEventListener('pointerup',up);els().forEach(x=>x.classList.remove('drop-before','drop-after','dragging'));
    if(!moving){blockMenu(id,h);return;}if(target&&target.dataset.id!==id){const from=idx(id);let to=idx(target.dataset.id)+(after?1:0);if(from<to)to--;moveBlock(id,to);}};
  window.addEventListener('pointermove',mv);window.addEventListener('pointerup',up);}

/* ── menús ── */
function closePop(){document.body.classList.remove('st-popopen');if(ST&&ST.pop){ST.pop.el.remove();document.removeEventListener('pointerdown',ST.pop.out,true);ST.pop=null;}}
function pop(anchor,items,o){closePop();o=o||{};document.body.classList.add('st-popopen');const el=document.createElement('div');el.className='st-pop';el.setAttribute('data-no-i18n','');document.body.appendChild(el);
  let sel=0;const flat=()=>items.filter(x=>!x.group&&x.group!=='');
  const render=()=>{const f=flat();el.innerHTML=(o.head||'')+(f.length?items.map(x=>x.group!=null?(x.group?`<div class="grp">${esc(x.group)}</div>`:'<div style="height:1px;background:#ffffff14;margin:4px 0"></div>'):`<button class="it ${x.cls||''} ${f.indexOf(x)===sel?'on':''}" data-i="${f.indexOf(x)}"><em>${x.icon||''}</em>${esc(x.label)}${x.sub?`<small>${esc(x.sub)}</small>`:''}</button>`).join(''):`<div class="q">${esc(t('noResults'))}</div>`);};
  const place=()=>{const r=(anchor.getBoundingClientRect?anchor.getBoundingClientRect():anchor);const vh=window.innerHeight,below=vh-r.bottom-14,above=r.top-14;el.style.maxHeight='';const H0=el.scrollHeight,W=el.offsetWidth;
    const down=H0<=below||below>=above;const mh=Math.max(160,Math.min(H0,down?below:above,460));el.style.maxHeight=mh+'px';const H=Math.min(H0,mh);
    let x=Math.min(r.left,window.innerWidth-W-8),y=down?r.bottom+6:r.top-H-6;el.style.left=Math.max(8,x)+'px';el.style.top=Math.max(8,Math.min(y,vh-H-8))+'px';};
  render();place();
  el.addEventListener('pointerdown',e=>e.preventDefault());
  el.onclick=e=>{const b=e.target.closest('[data-i]');if(!b)return;const it=flat()[+b.dataset.i];closePop();it&&it.fn&&it.fn();};
  const out=e=>{if(!el.contains(e.target)&&!(anchor.contains&&anchor.contains(e.target))&&!(o.slash&&e.target.closest&&e.target.closest('.st-tx')))closePop();};setTimeout(()=>document.addEventListener('pointerdown',out,true),0);
  ST.pop={el,out,slash:!!o.slash,key(k){const f=flat();if(k==='ArrowDown'){sel=(sel+1)%Math.max(1,f.length);render();}else if(k==='ArrowUp'){sel=(sel-1+f.length)%Math.max(1,f.length);render();}else if(k==='Enter'||k==='Tab'){const it=f[sel];closePop();it&&it.fn&&it.fn();}else if(k==='Escape')closePop();},
    update(nitems){items=nitems;sel=0;render();place();}};
  return ST.pop;}
function blockDefs(){return[
  {group:t('g_basic')},{k:'p',icon:'T',label:t('b_p'),al:'text texto parrafo'},{k:'h1',icon:'H1',label:t('b_h1'),sub:'#',al:'heading titulo h1'},{k:'h2',icon:'H2',label:t('b_h2'),sub:'##',al:'subheading subtitulo h2'},
  {k:'li',icon:'•',label:t('b_li'),sub:'-',al:'list lista bullet'},{k:'todo',icon:'☑',label:t('b_todo'),sub:'[]',al:'checklist todo tareas casillas'},{k:'call',icon:'❝',label:t('b_call'),sub:'>',al:'callout destacado nota conclusion regla advertencia'},{k:'hr',icon:'—',label:t('b_hr'),sub:'---',al:'divider separador linea'},
  {group:t('g_media')},{k:'img',icon:'▧',label:t('b_img'),al:'image imagen captura foto screenshot galeria'},{k:'link',icon:'🔗',label:t('b_link'),al:'link enlace url recurso'},
  {group:t('g_trading')},{k:'model',icon:'◈',label:t('b_model'),al:'model modelo animado animacion ob fvg bos choch amd liquidez'}];}
function insertMenu(anchor,afterId,slash,q){
  const defs=blockDefs();const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
  const build=q=>{const f=q?defs.filter(d=>d.group==null&&norm(d.label+' '+d.al).includes(norm(q))):defs;return f.map(d=>d.group!=null?d:{icon:d.icon,label:d.label,sub:d.sub,fn:()=>chooseBlock(d.k,afterId,slash)});};
  if(slash&&ST.pop&&ST.pop.slash){ST.pop.update(build(q));return;}
  pop(anchor,build(q),{slash});}
function chooseBlock(k,afterId,slash){const C=ST.cur;const cur=afterId&&C.blocks.find(b=>b.id===afterId);
  const replace=slash&&cur&&cur.type==='p';if(replace){cur.html='';const el=txOf(cur.id);if(el)el.innerHTML='';}
  if(TEXT_TYPES.includes(k)){if(replace){convertBlock(cur.id,k);focusBlock(cur.id,'start');}else insertBlock(afterId,Object.assign({id:bid(),type:k,html:''},k==='todo'?{done:false}:{},k==='call'?{style:'note'}:{}),'start');return;}
  if(k==='hr'){if(replace){convertBlock(cur.id,'hr');insertBlock(cur.id,{id:bid(),type:'p',html:''},'start');}else{const h=insertBlock(afterId,{id:bid(),type:'hr'});insertBlock(h.id,{id:bid(),type:'p',html:''},'start');}return;}
  if(k==='link'){const nb={id:bid(),type:'link',url:'',title:''};if(replace){C.blocks[idx(cur.id)]=nb;nb.id=cur.id;rerenderBlock(cur.id);pushHist(true);markDirty();}else insertBlock(afterId,nb);setTimeout(()=>{const i=$(`.st-blk[data-id="${nb.id}"] input`,ST.root);i&&i.focus();},30);return;}
  if(k==='img'){pickImages(replace?cur.id:afterId,null,replace?cur.id:null);return;}
  if(k==='model'){(async()=>{const left=await modelsLeft();modelPicker(m=>{const nb={id:bid(),type:'model',model:m.id,version:m.version,variant:'bull',scenario:'react'};if(replace){nb.id=cur.id;C.blocks[idx(cur.id)]=nb;rerenderBlock(cur.id);pushHist(true);markDirty();}else insertBlock(afterId,nb);
    const last=C.blocks[C.blocks.length-1];if(last.id===nb.id)insertBlock(nb.id,{id:bid(),type:'p',html:''},null);track('model_inserted',{model:m.id});tourEvent('model');},{locked:left<=0,note:ST.lim?t('modelsFreeNote',ST.lim.models):''});})();return;}
}
function blockMenu(id,anchor){const b=ST.cur.blocks.find(x=>x.id===id);if(!b)return;const i=idx(id);const items=[];
  if(TEXT_TYPES.includes(b.type)){items.push({group:t('turnInto')});['p','h1','h2','li','todo','call'].forEach(k=>items.push({icon:ICON[k],label:t('b_'+k)+(b.type===k?' ✓':''),fn:()=>convertBlock(id,k)}));items.push({group:''});}
  items.push({icon:'⧉',label:t('duplicate'),fn:async()=>{if(ST.lim){if(b.type==='model'&&(await modelsLeft())<=0){upsell('models');return;}if(b.type==='img'&&curImageCount(ST.cur)+b.items.length>ST.lim.imagesPerStudy){upsell('images');return;}}const c=JSON.parse(JSON.stringify(b));c.id=bid();insertBlock(id,c);}});
  if(i>0)items.push({icon:'↑',label:t('moveUp'),fn:()=>moveBlock(id,i-1)});if(i<ST.cur.blocks.length-1)items.push({icon:'↓',label:t('moveDown'),fn:()=>moveBlock(id,i+1)});
  items.push({icon:'✕',label:t('del'),cls:'dang',fn:()=>removeBlock(id)});pop(anchor,items);}
function coverMenu(anchor){const imgs=ST.cur.blocks.filter(b=>b.type==='img').flatMap(b=>b.items.filter(i=>i.url));
  const items=[{icon:'⬆',label:t('b_img'),fn:()=>{ST._coverPick=true;pickImages(null);}}];imgs.slice(0,6).forEach((it,n)=>items.push({icon:'▧',label:(it.cap||t('setCover'))+' '+(n+1),fn:()=>{ST.cur.row.cover={type:'image',url:it.url};markDirty();renderEditor(true);}}));
  if(ST.cur.row.cover)items.push({icon:'✕',label:t('removeCover'),cls:'dang',fn:()=>{ST.cur.row.cover=null;markDirty();renderEditor(true);}});pop(anchor,items);}

/* ── formato del texto seleccionado ── */
let fbar=null,savedRange=null;
function hideFbar(){if(fbar){fbar.remove();fbar=null;}}
function onSelChange(){if(!ST||!ST.cur)return;if(fbar&&fbar.contains(document.activeElement))return;const s=getSelection();
  if(!s.rangeCount||s.isCollapsed){hideFbar();return;}const r=s.getRangeAt(0);const n=r.commonAncestorContainer.nodeType===1?r.commonAncestorContainer:r.commonAncestorContainer.parentNode;const tx=n&&n.closest&&n.closest('.st-tx');
  if(!tx||!ST.root.contains(tx)){hideFbar();return;}savedRange=r.cloneRange();showFbar(r.getBoundingClientRect(),tx);}
function showFbar(rect,tx){if(!fbar){fbar=document.createElement('div');fbar.className='st-fbar';fbar.setAttribute('data-no-i18n','');document.body.appendChild(fbar);
  fbar.addEventListener('pointerdown',e=>{if(e.target.tagName!=='INPUT')e.preventDefault();});}
  fbar.innerHTML=`<button data-c="bold"><b>B</b></button><button data-c="italic"><i>I</i></button><button data-c="underline"><u>U</u></button><button data-c="mark" style="color:#FBBF24">▮</button><button data-c="link">🔗</button>${TXT_COLORS.map(([k,h])=>`<button class="sw" data-col="${h}" style="background:${h}"></button>`).join('')}<button class="sw" data-col="#D7DBE0" style="background:#D7DBE0"></button><button data-c="clear" title="✕">✕</button>`;
  const W=fbar.offsetWidth;let x=rect.left+rect.width/2-W/2;x=Math.max(8,Math.min(window.innerWidth-W-8,x));let y=rect.top-44;if(y<8)y=rect.bottom+8;fbar.style.left=x+'px';fbar.style.top=y+'px';
  fbar.onclick=e=>{const b=e.target.closest('button');if(!b)return;restoreSel();const c=b.dataset.c;
    if(b.dataset.col){document.execCommand('styleWithCSS',false,true);document.execCommand('foreColor',false,b.dataset.col);document.execCommand('styleWithCSS',false,false);}
    else if(c==='mark'){const inMark=selInside('MARK')||selBg();document.execCommand('styleWithCSS',false,true);document.execCommand('hiliteColor',false,inMark?'transparent':'#5a4515');document.execCommand('styleWithCSS',false,false);}
    else if(c==='clear')document.execCommand('removeFormat');
    else if(c==='link'){if(selInside('A')){document.execCommand('unlink');}else{fbar.innerHTML=`<input placeholder="https://…"><button data-c="ok">↵</button>`;const i=fbar.querySelector('input');i.focus();const go=()=>{const u=safeHref(i.value);restoreSel();if(u)document.execCommand('createLink',false,u);syncTx(tx);hideFbar();};i.onkeydown=ev=>{if(ev.key==='Enter'){ev.preventDefault();go();}if(ev.key==='Escape')hideFbar();};fbar.querySelector('[data-c="ok"]').onclick=go;return;}}
    else document.execCommand(c);
    syncTx(tx);savedRange=getSelection().rangeCount?getSelection().getRangeAt(0).cloneRange():null;};}
function restoreSel(){if(savedRange){const s=getSelection();s.removeAllRanges();s.addRange(savedRange);}}
function selInside(tag){const s=getSelection();if(!s.rangeCount)return false;let n=s.getRangeAt(0).commonAncestorContainer;while(n&&n.nodeType!==1)n=n.parentNode;return!!(n&&n.closest(tag.toLowerCase()));}
function selBg(){const s=getSelection();if(!s.rangeCount)return false;let n=s.anchorNode;while(n&&n.nodeType!==1)n=n.parentNode;while(n&&!n.classList?.contains('st-tx')){if(n.style&&n.style.backgroundColor&&n.style.backgroundColor!=='transparent')return true;n=n.parentNode;}return false;}
function syncTx(tx){const w=tx.closest('.st-blk');const b=ST.cur.blocks.find(x=>x.id===w.dataset.id);if(b){b.html=tx.innerHTML;markDirty();pushHist(true);}}

/* ── imágenes ── */
function pickImages(afterId,intoId,replaceId){ST._pickAfter=afterId;ST._pickInto=intoId||null;ST._pickReplace=replaceId||null;const f=$('#st-file',ST.root);f&&f.click();}
async function addImages(files,afterId,intoId){
  const C=ST.cur;const ok=[];for(const f of files){if(!/^image\/(png|jpe?g|webp|gif)$/i.test(f.type)){toast(t('notImage'));continue;}if(f.size>15*1024*1024){toast(t('tooBig'));continue;}ok.push(f);}if(!ok.length)return;
  if(ST.lim){const left=ST.lim.imagesPerStudy-curImageCount(C);if(left<=0){ST._coverPick=false;ST._pickReplace=null;upsell('images');return;}if(ok.length>left){ok.splice(left);toast(t('limImagesTx',ST.lim.imagesPerStudy));}}
  if(ST._coverPick){ST._coverPick=false;try{const{url}=await ST.store.uploadImage(ok[0]);C.known&&C.known.add(url);C.row.cover={type:'image',url};markDirty();renderEditor(true);}catch(e){toast(t('uploadErr'));}return;}
  let b=intoId&&C.blocks.find(x=>x.id===intoId&&x.type==='img');const rep=ST._pickReplace&&C.blocks.find(x=>x.id===ST._pickReplace);ST._pickReplace=null;
  const items=ok.map(f=>({url:'',cap:'',local:URL.createObjectURL(f),_f:f}));
  if(b){b.items.push(...items);b.cols=Math.min(3,Math.max(b.cols,b.items.length>1?2:1));rerenderBlock(b.id);}
  else if(rep&&rep.type==='p'&&!plain(rep.html).trim()){b={id:rep.id,type:'img',items,cols:Math.min(3,items.length),w:100};C.blocks[idx(rep.id)]=b;rerenderBlock(b.id);if(C.blocks[C.blocks.length-1].id===b.id)insertBlock(b.id,{id:bid(),type:'p',html:''},null);}
  else{b=insertBlock(afterId,{id:bid(),type:'img',items,cols:Math.min(3,items.length),w:100});const last=C.blocks[C.blocks.length-1];if(last.id===b.id)insertBlock(b.id,{id:bid(),type:'p',html:''},null);}
  track('image_added',{n:items.length});tourEvent('image');
  for(const it of items){try{const{url}=await ST.store.uploadImage(it._f);it.url=url;C.known&&C.known.add(url);}catch(e){console.error(e);toast(t('uploadErr'));b.items=b.items.filter(x=>x!==it);}delete it._f;if(ST.cur!==C)return;
    if(!b.items.length){removeBlock(b.id);return;}rerenderBlock(b.id);markDirty();}
  pushHist(true);
}
function hydrateImgs(root){$$('img[data-src]',root).forEach(async im=>{const u=im.getAttribute('data-src');im.removeAttribute('data-src');if(/^(blob:|data:)/.test(u)){im.src=u;im.parentElement&&im.parentElement.classList.remove('ld');return;}
  try{const r=await ST.store.resolveImage(u,im.hasAttribute('data-th'));if(r){im.src=r;im.onload=()=>im.parentElement&&im.parentElement.classList.remove('ld');}}catch(_){}});}
async function lightbox(url){const d=document.createElement('div');d.className='st-light';d.setAttribute('data-no-i18n','');d.innerHTML='<img alt="">';document.body.appendChild(d);d.onclick=()=>d.remove();const r=/^(blob:|data:)/.test(url)?url:await ST.store.resolveImage(url,false);d.querySelector('img').src=r;}

/* ── biblioteca de modelos ── */
function modelPicker(onPick,o){o=o||{};
  const list=window.TDModels?TDModels.list(LANG):[];const cats=[...new Set(list.map(m=>m.category))];let q='',cat='';
  const d=document.createElement('div');d.className='st-modal';d.setAttribute('data-no-i18n','');
  d.innerHTML=`<div class="box"><div class="hd"><b>◈ ${esc(t('models'))}</b><button class="st-ic x">✕</button></div><div class="bd"><div class="st-bar"><div class="st-search">⌕<input placeholder="${esc(t('modelsSearch'))}"></div><span class="st-seg cats"><button data-c="" class="on">${esc(t('allCats'))}</button>${cats.map(c=>`<button data-c="${c}">${esc(TDModels.CATS[c][LANG])}</button>`).join('')}</span></div>${o.note?`<p class="st-mnote">${o.locked?'♛ ':''}${esc(o.note)}</p>`:''}<div class="st-mlib"></div><div class="prev"></div></div></div>`;
  document.body.appendChild(d);const grid=$('.st-mlib',d),prev=$('.prev',d);let player=null;
  const close=()=>{player&&player.destroy();d.remove();};
  const render=()=>{const nq=q.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');const L=list.filter(m=>(!cat||m.category===cat)&&(!nq||m.keywords.normalize('NFD').replace(/[\u0300-\u036f]/g,'').includes(nq)));
    grid.innerHTML=L.length?L.map(m=>`<div class="st-mcard"><canvas data-th="${m.id}"></canvas><div class="in"><b>${esc(m.name)} <em>${esc(m.abbr)}</em></b><p>${esc(m.desc)}</p><div class="acts"><button class="st-btn sm" data-view="${m.id}">▶ ${esc(t('view'))}</button>${!o.locked&&modelAllowed(m.id)?`<button class="st-btn sm pri" data-ins="${m.id}">＋ ${esc(t('insert'))}</button>`:`<button class="st-btn sm st-lock" data-lock="${m.id}">♛ ${esc(t('lockedModel'))}</button>`}</div></div></div>`).join(''):`<div class="st-empty">${esc(t('noResults'))}</div>`;
    requestAnimationFrame(()=>$$('canvas[data-th]',grid).forEach(c=>TDModels.thumb(c,c.dataset.th,{lang:LANG})));};
  render();$('input',d).oninput=e=>{q=e.target.value;render();};setTimeout(()=>$('input',d).focus(),30);
  d.onclick=e=>{if(e.target===d||e.target.closest('.x'))return close();const c=e.target.closest('[data-c]');if(c){cat=c.dataset.c;$$('.cats button',d).forEach(b=>b.classList.toggle('on',b===c));render();return;}
    const v=e.target.closest('[data-view]');if(v){player&&player.destroy();prev.style.marginTop='14px';player=TDModels.mount(prev,{model:v.dataset.view,lang:LANG});prev.scrollIntoView({behavior:'smooth',block:'nearest'});player.play();return;}
    const lk=e.target.closest('[data-lock]');if(lk){close();upsell('models');return;}
    const ins=e.target.closest('[data-ins]');if(ins){if(o.locked){close();upsell('models');return;}const m=list.find(x=>x.id===ins.dataset.ins);close();onPick(m);}};
  d.addEventListener('keydown',e=>{if(e.key==='Escape')close();});
}

/* ── historial deshacer/rehacer ── */
let histT=null;
function snap(){return JSON.stringify({t:ST.cur.row.title,b:ST.cur.blocks.map(b=>{const c=Object.assign({},b);if(TEXT_TYPES.includes(c.type))c.html=cleanInline(c.html);if(c.items)c.items=c.items.filter(i=>i.url).map(i=>({url:i.url,cap:i.cap}));return c;})});}
function pushHist(now){const C=ST.cur;if(!C)return;clearTimeout(histT);const go=()=>{const s=snap();if(C.hist[C.hi]===s)return;C.hist=C.hist.slice(0,C.hi+1);C.hist.push(s);if(C.hist.length>120)C.hist.shift();C.hi=C.hist.length-1;};if(now)go();else histT=setTimeout(go,600);}
function applySnap(s){const C=ST.cur,o=JSON.parse(s);C.row.title=o.t;C.blocks=o.b.map(normBlock).filter(Boolean);const ti=$('.st-title',ST.root);if(ti)ti.value=C.row.title;renderBlocks();markDirty();}
function undo(){const C=ST.cur;if(!C)return;clearTimeout(histT);const s=snap();if(C.hist[C.hi]!==s){C.hist=C.hist.slice(0,C.hi+1);C.hist.push(s);C.hi++;}if(C.hi>0){C.hi--;applySnap(C.hist[C.hi]);}}
function redo(){const C=ST.cur;if(!C||C.hi>=C.hist.length-1)return;C.hi++;applySnap(C.hist[C.hi]);}
function onGlobalKey(e){if(!ST||!ST.cur)return;const mod=e.metaKey||e.ctrlKey;if(!mod)return;const inEd=ST.root.contains(document.activeElement)||document.activeElement===document.body;if(!inEd)return;
  if(e.key.toLowerCase()==='z'&&!e.shiftKey){e.preventDefault();undo();}else if((e.key.toLowerCase()==='z'&&e.shiftKey)||e.key.toLowerCase()==='y'){e.preventDefault();redo();}else if(e.key.toLowerCase()==='s'){e.preventDefault();save();}}

/* ── guardado automático ── */
function serialize(){const C=ST.cur;C.blocks.forEach(b=>{if(b.type==='model'){const p=ST.players.get(b.id);if(p&&p.state){b.variant=p.state.variant;b.scenario=p.state.scenario;}}});
  return C.blocks.map(b=>{if(b.type==='img'){const c=Object.assign({},b,{items:b.items.filter(i=>i.url).map(i=>({url:i.url,cap:i.cap||''}))});return c.items.length?normBlock(c):null;}return normBlock(b);}).filter(Boolean);}
function coverFor(r,blocks){if(r.cover&&r.cover.type!=='auto'&&safeImgUrl(r.cover.url))return{type:'image',url:r.cover.url};const im=blocks.find(b=>b.type==='img');return im?{type:'auto',url:im.items[0].url}:null;}
function payload(){const C=ST.cur,r=C.row,blocks=serialize();return{title:(r.title||'').slice(0,300),doc:{schema:1,blocks},search_text:docSearchText(r.title,blocks),cover:coverFor(r,blocks),category:r.category||null,tags:(r.tags||[]).slice(0,30),folder_id:r.folder_id||null,status:r.status,review_at:r.review_at||null,favorite:!!r.favorite,archived_at:r.archived_at||null,deleted_at:r.deleted_at||null};}
function writeDraft(){const C=ST&&ST.cur;if(!C)return;lsSet(DRAFT+C.row.id,{t:C.row.title,b:C.blocks.map(b=>b.type==='img'?Object.assign({},b,{items:b.items.filter(i=>i.url).map(i=>({url:i.url,cap:i.cap}))}):b),m:{cover:C.row.cover,category:C.row.category,tags:C.row.tags,folder_id:C.row.folder_id,status:C.row.status,review_at:C.row.review_at,favorite:C.row.favorite},at:Date.now()});}
function markDirty(){const C=ST.cur;if(!C)return;C.dirty=true;if(C.status!=='error')C.status='unsaved';setSaveUI();clearTimeout(C.dT);C.dT=setTimeout(writeDraft,300);clearTimeout(C.saveT);C.saveT=setTimeout(save,1200);}
async function save(force){const C=ST&&ST.cur;if(!C||(!C.dirty&&!force))return;if(C.saving){C.again=true;return;}if(C.blocks.some(b=>b.type==='img'&&b.items.some(i=>!i.url))){clearTimeout(C.saveT);C.saveT=setTimeout(save,1500);return;}
  C.saving=true;C.status='saving';setSaveUI();const p=payload();C.dirty=false;
  let res;try{res=await ST.store.updateStudy(C.row.id,p,C.rev);}catch(e){res={ok:false,error:e};}
  C.saving=false;if(ST.cur!==C)return;
  if(res.ok){C.rev=res.rev;C.status=C.dirty?'unsaved':'saved';lsDel(DRAFT+C.row.id);const m=ST.studies.find(s=>s.id===C.row.id);const meta=Object.assign({},p);delete meta.doc;if(m)Object.assign(m,meta,{rev:res.rev,updated_at:(res.row&&res.row.updated_at)||new Date().toISOString()});
    const cr=$('.st-crumb b',ST.root);if(cr)cr.textContent=C.row.title||t('untitled');}
  else if(res.conflict){C.dirty=true;C.status='error';conflictDialog(res.remote);}
  else{C.dirty=true;C.status=navigator.onLine===false?'offline':'error';clearTimeout(C.saveT);C.saveT=setTimeout(save,15000);}
  setSaveUI();if(C.again){C.again=false;if(C.dirty)save();}}
function setSaveUI(){const C=ST&&ST.cur,el=$('#st-save');if(!C||!el)return;const s=C.status;el.className='st-save '+(s==='saving'||s==='unsaved'?'busy':s==='error'||s==='offline'?'err':'');
  el.innerHTML=s==='saved'?`<i></i>${esc(t('saved'))}`:s==='saving'?`<i></i>${esc(t('saving'))}`:s==='unsaved'?`<i></i>${esc(t('unsaved'))}`:s==='offline'?`<i></i>${esc(t('offline'))}`:`<i></i>${esc(t('saveErr'))} · <button>${esc(t('retry'))}</button>`;
  const b=el.querySelector('button');if(b)b.onclick=()=>save(true);}
function conflictDialog(remote){const d=document.createElement('div');d.className='st-conf';d.innerHTML=`<div class="box"><b>${esc(t('conflictT'))}</b><p style="color:var(--st-tx2);margin:6px 0 0">${esc(t('conflictTx'))}</p><div class="acts"><button class="st-btn" data-a="theirs">${esc(t('useTheirs'))}</button><button class="st-btn pri" data-a="mine">${esc(t('keepMine'))}</button></div></div>`;document.body.appendChild(d);
  d.onclick=e=>{const b=e.target.closest('[data-a]');if(!b)return;d.remove();const C=ST.cur;if(!C)return;if(b.dataset.a==='mine'){C.rev=remote?remote.rev:C.rev;C.status='unsaved';save(true);}else if(remote){C.row=remote;C.rev=remote.rev;C.blocks=((remote.doc&&remote.doc.blocks)||[]).map(normBlock).filter(Boolean);if(!C.blocks.length)C.blocks.push({id:bid(),type:'p',html:''});C.dirty=false;C.status='saved';lsDel(DRAFT+remote.id);renderEditor(true);}};}

/* ── ejemplo de demostración ── */
function demoSvg(){let s=9,r=()=>{s=(s*16807)%2147483647;return s/2147483647;},p=100,b='';let Y;
  const seq=[];for(let i=0;i<40;i++){let drift=i<14?-.55:i===15?2.4:i===16?1.6:i<22?.4:i<27?-.6:.55;const o=p,c=o+drift+(r()-.5)*1.6,h=Math.max(o,c)+r()*.9,l=Math.min(o,c)-r()*.9;p=c;seq.push([o,h,l,c]);}
  {const lo=Math.min(...seq.map(q=>q[2])),hi=Math.max(...seq.map(q=>q[1]));Y=v=>325-(v-lo)/(hi-lo)*265;}
  seq.forEach(([o,h,l,c],i)=>{const x=20+i*15,col=c>=o?'#26A69A':'#EF5350';b+=`<line x1="${x+4.5}" x2="${x+4.5}" y1="${Y(h)}" y2="${Y(l)}" stroke="${col}" stroke-width="1.5"/><rect x="${x}" y="${Y(Math.max(o,c))}" width="9" height="${Math.max(2,Math.abs(Y(o)-Y(c)))}" fill="${col}"/>`;});
  const ob=seq[14];return'data:image/svg+xml;utf8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360"><rect width="640" height="360" fill="#0B0D12"/><rect x="${20+14*15-3}" y="${Y(ob[1])}" width="420" height="${Y(ob[2])-Y(ob[1])}" fill="#22C55E" fill-opacity=".14" stroke="#22C55E" stroke-opacity=".6" stroke-dasharray="5 4"/>${b}<text x="16" y="26" fill="#9BA3AF" font-family="Arial" font-size="14">NAS100 · 15m · ejemplo</text><text x="${20+14*15+6}" y="${Y(ob[2])+16}" fill="#22C55E" font-family="Arial" font-size="13" font-weight="bold">OB</text></svg>`);}
async function createDemo(){
  const ex=ST.studies.find(s=>s.is_demo);if(ex){if(ex.deleted_at)await patchStudy(ex.id,{deleted_at:null});return openStudy(ex.id);}
  const es=LANG!=='en';const P=h=>({id:bid(),type:'p',html:h});
  const blocks=[{id:bid(),type:'call',style:'note',html:es?'Este es un <b>estudio de ejemplo</b> para que veas lo que puedes hacer. Edítalo, cópialo o elimínalo cuando quieras.':'This is an <b>example study</b> to show what you can do. Edit, copy or delete it whenever you like.'},
    P(es?'Un <b>Order Block</b> es la última vela contraria antes de un impulso que rompe estructura. Lo estudio para entrar en retrocesos con un stop pequeño.':'An <b>Order Block</b> is the last opposite candle before an impulse that breaks structure. I study it to enter pullbacks with a tight stop.'),
    {id:bid(),type:'h2',html:es?'Cómo se forma':'How it forms'},{id:bid(),type:'model',model:'order-block',version:1,variant:'bull',scenario:'react'},
    {id:bid(),type:'h2',html:es?'Un ejemplo que encontré':'An example I found'},{id:bid(),type:'img',items:[{url:demoSvg(),cap:es?'NAS100 15m: el OB se respetó en el retesteo':'NAS100 15m: the OB held on the retest'}],cols:1,w:100},
    {id:bid(),type:'call',style:'concl',html:es?'Solo cuenta si el impulso <b>cierra</b> por encima del último máximo. Sin ruptura de estructura, no hay OB.':'It only counts if the impulse <b>closes</b> above the last high. No break of structure, no OB.'},
    {id:bid(),type:'h2',html:es?'Checklist antes de entrar':'Checklist before entering'},
    {id:bid(),type:'todo',done:true,html:es?'Hay ruptura de estructura con cierre':'There is a break of structure with a close'},{id:bid(),type:'todo',done:true,html:es?'La zona no se ha tocado todavía':'The zone has not been touched yet'},{id:bid(),type:'todo',done:false,html:es?'Confirmación en temporalidad menor':'Lower-timeframe confirmation'},
    P('')];
  const title=es?'Ejemplo · Order Block en NAS100':'Example · Order Block on NAS100';
  let row;try{row=await ST.store.createStudy({title,doc:{schema:1,blocks},search_text:docSearchText(title,blocks),category:'technical',tags:[es?'Ejemplo':'Example','OB'],status:'studying',is_demo:true});}catch(e){await loadAll().catch(()=>{});const d2=ST.studies.find(s=>s.is_demo&&!s.deleted_at);if(d2)return openStudy(d2.id);toast(t('saveErr'));return;}
  ST.studies.push(metaOf(row));track('demo_opened');openStudy(row.id);}

/* ── tutorial interactivo (5 pasos) ── */
const STEPS=[{k:'title',sel:'.st-title',tt:'t1',d:'t1d'},{k:'text',sel:'.st-blocks .st-tx',tt:'t2',d:'t2d'},{k:'image',sel:()=>window.innerWidth<=860?'.st-mbar [data-a="img"]':'.st-add',tt:'t3',d:'t3d'},{k:'model',sel:()=>window.innerWidth<=860?'.st-mbar [data-a="addend"]':'.st-add',tt:'t4',d:'t4d'},{k:'organize',sel:()=>{const ed=$('.st-ed');const open=ed&&!ed.classList.contains('nopanel')&&(window.innerWidth>860||ed.classList.contains('panopen'));return open?'#st-pan .st-stats':(window.innerWidth<=860?'.st-mbar [data-a="panel"]':'[data-a="panel"]');},tt:'t5',d:'t5d'}];
function maybeWelcome(){const tr=lsGet(TOUR);if(!tr)showWelcome(false);}
function showWelcome(force){if(!force&&lsGet(TOUR))return;$$('.st-welcome').forEach(e=>e.remove());const d=document.createElement('div');d.className='st-welcome';d.setAttribute('data-no-i18n','');
  d.innerHTML=`<div class="box"><span class="logo-mark" style="width:48px;height:48px;border-radius:13px;display:inline-block"></span><h2>${esc(t('wTitle'))}</h2><p>${esc(t('wText'))}</p><div class="acts"><button class="st-btn pri" data-a="c">${esc(t('wCreate'))}</button><button class="st-btn" data-a="d">${esc(t('wDemo'))}</button><button class="st-btn ghost" data-a="s">${esc(t('wSkip'))}</button></div></div>`;
  document.body.appendChild(d);d.onclick=async e=>{const b=e.target.closest('[data-a]');if(!b)return;d.remove();const a=b.dataset.a;
    if(a==='s'){lsSet(TOUR,{done:true,skipped:true});track('tutorial_skip');return;}
    if(a==='d'){lsSet(TOUR,{done:true,demo:true});await createDemo();return;}
    lsSet(TOUR,{step:0});track('tutorial_start');if(!(await newStudy()))lsSet(TOUR,{done:true});};}
function tourResume(){const tr=lsGet(TOUR);if(!tr||tr.done||tr.step==null)return;setTimeout(()=>showTip(tr.step),250);}
let tipEl=null,glowEl=null;
function clearTip(){if(tipEl){tipEl.remove();tipEl=null;}if(glowEl){glowEl.classList.remove('st-glow');glowEl=null;}}
function showTip(i){clearTip();if(!ST||!ST.cur)return;const s=STEPS[i];if(!s){lsSet(TOUR,{done:true});track('tutorial_done');return;}
  const sel=typeof s.sel==='function'?s.sel():s.sel;const a=$(sel,ST.root);if(!a){return;}glowEl=a;a.classList.add('st-glow');a.scrollIntoView({block:'nearest',behavior:'smooth'});
  tipEl=document.createElement('div');tipEl.className='st-tip';tipEl.setAttribute('data-no-i18n','');tipEl.innerHTML=`<div class="k">${esc(t('tStep',i+1,STEPS.length))}</div><b>${esc(t(s.tt))}</b><div style="color:#C9CED6">${esc(t(s.d))}</div><div class="acts"><button class="st-btn sm ghost" data-a="x">${esc(t('skip'))}</button><button class="st-btn sm pri" data-a="n">${esc(i===STEPS.length-1?t('done'):t('next'))}</button></div>`;
  document.body.appendChild(tipEl);const r=a.getBoundingClientRect(),W=tipEl.offsetWidth,H=tipEl.offsetHeight;let y=r.bottom+10;if(y+H>window.innerHeight-10)y=Math.max(10,r.top-H-10);tipEl.style.left=Math.max(12,Math.min(window.innerWidth-W-12,r.left))+'px';tipEl.style.top=y+'px';
  tipEl.onclick=e=>{const b=e.target.closest('[data-a]');if(!b)return;if(b.dataset.a==='x'){clearTip();lsSet(TOUR,{done:true,exited:i});return;}advanceTour(i);};
  lsSet(TOUR,{step:i});}
function advanceTour(i){clearTip();track('tutorial_step',{step:i+1});if(i+1>=STEPS.length){lsSet(TOUR,{done:true});track('tutorial_done');if(ST.cur&&STEPS[i].k==='organize'&&!ST.cur.panel){const p=$('[data-a="panel"]',ST.root);p&&p.click();}return;}lsSet(TOUR,{step:i+1});setTimeout(()=>showTip(i+1),350);}
function tourEvent(k){const tr=lsGet(TOUR);if(!tr||tr.done||tr.step==null)return;const s=STEPS[tr.step];if(s&&s.k===k){clearTimeout(tourEvent._t);tourEvent._t=setTimeout(()=>advanceTour(tr.step),k==='title'||k==='text'?1200:300);}}

window.TDStudy={mount,localStore,supabaseStore,_clean:cleanInline,_norm:normBlock};
})();
