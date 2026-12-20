/* ═══════════════════════════════════════════════════════════════════════════
   TradeDay · Estudio · Motor de modelos animados (v1, 20-dic-2026)
   - Los MODELOS son datos (velas OHLC, fases, elementos, textos ES/EN, criterios).
   - El MOTOR reproduce: reloj en «velas», fases con pausas, velas que se forman tick a tick,
     elementos que aparecen solo cuando se pueden identificar (sin spoilers), escala suave.
   - Variante bajista = espejo automático de la alcista (precio' = mirror − precio).
   - Versionado: un modelo publicado (id@version) NO se modifica; mejorarlo = nueva versión.
   API: TDModels.list(), TDModels.get(id,version), TDModels.mount(el,{model,version,variant,scenario,lang,onState})
        → {destroy, pause, setLang}; TDModels.thumb(canvas,id,{variant,lang}).
   ═══════════════════════════════════════════════════════════════════════════ */
(function(){
'use strict';
const REG={}; // id → {version → model}
function register(m){(REG[m.id]=REG[m.id]||{})[m.version]=m;}
const latest=id=>{const v=REG[id];if(!v)return null;const ks=Object.keys(v).map(Number).sort((a,b)=>b-a);return v[ks[0]];};

/* ───────────────────────────── MODELOS ───────────────────────────── */
// Palabras comunes reutilizables por variante
const W_DIR={es:{bull:{dir:'alcista',dirOpp:'bajista',dirw:'al alza'},bear:{dir:'bajista',dirOpp:'alcista',dirw:'a la baja'}},
             en:{bull:{dir:'bullish',dirOpp:'bearish',dirw:'higher'},bear:{dir:'bearish',dirOpp:'bullish',dirw:'lower'}}};
const W_UI={es:{react:'Reacción',invalid:'Invalidación',bull:'Alcista',bear:'Bajista',ann:'Anotaciones',exp:'Explicaciones',quiz:'Modo práctica',crit:'Criterios de este modelo',entry:'Entrada',sl:'SL',tp:'TP',speed:'Velocidad',full:'Pantalla completa',
  restart:'Reiniciar',prevPh:'Fase anterior',prevC:'Vela anterior',play:'Reproducir / pausar',nextC:'Vela siguiente',nextPh:'Fase siguiente',ver:'versión'},
  en:{react:'Reaction',invalid:'Invalidation',bull:'Bullish',bear:'Bearish',ann:'Annotations',exp:'Explanations',quiz:'Practice mode',crit:'Criteria for this model',entry:'Entry',sl:'SL',tp:'TP',speed:'Speed',full:'Full screen',
  restart:'Restart',prevPh:'Previous phase',prevC:'Previous candle',play:'Play / pause',nextC:'Next candle',nextPh:'Next phase',ver:'version'}};
const merge=(a,b)=>Object.assign({},a,b);
function words(dict){ // fusiona W_DIR con las palabras del modelo
  const out={};['es','en'].forEach(l=>{out[l]={bull:merge(W_DIR[l].bull,(dict[l]||{}).bull),bear:merge(W_DIR[l].bear,(dict[l]||{}).bear),labels:(dict[l]||{}).labels||{}};});return out;}

/* 1 · ORDER BLOCK (criterios aprobados por Javier, 20-dic-2026) */
register({id:'order-block',version:1,abbr:'OB',category:'zones',mirror:212,
  name:{es:'Order Block',en:'Order Block'},
  desc:{es:'Última vela contraria antes de un impulso que rompe estructura.',en:'Last opposite candle before an impulse that breaks structure.'},
  keywords:'ob order block bloque de ordenes zona',
  candles:[[110.0,110.4,108.9,109.1],[109.1,109.4,107.8,108.0],[108.0,108.3,106.9,107.2],[107.2,108.2,107.0,108.0],[108.0,108.9,107.7,108.5],[108.5,108.7,107.1,107.3],[107.3,107.6,105.9,106.2],[106.2,106.7,105.6,106.4],[106.4,106.5,105.2,105.5],[105.5,105.9,104.4,104.7],[104.7,106.8,104.6,106.6],[106.6,109.3,106.5,109.1],[109.1,110.2,108.8,109.9],[109.9,110.6,109.4,109.7],[109.7,109.9,108.2,108.4],[108.4,108.6,106.9,107.1],[107.1,107.4,105.8,106.0]],
  vars:{lvl:108.9,ztop:105.9,zbot:104.4,entry:105.9,sl:104.2,tp:110.6},
  scenarios:{
    react:{candles:[[106.0,106.3,105.0,106.1],[106.1,107.9,105.9,107.7],[107.7,109.6,107.5,109.4],[109.4,111.3,109.2,111.0],[111.0,111.9,110.6,111.6]],
      elements:[{type:'label',candle:17,price:105.0,pos:'below',at:18,text:'react',color:'#22C55E'},{type:'trade',from:17,at:18},{type:'label',candle:20,price:111.3,pos:'above',at:21,text:'tphit',color:'#22C55E'}]},
    invalid:{candles:[[106.0,106.2,104.6,104.9],[104.9,105.1,103.6,103.8],[103.8,104.2,102.7,103.0],[103.0,103.5,102.0,102.3],[102.3,102.9,101.6,101.9]],
      elements:[{type:'invalidate',ref:'z',at:19},{type:'label',candle:18,price:103.6,pos:'below',at:19,text:'inv',color:'#EF4444'}]}},
  phases:[
    {id:'context',name:{es:'Contexto',en:'Context'},from:0,to:9,hold:1.6,text:{es:'<b>Contexto.</b> El precio viene en tendencia {trend}. El último {swing} está en {lvl}: es la estructura que tendrá que romper para cambiar de dirección.',en:'<b>Context.</b> Price is in a {trend} trend. The last {swing} sits at {lvl}: that is the structure it must break to change direction.'}},
    {id:'formation',name:{es:'Formación',en:'Formation'},from:9,to:12,hold:0,text:{es:'<b>Formación.</b> La última vela {cand} antes de un impulso {dir} fuerte es la candidata. Todavía <b>no</b> es un Order Block: falta que el impulso rompa estructura.',en:'<b>Formation.</b> The last {cand} candle before a strong {dir} impulse is the candidate. It is <b>not</b> an Order Block yet: the impulse still has to break structure.'}},
    {id:'identify',name:{es:'Identificación',en:'Identification'},from:12,to:12,hold:3.2,quiz:true,text:{es:'<b>Identificación.</b> La vela cierra {cross} {swingS} ({lvl}): <b>ruptura de estructura (BOS)</b>. Ahora sí, la última vela {cand} antes del impulso es un <b>Order Block {dir}</b>: zona {zone}.',en:'<b>Identification.</b> The candle closes {cross} the {swingS} ({lvl}): <b>break of structure (BOS)</b>. Now the last {cand} candle before the impulse is a <b>{dir} Order Block</b>: zone {zone}.'}},
    {id:'displacement',name:{es:'Desplazamiento',en:'Displacement'},from:12,to:14,hold:1.2,text:{es:'<b>Desplazamiento.</b> El precio se aleja con fuerza. El OB queda «sin mitigar»: el precio todavía no ha vuelto a la zona.',en:'<b>Displacement.</b> Price moves away strongly. The OB stays "unmitigated": price has not come back to the zone yet.'}},
    {id:'retest',name:{es:'Retesteo',en:'Retest'},from:14,to:17,hold:1.6,text:{es:'<b>Retesteo.</b> El precio vuelve hacia la zona. Muchos traders vigilan su nivel medio (50 %: {mid}).',en:'<b>Retest.</b> Price comes back towards the zone. Many traders watch its midpoint (50%: {mid}).'}},
    {id:'resolution',name:{es:'Resolución',en:'Resolution'},from:17,to:22,hold:3.0,text:{
      react:{es:'<b>Resolución · reacción.</b> El precio entra en la zona, la rechaza con una mecha y continúa {dirw}. El OB se respeta. Ejemplo de gestión: entrada en la zona ({entry}), stop al otro lado ({sl}) y objetivo en el último {tgt} ({tp}): riesgo-beneficio {rr}.',en:'<b>Resolution · reaction.</b> Price taps into the zone, rejects it with a wick and continues {dirw}. The OB holds. Example management: entry in the zone ({entry}), stop on the other side ({sl}) and target at the last {tgt} ({tp}): risk-reward {rr}.'},
      invalid:{es:'<b>Resolución · invalidación.</b> Una vela cierra al otro lado de la zona ({zedge}). El Order Block queda invalidado: la idea {dir} deja de ser válida y no se busca entrada en ella.',en:'<b>Resolution · invalidation.</b> A candle closes beyond the zone ({zedge}). The Order Block is invalidated: the {dir} idea is no longer valid and no entry is taken there.'}}}
  ],
  elements:[
    {type:'hline',price:108.9,from:4,at:6,color:'#9BA3AF',dash:true},
    {type:'label',candle:4,price:108.9,pos:'above',at:6,text:'swingS',color:'#9BA3AF'},
    {type:'label',candle:9,price:104.4,pos:'below',at:11,text:'ll',color:'#9BA3AF'},
    {type:'outline',candle:9,at:10.45,until:12,color:'#F59E0B',label:'cand'},
    {id:'z',type:'zone',candle:9,top:105.9,bottom:104.4,at:12,label:'zname',quiz:true,labelAt:12.6},
    {type:'label',candle:11,price:108.9,pos:'above',at:12,text:'bos',color:'#22C55E',quiz:true},
    {type:'arrow',from:[17.3,108.3],to:[16.3,106.3],at:16.6,until:18,label:'retest'}],
  quiz:{target:{candle:9}},
  words:words({es:{bull:{trend:'bajista',cand:'bajista',swing:'máximo relevante (LH)',swingS:'LH',ll:'LL',cross:'por encima del',tgt:'máximo'},bear:{trend:'alcista',cand:'alcista',swing:'mínimo relevante (HL)',swingS:'HL',ll:'HH',cross:'por debajo del',tgt:'mínimo'},
      labels:{cand:'Candidata',bos:'BOS',retest:'Retesteo',react:'Reacción',tphit:'Objetivo',inv:'Cierre fuera: inválido',zname:'OB {dir}',zinv:'OB invalidado',q:'¿Dónde marcarías el Order Block? Toca la vela.',qok:'¡Correcto! Es la última vela {cand} antes del impulso.',qko:'Casi. El OB es la última vela {cand} antes del impulso que rompe estructura (te la marco).'}},
    en:{bull:{trend:'bearish',cand:'bearish',swing:'relevant lower high (LH)',swingS:'LH',ll:'LL',cross:'above',tgt:'high'},bear:{trend:'bullish',cand:'bullish',swing:'relevant higher low (HL)',swingS:'HL',ll:'HH',cross:'below',tgt:'low'},
      labels:{cand:'Candidate',bos:'BOS',retest:'Retest',react:'Reaction',tphit:'Target',inv:'Close beyond: invalid',zname:'{dir} OB',zinv:'OB invalidated',q:'Where would you mark the Order Block? Tap the candle.',qok:'Correct! It is the last {cand} candle before the impulse.',qko:'Close. The OB is the last {cand} candle before the impulse that breaks structure (highlighted).'}}}),
  criteria:{es:['Hay una estructura previa clara: un {swingS} que el precio tiene que romper.','El OB es la <b>última vela de color contrario</b> ({cand}) antes del impulso.','El impulso es fuerte y <b>cierra</b> más allá del {swingS}: sin ruptura de estructura no hay OB.','La zona va del máximo al mínimo de esa vela.','Se invalida si una vela <b>cierra</b> al otro lado de la zona.'],
    en:['There is a clear prior structure: a {swingS} that price must break.','The OB is the <b>last opposite-colour candle</b> ({cand}) before the impulse.','The impulse is strong and <b>closes</b> beyond the {swingS}: no break of structure, no OB.','The zone spans that candle\'s high to low.','It is invalidated when a candle <b>closes</b> beyond the zone.'],
    note:{es:'Otras escuelas varían en: solo el cuerpo o el 50 % de la vela, ruptura por cierre o por mecha, y si exigen un FVG en el impulso.',en:'Other schools differ on: body only or 50% of the candle, break by close or by wick, and whether an FVG is required in the impulse.'}}
});

/* 2 · FAIR VALUE GAP */
register({id:'fair-value-gap',version:1,abbr:'FVG',category:'zones',mirror:212,
  name:{es:'Fair Value Gap',en:'Fair Value Gap'},
  desc:{es:'Hueco entre la mecha de la vela 1 y la de la vela 3 que deja un impulso.',en:'Gap between candle 1 and candle 3 wicks left by an impulse.'},
  keywords:'fvg fair value gap imbalance desequilibrio hueco ineficiencia',
  candles:[[104.0,104.6,103.6,104.3],[104.3,104.8,103.9,104.1],[104.1,104.5,103.5,103.8],[103.8,104.4,103.6,104.2],[104.2,104.7,104.0,104.5],[104.5,107.2,104.4,107.0],[107.0,107.9,105.6,107.6],[107.6,108.6,107.3,108.3],[108.3,108.9,107.9,108.1],[108.1,108.3,107.0,107.2],[107.2,107.5,106.2,106.4],[106.4,106.7,105.4,105.6]],
  vars:{c1:104.7,c3:105.6,ztop:105.6,zbot:104.7,entry:105.6,sl:104.5,tp:108.9},
  scenarios:{
    react:{candles:[[105.6,106.0,104.9,105.9],[105.9,107.6,105.8,107.4],[107.4,109.2,107.2,109.0],[109.0,109.8,108.7,109.5]],
      elements:[{type:'label',candle:12,price:104.9,pos:'below',at:13,text:'react',color:'#22C55E'},{type:'trade',from:12,at:13},{type:'label',candle:14,price:109.2,pos:'above',at:15,text:'tphit',color:'#22C55E'}]},
    invalid:{candles:[[105.6,105.8,104.3,104.5],[104.5,104.7,103.4,103.6],[103.6,104.0,102.9,103.2],[103.2,103.6,102.4,102.7]],
      elements:[{type:'invalidate',ref:'z',at:13},{type:'label',candle:12,price:104.3,pos:'below',at:13,text:'inv',color:'#EF4444'}]}},
  phases:[
    {id:'context',name:{es:'Contexto',en:'Context'},from:0,to:4,hold:1.2,text:{es:'<b>Contexto.</b> El precio se mueve sin dirección clara, con velas pequeñas y solapadas.',en:'<b>Context.</b> Price moves without clear direction, with small overlapping candles.'}},
    {id:'formation',name:{es:'Formación',en:'Formation'},from:4,to:7,hold:0,text:{es:'<b>Formación.</b> Aparece una vela {dir} grande (desplazamiento). Para saber si deja un FVG hay que esperar a que cierre la vela siguiente.',en:'<b>Formation.</b> A large {dir} candle appears (displacement). To know if it leaves an FVG we must wait for the next candle to close.'}},
    {id:'identify',name:{es:'Identificación',en:'Identification'},from:7,to:7,hold:3.2,quiz:true,text:{es:'<b>Identificación.</b> La {e3} de la vela 3 ({c3}) no llega a la {e1} de la vela 1 ({c1}): entre ambas queda un hueco que solo cubrió la vela del medio. Es un <b>FVG {dir}</b>: {zone}.',en:'<b>Identification.</b> Candle 3\'s {e3} ({c3}) does not reach candle 1\'s {e1} ({c1}): only the middle candle covered the gap between them. It is a <b>{dir} FVG</b>: {zone}.'}},
    {id:'displacement',name:{es:'Continuación',en:'Continuation'},from:7,to:9,hold:1,text:{es:'<b>Continuación.</b> El precio sigue {dirw} y deja el hueco atrás, sin rellenar.',en:'<b>Continuation.</b> Price keeps moving {dirw} and leaves the gap behind, unfilled.'}},
    {id:'retest',name:{es:'Retorno',en:'Return'},from:9,to:12,hold:1.4,text:{es:'<b>Retorno.</b> El precio vuelve a rellenar el hueco. Muchos traders vigilan su 50 % ({mid}), llamado «consequent encroachment».',en:'<b>Return.</b> Price comes back to fill the gap. Many traders watch its 50% ({mid}), called "consequent encroachment".'}},
    {id:'resolution',name:{es:'Resolución',en:'Resolution'},from:12,to:16,hold:3,text:{
      react:{es:'<b>Resolución · reacción.</b> El precio entra en el FVG, lo rechaza y continúa {dirw}. Ejemplo: entrada en el borde ({entry}), stop al otro lado ({sl}), objetivo en el último {tgt} ({tp}): riesgo-beneficio {rr}.',en:'<b>Resolution · reaction.</b> Price enters the FVG, rejects it and continues {dirw}. Example: entry at the edge ({entry}), stop on the other side ({sl}), target at the last {tgt} ({tp}): risk-reward {rr}.'},
      invalid:{es:'<b>Resolución · invalidación.</b> Una vela cierra al otro lado del hueco ({zedge}): el FVG pierde su sentido {dir}. Algunas escuelas lo pasan a vigilar como FVG invertido (IFVG).',en:'<b>Resolution · invalidation.</b> A candle closes beyond the gap ({zedge}): the FVG loses its {dir} meaning. Some schools then watch it as an inverse FVG (IFVG).'}}}
  ],
  elements:[
    {type:'label',candle:5,price:107.2,pos:'above',at:5.6,text:'disp',color:'#9BA3AF'},
    {type:'label',candle:4,price:104.7,pos:'below',at:7,text:'n1',color:'#F59E0B',quiz:true},
    {type:'label',candle:6,price:105.6,pos:'below',at:7,text:'n3',color:'#F59E0B',quiz:true},
    {id:'z',type:'zone',from:4,top:105.6,bottom:104.7,at:7,label:'zname',quiz:true,labelAt:8.2}],
  quiz:{target:{candle:5}},
  words:words({es:{bull:{e3:'mecha inferior',e1:'mecha superior',tgt:'máximo'},bear:{e3:'mecha superior',e1:'mecha inferior',tgt:'mínimo'},
      labels:{disp:'Desplazamiento',n1:'1',n3:'3',react:'Reacción',tphit:'Objetivo',inv:'Cierre fuera: inválido',zname:'FVG {dir}',zinv:'FVG invalidado',q:'¿Qué vela crea el FVG? Toca la vela.',qok:'¡Correcto! El hueco lo deja la vela del medio: entre la vela 1 y la 3 no se tocan.',qko:'Casi. El hueco lo deja la vela del medio (te la marco): la vela 1 y la 3 no se tocan.'}},
    en:{bull:{e3:'low',e1:'high',tgt:'high'},bear:{e3:'high',e1:'low',tgt:'low'},
      labels:{disp:'Displacement',n1:'1',n3:'3',react:'Reaction',tphit:'Target',inv:'Close beyond: invalid',zname:'{dir} FVG',zinv:'FVG invalidated',q:'Which candle creates the FVG? Tap the candle.',qok:'Correct! The middle candle leaves the gap: candles 1 and 3 do not overlap.',qko:'Close. The middle candle leaves the gap (highlighted): candles 1 and 3 do not overlap.'}}}),
  criteria:{es:['Patrón de 3 velas con una vela central de desplazamiento.','FVG {dir}: la {e3} de la vela 3 queda más allá de la {e1} de la vela 1.','La zona es el hueco entre esas dos mechas; el 50 % es el «consequent encroachment».','Solo se identifica cuando la vela 3 ha cerrado.','Se invalida si una vela cierra al otro lado del hueco.'],
    en:['3-candle pattern with a central displacement candle.','{dir} FVG: candle 3\'s {e3} stays beyond candle 1\'s {e1}.','The zone is the gap between those two wicks; the 50% is the "consequent encroachment".','It can only be identified once candle 3 has closed.','It is invalidated when a candle closes beyond the gap.'],
    note:{es:'Variantes: hay quien exige que el FVG rompa estructura o que esté en zona premium/discount; otros solo cuentan el hueco entre cuerpos.',en:'Variants: some require the FVG to break structure or sit in premium/discount; others only count the gap between bodies.'}}
});

/* 3 · BREAK OF STRUCTURE */
register({id:'break-of-structure',version:1,abbr:'BOS',category:'structure',mirror:206,
  name:{es:'Break of Structure',en:'Break of Structure'},
  desc:{es:'Cierre más allá del último máximo/mínimo a favor de la tendencia: continuación.',en:'Close beyond the last swing in the trend direction: continuation.'},
  keywords:'bos break of structure ruptura de estructura continuacion tendencia hh hl',
  candles:[[100.0,100.8,99.7,100.6],[100.6,101.9,100.4,101.7],[101.7,102.6,101.5,102.4],[102.4,102.5,101.4,101.6],[101.6,101.8,100.9,101.1],[101.1,102.1,101.0,101.9],[101.9,103.4,101.8,103.2],[103.2,104.0,102.9,103.8],[103.8,103.9,102.8,103.0],[103.0,103.2,102.2,102.4],[102.4,103.3,102.3,103.1],[103.1,103.8,102.9,103.6]],
  vars:{hh1:102.6,hh2:104.0,hl2:102.2},
  scenarios:{
    react:{name:{es:'Ruptura válida',en:'Valid break'},candles:[[103.6,104.9,103.5,104.7],[104.7,105.6,104.5,105.4],[105.4,106.2,105.1,106.0],[106.0,106.3,105.4,105.6]],
      elements:[{type:'label',candle:12,price:104.0,pos:'above',at:13,text:'bos',color:'#22C55E'}]},
    invalid:{name:{es:'Falsa ruptura',en:'False break'},candles:[[103.6,104.4,103.4,103.7],[103.7,103.8,102.6,102.8],[102.8,102.9,101.8,102.0],[102.0,102.3,101.2,101.5]],
      elements:[{type:'label',candle:12,price:104.4,pos:'above',at:13,text:'wick',color:'#F59E0B'},{type:'label',candle:14,price:101.8,pos:'below',at:15,text:'hlbrk',color:'#EF4444'}]}},
  phases:[
    {id:'context',name:{es:'Contexto',en:'Context'},from:0,to:4,hold:1.2,text:{es:'<b>Contexto.</b> Tendencia {dir}: cada {hiw} y cada {low} son más {more}. El último {hhS} está en {hh1}.',en:'<b>Context.</b> {Dir} trend: every {hiw} and every {low} is {more}. The last {hhS} sits at {hh1}.'}},
    {id:'bos1',name:{es:'Primer BOS',en:'First BOS'},from:4,to:7,hold:2.4,quiz:true,text:{es:'<b>Ruptura.</b> Tras un retroceso ({hlS}), una vela <b>cierra</b> {cross} {hh1}: <b>ruptura de estructura (BOS)</b>. La tendencia continúa.',en:'<b>Break.</b> After a pullback ({hlS}), a candle <b>closes</b> {cross} {hh1}: <b>break of structure (BOS)</b>. The trend continues.'}},
    {id:'pullback',name:{es:'Retroceso',en:'Pullback'},from:7,to:10,hold:1.2,text:{es:'<b>Retroceso.</b> Nuevo {hhS} ({hh2}) y retroceso hasta un {hlS} ({hl2}). La estructura sigue intacta mientras se respete ese nivel.',en:'<b>Pullback.</b> New {hhS} ({hh2}) and a pullback to a {hlS} ({hl2}). Structure stays intact while that level holds.'}},
    {id:'test',name:{es:'Prueba',en:'Test'},from:10,to:12,hold:1,text:{es:'<b>Prueba.</b> El precio vuelve al {hhS} de {hh2}. Lo importante no es tocarlo, sino <b>cerrar</b> más allá.',en:'<b>Test.</b> Price returns to the {hhS} at {hh2}. What matters is not touching it but <b>closing</b> beyond it.'}},
    {id:'resolution',name:{es:'Resolución',en:'Resolution'},from:12,to:16,hold:3,text:{
      react:{es:'<b>BOS confirmado.</b> La vela cierra {cross} {hh2}: nueva ruptura de estructura y continuación {dir}.',en:'<b>BOS confirmed.</b> The candle closes {cross} {hh2}: another break of structure and {dir} continuation.'},
      invalid:{es:'<b>Falsa ruptura.</b> La mecha supera {hh2} pero el cierre queda dentro: <b>no hay BOS</b>, solo una toma de liquidez. Después el precio rompe el {hlS} ({hl2}) y la estructura se debilita.',en:'<b>False break.</b> The wick exceeds {hh2} but the close stays inside: <b>no BOS</b>, just a liquidity grab. Then price breaks the {hlS} ({hl2}) and structure weakens.'}}}
  ],
  elements:[
    {type:'label',candle:2,price:102.6,pos:'above',at:4,text:'hhS',color:'#9BA3AF'},
    {type:'hline',price:102.6,from:2,to:6.4,at:4,color:'#9BA3AF',dash:true},
    {type:'label',candle:4,price:100.9,pos:'below',at:6,text:'hlS',color:'#9BA3AF'},
    {type:'label',candle:6,price:102.6,pos:'above',at:7,text:'bos',color:'#22C55E',quiz:true},
    {type:'label',candle:7,price:104.0,pos:'above',at:9,text:'hhS',color:'#9BA3AF'},
    {type:'hline',price:104.0,from:7,at:9,color:'#9BA3AF',dash:true},
    {type:'label',candle:9,price:102.2,pos:'below',at:11,text:'hlS',color:'#9BA3AF'},
    {type:'hline',price:102.2,from:9,at:11,color:'#3B82F6',dash:true}],
  quiz:{target:{candle:6}},
  words:words({es:{bull:{Dir:'Alcista',hiw:'máximo',low:'mínimo',more:'altos',hhS:'HH',hlS:'HL',cross:'por encima de'},bear:{Dir:'Bajista',hiw:'mínimo',low:'máximo',more:'bajos',hhS:'LL',hlS:'LH',cross:'por debajo de'},
      labels:{bos:'BOS',wick:'Solo mecha: no hay BOS',hlbrk:'Estructura rota',hhS:'{hhS}',hlS:'{hlS}',q:'¿Qué vela confirma la ruptura de estructura? Tócala.',qok:'¡Correcto! Es la que cierra más allá del último {hhS}.',qko:'Casi. El BOS lo confirma la vela que CIERRA más allá del último {hhS} (te la marco).'}},
    en:{bull:{Dir:'Bullish',hiw:'high',low:'low',more:'higher',hhS:'HH',hlS:'HL',cross:'above'},bear:{Dir:'Bearish',hiw:'low',low:'high',more:'lower',hhS:'LL',hlS:'LH',cross:'below'},
      labels:{bos:'BOS',wick:'Wick only: no BOS',hlbrk:'Structure broken',hhS:'{hhS}',hlS:'{hlS}',q:'Which candle confirms the break of structure? Tap it.',qok:'Correct! It is the one that closes beyond the last {hhS}.',qko:'Close. The BOS is confirmed by the candle that CLOSES beyond the last {hhS} (highlighted).'}}}),
  criteria:{es:['Hay una tendencia definida ({hhS} y {hlS}).','El BOS ocurre <b>a favor</b> de la tendencia: continuación.','Se confirma con el <b>cierre</b> de una vela más allá del último {hhS}.','Una mecha que supera el nivel sin cerrar fuera no es BOS (toma de liquidez).'],
    en:['There is a defined trend ({hhS} and {hlS}).','A BOS happens <b>with</b> the trend: continuation.','It is confirmed by a candle <b>closing</b> beyond the last {hhS}.','A wick beyond the level without a close is not a BOS (liquidity grab).'],
    note:{es:'Algunas escuelas aceptan la ruptura por mecha o distinguen estructura interna (pequeña) y externa (principal).',en:'Some schools accept wick breaks or distinguish internal (minor) and external (major) structure.'}}
});

/* 4 · CHANGE OF CHARACTER */
register({id:'change-of-character',version:1,abbr:'CHOCH',category:'structure',mirror:212,
  name:{es:'Change of Character',en:'Change of Character'},
  desc:{es:'Primera ruptura en contra de la tendencia: posible cambio de dirección.',en:'First break against the trend: possible change of direction.'},
  keywords:'choch change of character cambio de caracter cambio de tendencia reversion mss',
  candles:[[110.0,110.3,108.9,109.1],[109.1,109.3,107.9,108.2],[108.2,108.9,107.9,108.7],[108.7,109.1,108.4,108.6],[108.6,108.7,107.2,107.4],[107.4,107.6,106.1,106.3],[106.3,107.2,106.2,107.0],[107.0,107.6,106.8,107.4],[107.4,107.5,105.9,106.1],[106.1,106.3,105.2,105.5],[105.5,106.9,105.4,106.8],[106.8,108.1,106.7,107.9],[107.9,108.3,107.3,107.5],[107.5,107.7,106.5,106.7]],
  vars:{lh:107.6,ll:105.2,hh:108.3},
  scenarios:{
    react:{name:{es:'Confirmación',en:'Confirmation'},candles:[[106.7,107.0,106.3,106.9],[106.9,108.2,106.8,108.0],[108.0,109.4,107.9,109.2],[109.2,109.9,108.9,109.6]],
      elements:[{type:'label',candle:14,price:106.3,pos:'below',at:15,text:'hl',color:'#22C55E'},{type:'hline',price:108.3,from:12,at:13,color:'#9BA3AF',dash:true},{type:'label',candle:16,price:108.3,pos:'above',at:17,text:'bos',color:'#22C55E'}]},
    invalid:{name:{es:'Fallo',en:'Failure'},candles:[[106.7,106.8,105.6,105.8],[105.8,105.9,104.8,105.0],[105.0,105.3,104.2,104.4],[104.4,104.9,103.8,104.1]],
      elements:[{type:'label',candle:15,price:104.8,pos:'below',at:16,text:'fail',color:'#EF4444'}]}},
  phases:[
    {id:'context',name:{es:'Contexto',en:'Context'},from:0,to:10,hold:1.4,text:{es:'<b>Contexto.</b> Tendencia {dirOpp}: cada máximo y cada mínimo son más {more}. El último {lhS} relevante está en {lh}.',en:'<b>Context.</b> {DirOpp} trend: every high and low is {more}. The last relevant {lhS} sits at {lh}.'}},
    {id:'choch',name:{es:'CHOCH',en:'CHOCH'},from:10,to:12,hold:3.2,quiz:true,text:{es:'<b>Cambio de carácter.</b> Una vela <b>cierra</b> {cross} el último {lhS} ({lh}): <b>CHOCH</b>. Es la primera señal de que la tendencia {dirOpp} puede terminar, todavía no una confirmación.',en:'<b>Change of character.</b> A candle <b>closes</b> {cross} the last {lhS} ({lh}): <b>CHOCH</b>. It is the first sign the {dirOpp} trend may be ending, not yet a confirmation.'}},
    {id:'pullback',name:{es:'Retroceso',en:'Pullback'},from:12,to:14,hold:1.4,text:{es:'<b>Retroceso.</b> La clave es si el precio respeta un {hlw} sin volver a superar {ll}.',en:'<b>Pullback.</b> The key is whether price holds a {hlw} without going back beyond {ll}.'}},
    {id:'resolution',name:{es:'Resolución',en:'Resolution'},from:14,to:18,hold:3,text:{
      react:{es:'<b>Confirmación.</b> Se forma un {hlw} ({hlS}) y el precio rompe el último {hiw} ({hh}): la nueva estructura {dir} queda confirmada (BOS).',en:'<b>Confirmation.</b> A {hlw} forms ({hlS}) and price breaks the last {hiw} ({hh}): the new {dir} structure is confirmed (BOS).'},
      invalid:{es:'<b>Fallo.</b> El precio vuelve a superar {ll}: el CHOCH ha fallado y la tendencia {dirOpp} continúa. Por eso el CHOCH se trata como aviso, no como entrada automática.',en:'<b>Failure.</b> Price goes back beyond {ll}: the CHOCH failed and the {dirOpp} trend continues. That is why a CHOCH is a warning, not an automatic entry.'}}}
  ],
  elements:[
    {type:'label',candle:3,price:109.1,pos:'above',at:5,text:'lhS',color:'#9BA3AF'},
    {type:'label',candle:7,price:107.6,pos:'above',at:9,text:'lhS',color:'#9BA3AF'},
    {type:'hline',price:107.6,from:7,at:9,color:'#9BA3AF',dash:true},
    {type:'label',candle:9,price:105.2,pos:'below',at:11,text:'llS',color:'#9BA3AF'},
    {type:'hline',price:105.2,from:9,at:11,color:'#3B82F6',dash:true},
    {type:'label',candle:11,price:107.6,pos:'above',at:12,text:'choch',color:'#A78BFA',quiz:true}],
  quiz:{target:{candle:11}},
  words:words({es:{bull:{DirOpp:'Bajista',more:'bajos',lhS:'LH',llS:'LL',hlw:'mínimo más alto',hiw:'máximo',hlS:'HL',cross:'por encima de'},bear:{DirOpp:'Alcista',more:'altos',lhS:'HL',llS:'HH',hlw:'máximo más bajo',hiw:'mínimo',hlS:'LH',cross:'por debajo de'},
      labels:{lhS:'{lhS}',llS:'{llS}',choch:'CHOCH',hl:'{hlS}',bos:'BOS',fail:'CHOCH fallido',q:'¿Qué vela marca el cambio de carácter? Tócala.',qok:'¡Correcto! Es la primera que cierra más allá del último {lhS}.',qko:'Casi. El CHOCH es la primera vela que CIERRA más allá del último {lhS} (te la marco).'}},
    en:{bull:{DirOpp:'Bearish',more:'lower',lhS:'LH',llS:'LL',hlw:'higher low',hiw:'high',hlS:'HL',cross:'above'},bear:{DirOpp:'Bullish',more:'higher',lhS:'HL',llS:'HH',hlw:'lower high',hiw:'low',hlS:'LH',cross:'below'},
      labels:{lhS:'{lhS}',llS:'{llS}',choch:'CHOCH',hl:'{hlS}',bos:'BOS',fail:'Failed CHOCH',q:'Which candle marks the change of character? Tap it.',qok:'Correct! It is the first one closing beyond the last {lhS}.',qko:'Close. The CHOCH is the first candle that CLOSES beyond the last {lhS} (highlighted).'}}}),
  criteria:{es:['Hay una tendencia previa clara ({dirOpp}).','El CHOCH es la <b>primera</b> ruptura en contra de esa tendencia.','Se confirma con el <b>cierre</b> más allá del último {lhS} relevante.','Es un aviso: la confirmación llega con un {hlw} y una nueva ruptura (BOS).'],
    en:['There is a clear prior ({dirOpp}) trend.','The CHOCH is the <b>first</b> break against that trend.','It is confirmed by a <b>close</b> beyond the last relevant {lhS}.','It is a warning: confirmation comes with a {hlw} and a new break (BOS).'],
    note:{es:'Algunas escuelas lo llaman MSS (Market Structure Shift) y exigen un desplazamiento fuerte o un FVG en la ruptura.',en:'Some schools call it MSS (Market Structure Shift) and require strong displacement or an FVG in the break.'}},
});

/* 5 · BARRIDO DE LIQUIDEZ */
register({id:'liquidity-sweep',version:1,abbr:'SWEEP',category:'liquidity',mirror:210,
  name:{es:'Barrido de liquidez',en:'Liquidity sweep'},
  desc:{es:'Mecha que barre mínimos/máximos iguales y cierra de vuelta dentro.',en:'Wick that sweeps equal lows/highs and closes back inside.'},
  keywords:'barrido liquidez liquidity sweep grab eql eqh ssl bsl stop hunt caza de stops',
  candles:[[106.0,106.4,105.2,105.4],[105.4,105.7,104.6,104.8],[104.8,105.6,104.7,105.4],[105.4,105.9,105.1,105.7],[105.7,105.8,104.9,105.0],[105.0,105.2,104.6,104.9],[104.9,105.6,104.8,105.5],[105.5,105.8,105.0,105.2],[105.2,105.4,104.8,104.9]],
  vars:{eql:104.6},
  scenarios:{
    react:{name:{es:'Barrido',en:'Sweep'},candles:[[104.9,105.1,103.9,104.8],[104.8,106.0,104.7,105.9],[105.9,106.8,105.7,106.6],[106.6,107.4,106.4,107.2],[107.2,107.6,106.8,107.0]],
      elements:[{type:'label',candle:9,price:103.9,pos:'below',at:10,text:'sweep',color:'#F59E0B'},{type:'arrow',from:[10.6,103.6],to:[9.4,103.95],at:10,label:'stops'}]},
    invalid:{name:{es:'Ruptura real',en:'Real breakout'},candles:[[104.9,105.0,103.9,104.1],[104.1,104.3,103.2,103.4],[103.4,103.8,102.8,103.0],[103.0,103.2,102.1,102.3],[102.3,102.8,101.9,102.1]],
      elements:[{type:'label',candle:9,price:103.9,pos:'below',at:10,text:'brk',color:'#EF4444'}]}},
  phases:[
    {id:'context',name:{es:'Liquidez',en:'Liquidity'},from:0,to:6,hold:1.6,text:{es:'<b>Liquidez.</b> El precio deja dos {extr} casi iguales ({eql}). Al otro lado se acumulan stops: liquidez del lado {side} ({liq}).',en:'<b>Liquidity.</b> Price leaves two almost equal {extr} ({eql}). Stops pile up beyond them: {side}-side liquidity ({liq}).'}},
    {id:'approach',name:{es:'Aproximación',en:'Approach'},from:6,to:9,hold:0.8,text:{es:'<b>Aproximación.</b> El precio vuelve hacia esos {extr}.',en:'<b>Approach.</b> Price comes back towards those {extr}.'}},
    {id:'decision',name:{es:'Momento clave',en:'Key moment'},from:9,to:10,hold:2.8,text:{
      react:{es:'<b>Barrido.</b> Una mecha atraviesa {eql} y salta los stops, pero la vela <b>cierra</b> de vuelta dentro: barrido de liquidez.',en:'<b>Sweep.</b> A wick pierces {eql} and triggers the stops, but the candle <b>closes</b> back inside: liquidity sweep.'},
      invalid:{es:'<b>Cierre fuera.</b> La vela <b>cierra</b> más allá de {eql}: el mercado acepta precios {beyond}.',en:'<b>Close beyond.</b> The candle <b>closes</b> beyond {eql}: the market accepts {beyond} prices.'}}},
    {id:'resolution',name:{es:'Resolución',en:'Resolution'},from:10,to:14,hold:3,text:{
      react:{es:'<b>Giro.</b> Tras el barrido llega un impulso {dir}: la liquidez se usó para girar. Muchos traders esperan además un cambio de estructura en temporalidad menor antes de entrar.',en:'<b>Reversal.</b> After the sweep comes a {dir} impulse: the liquidity was used to turn. Many traders also wait for a lower-timeframe structure shift before entering.'},
      invalid:{es:'<b>Ruptura real.</b> El precio sigue {dirwOpp}: no era un barrido. Por eso se espera al <b>cierre</b> de la vela antes de concluir.',en:'<b>Real breakout.</b> Price keeps going {dirwOpp}: it was not a sweep. That is why you wait for the candle <b>close</b> before concluding.'}}}
  ],
  elements:[
    {type:'hline',price:104.6,from:1,at:6,color:'#F59E0B',dash:true},
    {type:'label',candle:1,price:104.6,pos:'below',at:6,text:'eq',color:'#F59E0B'},
    {type:'label',candle:5,price:104.6,pos:'below',at:6,text:'eq',color:'#F59E0B'},
    {type:'label',candle:3,price:104.6,pos:'below',at:6.2,text:'liq',color:'#F59E0B'}],
  words:words({es:{bull:{extr:'mínimos',side:'vendedor',liq:'SSL',beyond:'más bajos',dirwOpp:'a la baja'},bear:{extr:'máximos',side:'comprador',liq:'BSL',beyond:'más altos',dirwOpp:'al alza'},
      labels:{eq:'=',liq:'{liq} · EQ',sweep:'Barrido',stops:'Stops',brk:'Ruptura'}},
    en:{bull:{extr:'lows',side:'sell',liq:'SSL',beyond:'lower',dirwOpp:'lower'},bear:{extr:'highs',side:'buy',liq:'BSL',beyond:'higher',dirwOpp:'higher'},
      labels:{eq:'=',liq:'{liq} · EQ',sweep:'Sweep',stops:'Stops',brk:'Breakout'}}}),
  criteria:{es:['Hay liquidez visible: {extr} iguales o un extremo claro de sesión/día.','La mecha supera ese nivel (salta los stops).','La vela <b>cierra</b> de vuelta dentro: si cierra fuera, es ruptura.','Lo ideal es esperar una reacción o un cambio de estructura antes de entrar.'],
    en:['There is visible liquidity: equal {extr} or a clear session/day extreme.','The wick exceeds that level (triggers the stops).','The candle <b>closes</b> back inside: a close beyond means a breakout.','Ideally wait for a reaction or a structure shift before entering.'],
    note:{es:'También se aplica a máximos/mínimos de sesión (Asia, Londres) y del día anterior.',en:'It also applies to session (Asia, London) and previous-day highs/lows.'}}
});

/* 6 · AMD */
register({id:'amd',version:1,abbr:'AMD',category:'models',mirror:210,
  name:{es:'AMD (Power of Three)',en:'AMD (Power of Three)'},
  desc:{es:'Acumulación, manipulación y distribución en tres fases.',en:'Accumulation, manipulation and distribution in three phases.'},
  keywords:'amd power of three po3 acumulacion manipulacion distribucion',
  candles:[[105.0,105.5,104.7,105.3],[105.3,105.6,104.9,105.0],[105.0,105.4,104.6,105.2],[105.2,105.7,104.9,105.5],[105.5,105.6,104.8,104.9],[104.9,105.4,104.7,105.3],[105.3,105.6,105.0,105.1],[105.1,105.2,104.0,104.2],[104.2,104.5,103.6,104.4]],
  vars:{rlo:104.6,rhi:105.7},
  scenarios:{
    react:{name:{es:'Distribución',en:'Distribution'},candles:[[104.4,105.6,104.3,105.5],[105.5,106.7,105.4,106.5],[106.5,107.8,106.3,107.6],[107.6,108.6,107.4,108.4],[108.4,108.9,108.0,108.7]],
      elements:[{type:'label',candle:9,price:104.3,pos:'below',at:10,text:'back',color:'#22C55E'},{type:'label',candle:12,price:108.6,pos:'above',at:13,text:'dist',color:'#22C55E'}]},
    invalid:{name:{es:'Sin regreso',en:'No return'},candles:[[104.4,104.6,103.2,103.4],[103.4,103.7,102.5,102.7],[102.7,103.0,101.8,102.0],[102.0,102.4,101.3,101.6],[101.6,102.0,100.9,101.2]],
      elements:[{type:'label',candle:10,price:102.5,pos:'below',at:11,text:'noback',color:'#EF4444'}]}},
  phases:[
    {id:'acc',name:{es:'Acumulación',en:'Accumulation'},from:0,to:7,hold:1.6,text:{es:'<b>Acumulación.</b> El precio se mueve en un rango estrecho ({rlo} – {rhi}). Se acumulan órdenes y liquidez a ambos lados.',en:'<b>Accumulation.</b> Price moves in a tight range ({rlo} – {rhi}). Orders and liquidity build up on both sides.'}},
    {id:'man',name:{es:'Manipulación',en:'Manipulation'},from:7,to:9,hold:2,text:{es:'<b>Manipulación.</b> El precio sale del rango en la dirección <b>contraria</b> y barre los stops {beyondW} {edge}.',en:'<b>Manipulation.</b> Price leaves the range in the <b>opposite</b> direction and sweeps the stops {beyondW} {edge}.'}},
    {id:'dist',name:{es:'Distribución',en:'Distribution'},from:9,to:14,hold:3,text:{
      react:{es:'<b>Distribución.</b> El precio vuelve al rango, rompe {edge2} y se expande {dirw}. La salida falsa fue la trampa: esa es la idea del Power of Three.',en:'<b>Distribution.</b> Price returns to the range, breaks {edge2} and expands {dirw}. The false move was the trap: that is the Power of Three idea.'},
      invalid:{es:'<b>Sin regreso.</b> El precio no vuelve al rango y sigue {dirwOpp}: la «manipulación» era el movimiento real. El modelo AMD no se confirma.',en:'<b>No return.</b> Price does not return to the range and keeps going {dirwOpp}: the "manipulation" was the real move. The AMD model is not confirmed.'}}}
  ],
  elements:[
    {id:'acc',type:'zone',from:0,to:6.5,top:105.7,bottom:104.6,at:5,label:'acc',color:'#3B82F6'},
    {type:'label',candle:8,price:103.6,pos:'below',at:9,text:'man',color:'#F59E0B'}],
  words:words({es:{bull:{beyondW:'por debajo de',edge:'{rlo}',edge2:'{rhi}',dirwOpp:'a la baja'},bear:{beyondW:'por encima de',edge:'{rhi}',edge2:'{rlo}',dirwOpp:'al alza'},
      labels:{acc:'Acumulación',man:'Manipulación',back:'Vuelve al rango',dist:'Distribución',noback:'No vuelve al rango'}},
    en:{bull:{beyondW:'below',edge:'{rlo}',edge2:'{rhi}',dirwOpp:'lower'},bear:{beyondW:'above',edge:'{rhi}',edge2:'{rlo}',dirwOpp:'higher'},
      labels:{acc:'Accumulation',man:'Manipulation',back:'Back in range',dist:'Distribution',noback:'No return to range'}}}),
  criteria:{es:['<b>Acumulación</b>: rango lateral claro (a menudo en Asia o al abrir la sesión).','<b>Manipulación</b>: salida falsa del rango que barre liquidez en contra.','<b>Distribución</b>: regreso al rango y expansión en la dirección real.','Si el precio no vuelve al rango tras la «manipulación», el modelo no se cumple.'],
    en:['<b>Accumulation</b>: a clear sideways range (often in Asia or at the session open).','<b>Manipulation</b>: a false break of the range that sweeps liquidity against the move.','<b>Distribution</b>: return to the range and expansion in the real direction.','If price does not return to the range after the "manipulation", the model fails.'],
    note:{es:'Se suele estudiar en velas diarias o por sesión (Asia = acumulación, Londres = manipulación, Nueva York = distribución), pero la idea es la misma en cualquier temporalidad.',en:'Often studied on daily candles or by session (Asia = accumulation, London = manipulation, New York = distribution), but the idea is the same on any timeframe.'}}
});

const CATS={zones:{es:'Zonas de interés',en:'Points of interest'},structure:{es:'Estructura',en:'Structure'},liquidity:{es:'Liquidez',en:'Liquidity'},models:{es:'Modelos',en:'Models'}};

/* ───────────────────────────── MOTOR ───────────────────────────── */
const fmtNum=(lang,p,d)=>{let s=p.toFixed(d==null?1:d);return lang==='es'?s.replace('.',','):s;};
function compile(M,variant,scenario){
  const sc=M.scenarios[scenario]||M.scenarios.react,mir=p=>variant==='bear'?M.mirror-p:p;
  const candles=M.candles.concat(sc.candles).map(([o,h,l,c])=>variant==='bear'?{o:M.mirror-o,h:M.mirror-l,l:M.mirror-h,c:M.mirror-c}:{o,h,l,c});
  const V={};Object.keys(M.vars||{}).forEach(k=>V[k]=mir(M.vars[k]));
  const els=M.elements.concat(sc.elements||[]).map(e=>{const x=Object.assign({},e);
    if(x.price!=null)x.price=mir(x.price);
    if(x.type==='zone'){const a=mir(x.top),b=mir(x.bottom);x.top=Math.max(a,b);x.bottom=Math.min(a,b);}
    if(x.type==='trade'){x.entry=V.entry;x.sl=V.sl;x.tp=V.tp;}
    if(x.type==='arrow'){x.from=[x.from[0],mir(x.from[1])];x.to=[x.to[0],mir(x.to[1])];}
    if(variant==='bear'&&x.pos)x.pos=x.pos==='above'?'below':'above';
    return x;});
  els.filter(e=>e.type==='invalidate').forEach(iv=>{const z=els.find(e=>e.id===iv.ref);if(z)z.invalidAt=iv.at;});
  const SEG=[];let acc=0;const CMS=780;
  M.phases.forEach((ph,i)=>{
    if(ph.to>ph.from){const d=(ph.to-ph.from)*CMS;SEG.push({k:'play',t0:ph.from,t1:ph.to,ph:i,s:acc,d});acc+=d;}
    if(ph.hold>0){const d=ph.hold*1000;SEG.push({k:'hold',t0:ph.to,t1:ph.to,ph:i,s:acc,d,quiz:!!ph.quiz});acc+=d;}
  });
  return{M,variant,scenario,candles,els,V,N:candles.length,SEG,TOTAL:acc,zone:els.find(e=>e.type==='zone'&&e.id==='z')};
}
function tokens(D,lang){
  const M=D.M,W=M.words[lang]||M.words.es,base=Object.assign({},W[D.variant]),f=(p,d)=>fmtNum(lang,p,d);
  Object.keys(D.V).forEach(k=>base[k]=f(D.V[k]));
  const z=D.zone||(D.V.ztop!=null?{top:Math.max(D.V.ztop,D.V.zbot),bottom:Math.min(D.V.ztop,D.V.zbot)}:null);
  if(z){base.zone=f(z.bottom)+' – '+f(z.top);base.mid=f((z.top+z.bottom)/2,2);base.zedge=f(D.variant==='bull'?z.bottom:z.top);}
  if(D.V.entry!=null&&D.V.sl!=null&&D.V.tp!=null)base.rr=f(Math.abs(D.V.tp-D.V.entry)/Math.abs(D.V.entry-D.V.sl),1);
  // segunda pasada: palabras que contienen tokens ({rlo} dentro de edge…)
  Object.keys(base).forEach(k=>{if(typeof base[k]==='string')base[k]=base[k].replace(/\{(\w+)\}/g,(m,kk)=>base[kk]!=null?base[kk]:m);});
  return base;
}
const fill=(s,T)=>String(s||'').replace(/\{(\w+)\}/g,(m,k)=>T[k]!=null?T[k]:m);
function label(D,lang,key){const W=(D.M.words[lang]||D.M.words.es),T=tokens(D,lang);const raw=(W.labels&&W.labels[key]!=null)?W.labels[key]:(W[D.variant][key]!=null?W[D.variant][key]:key);return fill(raw,T);}
function phaseText(D,lang,i){const ph=D.M.phases[i];if(!ph||!ph.text)return'';const t=ph.text[D.scenario]||ph.text;return fill(t[lang]||t.es,tokens(D,lang));}
function segAt(D,pos){for(let i=0;i<D.SEG.length;i++){const g=D.SEG[i];if(pos<g.s+g.d||i===D.SEG.length-1)return g;}return D.SEG[0];}
function tAt(D,pos){const g=segAt(D,pos);if(g.k==='hold')return g.t0;return g.t0+(g.t1-g.t0)*Math.max(0,Math.min(1,(pos-g.s)/g.d));}
function posForT(D,t){for(const g of D.SEG){if(g.k==='play'&&t>=g.t0&&t<=g.t1)return g.s+(t-g.t0)/(g.t1-g.t0)*g.d;}return t<=0?0:D.TOTAL;}
function partial(c,f){const up=c.c>=c.o,pts=up?[c.o,c.l,c.h,c.c]:[c.o,c.h,c.l,c.c],ts=[0,.28,.74,1];let hi=c.o,lo=c.o,cur=c.o;
  for(let i=1;i<4;i++){const a=ts[i-1],b=ts[i];if(f<=a)break;const k=Math.min(1,(f-a)/(b-a));const v=pts[i-1]+(pts[i]-pts[i-1])*k;hi=Math.max(hi,pts[i-1],v);lo=Math.min(lo,pts[i-1],v);cur=v;if(f<b)break;}
  return{o:c.o,h:hi,l:lo,c:cur};}
function niceStep(r){const p=Math.pow(10,Math.floor(Math.log10(r))),n=r/p;return(n<1.5?1:n<3?2:n<7?5:10)*p;}

/* Dibuja la escena en el instante t. st: {ann, quizHide, yr (escala suavizada), lang, mark:{candle,ok}, click:[x,y]} */
function drawScene(ctx,W,H,D,t,st){
  const N=D.N,padL=10,padR=62,padT=18,padB=20,pw=W-padL-padR,ph=H-padT-padB,step=pw/(N+3),bw=Math.max(3,step*.62),X=i=>padL+step*(i+1),lang=st.lang;
  const vis=[];for(let i=0;i<N;i++){if(t>=i+1)vis.push(D.candles[i]);else if(t>i){vis.push(st.noTick?D.candles[i]:partial(D.candles[i],t-i));break;}else break;}
  const alpha=e=>{if(!st.ann)return 0;if(e.quiz&&st.quizHide)return 0;let a=Math.max(0,Math.min(1,(t-e.at)/0.35+(t>=e.at?0.25:0)));if(e.until!=null&&t>=e.until)a=Math.max(0,1-(t-e.until)/0.3);return a;};
  let mn=Infinity,mx=-Infinity;vis.forEach(c=>{mn=Math.min(mn,c.l);mx=Math.max(mx,c.h);});
  D.els.forEach(e=>{if(alpha(e)<=0)return;[e.price,e.top,e.bottom,e.entry,e.sl,e.tp].forEach(p=>{if(p!=null){mn=Math.min(mn,p);mx=Math.max(mx,p);}});});
  if(!isFinite(mn)){const c=D.candles[0];mn=c.l-1;mx=c.h+1;}
  const pad=(mx-mn)*.14+.3,target=[mn-pad,mx+pad];
  if(!st.yr||st.snap)st.yr=target.slice();else{st.yr[0]+=(target[0]-st.yr[0])*.12;st.yr[1]+=(target[1]-st.yr[1])*.12;}
  const[y0,y1]=st.yr,Y=p=>padT+(y1-p)/(y1-y0)*ph;
  const fmtP=p=>fmtNum(lang,p,1);
  function rr(x,y,w,h,r){ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath();}
  function pill(txt,x,y,col,align,strike){ctx.font='600 11px Inter,system-ui,sans-serif';const w=ctx.measureText(txt).width+12,h=18;const x0=align==='center'?x-w/2:align==='right'?x-w:x;
    ctx.fillStyle='#0B0D12';rr(x0,y-h/2,w,h,5);ctx.fill();ctx.strokeStyle=col;ctx.lineWidth=1;rr(x0,y-h/2,w,h,5);ctx.stroke();ctx.fillStyle=col;ctx.textAlign='left';ctx.textBaseline='middle';ctx.fillText(txt,x0+6,y+.5);
    if(strike){ctx.beginPath();ctx.moveTo(x0+5,y);ctx.lineTo(x0+w-5,y);ctx.stroke();}}
  ctx.clearRect(0,0,W,H);
  ctx.font='11px Inter,system-ui,sans-serif';ctx.textBaseline='middle';
  const s=niceStep((y1-y0)/5);for(let p=Math.ceil(y0/s)*s;p<=y1;p+=s){const y=Y(p);ctx.strokeStyle='#ffffff0a';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(padL,y);ctx.lineTo(W-padR,y);ctx.stroke();ctx.fillStyle='#6B7280';ctx.textAlign='left';ctx.fillText(fmtP(p),W-padR+8,y);}
  for(let i=0;i<N;i+=4){ctx.strokeStyle='#ffffff06';ctx.beginPath();ctx.moveTo(X(i),padT);ctx.lineTo(X(i),H-padB);ctx.stroke();}
  const zl=[];
  D.els.filter(e=>e.type==='zone').forEach(e=>{const a=alpha(e);if(a<=0)return;
    const inv=e.invalidAt!=null&&t>=e.invalidAt;let col;
    if(inv)col='239,68,68';else if(e.color){const h=e.color.replace('#','');col=[0,2,4].map(i=>parseInt(h.substr(i,2),16)).join(',');}else col=D.variant==='bull'?'34,197,94':'239,83,80';
    const x0=(e.candle!=null?X(e.candle):X(e.from))-step*.5,x1=e.to!=null?X(e.to):W-padR,ya=Y(e.top),yb=Y(e.bottom);
    ctx.globalAlpha=a;ctx.fillStyle=`rgba(${col},${inv?.07:.14})`;ctx.fillRect(x0,ya,x1-x0,yb-ya);
    ctx.strokeStyle=`rgba(${col},.75)`;ctx.setLineDash([5,4]);ctx.beginPath();ctx.moveTo(x0,ya);ctx.lineTo(x1,ya);ctx.moveTo(x0,yb);ctx.lineTo(x1,yb);ctx.stroke();
    if(e.id==='z'){ctx.strokeStyle=`rgba(${col},.35)`;ctx.setLineDash([2,4]);const ym=Y((e.top+e.bottom)/2);ctx.beginPath();ctx.moveTo(x0,ym);ctx.lineTo(x1,ym);ctx.stroke();}
    ctx.setLineDash([]);ctx.globalAlpha=1;
    const lx=e.labelAt!=null?X(e.labelAt):(x0+x1)/2;zl.push([inv?label(D,lang,'zinv'):label(D,lang,e.label),lx,D.variant==='bull'?yb-11:ya+11,`rgb(${col})`,inv,a]);});
  D.els.filter(e=>e.type==='hline').forEach(e=>{const a=alpha(e);if(a<=0)return;ctx.globalAlpha=a;const y=Y(e.price);ctx.strokeStyle=e.color||'#9BA3AF';ctx.setLineDash(e.dash?[6,5]:[]);ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(X(e.from)-step*.4,y);ctx.lineTo(e.to!=null?X(e.to):W-padR,y);ctx.stroke();ctx.setLineDash([]);ctx.globalAlpha=1;});
  D.els.filter(e=>e.type==='trade').forEach(e=>{const a=alpha(e);if(a<=0)return;ctx.globalAlpha=a;const x0=X(e.from)-step*.3,x1=W-padR,U=W_UI[lang]||W_UI.es;
    ctx.fillStyle='rgba(34,197,94,.06)';ctx.fillRect(x0,Y(Math.max(e.tp,e.entry)),x1-x0,Math.abs(Y(e.tp)-Y(e.entry)));ctx.fillStyle='rgba(239,68,68,.07)';ctx.fillRect(x0,Y(Math.max(e.sl,e.entry)),x1-x0,Math.abs(Y(e.sl)-Y(e.entry)));
    [[e.tp,'#22C55E',U.tp],[e.entry,'#60A5FA',U.entry],[e.sl,'#EF4444',U.sl]].forEach(([p,c,n])=>{const y=Y(p);ctx.strokeStyle=c;ctx.lineWidth=1.3;ctx.beginPath();ctx.moveTo(x0,y);ctx.lineTo(x1,y);ctx.stroke();pill(n+' '+fmtP(p),x1-4,y,c,'right');});
    ctx.globalAlpha=1;});
  vis.forEach((c,i)=>{const up=c.c>=c.o,col=up?'#26A69A':'#EF5350',x=X(i);ctx.strokeStyle=col;ctx.lineWidth=1.3;ctx.beginPath();ctx.moveTo(x,Y(c.h));ctx.lineTo(x,Y(c.l));ctx.stroke();
    const yt=Y(Math.max(c.o,c.c)),yb=Y(Math.min(c.o,c.c));ctx.fillStyle=col;ctx.fillRect(x-bw/2,yt,bw,Math.max(1.5,yb-yt));});
  zl.forEach(([tx,x,y,c,inv,a])=>{ctx.globalAlpha=a;pill(tx,x,y,c,'center',inv);ctx.globalAlpha=1;});
  D.els.filter(e=>e.type==='outline').forEach(e=>{const a=alpha(e);if(a<=0||!vis[e.candle])return;ctx.globalAlpha=a;const c=D.candles[e.candle],x=X(e.candle);ctx.strokeStyle=e.color;ctx.lineWidth=1.5;ctx.setLineDash([4,3]);rr(x-bw/2-5,Y(c.h)-5,bw+10,Y(c.l)-Y(c.h)+10,5);ctx.stroke();ctx.setLineDash([]);pill(label(D,lang,e.label),x,Y(D.variant==='bull'?c.h:c.l)+(D.variant==='bull'?-18:18),e.color,'center');ctx.globalAlpha=1;});
  D.els.filter(e=>e.type==='arrow').forEach(e=>{const a=alpha(e);if(a<=0)return;ctx.globalAlpha=a;const ax=X(e.from[0]),ay=Y(e.from[1]),bx=X(e.to[0]),by=Y(e.to[1]);ctx.strokeStyle='#F0F2F5';ctx.fillStyle='#F0F2F5';ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(ax,ay);ctx.lineTo(bx,by);ctx.stroke();const an=Math.atan2(by-ay,bx-ax);ctx.beginPath();ctx.moveTo(bx,by);ctx.lineTo(bx-9*Math.cos(an-.45),by-9*Math.sin(an-.45));ctx.lineTo(bx-9*Math.cos(an+.45),by-9*Math.sin(an+.45));ctx.fill();pill(label(D,lang,e.label),ax+2,ay+(by>ay?-12:12),'#F0F2F5','left');ctx.globalAlpha=1;});
  D.els.filter(e=>e.type==='label').forEach(e=>{const a=alpha(e);if(a<=0)return;ctx.globalAlpha=a;pill(label(D,lang,e.text),X(e.candle),Y(e.price)+(e.pos==='above'?-13:13),e.color||'#9BA3AF','center');ctx.globalAlpha=1;});
  const lc=vis[vis.length-1];if(lc){const y=Y(lc.c),col=lc.c>=lc.o?'#26A69A':'#EF5350';ctx.fillStyle=col;rr(W-padR+2,y-9,padR-6,18,4);ctx.fill();ctx.fillStyle='#fff';ctx.textAlign='left';ctx.fillText(fmtP(lc.c),W-padR+8,y);ctx.strokeStyle=col+'88';ctx.setLineDash([2,3]);ctx.beginPath();ctx.moveTo(X(vis.length-1),y);ctx.lineTo(W-padR,y);ctx.stroke();ctx.setLineDash([]);}
  if(st.mark){const c=D.candles[st.mark.candle],x=X(st.mark.candle);ctx.strokeStyle=st.mark.ok?'#22C55E':'#F59E0B';ctx.lineWidth=2;rr(x-bw/2-6,Y(c.h)-6,bw+12,Y(c.l)-Y(c.h)+12,6);ctx.stroke();}
  if(st.click){ctx.fillStyle='#A78BFA';ctx.beginPath();ctx.arc(st.click[0],st.click[1],5,0,7);ctx.fill();}
  return{X,step};
}

/* ── Reproductor: solo uno reproduciéndose a la vez en toda la página ── */
let ACTIVE=null;
const CSS=`
.tdm{background:#07080B;border:1px solid #ffffff1f;border-radius:16px;overflow:hidden;position:relative;color:#F0F2F5;font:14px/1.5 Inter,-apple-system,"Segoe UI",Roboto,sans-serif}
.tdm:fullscreen{border-radius:0;display:flex;flex-direction:column;justify-content:center}
.tdm-top{display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding:10px 12px;border-bottom:1px solid #ffffff12}
.tdm-nm{display:flex;align-items:center;gap:8px;font-weight:800;font-size:14px}
.tdm-nm em{font-style:normal;font-size:10.5px;font-weight:800;color:#A78BFA;background:#8B5CF61f;border-radius:6px;padding:2px 7px}
.tdm-nm small{font-weight:500;color:#6B7280;font-size:11px}
.tdm-sp{flex:1}
.tdm-seg{display:inline-flex;border:1px solid #ffffff1f;border-radius:9px;overflow:hidden}
.tdm-seg button{background:none;border:none;color:#9BA3AF;padding:6px 10px;font:inherit;font-size:12px;cursor:pointer}
.tdm-seg button.on{background:#181A20;color:#F0F2F5}
.tdm-cv{position:relative}
.tdm-cv canvas{display:block;width:100%;height:330px}
.tdm.quiz .tdm-cv canvas{cursor:crosshair}
.tdm-q{position:absolute;left:50%;top:12px;transform:translateX(-50%);background:#1E2028;border:1px solid #8B5CF680;border-radius:12px;padding:8px 13px;font-size:13px;box-shadow:0 10px 30px #000a;display:none;max-width:90%;text-align:center}
.tdm-q.on{display:block}.tdm-q.ok{border-color:#22C55E80}.tdm-q.ko{border-color:#F59E0B80}
.tdm-ph{display:flex;gap:4px;padding:9px 12px 0;flex-wrap:wrap}
.tdm-ph button{flex:1;min-width:84px;background:#111318;border:1px solid #ffffff12;color:#6B7280;border-radius:8px;padding:5px 8px;font:inherit;font-size:11.5px;cursor:pointer;text-align:left;position:relative;overflow:hidden}
.tdm-ph button span{position:relative}
.tdm-ph button i{position:absolute;left:0;top:0;bottom:0;background:#22C55E1f;width:0}
.tdm-ph button.on{color:#F0F2F5;border-color:#22C55E66}.tdm-ph button.done{color:#9BA3AF}
.tdm-cap{margin:9px 12px 0;min-height:58px;background:#111318;border:1px solid #ffffff12;border-radius:11px;padding:10px 13px;font-size:14px;line-height:1.55;color:#D7DBE0}
.tdm-cap b{color:#fff}
.tdm-ctl{display:flex;align-items:center;gap:5px;padding:10px 12px;flex-wrap:wrap}
.tdm-ctl button,.tdm-ctl select{background:#111318;border:1px solid #ffffff1f;color:#F0F2F5;border-radius:8px;height:32px;min-width:32px;padding:0 8px;font:inherit;font-size:12.5px;cursor:pointer}
.tdm-ctl button.pl{background:#22C55E;border-color:#22C55E;color:#052C14;font-weight:800;min-width:42px}
.tdm-bar{flex:1;min-width:120px;height:32px;display:flex;align-items:center;cursor:pointer;position:relative;touch-action:none}
.tdm-bar .tr{position:absolute;left:0;right:0;height:5px;border-radius:9px;background:#ffffff14}
.tdm-bar .fi{position:absolute;left:0;height:5px;border-radius:9px;background:#22C55E}
.tdm-bar .tk{position:absolute;top:11px;width:2px;height:10px;background:#ffffff33;border-radius:2px}
.tdm-bar .kn{position:absolute;width:13px;height:13px;border-radius:50%;background:#fff;margin-left:-6px;box-shadow:0 0 0 4px #22C55E40}
.tdm-ctl label{display:inline-flex;align-items:center;gap:5px;font-size:12px;color:#9BA3AF;cursor:pointer;margin-left:3px}
.tdm-ctl label input{accent-color:#22C55E}
.tdm-crit{margin:0 12px 12px;background:#111318;border:1px solid #ffffff12;border-radius:11px}
.tdm-crit summary{cursor:pointer;padding:9px 13px;font-size:12.5px;color:#9BA3AF;list-style:none}
.tdm-crit summary::-webkit-details-marker{display:none}
.tdm-crit ol{margin:0;padding:0 16px 10px 32px;font-size:13px;color:#C9CED6}
.tdm-crit p{margin:0;padding:0 13px 11px;font-size:12px;color:#6B7280}
@media (max-width:640px){.tdm-cv canvas{height:250px}.tdm-ph button{min-width:64px;font-size:10.5px}.tdm-ctl label span{display:none}.tdm-ctl label::after{content:attr(data-s);font-size:11px}}
`;
function ensureCss(){if(document.getElementById('tdm-css'))return;const s=document.createElement('style');s.id='tdm-css';s.textContent=CSS;document.head.appendChild(s);}
function mount(root,o){
  ensureCss();
  const M=(o.version&&REG[o.model]&&REG[o.model][o.version])||latest(o.model);
  if(!M){root.innerHTML='<div class="tdm" style="padding:20px;color:#9BA3AF">Modelo no disponible</div>';return{destroy(){},pause(){},setLang(){}};}
  const S={variant:o.variant==='bear'?'bear':'bull',scenario:M.scenarios[o.scenario]?o.scenario:'react',lang:o.lang==='en'?'en':'es',pos:0,playing:false,speed:1,ann:true,exp:true,quiz:false,qs:null,st:{ann:true,lang:'es'},alive:true};
  let D=compile(M,S.variant,S.scenario),W=0,H=0,last=0,raf=0,lastUI='';
  const U=()=>W_UI[S.lang]||W_UI.es;
  root.innerHTML=`<div class="tdm" data-no-i18n><div class="tdm-top"><div class="tdm-nm"><span class="logo-mark" style="width:22px;height:22px;border-radius:6px"></span><span class="nm"></span><em>${M.abbr}</em><small class="vr"></small></div><span class="tdm-sp"></span>
    <div class="tdm-seg sv"><button data-v="bull"></button><button data-v="bear"></button></div><div class="tdm-seg ss"><button data-s="react"></button><button data-s="invalid"></button></div></div>
    <div class="tdm-cv"><canvas></canvas><div class="tdm-q"></div></div><div class="tdm-ph"></div><div class="tdm-cap"></div>
    <div class="tdm-ctl"><button data-a="rs">⟲</button><button data-a="pp">⏮</button><button data-a="pc">◀</button><button data-a="play" class="pl">▶</button><button data-a="nc">▶︎|</button><button data-a="np">⏭</button>
      <div class="tdm-bar"><div class="tr"></div><div class="fi"></div><div class="kn"></div></div>
      <select data-a="sp"><option value="0.25">0,25x</option><option value="0.5">0,5x</option><option value="1" selected>1x</option><option value="1.5">1,5x</option><option value="2">2x</option></select>
      <label data-s="A"><input type="checkbox" data-t="ann" checked><span></span></label><label data-s="E"><input type="checkbox" data-t="exp" checked><span></span></label>${M.quiz?'<label data-s="?"><input type="checkbox" data-t="quiz"><span></span></label>':''}<button data-a="fs">⛶</button></div>
    <details class="tdm-crit"><summary></summary><ol></ol><p></p></details></div>`;
  const el=root.firstChild,cv=el.querySelector('canvas'),ctx=cv.getContext('2d'),$=s=>el.querySelector(s),q=$('.tdm-q');
  function setTexts(){const u=U(),T=tokens(D,S.lang);
    $('.nm').textContent=M.name[S.lang];$('.vr').textContent=u.ver+' '+M.version;
    const sv=$('.sv').children;sv[0].textContent=u.bull;sv[1].textContent=u.bear;[...sv].forEach(b=>b.classList.toggle('on',b.dataset.v===S.variant));
    const ss=$('.ss').children;ss[0].textContent=(M.scenarios.react.name||{})[S.lang]||u.react;ss[1].textContent=(M.scenarios.invalid.name||{})[S.lang]||u.invalid;[...ss].forEach(b=>b.classList.toggle('on',b.dataset.s===S.scenario));
    el.querySelectorAll('[data-t]').forEach(i=>{i.nextSibling.textContent=u[i.dataset.t];});
    el.querySelector('[data-a="rs"]').title=u.restart;el.querySelector('[data-a="pp"]').title=u.prevPh;el.querySelector('[data-a="pc"]').title=u.prevC;el.querySelector('[data-a="play"]').title=u.play;el.querySelector('[data-a="nc"]').title=u.nextC;el.querySelector('[data-a="np"]').title=u.nextPh;el.querySelector('[data-a="fs"]').title=u.full;el.querySelector('[data-a="sp"]').title=u.speed;
    $('.tdm-crit summary').textContent=u.crit+' (v'+M.version+') ▾';$('.tdm-crit ol').innerHTML=M.criteria[S.lang].map(c=>'<li>'+fill(c,T)+'</li>').join('');$('.tdm-crit p').textContent=M.criteria.note[S.lang];
    $('.tdm-ph').innerHTML=M.phases.map((p,i)=>`<button data-p="${i}"><i></i><span>${i+1}. ${p.name[S.lang]}</span></button>`).join('');
    const bar=$('.tdm-bar');bar.querySelectorAll('.tk').forEach(e=>e.remove());M.phases.forEach((p,i)=>{if(!i)return;const g=D.SEG.find(s=>s.ph===i);if(!g)return;const d=document.createElement('div');d.className='tk';d.style.left=(g.s/D.TOTAL*100)+'%';bar.appendChild(d);});
    lastUI='';}
  function resize(){const r=cv.getBoundingClientRect();if(!r.width)return;const dpr=Math.min(2,window.devicePixelRatio||1);W=r.width;H=r.height;cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);}
  function rebuild(keepPos){const p=S.pos;D=compile(M,S.variant,S.scenario);S.pos=keepPos?Math.min(p,D.TOTAL):0;S.st.yr=null;S.qs=null;q.className='tdm-q';setTexts();}
  const reduced=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  function frame(now){if(!S.alive)return;const dt=Math.min(64,now-(last||now));last=now;
    if(S.playing&&S.qs!=='ask'){S.pos=Math.min(D.TOTAL,S.pos+dt*S.speed*(reduced?3:1));const g=segAt(D,S.pos);
      if(S.quiz&&!S.qs&&g.quiz&&M.quiz){S.pos=g.s;S.qs='ask';q.className='tdm-q on';q.textContent=label(D,S.lang,'q');el.classList.add('quiz');}
      if(S.pos>=D.TOTAL)S.playing=false;}
    if(W){const t=tAt(D,S.pos);S.st.ann=S.ann;S.st.lang=S.lang;S.st.noTick=reduced;S.st.quizHide=S.quiz&&S.qs&&S.qs!=='done';const r=drawScene(ctx,W,H,D,t,S.st);S.X=r.X;S.step=r.step;}
    ui();if(!S.playing)S.calm=(S.calm||0)+1;raf=(S.playing||S.calm<45)?requestAnimationFrame(frame):0;}
  function kick(){S.calm=0;if(!raf){last=performance.now();raf=requestAnimationFrame(frame);}}
  function ui(){const pi=segAt(D,S.pos).ph,btn=$('.tdm-ph').children;
    M.phases.forEach((p,i)=>{const b=btn[i];if(!b)return;const segs=D.SEG.filter(g=>g.ph===i);if(!segs.length)return;const s0=segs[0].s,s1=segs[segs.length-1].s+segs[segs.length-1].d,pr=Math.max(0,Math.min(1,(S.pos-s0)/(s1-s0)));const cl=i===pi?'on':i<pi?'done':'';if(b.className!==cl)b.className=cl;b.firstChild.style.width=(pr*100).toFixed(1)+'%';});
    const cap=$('.tdm-cap');cap.style.display=S.exp?'':'none';const html=S.qs==='ask'?'<b>'+label(D,S.lang,'q')+'</b>':phaseText(D,S.lang,pi);if(html!==lastUI){cap.innerHTML=html;lastUI=html;}
    const fr=S.pos/D.TOTAL*100;$('.fi').style.width=fr+'%';$('.kn').style.left=fr+'%';$('[data-a="play"]').textContent=S.playing?'❚❚':'▶';}
  function play(){if(ACTIVE&&ACTIVE!==api)ACTIVE.pause();ACTIVE=api;if(S.pos>=D.TOTAL)rebuild(false);S.playing=true;kick();o.onState&&o.onState({playing:true});}
  function pause(){S.playing=false;kick();}
  function goT(t){S.pos=posForT(D,t);S.playing=false;kick();}
  el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!el.contains(b))return;const a=b.dataset.a;
    if(b.dataset.v){S.variant=b.dataset.v;rebuild(true);kick();o.onState&&o.onState({variant:S.variant,scenario:S.scenario,changed:true});return;}
    if(b.dataset.s){S.scenario=b.dataset.s;rebuild(true);kick();o.onState&&o.onState({variant:S.variant,scenario:S.scenario,changed:true});return;}
    if(b.dataset.p!=null){S.pos=D.SEG.find(g=>g.ph===+b.dataset.p).s;S.playing=false;kick();return;}
    if(a==='play')S.playing?pause():play();
    else if(a==='rs'){rebuild(false);play();}
    else if(a==='nc'){const t=tAt(D,S.pos);goT(Math.min(D.N,Math.floor(t+1e-6)+1));}
    else if(a==='pc'){const t=tAt(D,S.pos);goT(Math.max(0,Math.ceil(t-1e-6)-1));}
    else if(a==='np'){const pi=segAt(D,S.pos).ph;S.pos=pi<M.phases.length-1?D.SEG.find(g=>g.ph===pi+1).s:D.TOTAL;S.playing=false;kick();}
    else if(a==='pp'){const pi=segAt(D,S.pos).ph,s0=D.SEG.find(g=>g.ph===pi).s;S.pos=(S.pos-s0>400||pi===0)?s0:D.SEG.find(g=>g.ph===pi-1).s;S.playing=false;kick();}
    else if(a==='fs'){if(document.fullscreenElement)document.exitFullscreen();else if(el.requestFullscreen)el.requestFullscreen();}
  });
  el.querySelector('[data-a="sp"]').onchange=e=>S.speed=+e.target.value;
  el.querySelectorAll('[data-t]').forEach(i=>i.onchange=()=>{S[i.dataset.t]=i.checked;if(i.dataset.t==='quiz'&&!i.checked){S.qs=null;q.className='tdm-q';el.classList.remove('quiz');}kick();});
  const bar=$('.tdm-bar');let drag=false;const scrub=e=>{const r=bar.getBoundingClientRect();S.pos=Math.max(0,Math.min(1,(e.clientX-r.left)/r.width))*D.TOTAL;S.playing=false;if(S.qs==='ask'){S.qs=null;q.className='tdm-q';}kick();};
  bar.addEventListener('pointerdown',e=>{drag=true;bar.setPointerCapture(e.pointerId);scrub(e);});bar.addEventListener('pointermove',e=>{if(drag)scrub(e);});bar.addEventListener('pointerup',()=>drag=false);
  cv.addEventListener('click',e=>{if(S.qs!=='ask'||!M.quiz)return;const r=cv.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;S.st.click=[x,y];
    const idx=Math.round((x-S.X(0))/S.step),ok=idx===M.quiz.target.candle;S.qs=ok?'hit':'miss';S.st.mark={candle:M.quiz.target.candle,ok};q.className='tdm-q on '+(ok?'ok':'ko');q.textContent=label(D,S.lang,ok?'qok':'qko');el.classList.remove('quiz');
    setTimeout(()=>{S.qs='done';S.st.click=null;S.st.mark=null;q.className='tdm-q';kick();},2600);});
  const onFs=()=>{cv.style.height=document.fullscreenElement===el?Math.max(300,window.innerHeight-290)+'px':'';setTimeout(()=>{resize();kick();},60);};
  document.addEventListener('fullscreenchange',onFs);
  const io=new IntersectionObserver(es=>es.forEach(en=>{if(!en.isIntersecting&&S.playing)pause();}),{threshold:.1});io.observe(el);
  const onVis=()=>{if(document.hidden&&S.playing)pause();};document.addEventListener('visibilitychange',onVis);
  const ro=new ResizeObserver(()=>{resize();kick();});ro.observe(cv);
  const api={pause,play,destroy(){S.alive=false;cancelAnimationFrame(raf);io.disconnect();ro.disconnect();document.removeEventListener('fullscreenchange',onFs);document.removeEventListener('visibilitychange',onVis);if(ACTIVE===api)ACTIVE=null;root.innerHTML='';},
    setLang(l){S.lang=l==='en'?'en':'es';setTexts();kick();},get state(){return{variant:S.variant,scenario:S.scenario};}};
  setTexts();resize();S.pos=o.startAt==='end'?D.TOTAL:posForT(D,M.phases[0].to);S.st.snap=true;kick();setTimeout(()=>{S.st.snap=false;},50);
  return api;
}
function thumb(canvas,id,o){o=o||{};const M=latest(id);if(!M)return;const D=compile(M,o.variant||'bull','react');const r=canvas.getBoundingClientRect(),dpr=Math.min(2,window.devicePixelRatio||1),W=r.width||300,H=r.height||150;canvas.width=W*dpr;canvas.height=H*dpr;const ctx=canvas.getContext('2d');ctx.setTransform(dpr,0,0,dpr,0,0);
  const t=M.phases.find(p=>p.quiz)?M.phases.find(p=>p.quiz).to+0.01:D.N*0.7;drawScene(ctx,W,H,D,Math.min(D.N,t+2),{ann:true,lang:o.lang||'es',snap:true});}
function list(lang){lang=lang==='en'?'en':'es';return Object.keys(REG).map(id=>{const m=latest(id);return{id,version:m.version,abbr:m.abbr,name:m.name[lang],desc:m.desc[lang],category:m.category,categoryName:CATS[m.category][lang],keywords:(m.keywords+' '+m.abbr+' '+m.name.es+' '+m.name.en).toLowerCase()};});}
window.TDModels={register,list,get:(id,v)=>(v&&REG[id]&&REG[id][v])||latest(id),mount,thumb,_compile:compile,_tokens:tokens,_label:label,_phaseText:phaseText,CATS};
})();
