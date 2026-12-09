// 사본 · 원본: 팀 파일 vpD2yiYFu6dgSDRTko26fx Code Layer 3239:30005 '미리보기 화면과 메뉴 수정' (12/09)
// UT 사이트 삽입용 변경점: ① import → 상대 경로 ② Esc로 과업 선택(홈) 가기 · Alt+1~4 단축키 잠금 ③ 상태 신호 브리지(postMessage)
const SC='src/assets/screens/',LA='src/assets/logic/',PA='src/assets/preview/';
const IMG={edit:SC+'edit.webp',logic:SC+'logic.webp',logicPanel2:SC+'logicPanel2.webp',aiLoading:SC+'aiLoading.webp',aiResult:SC+'aiResult.webp',aiItem:SC+'aiItem.webp',aiManual:SC+'aiManual.webp',aiDone:SC+'aiDone.webp',preview:SC+'preview.webp',previewEdit:SC+'previewEdit.webp',previewSaved:SC+'previewSaved.webp'};
const ASSET={dotGrid:LA+'dot-grid.svg',qList:LA+'q-list.svg',toolCopy:LA+'tool-copy.svg',toolPreview:LA+'tool-preview.svg',toolDelete:LA+'tool-delete.svg',zoomIn:LA+'zoom-in.svg',zoomOut:LA+'zoom-out.svg',zoomFit:LA+'zoom-fit.svg',zoomLock:LA+'zoom-lock.svg',sort:LA+'sort.svg',liveDot:LA+'live-dot.svg',heatmap:LA+'heatmap.svg',tail:LA+'tail.svg',chevron:LA+'chevron.svg',edgeX:LA+'edge-x.svg',chipDone:PA+'chip-done.svg',chipNow:PA+'chip-now.svg',chipTodo:PA+'chip-todo.svg',history:PA+'history.svg',chevronSm:PA+'chevron.svg',fieldPlus:LA+'field-plus.svg',fieldList:LA+'field-list.svg'};
const A=JSON.parse(document.getElementById('assets').textContent);
const R=document.getElementById('root'), live=document.getElementById('announce');
const five=['','중고거래 앱을 써 봤나요?','어떤 앱을 쓰나요?','당근에서 불편했던 점','번개장터에서 불편했던 점','앞으로 써 볼 생각이 있나요?','제출하기'];
const edges=[{k:'yes',from:1,to:2,label:'네',line:'Vector_2',bg:'edge-label/번개장터_2',chip:'edge-label/네',cut:[462,395]},{k:'no',from:1,to:5,label:'아니요',line:'Vector_3',bg:'edge-label/번개장터_3',chip:'edge-label/네_2',cut:[848,568]},{k:'dg',from:2,to:3,label:'당근',line:'Vector_4',bg:'edge-label/번개장터_4',chip:'edge-label/당근',cut:[269,566]},{k:'bg',from:2,to:4,label:'번개장터',line:'Vector_5',bg:'edge-label/번개장터',chip:'edge-label/번개장터_5',cut:[477,568]},{k:'q3',from:3,to:5,label:'다음 문항',line:'Vector_6',cut:[277,734]},{k:'q4',from:4,to:5,label:'그 외 응답',line:'Vector_21',cut:[536,733]},{k:'q5',from:5,to:6,label:'제출하기',line:'Vector_24',cut:[536,901]}];
const color=['#0A7CFF','#76B5FF','#ACD1FF','#CFE4FF','#DDEBFB'];
const wash=['#E6F2FF','#EFF6FF','#F4F9FF','#F8FBFF','#FAFCFF'];
let loadTick=null,scene='',screen='',stage=null,scale=1,G=null,P=null,Q=null,timer=null,reviewTimer=null,notice=null,lastFocus=null;
const qTxt=['','최초 이용 시점','최근 거래 경험','거래 방식','택배 거래에서 가장 불편했던 점을 골라 주세요','그 불편은 어떻게 해결했나요?','중고거래 앱을 다시 이용할 의향이 있나요?'];
const pAnswers={4:['받은 상품이 설명과 달라요','배송비가 부담돼요','불편한 점이 없었어요'],5:['판매자에게 연락했어요','플랫폼에 신고했어요','그냥 넘어갔어요'],6:['다시 이용할 거예요','아직 모르겠어요','이용하지 않을 거예요']};
const reviewItems=[
 {id:1,type:'문항',title:'질문에 기간이 없어요',why:'10년 전에 한 번 써 본 사람도 “네”가 돼요.',before:five[1],after:'최근 6개월 안에 중고거래 앱을 써 봤나요?'},
 {id:2,type:'분기',title:'당근만 고른 분도 4번을 보게 돼요',why:'번개장터를 안 고르면 4번을 건너뛰어야 해요.',before:'당근 → 3번 → 4번',after:'당근 → 3번 → 5번'},
 {id:4,type:'선택지',title:'선택지가 길고 비슷해요',why:'읽는 데 시간이 걸리고 헷갈려요.',before:'사기 거래가 걱정되어서 망설여져요',after:'사기 거래가 걱정돼요'},
 {id:3,type:'척도',title:'양 끝 표현을 짝 맞추기',why:'양 끝의 표현이 작성 의도에 맞는지 확인해 보세요.',before:'매우 불만 ↔ 좋음',after:'매우 불만 ↔ 매우 만족'}
];
function el(tag,cls,txt){const e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e}
function place(e,x,y,w,h){e.style.left=x+'px';e.style.top=y+'px';if(w!=null)e.style.width=w+'px';if(h!=null)e.style.height=h+'px';return e}
function add(obj){stage.appendChild(obj);return obj}
function box(x,y,w,h,cls,txt){return add(place(el('div','box '+(cls||''),txt),x,y,w,h))}
function hot(name,x,y,w,h,fn){const b=place(el('button','hot'),x,y,w,h);b.type='button';b.setAttribute('aria-label',name);b.dataset.action=name;b.onclick=fn;return add(b)}
function button(txt,cls,fn){const b=el('button',cls,txt);b.type='button';b.onclick=fn;return b}
function piece(name,x,y,w,h){const p=box(x,y,w,h,'piece');p.innerHTML=A.svg[name];p.setAttribute('aria-hidden','true');return p}
function say(t){live.textContent=t}
function fit(){if(!stage)return;scale=Math.min(window.innerWidth/stage.offsetWidth,window.innerHeight/stage.offsetHeight);stage.style.transform='translate(-50%,-50%) scale('+scale+')'}
function begin(w,h,bg){R.replaceChildren();stage=el('section','touch');stage.id='frame';stage.style.width=w+'px';stage.style.height=h+'px';stage.setAttribute('aria-label','왈라 설문 제작 화면');R.appendChild(stage);if(bg){const img=el('img','layer');img.alt='';img.src=IMG[bg]||A.images[bg];stage.appendChild(img)}fit()}
window.addEventListener('resize',fit);
function clearNotice(){clearTimeout(timer);notice=null}
function showNotice(text,kind,act,fn,delay=5000){clearNotice();notice={text,kind,act,fn};say(text);if(delay)timer=setTimeout(()=>{notice=null;render()},delay)}
function displayNotice(x,y,w){if(!notice)return;const b=box(x,y,w,49,'toast');b.setAttribute('role','status');b.append(el('i','t-ic '+(notice.kind==='error'?'error':notice.kind==='info'?'info':'ok')),el('span','',notice.text));if(notice.act)b.append(button(notice.act,'t-btn',notice.fn))}
function resetAll(){clearNotice();clearTimeout(reviewTimer);clearInterval(loadTick);G={dest:Object.fromEntries(edges.map(e=>[e.k,e.to])),selected:0,heat:false,legend:false,tip:false,pop:0,drop:null,ann:true,undo:null};P={route:false,edit:false,mobile:false,qs:Object.fromEntries(Object.entries(PQ).map(([k,q])=>[k,cloneQ(q)])),drafts:{},ans:{},cur:4,from:4,sel:0,focus:null,openDest:null,dests:[5,5,5],scrollTo:0};Q={started:false,item:0,done:{},tab:'left',draft:'',writing:false,summary:false,looking:false,prev:'aHome',lookAns:null}}
function start(s){resetAll();scene=s;if(s==='repair')G.dest.q4=null;screen=s==='logic'||s==='repair'?'draft':s==='preview'?'pHome':'aHome';location.hash=s;render()}
const TASKS=[['logic','MVP 1 · 시나리오 1','로직에서 설문 흐름과 영향도 살펴보기','AI 초안 알림 → 로직 화면 → 분기 끊어 보기 → 영향도 히트맵'],['repair','MVP 1 · 시나리오 2','끊긴 문항 연결 복구하기','오류(!) 문항 선택 → 편집 → 이어질 문항 고르기'],['review','MVP 2','AI 문항 검토하고 고치기','문항 검토 → 문항으로 이동 → 반영 · 직접 수정 · 의도했어요 → 미리보기'],['preview','MVP 3','미리보기에서 응답 경로 보고 고치기','전체 보기 · 경로별 보기 → 편집하기 → 저장']];
function home(){clearNotice();clearTimeout(reviewTimer);clearInterval(loadTick);scene='';screen='home';stage=null;R.replaceChildren();const wrap=el('section','launch');wrap.append(el('div','brand','walla'),el('h1',null,'테스트할 과업을 선택해 주세요'));wrap.append(el('p','launch-lead','과업을 고르면 실제 서비스 화면이 열려요.'));TASKS.forEach(([k,mvp,t,d])=>{const b=button('','',()=>start(k));b.append(el('small','',mvp),el('strong','',t),el('span','',d));wrap.append(b)});R.appendChild(wrap);if(location.hash)history.replaceState(null,'',location.href.split('#')[0]);document.title='왈라 · UT 과업 선택'}
function draft(){begin(1885,1178,'edit');if(G.ann){const n=box(1243,64,270,62,'bubble');n.append(button('×','x',()=>{G.ann=false;render()}),el('strong','','✦  AI 초안을 만들었어요'),el('p','','문항 5개 · 분기 2개 · 로직에서 흐름을 확인해 보세요'));n.querySelector('button').setAttribute('aria-label','AI 초안 알림 닫기')}hot('로직',1320,121,96,59,()=>{screen='graph';G.seenGraph=true;if(scene==='repair'&&!G.dest.q4)showNotice('4번 다음 질문이 연결되지 않았어요','error','연결하기',()=>selectNode(4),0);render()})}
function reach(start){const d=new Map([[start,0]]),queue=[start];for(let i=0;i<queue.length;i++){const from=queue[i];for(const e of edges.filter(v=>v.from===from)){const to=G.dest[e.k];if(to&&to<=5&&!d.has(to)){d.set(to,d.get(from)+1);queue.push(to)}}}return d}
function missing(){return edges.filter(e=>!G.dest[e.k])}
function selectNode(id){if(notice?.kind==='error')clearNotice();G.selected=id;if(id&&G.heat)G.heatPick=true;if(id&&scene==='repair'&&missing().length)G.pickedBad=true;G.pop=0;G.drop=null;say(id+'번 '+five[id]);render()}
function toggleHeat(){G.heat=!G.heat;if(G.heat)G.heatOnce=true;G.legend=G.heat;G.tip=G.heat;G.drop=null;say(G.heat?'영향도 히트맵 켜짐':'영향도 히트맵 꺼짐');render()}
function cut(e){if(!G.dest[e.k])return;G.cutOnce=true;G.undo={...G.dest};G.dest[e.k]=null;G.pop=0;G.drop=null;showNotice(e.from+'번 다음 질문이 연결되지 않았어요','error','연결하기',()=>selectNode(e.from),0);render()}
function undo(){if(G.undo){const prev={...G.dest};G.dest=G.undo;G.undo=prev}clearNotice();G.pop=0;G.drop=null;G.selected=0;render()}
function setTarget(e,to){G.undo={...G.dest};G.dest[e.k]=to;G.drop=null;const left=missing().length;if(left===0)showNotice('모든 경로가 이어졌어요','ok','되돌리기',undo,5000);else showNotice('연결을 수정했어요 · 남은 오류 '+left+'개','ok','되돌리기',undo,5000);render()}
function closeEditor(){G.drop=null;G.pop=0;G.selected=0;if(!missing().length){G.closedFixed=true;G.heat=false;G.legend=false;G.tip=false}render()}
function svgEl(tag,attrs){const n=document.createElementNS('http://www.w3.org/2000/svg',tag);for(const [k,v] of Object.entries(attrs||{}))n.setAttribute(k,v);return n}
/* ---------- MVP1 · 로직 캔버스 (수정 와이어프레임 기준 · 편집기 안의 로직 탭) ---------- */
const CV={x:408,y:100,w:983,h:1058};
const NODE={1:[440,218,269,101],2:[271,373,269,103],3:[116,520,269,102],4:[440,520,269,102],5:[440,667,269,103],6:[440,813,269,59]};
const BRANCHY={1:true,2:true};
const LG={yes:{d:'M574 321V347H406V373',label:[468,333]},no:{d:'M695 272H821V720H695',label:[787,485],thin:true},dg:{d:'M406 476V498H245V520',label:[287,485]},bg:{d:'M406 476V498H574V520',label:[448,485]},q3:{d:'M245 622V644.5H574V667',cut:[330,644.5]},q4:{d:'M574 622V667',cut:[574,646]},q5:{d:'M574 770V813',cut:[574,791.5]}};
const ctr=i=>{const [x,y,w,h]=NODE[i];return [x+w/2,y,y+h]};
function edgePath(e,to){if(to===e.to)return LG[e.k].d;const [ax,,ay]=ctr(e.from),[bx,by]=ctr(to);const mid=Math.round(ay+Math.min(26,(by-ay)/2));return 'M'+ax+' '+ay+'V'+mid+'H'+bx+'V'+by}
function edgeEnds(d){const n=d.match(/-?[\d.]+/g).map(Number);let x=n[0],y=n[1];const cmds=d.match(/[MVH]/g);let k=2;for(const c of cmds.slice(1)){if(c==='V')y=n[k++];else x=n[k++]}return [n[0],n[1],x,y]}
function lgNode(i,state){const [x,y,w,h]=NODE[i];const n=el('div','lg-node'+(state?' '+state:''));place(n,x,y,w,h);const head=el('div','lg-nhead');const num=el('span','lg-num');num.append(img(ASSET.qList,13,13),el('b','',String(i)));head.append(num,el('span','lg-ntitle',five[i]));const tags=el('div','lg-tags');tags.append(el('span','','객관식'),el('span','','필수'));if(BRANCHY[i])tags.append(el('span','br','⑂ 분기'));n.append(head,el('i','lg-rule'),tags);if(state==='is-bad'){const b=el('span','lg-bang','!');b.setAttribute('aria-hidden','true');n.append(b)}return n}
function img(src,w,h,cls){const i=el('img',cls||'');i.src=src;i.alt='';if(w)i.width=w;if(h)i.height=h;return i}
function fieldPanel(active,onPick){const pane=box(21,100,366,1057,'fd-panel');const head=el('div','fd-head');head.append(el('span','','설문 필드'));const plus=el('span','fd-plus');plus.append(img(ASSET.fieldPlus,18,18));head.append(plus);pane.append(head);
 for(let i=1;i<=5;i++){const b=button('','fd-item'+(active===i?' on':''),()=>onPick(i));const num=el('span','fd-num');num.append(img(ASSET.fieldList,16,16),el('b','',String(i)));b.append(num,el('span','fd-title',five[i]));b.setAttribute('aria-label','설문 필드 '+i+'번 '+five[i]);b.dataset.action='설문 필드 '+i+'번 '+five[i];if(active===i)b.setAttribute('aria-current','true');pane.append(b)}
 pane.append(el('i','fd-grow'));const grip=el('div','fd-grip');grip.append(el('i',''));pane.append(grip,el('i','fd-rule'));const end=el('div','fd-head fd-end');end.append(el('span','','엔딩 필드'));const plus2=el('span','fd-plus');plus2.append(img(ASSET.fieldPlus,18,18));end.append(plus2);pane.append(end,el('i','fd-spacer'));return pane}
function logicToast(){if(!notice)return;const t=box(898,1092,null,49,'toast lg-toast');t.setAttribute('role','status');t.append(el('i','t-ic '+(notice.kind==='error'?'error':'ok')),el('span','',notice.text));if(notice.act)t.append(button(notice.act,'t-link',notice.fn))}
function graph(){begin(1885,1178,'logic');const reachable=reach(1),miss=missing();const missFrom=new Set(miss.map(e=>e.from));const trouble=new Set([...missFrom,...[1,2,3,4,5].filter(id=>!reachable.has(id))]);const sel=G.selected,heatSel=G.heat&&sel;
 const kids=new Set(heatSel?edges.filter(e=>e.from===sel&&G.dest[e.k]&&G.dest[e.k]<=5).map(e=>G.dest[e.k]):[]);
 const badParents=new Set(edges.filter(e=>missFrom.has(G.dest[e.k])).map(e=>e.from));
 const cv=add(place(el('div','lg-canvas'),CV.x,CV.y,CV.w,CV.h));cv.setAttribute('aria-label','로직 맵');const C=o=>{cv.appendChild(o);return o};
 C(place(img(ASSET.dotGrid,983,1058,'lg-dots'),-1,-1));cv.addEventListener('click',ev=>{if(ev.target===cv||ev.target.classList.contains('lg-dots')){G.selected=0;G.pop=0;G.drop=null;render()}});
 // 연결선
 const svg=svgEl('svg',{width:983,height:1058,viewBox:'0 0 983 1058',class:'lg-edges','aria-hidden':'true'});const defs=svgEl('defs');svg.append(defs);C(svg);
 const line=(d,stroke,w)=>svg.append(svgEl('path',{d,stroke,'stroke-width':w||3,fill:'none','stroke-linejoin':'round'}));
 const grad=(id,d,c1,c2)=>{const [x1,y1,x2,y2]=edgeEnds(d);const g=svgEl('linearGradient',{id,gradientUnits:'userSpaceOnUse',x1,y1,x2:x2===x1&&y2===y1?x2+1:x2,y2});g.append(svgEl('stop',{'stop-color':c1}),svgEl('stop',{offset:'1','stop-color':c2}));defs.append(g);return 'url(#'+id+')'};
 line('M574 187V218','#E6E8EC');line('M574 872V917','#E6E8EC');
 const handles=new Set(['574,187','574,218','574,872','574,917']);
 const estate={};
 for(const e of edges){const to=G.dest[e.k];if(!to)continue;const d=edgePath(e,to);let stroke='#E6E8EC',st='';
  if(missFrom.has(to)){stroke=grad('g-'+e.k,d,'#0A7CFF','#F04452');st='toBad'}
  else if(heatSel&&e.from===sel){stroke=grad('g-'+e.k,d,'#0A7CFF','#79B7FF');st='heat'}
  else if(heatSel&&to===sel)st='heatIn';
  estate[e.k]=st;line(d,stroke,LG[e.k].thin&&to===e.to?2:3);const [x1,y1,x2,y2]=edgeEnds(d);if(!(LG[e.k].thin&&to===e.to)){handles.add(x1+','+y1);handles.add(x2+','+y2)}}
 for(const h of handles){const [x,y]=h.split(',').map(Number);C(place(el('i','lg-handle'),x-6.7,y-3.4,13.5,6.7))}
 // 노드
 const startN=C(place(el('div','lg-term'),519,129,111,58));startN.textContent='시작';
 for(let i=1;i<=5;i++){const state=trouble.has(i)?'is-bad':(i===sel||badParents.has(i))?'is-sel':kids.has(i)?'is-near':'';const n=C(lgNode(i,state));n.setAttribute('role','button');n.tabIndex=0;n.setAttribute('aria-label',i+'번 문항 '+five[i]+(trouble.has(i)?' · 오류 있음':''));n.dataset.action=i+'번 문항 '+five[i];n.onclick=ev=>{ev.stopPropagation();selectNode(i)};n.onkeydown=ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();selectNode(i)}}}
 const sub=C(place(el('div','lg-term'),440,813,269,59));sub.textContent='제출하기';const end=C(place(el('div','lg-end'),440,917,269,58));end.textContent='기본 제출 화면';
 // 연결 라벨 · 끊기
 for(const e of edges){const to=G.dest[e.k];if(!to)continue;const L=LG[e.k];if(L.label&&to===e.to){const chip=C(place(el('div','lg-elabel '+(estate[e.k]||'')),L.label[0],L.label[1]));chip.append(el('span','lg-etext',e.label));const x=button('','lg-ex',ev=>{ev.stopPropagation();cut(e)});x.append(img(ASSET.edgeX,10,10));x.setAttribute('aria-label',e.from+'번 '+e.label+' 연결 끊기');x.dataset.action=e.from+'번 '+e.label+' 연결 끊기';chip.append(x)}
  else{const [cx,cy]=L.cut||(()=>{const [x1,y1,x2,y2]=edgeEnds(edgePath(e,to));return [(x1+x2)/2,(y1+y2)/2]})();const b=C(place(button('×','lg-cut'+(sel===e.from?' show':''),ev=>{ev.stopPropagation();cut(e)}),cx-11,cy-11,22,22));b.setAttribute('aria-label',e.from+'번 '+e.label+' 연결 끊기');b.dataset.action=e.from+'번 '+e.label+' 연결 끊기'}}
 // 캔버스 툴바 · 줌 · 정렬
 const tb=C(place(el('div','lg-toolbar'),19,19,942));tb.append(el('span','lg-chip dim','✎ 버튼 커스텀'),el('span','lg-chip dim','◐ 브랜딩'),el('i','lg-grow'));const live=el('span','lg-live');live.append(img(ASSET.liveDot,8,8),el('span','','동시 편집'));tb.append(live);const seg=el('div','lg-seg');seg.append(button('✎ 편집','',()=>{screen='draft';G.ann=false;render()}),el('span','on','⑂ 로직'));seg.firstChild.setAttribute('aria-label','편집 화면으로 돌아가기');tb.append(seg);
 const sort=C(place(el('div','lg-chip lg-sort'),841,76));sort.append(img(ASSET.sort,6,13),el('span','','정렬하기'));
 const zoom=C(place(el('div','lg-zoom'),14,923));[ASSET.zoomIn,ASSET.zoomOut,ASSET.zoomFit,ASSET.zoomLock].forEach(s=>zoom.append(img(s,18,18)));zoom.setAttribute('aria-hidden','true');
 // 영향도 히트맵
 const hm=C(place(button('','lg-heat',toggleHeat),731,996,231));hm.append(img(ASSET.heatmap,20,20),el('span','','영향도 히트맵'),el('i','lg-toggle'+(G.heat?' on':'')));hm.setAttribute('role','switch');hm.setAttribute('aria-checked',String(G.heat));hm.setAttribute('aria-label','영향도 히트맵');hm.dataset.action='영향도 히트맵';
 if(G.heat){const mm=C(place(el('div','lg-mini'),747,811,215,173));mm.setAttribute('aria-hidden','true');mm.append(place(el('b','','전체 영향도 히트맵'),11,10),place(el('small','','분기 2'),184,11));const reachMap=reach(1);const rects=[[110,36,18,10,'#ebebeb',0],[98,49,39,15,'#0a7cff',1],[76,71,39,15,'#7cb8ff',2],[57,93,39,15,'#e8f2ff',3],[100,93,39,15,'#e8f2ff',4],[98,114,39,15,'#ebebeb',5],[98,135,39,8,'#ebebeb',0],[98,150,39,8,'#f2f2f2',0],[205,61,2,60,'#d5d9e0',0]];rects.forEach(([x,y,w,h,c,q])=>{const r=place(el('i',''),x,y,w,h);r.style.background=q&&!reachMap.has(q)?'#f3f4f6':c;if(q&&q===sel)r.style.boxShadow='0 0 0 1.5px #1f2329';mm.append(r)});
  if(G.tip){const tip=C(place(el('div','lg-tip'),729,698,232));tip.setAttribute('role','note');tip.append(el('b','','전체 영향도 히트맵'),el('p','','응답이 많이 지나가는 문항일수록 진한 파랑이에요. 문항을 누르면 그 문항 기준으로 보여 줘요.'));const leg=el('div','lg-legend');leg.append(el('span','','적음'),el('i',''),el('span','','많음'));tip.append(leg,img(ASSET.tail,16,9,'lg-tail'));const x=button('✕','lg-tipx',ev=>{ev.stopPropagation();G.tip=false;render()});x.setAttribute('aria-label','히트맵 안내 닫기');tip.append(x)}}
 // 선택 문항 툴박스 (플로팅 메뉴)
 if(sel&&!G.pop){const [x,y,w]=NODE[sel];const tool=C(place(el('div','lg-tools'),x+w+10,y-2));tool.setAttribute('role','toolbar');tool.setAttribute('aria-label',sel+'번 문항 메뉴');const t=(label,icon,cls,fn)=>{const b=button('','lg-tool '+(cls||''),fn);if(icon)b.append(img(icon,16,16));else b.append(el('b','','✎'));b.append(el('span','',label));b.setAttribute('aria-label',label==='편집'?'문항 편집':label);b.dataset.action=label==='편집'?'문항 편집':label;tool.append(b);return b};
  t('편집',null,'',ev=>{ev.stopPropagation();G.pop=(!reachable.has(sel)&&!edges.some(e=>e.from===sel&&!G.dest[e.k])?miss.find(e=>e.to===sel)?.from:0)||sel;G.drop=null;G.popOnce=true;if(notice?.kind==='error')clearNotice();render()});t('복사',ASSET.toolCopy,'',ev=>{ev.stopPropagation();say('UT에서는 복사 기능을 쓰지 않아요')});t('미리보기',ASSET.toolPreview,'',ev=>{ev.stopPropagation();say('UT에서는 로직 화면의 미리보기를 쓰지 않아요')});t('삭제',ASSET.toolDelete,'del',ev=>{ev.stopPropagation();say('UT에서는 삭제 기능을 쓰지 않아요')})}
 if(G.pop)branchPopover(C);
 // 왼쪽 설문 필드 · 오른쪽 로직 설정
 fieldPanel(sel,i=>selectNode(i));
 if(sel===2&&G.heat&&!trouble.size){const p=box(1412,100,452,1058,'lg-panel');p.append(img(IMG.logicPanel2,452,1058));hot('로직 #1 취소',1660,571,58,34,()=>selectNode(0));hot('로직 #1 적용',1764,571,60,34,()=>{selectNode(0);showNotice('로직 #1을 적용했어요','ok',null,null,3000);render()})}
 else{for(let i=1;i<=5;i++){const ry=408+79*(i-1);if(sel===i){const m=box(1437,ry,401,68,'lg-rowhl');m.setAttribute('aria-hidden','true')}hot('로직 설정 문항 목록 '+i+'번',1437,ry,401,68,()=>selectNode(i))}
}
 hot('로직 선택 초기화',1770,125,68,32,()=>{G.selected=0;G.pop=0;G.drop=null;G.heat=false;G.legend=false;G.tip=false;render()});
 logicToast()}
function branchPopover(C){const id=G.pop;const rows=edges.filter(e=>e.from===id);const [x,y,w,h]=NODE[id];const px=Math.min(Math.max(14,x-1),983-513-14),py=Math.min(y+h+14,1040-310);const pop=C(place(el('div','lg-pop'),px,py,513));pop.setAttribute('role','dialog');pop.setAttribute('aria-label',id+'번 응답별 다음 질문');pop.onclick=ev=>ev.stopPropagation();
 const head=el('div','lg-phead');const num=el('span','lg-pnum');num.append(el('b','','≡'),el('span','',String(id)));head.append(num,el('strong','',five[id]));const close=button('✕','lg-px',closeEditor);close.setAttribute('aria-label','분기 편집 닫기');head.append(close);pop.append(head);
 const body=el('div','lg-pbody');body.append(el('p','lg-cap','응답별 다음 질문'));pop.append(body);
 const display=id===4?[{label:'사기 거래가 걱정돼요',ref:null},{label:'가격 흥정이 귀찮아요',ref:null},{label:'그 외 응답',ref:rows[0]}]:rows.map(e=>({label:e.label,ref:e}));
 let openRow=null;
 for(const row of display){const item=el('div','lg-prow');const cond=el('span','lg-cond');cond.append(el('span','',row.label),img(ASSET.chevron,15,15));item.append(cond,el('span','lg-arrow','→'));const actual=row.ref||rows[0];const dest=G.dest[actual.k];const b=button('','lg-sel'+(row.ref&&!dest?' err':''),()=>{G.drop=G.drop===actual.k?null:actual.k;render()});
  if(!row.ref){b.append(el('span','','기본 이동 따름'));b.disabled=true}else if(!dest){b.append(el('b','','⚠'),el('span','','다음 질문 없음'))}else b.append(el('span','',dest===6?'제출하기':dest+'번 · '+five[dest]));b.append(img(ASSET.chevron,15,15));
  if(row.ref){b.setAttribute('aria-label',!dest?'오류가 있는 다음 질문 목록 열기':row.label+' 다음 질문 선택');b.setAttribute('aria-expanded',String(G.drop===actual.k))}item.append(b);body.append(item);if(row.ref&&G.drop===actual.k)openRow=b;
  if(row.ref&&!dest)body.append(el('p','lg-perr',id===4?'번개장터를 고른 응답자가 4번 뒤에 갈 곳이 없어요.':'이 응답 뒤에 이어질 질문을 선택해 주세요.'))}
 body.append(el('span','lg-add','+ 응답 조건 추가'));
 if(G.drop){const e=rows.find(v=>v.k===G.drop);if(!e||!openRow)return;const top=py+openRow.offsetTop;const dd=C(place(el('div','lg-dd'),px+202,0,275));dd.setAttribute('role','group');dd.setAttribute('aria-label','다음 질문 목록');dd.onclick=ev=>ev.stopPropagation();const search=el('input');search.placeholder='⌕  필드 검색';search.setAttribute('aria-label','다음 질문 검색');dd.append(search,el('p','lg-cap','다음 필드'));const opts=[];
  for(let i=1;i<=6;i++){const rec=i===e.to;const b=button('','lg-ddi'+(rec?' rec':''),()=>setTarget(e,i));b.append(el('span','lg-pnum',i===6?'✓ 끝':'≡ '+i),el('span','lg-ddt',five[i]));if(rec)b.append(el('em','','✓ 추천'));b.setAttribute('aria-label',(i===6?'제출하기':i+'번 '+five[i])+'에 연결'+(rec?' · 추천':''));b.disabled=i<=id;dd.append(b);opts.push(b)}
  search.oninput=()=>opts.forEach(b=>b.hidden=!b.textContent.includes(search.value.trim()));
  const ddH=dd.offsetHeight||254;dd.style.top=Math.max(8,top-ddH-4)+'px'}}
// ---------- MVP3 · 미리보기 (응답자 화면 + 편집 모드) ----------
const PQ={
 1:{t:'최근 3개월 안에 중고거래를 해 봤나요?',o:['네, 해 봤어요','아니요'],n:[2,6]},
 2:{t:'최근 거래는 어떤 방식이었나요?',o:['직거래','택배 거래'],n:[3,4]},
 3:{t:'직거래에서 가장 불편했던 점을 골라 주세요',o:['약속 시간을 맞추기 어려워요','만날 장소가 멀어요','불편한 점이 없었어요'],n:[5,5,6]},
 4:{t:'택배 거래에서 가장 불편했던 점을 골라 주세요',o:['받은 상품이 설명과 달라요','배송비가 부담돼요','불편한 점이 없었어요'],n:[5,5,5]},
 5:{t:'그 불편은 어떻게 해결했나요?',o:['판매자에게 연락했어요','플랫폼에 신고했어요','그냥 넘어갔어요'],n:[6,6,6]},
 6:{t:'중고거래 앱을 다시 이용할 의향이 있나요?',o:['다시 이용할 거예요','아직 모르겠어요','이용하지 않을 거예요'],n:[0,0,0]}};
const pShort={1:'거래 경험',2:'거래 방식',3:'직거래의 불편',4:'택배 거래의 불편',5:'해결 방법',6:'재이용 의향'};
const destLabel=d=>d?d+'번 · '+(P?.short||pShort)[d]:'제출하기';
const shortDest=destLabel;
const cloneQ=q=>({t:q.t,o:q.o.slice(),n:q.n.slice(),req:q.req!==false});
const qv=id=>P.drafts[id]||P.qs[id];
const ICON={
 full:'<svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="2" y="2" width="10" height="10" rx="1.5"/><path d="M4.5 5h5M4.5 7h5M4.5 9h5"/></svg>',
 route:'<svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="2" y="2" width="10" height="10" rx="1.5"/><path d="M5.3 2v10M8.7 2v10"/></svg>',
 desk:'<svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="2.5" y="3" width="13" height="9" rx="1.5"/><path d="M6.5 15h5M9 12v3"/></svg>',
 mobile:'<svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="5.5" y="2.5" width="7" height="13" rx="1.5"/><path d="M8.2 13h1.6"/></svg>',
 close:'<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M3.5 3.5l9 9M12.5 3.5l-9 9"/></svg>',
 list:'<svg width="13" height="13" viewBox="0 0 13 13" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"><path d="M1.5 3h1M1.5 6.5h1M1.5 10h1M4.5 3h7M4.5 6.5h7M4.5 10h7"/></svg>'};
function iconBtn(svg,cls,label,fn){const b=button('',cls,fn);b.innerHTML=svg;b.setAttribute('aria-label',label);return b}
/* 응답자 화면 문항 카드 — 미리보기와 AI 검토 미리보기에서 함께 씀 */
function pvCard(c){const card=el('div','pv-card'+(c.active?' active':'')+(c.dim?' dim':'')+(c.picked?' picked':'')+(c.pickable?' pickable':''));card.dataset.q=c.num;
 if(c.label)card.append(el('span','pv-label',c.label));
 const head=el('div','pv-head');const num=el('span','pv-num');num.innerHTML=ICON.list;num.append(el('b','',String(c.num)));head.append(num,el('h3',c.hlTitle?'pv-hl':'',c.title));card.append(head);
 const tags=el('div','pv-tags');tags.append(el('span','','객관식'));if(c.req!==false)tags.append(el('span','','필수'));if(c.branch!==false)tags.append(el('span','br','⑂ 분기'));card.append(tags);
 c.options.forEach((o,i)=>{const row=button('','pv-opt'+(c.ans===i?' on':'')+(o.hl?' pv-hl':''),()=>c.onPick&&c.onPick(i));row.setAttribute('aria-pressed',String(c.ans===i));row.setAttribute('aria-label',o.text);const chk=el('span','pv-chk',c.ans===i?'✓':'');row.append(chk,el('span','pv-txt',o.text));if(o.dest!==undefined){const pill=el('span','pv-next'+(o.destHl?' pv-hl':''));pill.append(el('b','','→ 다음'),el('i',''),el('span','',destLabel(o.dest)),el('em','','⌄'));row.append(pill)}card.append(row)});
 if(c.onClick){card.addEventListener('click',e=>{if(!e.target.closest('.pv-foot'))c.onClick()});card.setAttribute('role','button');card.tabIndex=0;card.setAttribute('aria-label',c.num+'번 문항 편집하기');card.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();c.onClick()}}}
 return card}
function pvFoot(onPrev,onNext,nextTxt){const f=el('div','pv-foot');f.append(button('이전','pv-prev',onPrev),button(nextTxt||'다음','pv-go',onNext));return f}
function pathOf(){const ids=[];let c=P.from;while(c&&!ids.includes(c)){ids.push(c);const q=qv(c);c=q.n[P.ans[c]??0]}return ids}
function listIds(){return P.route?pathOf():(P.ids||[1,2,3,4,5,6])}
function previewHome(){const mod=P.dests[2]===6;begin(1885,1178,mod?'previewSaved':'previewEdit');if(!mod)piece('preview-tools',1429,199,68,216);for(let i=0;i<3;i++)if((i!==2||!mod)&&P.dests[i]!==5)box(1248,371+79*i,104,32,'value',destLabel(P.dests[i]));hot('미리보기 열기',1576,11,64,59,openPreview);hot('플로팅 메뉴 미리보기',1428,mod?300:306,67,55,openPreview)}
function openPreview(at){at=typeof at==='number'?at:1;P.route=false;P.edit=false;P.sel=0;P.focus=null;P.openDest=null;P.from=1;P.cur=at;P.ans={};P.drafts={};P.scrollTo=at;P.opened=true;screen='pView';render()}
function leavePreview(){clearNotice();P.edit=false;P.drafts={};P.sel=0;P.openDest=null;if(P.saved)P.closedAfterSave=true;screen=P.review?(Q.prev||'aHome'):'pHome';render()}
function routeTo(id){const prev={1:null},q=[1];for(let i=0;i<q.length;i++){const c=q[i];qv(c).n.forEach((nx,j)=>{if(nx&&!(nx in prev)){prev[nx]=[c,j];q.push(nx)}})}if(!(id in prev))return;let c=id;while(prev[c]){const [pq,j]=prev[c];if(P.ans[pq]==null||qv(pq).n[P.ans[pq]]!==c)P.ans[pq]=j;c=pq}}
function setView(route){if(P.route===route)return;P.route=route;if(route)P.routeSeen=true;else P.fullSeen=true;P.from=1;const at=P.sel||P.cur||4;if(route)routeTo(at);P.cur=at;P.scrollTo=at;say(route?'경로별 보기 · 고른 선택지에 따라 이어지는 문항만 보여요':'전체 보기 · 모든 문항을 순서대로 볼 수 있어요');render()}
function toggleEdit(){P.edit=!P.edit;P.everEdit=true;P.openDest=null;P.focus=null;if(P.edit){P.sel=P.cur||4;P.scrollTo=P.sel}else{P.drafts={};P.sel=0;P.scrollTo=P.cur}say(P.edit?P.sel+'번 문항 편집 · 다른 문항을 누르면 그 문항을 고칠 수 있어요':'편집 모드 꺼짐');render()}
function pickEdit(id){if(P.sel===id)return;P.sel=id;P.cur=id;P.scrollTo=id;P.focus=null;P.openDest=null;say(id+'번 문항 편집');render()}
function answer(id,i){P.ans[id]=i;P.cur=id;if(P.route){const ids=pathOf();if(!ids.includes(P.cur))P.cur=ids[ids.length-1]}drawCards()}
function goNext(){const id=P.cur,q=qv(id);if(P.ans[id]==null){showNotice('먼저 선택지 하나를 골라 주세요','error',null,null,2500);render();return}const nx=P.route?q.n[P.ans[id]]:(id<6?id+1:0);if(!nx){showNotice('응답을 마쳤어요 · 이 경로의 끝까지 확인했어요','ok','처음부터 다시',()=>{P.ans={};P.cur=P.from;P.scrollTo=P.cur;clearNotice();render()},5000);render();return}P.cur=nx;P.scrollTo=nx;render()}
function goPrev(){const ids=listIds(),k=ids.indexOf(P.cur);if(k>0){P.cur=ids[k-1];P.scrollTo=P.cur;render()}}
function savePreview(){const ids=Object.keys(P.drafts);if(!ids.length){showNotice('바뀐 내용이 없어요 · 수정한 뒤 저장해 주세요','error',null,null,2500);render();return}const beforeQ=Object.fromEntries(Object.entries(P.qs).map(([k,q])=>[k,cloneQ(q)])),beforeD=P.dests.slice();const branch=ids.some(id=>P.drafts[id].n.join()!==P.qs[id].n.join());const who=ids.length===1?ids[0]:P.sel;ids.forEach(id=>{P.qs[id]=cloneQ(P.drafts[id])});P.drafts={};if(!P.review)P.dests=P.qs[4].n.slice(0,3);P.saved=true;P.focus=null;P.openDest=null;showNotice('Q'+who+(branch?' 분기를':' 문항을')+' 저장했어요 · 편집 화면에도 반영됐어요','ok','되돌리기',()=>{P.qs=beforeQ;P.dests=beforeD;clearNotice();say('저장 전으로 되돌렸어요');render()},6000);render()}
function draftOf(id){if(!P.drafts[id])P.drafts[id]=cloneQ(P.qs[id]);P.editedOnce=true;return P.drafts[id]}
function drawCards(){const host=P.content;if(!host)return;const keep=P.scrollY||0;host.onscroll=()=>{P.scrollY=host.scrollTop};host.replaceChildren();const ids=listIds();const inner=el('div','pv-list'+(P.mobile?' mobile':''));
 if(P.edit&&!P.sel){const hint=el('div','pv-hint');hint.append(el('b','','편집할 문항을 눌러 골라 주세요'),el('span','','고른 문항만 강조되고, 나머지는 흐리게 보여요. 응답자 화면 형식은 그대로예요.'));inner.append(hint)}
 for(const id of ids){const q=qv(id),sel=P.edit&&P.sel===id,f=sel?P.focus:null;
  const card=pvCard({num:id,title:q.t,req:q.req,hlTitle:f?.k==='title',branch:P.edit,options:q.o.map((t,i)=>({text:t,dest:P.edit?q.n[i]:undefined,hl:f?.k==='opt'&&f.i===i,destHl:f?.k==='dest'&&f.i===i})),active:P.edit?sel:id===P.cur,dim:P.edit&&P.sel&&!sel,pickable:P.edit&&!sel,label:sel?'✎ 편집 중 · Q'+id+' — 오른쪽 패널에서 고치고 있어요':null,ans:P.edit?null:P.ans[id],onPick:P.edit?(sel?i=>{P.focus={k:'opt',i};P.openDest=null;if(P.panel)fillPanel();drawCards()}:null):i=>answer(id,i),onClick:P.edit?()=>pickEdit(id):null});
  inner.append(card);if(P.edit?sel:id===P.cur){const last=P.route?!q.n[P.ans[id]??0]:id===6;if(P.edit){const k=ids.indexOf(id);inner.append(pvFoot(()=>{if(k>0)pickEdit(ids[k-1])},()=>{if(k<ids.length-1)pickEdit(ids[k+1])},'다음 문항 고치기'))}else inner.append(pvFoot(goPrev,goNext,last?'제출하기':'다음'))}}
 host.append(inner);if(P.scrollTo){const t=inner.querySelector('[data-q="'+P.scrollTo+'"]');P.scrollTo=0;host.scrollTop=t?Math.max(0,t.offsetTop-(P.edit&&P.sel?72:46)):0}else host.scrollTop=keep;P.scrollY=host.scrollTop;
 if(P.bar)P.bar.replaceWith(P.bar=pathBar());if(P.prog){const k=ids.indexOf(P.cur);P.prog.style.width=((Math.max(k,0)+1)/ids.length*100)+'%'}}
function pathBar(){const ids=listIds(),n=ids.length,k=Math.max(0,ids.indexOf(P.cur));const bar=el('div','pv-tl');const chips=el('div','pv-chips');const go=id=>()=>{P.cur=id;if(P.edit)P.sel=id;P.scrollTo=id;P.focus=null;P.openDest=null;render()};
 const chip=(st,txt,fn)=>{const b=button('','pv-chip '+st,fn||null);b.append(img(st==='done'?ASSET.chipDone:st==='now'?ASSET.chipNow:ASSET.chipTodo,18,18),el('span','',txt));if(st==='now'){b.setAttribute('aria-current','step');b.disabled=true}chips.append(b)};
 if(P.route){if(k>0)chip('done',ids[k-1]+'번 · '+(P.short||pShort)[ids[k-1]],go(ids[k-1]));chip('now',ids[k]+'번 · '+(P.short||pShort)[ids[k]]+' · 현재');if(k<n-1)chip('todo',ids[k+1]+'번 · '+(P.short||pShort)[ids[k+1]],go(ids[k+1]))}
 else{if(k>0)chip('done','전체 '+n+'문항 중 '+k,go(ids[k-1]));chip('now','전체 '+n+'문항 중 '+(k+1));if(n-k-1>0)chip('todo','전체 '+n+'문항 중 '+(n-k-1),go(ids[k+1]))}
 bar.append(chips,el('b','pv-count','현재 '+(k+1)+' / '+n));return bar}
function editPanel(){const pane=el('aside','pv-panel');P.panel=pane;fillPanel();return pane}
function fillPanel(){const pane=P.panel;pane.replaceChildren();const id=P.sel;
 if(!id){const empty=el('div','pv-empty');empty.append(el('b','','문항 편집'),el('p','','왼쪽 응답자 화면에서 고칠 문항을 눌러 주세요. 이곳에서 제목, 선택지, 다음 질문을 바로 바꿀 수 있어요.'));pane.append(empty);return}
 const q=qv(id);const head=el('div','pv-phead');head.append(el('h3','','Q'+id+' 편집'));const reset=button('','pv-reset',()=>{delete P.drafts[id];P.focus=null;P.openDest=null;fillPanel();drawCards();say('수정 전으로 되돌렸어요')});reset.append(img(ASSET.history,24,24));reset.setAttribute('aria-label','수정 전으로 되돌리기');reset.title='수정 전으로 되돌리기';head.append(reset);pane.append(head);
 const body=el('div','pv-pbody');pane.append(body);
 const type=el('div','pv-locked');type.append(el('span','pv-lab','문항 유형'));const tv=el('div','pv-fixed');tv.append(el('span','','객관식'),img(ASSET.chevronSm,16,16));type.append(tv);type.title='미리보기에서는 문항 유형을 바꿀 수 없어요';body.append(type);
 body.append(el('span','pv-lab','응답 검증'));const req=el('div','pv-row');req.append(el('span','','필수입력'));const sw=button('','pv-switch'+(q.req?' on':''),()=>{draftOf(id).req=!qv(id).req;fillPanel();drawCards()});sw.setAttribute('role','switch');sw.setAttribute('aria-checked',String(q.req));sw.setAttribute('aria-label','필수입력');req.append(sw);body.append(req);
 const focusOn=(k,i)=>{const was=P.focus;P.focus={k,i};if(k==='opt'&&(!was||was.i!==i||was.k==='title')){P.openDest=null;fillPanel();pane.querySelectorAll('.pv-group input')[i]?.focus()}drawCards()};
 const tl=el('label','pv-field');tl.append(el('span','pv-lab','필드 제목'));const title=el('input','pv-input');title.value=q.t;title.onfocus=()=>{P.focus={k:'title'};pane.querySelectorAll('.pv-group').forEach(g=>g.classList.remove('on'));drawCards()};title.oninput=e=>{draftOf(id).t=e.target.value;drawCards()};tl.append(title);body.append(tl);
 body.append(el('span','pv-lab','선택지 · 고르면 다음 질문'));
 q.o.forEach((t,i)=>{const on=P.focus&&P.focus.k!=='title'&&P.focus.i===i;const g=el('div','pv-group'+(on?' on':''));const inp=el('input','pv-input');inp.value=t;inp.setAttribute('aria-label',(i+1)+'번 선택지');inp.onfocus=()=>focusOn('opt',i);inp.oninput=e=>{draftOf(id).o[i]=e.target.value;drawCards()};g.append(inp);
  if(on){const dd=button('','pv-dest'+(P.openDest===i?' open':''),()=>{P.focus={k:'dest',i};P.openDest=P.openDest===i?null:i;fillPanel();drawCards()});dd.append(el('b','pv-destK','다음'),el('span','',destLabel(q.n[i])),img(ASSET.chevronSm,16,16));dd.setAttribute('aria-expanded',String(P.openDest===i));dd.setAttribute('aria-label',(i+1)+'번 선택지 다음 질문 바꾸기, 지금 '+destLabel(q.n[i]));g.append(dd)}
  else{const peek=button('','pv-peek',()=>focusOn('opt',i));peek.append(el('span','','다음 · '+destLabel(q.n[i])));peek.setAttribute('aria-label',(i+1)+'번 선택지 다음 질문 보기, 지금 '+destLabel(q.n[i]));g.append(peek)}
  if(P.openDest===i){const list=el('div','pv-menu');list.setAttribute('role','group');list.setAttribute('aria-label','이동할 질문');[...(P.ids||[1,2,3,4,5,6]).filter(d=>d>id),0].forEach(d=>{const b=button('','pv-mi'+(q.n[i]===d?' on':''),()=>{draftOf(id).n[i]=d;P.openDest=null;fillPanel();drawCards();say(destLabel(d)+'로 바꿨어요')});b.append(el('span','opt-num',d?'≡ '+d:'✓'),el('span','',d?d+'번 · '+P.qs[d].t:'제출하기'));list.append(b)});g.append(list)}
  body.append(g)});
 const addOpt=button('⊕ 선택지 추가','plain pv-add',()=>{const d=draftOf(id);d.o.push('새 선택지');d.n.push(d.n[d.n.length-1]||0);P.focus={k:'opt',i:d.o.length-1};fillPanel();drawCards();pane.querySelectorAll('.pv-group input')[d.o.length-1]?.select()});body.append(addOpt);
 const foot=el('div','pv-pfoot');const dirty=!!P.drafts[id];foot.append(el('p','pv-dirty',dirty?'저장하지 않은 수정이 있어요':''),button('저장하기','pv-save',savePreview));pane.append(foot)}
function pvToolbar(){const bar=box(666,1046,552,52,'pv-bar');bar.setAttribute('role','toolbar');bar.setAttribute('aria-label','미리보기 도구');
 const tab=(t,ic,on,fn)=>{const b=button('','pv-tab'+(on?' on':''),fn);b.innerHTML=ic;b.append(el('span','',t));b.setAttribute('aria-pressed',String(on));return b};
 bar.append(tab('전체 보기',ICON.full,!P.route,()=>setView(false)),tab('경로별 보기',ICON.route,P.route,()=>setView(true)),el('i','pv-sep'));
 const ed=button('','pv-edit'+(P.edit?' on':''),toggleEdit);ed.setAttribute('role','switch');ed.setAttribute('aria-checked',String(P.edit));ed.append(el('span','','편집하기'),el('span','pv-sw'));bar.append(ed,el('i','pv-sep'));
 bar.append(iconBtn(ICON.desk,'pv-ico'+(!P.mobile?' on':''),'PC 화면으로 보기',()=>{P.mobile=false;render()}),iconBtn(ICON.mobile,'pv-ico'+(P.mobile?' on':''),'모바일 화면으로 보기',()=>{P.mobile=true;render()}),iconBtn(ICON.close,'pv-ico','미리보기 닫기',leavePreview));
 if(!P.everEdit&&!notice){const tip=box(744,996,419,40,'pv-tip','켜면 선택지마다 다음 질문이 보이고, 문항을 눌러 바로 고칠 수 있어요');tip.setAttribute('aria-hidden','true')}}
function preview(){if(P.review){begin(1885,1178,{aHome:'edit',aResult:'aiResult',aProcessed:'aiDone',aManual:'aiManual'}[Q.prev]||'aiItem');box(0,0,1885,1178,'ai-lookdim').setAttribute('aria-hidden','true')}else begin(1885,1178,'preview');const m=box(126,88,1633,916,'pv-modal'+(P.edit?' editing':''));m.setAttribute('role','dialog');m.setAttribute('aria-label','응답자 화면 미리보기');
 const main=el('div','pv-main');P.prog=el('i','pv-prog');main.append(P.prog);P.bar=pathBar();main.append(P.bar);
 P.content=el('div','pv-scroll');main.append(P.content);m.append(main);P.panel=null;if(P.edit)m.append(editPanel());drawCards();pvToolbar();if(notice)displayNotice(671,963,542)}
function aiStart(){clearNotice();Q.started=true;Q.item=0;Q.writing=false;Q.tab='left';Q.summary=false;screen='aLoading';render();say('AI가 문항 5개를 검토하고 있어요');clearTimeout(reviewTimer);reviewTimer=setTimeout(()=>{clearInterval(loadTick);screen='aResult';showNotice('검토했어요 · 고칠 곳 4개를 찾았어요','ok','첫 항목부터 보기',()=>{clearNotice();aiOpen(1)},5000);render()},LOAD_MS)}
const LOAD_MS=6500;
function loadingFx(){const sweep=box(486,197,934,394,'ai-sweep');sweep.setAttribute('aria-hidden','true');const rows=[0,1,2,3,4].map(i=>box(42,171+59.7*i,325,51,'ai-row'));[261,347,433,519].forEach((y,i)=>{const sk=box(1510,y,341,76,'ai-skel');sk.style.animationDelay=(i*.18)+'s'});const cover=box(1508,229,346,22,'ai-status');const txt=el('span','','문항 1/5 읽는 중');cover.append(el('i','ai-dot'),txt);const track=box(1514,253,334,3,'ai-track');track.append(el('i',''));const spin=box(744,141,15,15,'ai-spin');spin.setAttribute('aria-hidden','true');let n=0;const step=()=>{rows.forEach((r,i)=>r.classList.toggle('on',i===n%5));txt.textContent=n<5?'문항 '+(n+1)+'/5 읽는 중 · 고칠 곳 '+Math.min(n,4)+'개 찾음':'정리하는 중 · 고칠 곳 4개 찾음';n++};step();clearInterval(loadTick);loadTick=setInterval(step,LOAD_MS/6)}
function aiHome(){begin(1885,1178,'edit');const prev=Q.done[1];if((prev&&prev.status!=='의도했어요')||(P.review&&P.saved)){const t=box(585,225,750,47,'value',aiTitle(1));t.style.fontSize='26px';t.style.fontWeight='700'}hot('AI 문항 검토',725,118,155,54,()=>{if(!Q.started)aiStart();else {screen='aResult';Q.tab='left';render()}});if(Q.started)hot('검토한 설문 미리보기',1575,11,63,58,aiPreview);floatMenu()}
function floatMenu(){const soon=t=>()=>{showNotice(t+' 기능은 프로토타입에서 지원하지 않아요 · 미리보기를 눌러 보세요','info',null,null,2500);render()};[['편집',203,soon('편집')],['복사',248,soon('복사')],['미리보기',293,aiPreview],['삭제',338,soon('삭제')]].forEach(([t,y,fn])=>{const b=hot('플로팅 메뉴 · 이 문항 '+t,1434,y,48,42,fn);b.classList.add('fm');b.title=t})}
const pending=()=>reviewItems.filter(it=>!Q.done[it.id]);
function aiOpen(id){if(!Q.done[id])Q.moved=true;if(Q.done[id]){Q.tab='done';Q.item=id;Q.summary=true;Q.writing=false;screen='aProcessed';render();return}Q.item=id;Q.writing=false;Q.tab='left';Q.summary=false;screen='aItem';render()}
function aiHandle(status){const it=reviewItems.find(it=>it.id===Q.item);if(!it)return;const val=status==='직접 수정함'?Q.draft.trim():status==='AI 적용함'?it.after:it.before;if(!val){say('수정한 내용을 입력해 주세요.');return}Q.done[it.id]={status,value:val};Q.writing=false;Q.tab='done';Q.doneTab=true;Q.summary=true;screen='aProcessed';render();say(it.id+'번 '+status)}
function aiTabs(tab){if(tab==='done')Q.doneTab=true;Q.tab=tab;Q.writing=false;Q.summary=true;screen=tab==='left'?'aResult':'aProcessed';render()}
const rShort={1:'앱 사용 경험',2:'사용하는 앱',3:'당근 불편',4:'번개장터 불편',5:'이용 의향'};
const aiTitle=id=>P?.review&&P.saved&&P.qs[id]?P.qs[id].t:id===1?(Q.done[1]?.value||five[1]):five[id];
// 문항 검토 · 플로팅 메뉴의 미리보기도 MVP3 미리보기 흐름(편집하기 → 문항 편집 패널 → 저장)을 그대로 따라요
function aiPreview(){Q.prev=screen;Q.looked=true;if(!P.review||!P.saved){const fix2=Q.done[2]&&Q.done[2].status!=='의도했어요';P.review=true;P.short=rShort;P.ids=[1,2,3,4,5];P.qs={1:{t:aiTitle(1),o:aiOptions(1),n:[2,5]},2:{t:five[2],o:aiOptions(2),n:[3,4]},3:{t:five[3],o:aiOptions(3),n:Array(3).fill(fix2?5:4)},4:{t:five[4],o:aiOptions(4),n:[5,5,5]},5:{t:five[5],o:aiOptions(5),n:[0,0,0]}};for(const k in P.qs)P.qs[k]=cloneQ(P.qs[k])}openPreview(Q.item||1)}
function aiOptions(id){const it=reviewItems.find(v=>v.id===id),d=Q.done[id]?.value;if(id===1)return['네, 써 봤어요','아니요'];if(id===2)return['당근','번개장터'];if(!it)return['써 볼 거예요','아직 모르겠어요','쓰지 않을 거예요'];if(id===3){const [a,b]=(d||it.before).split(' ↔ ');return[a,'보통이에요',b]}return[d||it.before,'가격 흥정이 귀찮아요','택배 거래가 불편해요']}
function panelList(){const left=pending().length,done=4-left;const tabs=box(1511,169,337,47,'tabs');tabs.append(button('남은 '+left,Q.tab==='left'?'on':'',()=>aiTabs('left')),button('처리됨 '+done,Q.tab==='done'?'on':'',()=>aiTabs('done')));
 const list=box(1508,226,345,890,'review-list');const rows=Q.tab==='left'?pending():reviewItems.filter(it=>Q.done[it.id]);if(!rows.length){const t=el('p','caption',Q.tab==='left'?'남은 검토 항목이 없어요.':'처리한 항목이 아직 없어요.');t.style.padding='18px';list.append(t);return}rows.forEach(it=>{const active=Q.item===it.id;const b=button('','review-row'+(active?' active':''),()=>aiOpen(it.id));b.setAttribute('aria-label',it.id+'번 '+it.type+' '+it.title);const h=el('div','listHead'),tags=el('div');tags.append(el('small','',it.id+'번'),el('small','',it.type));h.append(tags);if(Q.tab==='done')h.append(el('small','state',Q.done[it.id].status));else if(active)h.append(el('small','state','보는 중'));b.append(h,el('strong','',it.title));if(active){b.append(el('p','',Q.tab==='done'?Q.done[it.id].value:it.why))}list.append(b)})}
function coverText(txt,x,y,w,h,size=20){const b=box(x,y,w,h,'value',txt);b.style.fontSize=size+'px';b.style.padding='0 5px';return b}
function aiFrame(){const raw=screen==='aLoading'?'aiLoading':screen==='aResult'?'aiResult':screen==='aManual'?'aiManual':screen==='aProcessed'?'aiDone':'aiItem';begin(1885,1178,raw);if(screen==='aLoading'){loadingFx();return}floatMenu();
 hot('AI 검토 창 닫기',1816,101,40,43,()=>{screen='aHome';render()});hot('다시 검토',1756,104,67,40,()=>{Q.tab='left';Q.summary=true;screen='aResult';render()});hot('검토한 설문 미리보기',1577,11,62,59,aiPreview);
 const custom=Object.keys(Q.done).length>0||Q.summary||Q.item>1;if(custom)panelList();else {hot('남은 항목',1509,168,168,50,()=>aiTabs('left'));hot('처리됨',1677,168,168,50,()=>aiTabs('done'));const ys=screen==='aResult'?[229,497,591,684]:[229,477,570,664];reviewItems.forEach((it,j)=>hot(it.id+'번 검토 항목 '+it.title,1510,ys[j],340,j===0?235:81,()=>aiOpen(it.id)))}
 if(screen==='aResult'){if(Object.keys(Q.done).length===0){if(!custom){hot('문항으로 이동',1518,414,151,57,()=>aiOpen(1));hot('다음 검토 항목으로 건너뛰기',1669,420,101,49,()=>aiOpen(2))}}else {const first=pending()[0];if(first&&!notice){const b=add(place(button('남은 항목부터 보기','primary',()=>aiOpen(first.id)),854,1080,176,46));b.style.position='absolute'}}return}
 const it=reviewItems.find(e=>e.id===Q.item)||reviewItems[0];if(screen==='aProcessed'){const val=Q.done[Q.item];if(val){const t=coverText(it.type==='분기'?five[it.id]:(it.id===1?aiTitle(1):five[it.id]),582,219,775,61,25);t.style.fontWeight='650';const note=coverText((val.status==='AI 적용함'?'AI 제안대로 반영했어요':val.status)+'  ·  '+val.value,551,526,823,43,16);note.style.background='#F0F6FF';note.style.color='#186ccc'}return}
 if(screen==='aManual'){const input=el('textarea');input.setAttribute('aria-label',it.id+'번 직접 수정 내용');input.value=Q.draft;input.oninput=e=>{Q.draft=e.target.value};input.style.cssText='position:absolute;resize:none;border:1.6px solid #0a7cff;border-radius:8px;background:#fff;font:18px/1.5 Pretendard,Malgun Gothic,sans-serif;color:#25313e;padding:10px 13px';add(place(input,521,382,862,70));hot('직접 수정 취소',1231,455,70,48,()=>aiOpen(it.id));hot('직접 수정 완료',1302,454,80,50,()=>aiHandle('직접 수정함'));return}
 if(it.id!==1){const answers=it.id===2?['당근','번개장터']:it.id===4?[it.before,'가격 흥정이 귀찮아요']:['매우 불만','좋음'];for(let j=0;j<2;j++){const a=coverText(answers[j],558,350+j*89,512,44,18);a.style.background='#F4F5F7'}const t=coverText(five[it.id],582,216,802,57,26);t.style.fontWeight='650';const c=coverText('✦  AI 검토 · '+it.title,530,520,815,41,17);c.style.color='#0774e8';c.style.background='#f5f9ff';coverText(it.before,591,568,747,37,17);coverText(it.after,609,604,730,39,17)}
 hot('AI 제안대로 반영',530,653,164,56,()=>aiHandle('AI 적용함'));hot('직접 수정',699,653,123,55,()=>{Q.draft=Q.done[it.id]?.value||it.before;Q.writing=true;screen='aManual';render();stage.querySelector('textarea')?.focus()});hot('의도했어요',1286,650,101,64,()=>aiHandle('의도했어요'))}
function render(){const prev=document.activeElement?.getAttribute?.('aria-label');if(screen==='home'){home();emit();return}if(screen==='draft')draft();else if(screen==='graph')graph();else if(screen==='pHome')previewHome();else if(screen==='pView')preview();else if(screen==='aHome'){aiHome();if(notice)displayNotice(724,1069,436)}else{aiFrame();if(notice)displayNotice(724,1069,436)}if(prev&&document.activeElement===document.body){const node=[...stage.querySelectorAll('[aria-label]')].find(n=>n.getAttribute('aria-label')===prev);if(node&&window.matchMedia('(pointer: fine)').matches&&lastFocus==='keyboard')node.focus({preventScroll:true})}emit()}
// [UT 변경] 응답자 화면(편집하기 꺼짐)에서는 선택지 오른쪽 '→ 다음' 이동 칩과 '⑂ 분기' 라벨을 숨김 (drawCards)
// [UT 변경] Esc는 열린 창·선택만 닫음(과업 선택 화면으로 가지 않음) · Alt+1~4 과업 전환 단축키 잠금
window.addEventListener('pointerdown',()=>lastFocus='pointer');window.addEventListener('keydown',e=>{lastFocus='keyboard';if(e.key==='Escape'){e.preventDefault();if(screen==='graph'&&G.drop){G.drop=null;render()}else if(screen==='graph'&&G.pop)closeEditor();else if(screen==='graph'&&G.selected)selectNode(0);else if(screen==='graph'&&G.tip){G.tip=false;render()}else if(screen==='pView'&&P.openDest!=null){P.openDest=null;render()}else if(screen==='pView')leavePreview();else if(screen==='aManual')aiOpen(Q.item)}if(e.altKey&&['1','2','3','4'].includes(e.key))e.preventDefault()});

// [UT 변경] 상태 신호 브리지 — 부모(UT 사이트)가 과업 완료를 판정하도록 화면·플래그를 알려 줌
let RUN=+(new URLSearchParams(location.search).get('run')||0);
function snap(){return{run:RUN,scene,screen,
 g:G&&{seenGraph:!!G.seenGraph,heatOnce:!!G.heatOnce,heat:!!G.heat,heatPick:!!G.heatPick,selected:G.selected,cutOnce:!!G.cutOnce,popOnce:!!G.popOnce,pickedBad:!!G.pickedBad,closedFixed:!!G.closedFixed,missing:missing().length},
 p:P&&{opened:!!P.opened,routeSeen:!!P.routeSeen,fullSeen:!!P.fullSeen,everEdit:!!P.everEdit,editedOnce:!!P.editedOnce,saved:!!P.saved,closedAfterSave:!!P.closedAfterSave,review:!!P.review},
 q:Q&&{started:!!Q.started,moved:!!Q.moved,done:Object.keys(Q.done).length,doneTab:!!Q.doneTab,looked:!!Q.looked}}}
let lastSent='';
function emit(){if(window.parent===window)return;const s=snap(),k=JSON.stringify(s);if(k===lastSent)return;lastSent=k;window.parent.postMessage({walla:'state',state:s},'*')}
window.addEventListener('pointerdown',e=>{if(window.parent===window)return;const t=e.target.closest&&e.target.closest('button,input,textarea,[role=button],.hot');window.parent.postMessage({walla:'click',hit:!!t,label:t?(t.getAttribute('aria-label')||t.textContent||'').trim().slice(0,40):'',screen},'*')},true);
window.addEventListener('message',e=>{const d=e.data;if(d&&d.walla==='start'&&['logic','repair','preview','review'].includes(d.task)){RUN=d.run||0;lastSent='';start(d.task)}});

const initial=new URLSearchParams(location.search).get('task')||location.hash.slice(1);if(['logic','repair','preview','review'].includes(initial))start(initial);else home();
