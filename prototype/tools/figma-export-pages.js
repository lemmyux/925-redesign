const out = {};
const ROOTS=__ROOTS__;
const rasters={};
const chunks=[]; const allImgs={};
for (const ROOT_ID of ROOTS) {
const root = await figma.getNodeByIdAsync(ROOT_ID);
let pg = root; while (pg.type !== 'PAGE') pg = pg.parent;
await figma.setCurrentPageAsync(pg);
const r2 = v => Math.round(v * 100) / 100;
const esc = s => s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const escA = s => esc(s).replace(/"/g,'&quot;');
const fonts = {}; const images = {}; const svgs = [];
const col = (c, o = 1) => { const a = r2((c.a === undefined ? 1 : c.a) * o); const R = Math.round(c.r*255), G = Math.round(c.g*255), B = Math.round(c.b*255); return a >= 1 ? `#${[R,G,B].map(x=>x.toString(16).padStart(2,'0')).join('')}` : `rgba(${R},${G},${B},${a})`; };
function inv(t){ const [[a,b,c],[d,e,f]] = t; const det = a*e-b*d; return [[e/det,-b/det,(b*f-c*e)/det],[-d/det,a/det,(c*d-a*f)/det]]; }
function ap(m,x,y){ return [m[0][0]*x+m[0][1]*y+m[0][2], m[1][0]*x+m[1][1]*y+m[1][2]]; }
function paintCss(p, n){
if (p.visible === false) return null;
const o = p.opacity === undefined ? 1 : p.opacity;
if (p.type === 'SOLID') { const c = col(p.color, o); return {layer:`linear-gradient(${c},${c})`, solid:c}; }
if (p.type.startsWith('GRADIENT')) {
const m = inv(p.gradientTransform); const w = n.width, h = n.height;
const stops = p.gradientStops.map(s => `${col(s.color, o)} ${r2(s.position*100)}%`).join(',');
if (p.type === 'GRADIENT_LINEAR') { const s = ap(m,0,0.5), e = ap(m,1,0.5); const ang = Math.atan2((e[0]-s[0])*w, -(e[1]-s[1])*h)*180/Math.PI; return {layer:`linear-gradient(${r2(ang)}deg,${stops})`}; }
const c = ap(m,0.5,0.5); const e1 = ap(m,1,0.5), e2 = ap(m,0.5,1);
const rx = Math.hypot((e1[0]-c[0])*w,(e1[1]-c[1])*h), ry = Math.hypot((e2[0]-c[0])*w,(e2[1]-c[1])*h);
return {layer:`radial-gradient(${r2(rx)}px ${r2(ry)}px at ${r2(c[0]*100)}% ${r2(c[1]*100)}%,${stops})`};
}
if (p.type === 'IMAGE' && p.imageHash) { images[p.imageHash] = (images[p.imageHash]||0)+1; if (p.scaleMode === 'CROP' && p.imageTransform) { const [[a,,tx],[,d,ty]] = p.imageTransform; const bw = n.width/a, bh = n.height/d; return {layer:`url(img/${p.imageHash}.jpg) ${r2(-tx*bw)}px ${r2(-ty*bh)}px/${r2(bw)}px ${r2(bh)}px no-repeat`, image:true, op:o}; } const sz = p.scaleMode === 'FIT' ? 'contain' : p.scaleMode === 'TILE' ? 'auto' : 'cover'; return {layer:`url(img/${p.imageHash}.jpg) center/${sz} ${p.scaleMode==='TILE'?'repeat':'no-repeat'}`, image:true, op:o}; }
return null;
}
function fillsCss(n){
if (!Array.isArray(n.fills) || !n.fills.length) return '';
const ls = n.fills.map(p => paintCss(p,n)).filter(Boolean).reverse();
if (!ls.length) return '';
if (ls.length === 1 && ls[0].solid) return `background:${ls[0].solid};`;
return `background:${ls.map(l=>l.layer).join(',')};`;
}
function strokeCss(n){
if (!Array.isArray(n.strokes) || !n.strokes.length) return '';
const p = n.strokes.find(s => s.visible !== false && s.type === 'SOLID'); if (!p) return '';
const c = col(p.color, p.opacity === undefined ? 1 : p.opacity);
let t,r,b,l; if (typeof n.strokeWeight === 'number') t=r=b=l=n.strokeWeight; else { t=n.strokeTopWeight; r=n.strokeRightWeight; b=n.strokeBottomWeight; l=n.strokeLeftWeight; }
if (n.strokeTopWeight !== undefined) { t=n.strokeTopWeight; r=n.strokeRightWeight; b=n.strokeBottomWeight; l=n.strokeLeftWeight; }
if (!(t||r||b||l)) return '';
const dash = n.dashPattern && n.dashPattern.length;
if (dash || (t===r&&r===b&&b===l && n.strokeAlign==='OUTSIDE')) return `outline:${t}px ${dash?'dashed':'solid'} ${c};outline-offset:${n.strokeAlign==='OUTSIDE'?0:-t}px;`;
if (t===r&&r===b&&b===l) return `box-shadow:inset 0 0 0 ${t}px ${c};`;
const sh = []; if (t) sh.push(`inset 0 ${t}px 0 0 ${c}`); if (b) sh.push(`inset 0 -${b}px 0 0 ${c}`); if (l) sh.push(`inset ${l}px 0 0 0 ${c}`); if (r) sh.push(`inset -${r}px 0 0 0 ${c}`);
return `box-shadow:${sh.join(',')};`;
}
function effCss(n, hasShadowFromStroke){
if (!Array.isArray(n.effects)) return '';
let s = ''; const sh = [];
for (const e of n.effects) { if (e.visible === false) continue;
if (e.type === 'DROP_SHADOW' || e.type === 'INNER_SHADOW') sh.push(`${e.type==='INNER_SHADOW'?'inset ':''}${r2(e.offset.x)}px ${r2(e.offset.y)}px ${r2(e.radius)}px ${r2(e.spread||0)}px ${col(e.color)}`);
if (e.type === 'LAYER_BLUR') s += `filter:blur(${r2(e.radius/2)}px);`;
if (e.type === 'BACKGROUND_BLUR') s += `backdrop-filter:blur(${r2(e.radius/2)}px);-webkit-backdrop-filter:blur(${r2(e.radius/2)}px);`;
}
return { s, sh };
}
function radiusCss(n){
if (n.type === 'ELLIPSE') return 'border-radius:50%;';
if (typeof n.cornerRadius === 'number') return n.cornerRadius ? `border-radius:${r2(n.cornerRadius)}px;` : '';
if (n.topLeftRadius !== undefined && (n.topLeftRadius||n.topRightRadius||n.bottomRightRadius||n.bottomLeftRadius)) return `border-radius:${r2(n.topLeftRadius)}px ${r2(n.topRightRadius)}px ${r2(n.bottomRightRadius)}px ${r2(n.bottomLeftRadius)}px;`;
return '';
}
const BM = {MULTIPLY:'multiply',SCREEN:'screen',OVERLAY:'overlay',DARKEN:'darken',LIGHTEN:'lighten',COLOR_DODGE:'color-dodge',COLOR_BURN:'color-burn',HARD_LIGHT:'hard-light',SOFT_LIGHT:'soft-light',DIFFERENCE:'difference',EXCLUSION:'exclusion',HUE:'hue',SATURATION:'saturation',COLOR:'color',LUMINOSITY:'luminosity'};
function posCss(n, parent, ctxAbs){
const inFlow = parent && parent.layoutMode && parent.layoutMode !== 'NONE' && n.layoutPositioning !== 'ABSOLUTE';
let s = '';
if (!parent) return `width:${r2(n.width)}px;`;
if (inFlow) {
const row = parent.layoutMode === 'HORIZONTAL' || parent.layoutMode === 'GRID';
const hs = n.layoutSizingHorizontal, vs = n.layoutSizingVertical;
if (hs === 'FIXED') s += `width:${r2(n.width)}px;`;
if (vs === 'FIXED') s += `height:${r2(n.height)}px;`;
if (row) { if (hs === 'FILL') s += 'flex:1 1 0;min-width:0;'; else s += 'flex-shrink:0;'; if (vs === 'FILL') s += 'align-self:stretch;'; }
else { if (vs === 'FILL') s += 'flex:1 1 0;min-height:0;'; else s += 'flex-shrink:0;'; if (hs === 'FILL') s += 'align-self:stretch;'; }
if (n.minWidth) s += `min-width:${r2(n.minWidth)}px;`; if (n.maxWidth) s += `max-width:${r2(n.maxWidth)}px;`;
} else {
const at = n.absoluteTransform; const x = at[0][2] - ctxAbs[0][2], y = at[1][2] - ctxAbs[1][2];
s += `position:absolute;left:${r2(x)}px;top:${r2(y)}px;`;
const rt = n.relativeTransform; const rot = Math.abs(rt[0][1]) > 1e-4 || rt[0][0] < 0 || rt[1][1] < 0;
if (rot) s += `transform-origin:0 0;transform:matrix(${r2(rt[0][0]*1000)/1000},${r2(rt[1][0]*1000)/1000},${r2(rt[0][1]*1000)/1000},${r2(rt[1][1]*1000)/1000},0,0);`;
const wrapText = n.type === 'TEXT' && n.textAutoResize === 'WIDTH_AND_HEIGHT';
if (!wrapText) s += `width:${r2(n.width)}px;`;
if (n.type !== 'TEXT' || n.textAutoResize === 'NONE' || n.textAutoResize === 'TRUNCATE') s += `height:${r2(n.height)}px;`;
}
return s;
}
function layoutCss(n){
if (!n.layoutMode || n.layoutMode === 'NONE') return '';
if (n.layoutMode === 'GRID') return `display:grid;grid-template-columns:repeat(${n.gridColumnCount||1},minmax(0,1fr));column-gap:${r2(n.gridColumnGap||0)}px;row-gap:${r2(n.gridRowGap||0)}px;` + pad(n);
const row = n.layoutMode === 'HORIZONTAL';
let s = `display:flex;${row?'':'flex-direction:column;'}`;
if (n.layoutWrap === 'WRAP') s += 'flex-wrap:wrap;';
const J = {MIN:'flex-start',CENTER:'center',MAX:'flex-end',SPACE_BETWEEN:'space-between'};
const A = {MIN:'flex-start',CENTER:'center',MAX:'flex-end',BASELINE:'baseline'};
if (n.primaryAxisAlignItems !== 'MIN') s += `justify-content:${J[n.primaryAxisAlignItems]};`;
s += `align-items:${A[n.counterAxisAlignItems]||'flex-start'};`;
if (n.itemSpacing && n.primaryAxisAlignItems !== 'SPACE_BETWEEN') s += row ? `column-gap:${r2(n.itemSpacing)}px;` : `row-gap:${r2(n.itemSpacing)}px;`;
if (n.layoutWrap === 'WRAP' && n.counterAxisSpacing) s += row ? `row-gap:${r2(n.counterAxisSpacing)}px;` : `column-gap:${r2(n.counterAxisSpacing)}px;`;
if (n.itemReverseZIndex) {}
return s + pad(n);
}
function pad(n){ const p=[n.paddingTop,n.paddingRight,n.paddingBottom,n.paddingLeft].map(v=>v||0);
// Figma "strokes included in layout" adds the stroke to the frame size; strokes are drawn as box-shadow here, so add them to the padding.
if (n.strokesIncludedInLayout && Array.isArray(n.strokes) && n.strokes.some(x=>x.visible!==false)) { const w = typeof n.strokeTopWeight==='number' ? [n.strokeTopWeight,n.strokeRightWeight,n.strokeBottomWeight,n.strokeLeftWeight] : [n.strokeWeight,n.strokeWeight,n.strokeWeight,n.strokeWeight]; for (let i=0;i<4;i++) p[i]+= (typeof w[i]==='number'?w[i]:0); }
for (let i=0;i<4;i++) p[i]=r2(p[i]); return p.some(v=>v) ? `padding:${p.map(v=>v+'px').join(' ')};` : ''; }
function textTag(n, depth){ const fs = typeof n.fontSize === 'number' ? n.fontSize : 16; if (fs >= 56) return 'h2'; if (fs >= 32) return 'h3'; return 'p'; }
function textHtml(n, parent, ctxAbs){
const segs = n.getStyledTextSegments(['fontName','fontSize','fills','letterSpacing','lineHeight','textCase','textDecoration','fontWeight']);
if (!segs.length) return '';
let base = posCss(n, parent, ctxAbs);
base += `text-align:${({LEFT:'left',CENTER:'center',RIGHT:'right',JUSTIFIED:'justify'})[n.textAlignHorizontal]};`;
if (n.textAutoResize === 'WIDTH_AND_HEIGHT') base += 'white-space:pre;'; else base += 'white-space:pre-wrap;';
if (n.opacity < 1) base += `opacity:${r2(n.opacity)};`;
if (n.textAlignVertical && n.textAlignVertical !== 'TOP' && (n.textAutoResize === 'NONE')) base += `display:flex;flex-direction:column;justify-content:${n.textAlignVertical==='CENTER'?'center':'flex-end'};`;
const seg = s => { const f = s.fontName; fonts[f.family+'|'+f.style] = 1;
let c = `font-family:'${f.family}';font-size:${r2(s.fontSize)}px;font-weight:${s.fontWeight};`;
if (/italic/i.test(f.style)) c += 'font-style:italic;';
const lh = s.lineHeight; if (lh.unit === 'PIXELS') c += `line-height:${r2(lh.value)}px;`; else if (lh.unit === 'PERCENT') c += `line-height:${r2(lh.value/100)};`; else c += 'line-height:normal;';
const ls = s.letterSpacing; if (ls.value) c += `letter-spacing:${ls.unit==='PERCENT'?r2(ls.value/100)+'em':r2(ls.value)+'px'};`;
if (s.textCase === 'UPPER') c += 'text-transform:uppercase;'; else if (s.textCase === 'LOWER') c += 'text-transform:lowercase;'; else if (s.textCase === 'TITLE') c += 'text-transform:capitalize;';
if (s.textDecoration === 'UNDERLINE') c += 'text-decoration:underline;'; else if (s.textDecoration === 'STRIKETHROUGH') c += 'text-decoration:line-through;';
const fl = (s.fills||[]).find(p=>p.visible!==false);
if (fl && fl.type === 'SOLID') c += `color:${col(fl.color, fl.opacity===undefined?1:fl.opacity)};`;
else if (fl) { const pc = paintCss(fl, n); if (pc) c += `background:${pc.layer};-webkit-background-clip:text;background-clip:text;color:transparent;`; }
return c; };
const tag = textTag(n);
if (segs.length === 1) return `<${tag} data-name="${escA(n.name)}" style="${base}${seg(segs[0])}">${esc(segs[0].characters)}</${tag}>`;
return `<${tag} data-name="${escA(n.name)}" style="${base}${seg(segs[0])}">${segs.map((s,i)=> i===0 ? esc(s.characters) : `<span style="${seg(s)}">${esc(s.characters)}</span>`).join('')}</${tag}>`;
}
async function node(n, parent, ctxAbs, depth){
if (n.visible === false) return '';
if (n.isMask) return '';
if ('children' in n && n.children.some(c => c.isMask && c.visible !== false)) {
let b64 = '';
try { const bytes = await n.exportAsync({format:'PNG', constraint:{type:'SCALE', value:2}}); b64 = figma.base64Encode(bytes); } catch(e) {}
const key = 'r-' + n.id.replace(/[:;]/g,'-');
rasters[key] = b64;
let rs = posCss(n, parent, ctxAbs).replace(/(^|;)(width|height):[^;]*;/g,'$1') + `width:${r2(n.width)}px;height:${r2(n.height)}px;`;
if (n.layoutPositioning === 'ABSOLUTE' || !(parent && parent.layoutMode && parent.layoutMode !== 'NONE')) { const bb = n.absoluteRenderBounds || n.absoluteBoundingBox; rs = `position:absolute;left:${r2(bb.x - ctxAbs[0][2])}px;top:${r2(bb.y - ctxAbs[1][2])}px;width:${r2(bb.width)}px;height:${r2(bb.height)}px;`; }
return `<div class="f" data-name="${escA(n.name)}" data-node-id="${n.id}" style="${rs}"><img alt="" src="img/${key}.png" style="width:100%;height:100%;display:block"></div>`;
}
if (n.type === 'TEXT') return textHtml(n, parent, ctxAbs);
const isCont = ['FRAME','COMPONENT','INSTANCE','COMPONENT_SET','SECTION'].includes(n.type);
const isGroup = n.type === 'GROUP';
const vecLike = ['VECTOR','STAR','POLYGON','BOOLEAN_OPERATION'].includes(n.type) || (n.type === 'ELLIPSE' && n.arcData && (n.arcData.innerRadius > 0 || Math.abs(n.arcData.endingAngle - n.arcData.startingAngle - 2*Math.PI) > 0.01));
let s = posCss(n, parent, ctxAbs);
if (vecLike) {
let svg = '';
try { svg = await n.exportAsync({format:'SVG_STRING'}); } catch(e) { svg = ''; }
svgs.push(svg.length);
s = s.replace(/transform-origin[^;]*;transform:[^;]*;/, ''); // export is already rotated bounding box
if (n.layoutPositioning === 'ABSOLUTE' || !(parent && parent.layoutMode && parent.layoutMode !== 'NONE')) { const bb = n.absoluteRenderBounds || n.absoluteBoundingBox; s = `position:absolute;left:${r2(bb.x - ctxAbs[0][2])}px;top:${r2(bb.y - ctxAbs[1][2])}px;width:${r2(bb.width)}px;height:${r2(bb.height)}px;`; }
if (n.opacity < 1) s += `opacity:${r2(n.opacity)};`;
return `<div class="v" data-name="${escA(n.name)}" style="${s}line-height:0;">${svg.replace(/<svg /, '<svg style="width:100%;height:100%;overflow:visible" ')}</div>`;
}
if (n.type === 'LINE') {
const p = (n.strokes||[]).find(x=>x.visible!==false);
s = s.replace(/height:[^;]*;/, '');
return `<div data-name="${escA(n.name)}" style="${s}height:${n.strokeWeight}px;background:${p?col(p.color,p.opacity===undefined?1:p.opacity):'#000'};${n.opacity<1?`opacity:${r2(n.opacity)};`:''}"></div>`;
}
s += isCont ? layoutCss(n) : '';
if (isCont || isGroup || n.type === 'RECTANGLE' || n.type === 'ELLIPSE') {
s += fillsCss(n); s += radiusCss(n);
const st = strokeCss(n); const ef = effCss(n);
if (st.startsWith('box-shadow') && ef.sh && ef.sh.length) s += st.replace(';', ',' + ef.sh.join(',') + ';'); else { s += st; if (ef.sh && ef.sh.length) s += `box-shadow:${ef.sh.join(',')};`; }
if (ef.s) s += ef.s;
if (n.opacity !== undefined && n.opacity < 1) s += `opacity:${r2(n.opacity)};`;
if (n.blendMode && BM[n.blendMode]) s += `mix-blend-mode:${BM[n.blendMode]};`;
if (n.clipsContent) s += 'overflow:hidden;';
if (n.fills && Array.isArray(n.fills) && n.fills.some(f=>f.type==='IMAGE'&&f.visible!==false)) { const f = n.fills.find(f=>f.type==='IMAGE'&&f.visible!==false); if (f.filters && (f.filters.saturation||f.filters.exposure||f.filters.contrast)) s += `filter:saturate(${r2(1+(f.filters.saturation||0))}) brightness(${r2(1+(f.filters.exposure||0)*0.5)}) contrast(${r2(1+(f.filters.contrast||0)*0.5)});`; }
}
let kids = '';
if ('children' in n) {
const nextAbs = isGroup || n.type === 'BOOLEAN_OPERATION' ? n.absoluteTransform : n.absoluteTransform;
const parts = [];
for (const c of n.children) parts.push(await node(c, isGroup ? {layoutMode:'NONE'} : n, nextAbs, depth+1));
kids = parts.join('');
}
const tag = depth === 1 ? 'section' : 'div';
const id = depth === 1 ? ` id="s${n.id.replace(/[:;]/g,'-')}"` : '';
return `<${tag}${id} class="f" data-name="${escA(n.name)}" data-node-id="${n.id}" style="${s}">${kids}</${tag}>`;
}
const html = await node(root, null, root.absoluteTransform, 0);
Object.assign(allImgs, images);
chunks.push('@@ROOT '+ROOT_ID+'\n'+html);
}
for (const k in rasters) chunks.push('@@RASTER '+k+'\n'+rasters[k]);
const all = chunks.join('\n');
const tf = figma.createFrame(); tf.name='TMP export html'; tf.x=-90000; tf.y=-80000;
const ids=[]; const SZ=350000;
for (let i=0;i<all.length;i+=SZ){ const r=figma.createRectangle(); tf.appendChild(r); r.name='@@BEGIN'+all.slice(i,i+SZ)+'@@END'+'PAD'.repeat(70000); ids.push(r.id); }
return {tf: tf.id, ids, bytes: all.length, imgs: allImgs};