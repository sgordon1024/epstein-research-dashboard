'use strict';
const events=[
['2007-09-24','24 September 2007','Non-prosecution agreement','Official review','Federal prosecutors in South Florida entered a non-prosecution agreement with Epstein. A later DOJ review examined how that agreement was reached.','reviewDOJ'],
['2008-06-30','30 June 2008','Florida guilty plea','Court outcome','Epstein pleaded guilty to state offenses in Florida. The later federal charges were separate from that conviction.','reviewDOJ'],
['2019-07-08','8 July 2019','Federal charges unsealed','Charges','Federal prosecutors announced trafficking and conspiracy charges against Epstein. He was never tried on these charges.','doj'],
['2020-01-10','10 January 2020','MIT publishes independent review','Official review','MIT published the findings of an investigation into Epstein’s donations and interactions with the university.','mit'],
['2020-05-01','1 May 2020','Harvard releases its review','Official review','Harvard published its investigation of Epstein’s donations, campus visits and connections with the university.','harvard'],
['2020-11-12','12 November 2020','DOJ reviews earlier investigation','Official review','DOJ’s Office of Professional Responsibility found poor judgment in handling the 2006–2008 investigation, but did not find professional misconduct by department attorneys.','reviewDOJ'],
['2021-01-25','25 January 2021','Apollo announces independent review','Official review','Apollo released the conclusions of an independent review of Leon Black’s professional relationship with Epstein.','apollo'],
['2021-12-29','29 December 2021','Maxwell convicted','Court outcome','A federal jury found Ghislaine Maxwell guilty on five counts involving the sexual exploitation of minors.','max'],
['2022-06-28','28 June 2022','Maxwell sentenced','Court outcome','Ghislaine Maxwell was sentenced to 20 years in federal prison.','max'],
['2023-05-17','17 May 2023','Financial transfer reporting','Disclosure','The Guardian reported on a financial transfer involving Noam Chomsky and Epstein, and Chomsky’s explanation of the transaction. Publication date, not transaction date.','chomskyTransfer'],
['2025-09-11','11 September 2025','Mandelson dismissed as ambassador','Public response','Peter Mandelson’s term as UK ambassador to the United States ended following renewed reporting about his association with Epstein.','bioMandelson'],
['2025-11-19','19 November 2025','Transparency Act signed','Disclosure','The Epstein Files Transparency Act was signed into law, providing the basis for further DOJ disclosures.','releaseDOJ'],
['2026-01-30','30 January 2026','DOJ expands public release','Disclosure','DOJ reported publishing nearly 3.5 million responsive pages in total. This is not the same measurement as the local OCR index.','releaseDOJ'],
['2026-03-11','11 March 2026','Richard Kahn testifies','Testimony','CBS reported that Epstein’s former accountant testified before the House Oversight Committee and denied prior awareness of the extent of the abuse. Testimony is not an independent finding.','bioKahn'],
["2026-12-10", "10 December 2026", "DOJ reports on language review", "Disclosure", "In Phang v. Blanche, DOJ said attorneys had reviewed 6,251 of 9,075 records tagged as foreign language. They identified 5,724 as covered by the law. DOJ gave no publication date.", "languageReview"],
["2026-12-16", "16 December 2026", "President vetoes H.R. 185", "Legislation", "President Trump vetoed the Epstein Files Transparency Act II, citing privacy concerns and objections to limits on executive authority.", "vetoII"],
["2026-12-17", "17 December 2026", "Transparency Act II enacted", "Legislation", "Congress overrode the veto. Public Law 119-164 gives survivors, certain state officials and members of Congress ways to challenge withholding in court. It preserves privacy protections for victims.", "actII"],
["2026-12-17", "17 December 2026", "Garcia requests records", "Disclosure", "Rep. Robert Garcia invoked the new law to seek witness interview reports, charging memos and records concerning Donald Trump. The request specified delivery to committee staff by 24 December.", "garciaRequest"],
["2026-12-17", "17 December 2026", "Survivor sues for disclosure", "Court filing", "A survivor sued in federal court in Washington, D.C., seeking a ruling that DOJ unlawfully withheld records and an order compelling disclosure. The complaint opened case 1:26-cv-04437.", "caseFiled"],
["2026-12-24", "24 December 2026", "DOJ offers on-site review", "Disclosure", "DOJ offered Garcia a reading room, excluded material it considered privileged and disputed an obligation to send unredacted copies to staff. Garcia said redactions remained.", "dojReply"],
["2026-12-29", "29 December 2026", "DOJ seeks full response time", "Court filing", "DOJ opposed a faster response in the survivor’s case, arguing for the usual 60 days to consider legal questions across several lawsuits.", "caseOpposed"],
["2026-12-31", "31 December 2026", "Judge speeds up the case", "Court order", "Judge Emmet Sullivan granted the survivor’s motion to expedite. The government must respond to the complaint by 20 January 2027. The order sets no deadline to publish records.", "caseOrdered"]
].map((r,i)=>({date:r[0],label:r[1],title:r[2],type:r[3],desc:r[4],source:r[5],precision:r[6]||'day',id:i,time:Date.parse(r[0]+'T00:00:00Z')}));
const $=id=>document.getElementById(id), ns='http://www.w3.org/2000/svg',colors={'Charges':'#a63d27','Court outcome':'#273e55','Official review':'#557063','Disclosure':'#9a702c','Public response':'#705d85','Testimony':'#6b6b63','Legislation':'#216457','Court filing':'#805536','Court order':'#37548d'};
const sv=(tag,attrs={},text)=>{const e=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,v);if(text!==undefined)e.textContent=text;return e};
const node=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e};
let visible=[],selected=events[0].id,positions={};
function filter(){const q=$('query').value.trim().toLowerCase(),c=$('category').value,p=$('period').value;return events.filter(e=>[e.title,e.desc,e.label,e.type].join(' ').toLowerCase().includes(q)&&(c==='all'||e.type===c)&&(p==='all'||(p==='dec26'&&e.date.startsWith('2026-12'))||(+e.date.slice(0,4)>=+p.split(',')[0]&&+e.date.slice(0,4)<=+p.split(',')[1])))}
function splitTitle(s){if(s.length<=27)return [s];let k=s.lastIndexOf(' ',27);if(k<12)k=s.indexOf(' ',27);return k<0?[s]:[s.slice(0,k),s.slice(k+1)]}
function draw(){const svg=$('map'),track=$('track'),w=Math.max(1550,track.clientWidth-2,182*Math.ceil(visible.length/4))*Number($('scale').value),h=320,margin=100,p=$('period').value,dec=p==='dec26',years=p==='all'?[2007,2026]:dec?[2026,2026]:p.split(',').map(Number),start=dec?Date.UTC(2026,11,8):Date.UTC(years[0],0,1),end=Date.UTC(years[1]+1,0,1),x=t=>margin+(t-start)/(end-start)*(w-margin*2),axis=157;svg.setAttribute('viewBox','0 0 '+w+' '+h);svg.style.width=w+'px';svg.replaceChildren();positions={};svg.append(sv('line',{x1:margin,x2:w-margin,y1:axis,y2:axis,class:'axis'}));let step=w/(years[1]-years[0]+1)<55?2:1;for(let y=dec?8:years[0];y<=(dec?31:years[1]);y+=dec?2:step){let xx=x(dec?Date.UTC(2026,11,y):Date.UTC(y,0,1));svg.append(sv('line',{x1:xx,x2:xx,y1:axis-6,y2:axis+6,class:'tick'}),sv('text',{x:xx,y:axis+24,'text-anchor':'middle',class:'year-label'},dec?y+' Dec':y))}
// Keep the date marker on the time axis. Fit the labels into four rows,
// reserving space on both ends for closely spaced filings in December.
const ly=[16,83,207,270], centers=[];
for (let lane=0; lane<ly.length; lane++) {
  const ids=visible.map((_,i)=>i).filter(i=>i%ly.length===lane);
  let right=w-90;
  for (let j=ids.length-1; j>=0; j--) {
    const i=ids[j];
    centers[i]=Math.min(x(visible[i].time),right);
    right=centers[i]-182;
  }
  let left=90;
  for (const i of ids) {
    centers[i]=Math.max(left,centers[i]);
    left=centers[i]+182;
  }
}
visible.forEach((e,i)=>{
  const xx=x(e.time),cx=centers[i],lane=i%ly.length;
  let yy=ly[lane],y2=lane<2?yy+48:yy;positions[e.id]=cx;svg.append(sv('line',{x1:xx,y1:axis,x2:cx,y2,stroke:colors[e.type],class:'stem'}),sv('circle',{cx:xx,cy:axis,r:e.id===selected?6:4,fill:colors[e.type],stroke:'#fff','stroke-width':1}));const g=sv('g',{class:'event-node'+(e.id===selected?' active':''),'data-event':e.id,tabindex:'0',role:'button','aria-label':e.label+' '+e.title,'aria-pressed':String(e.id===selected)});g.append(sv('rect',{x:cx-85,y:yy,width:170,height:48,rx:2}));g.append(sv('text',{x:cx-76,y:yy+14,class:'date-label'},e.label));splitTitle(e.title).slice(0,2).forEach((s,j)=>g.append(sv('text',{x:cx-76,y:yy+29+j*13},s)));g.addEventListener('click',()=>choose(e.id,'chart'));g.addEventListener('keydown',v=>{if(v.key==='Enter'||v.key===' '){v.preventDefault();choose(e.id,'chart')}});svg.append(g)});}
function choose(id,via){
 const y=window.scrollY;selected=id;render(false);
 if(via==='chart'||via==='list'){
  const selector=(via==='chart'?'#map ':'#event-list ')+'[data-event="'+id+'"]';
  if(window.showRecordDetail)showRecordDetail($('event-detail'),'Timeline event',()=>document.querySelector(selector),y);
  else $('event-detail').scrollIntoView({block:'nearest'});
 }else if(positions[id]!==undefined){
  $('track').scrollTo({left:positions[id]-$('track').clientWidth/2,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
 }
}
function render(refresh=true){if(refresh)visible=filter();if(!visible.some(e=>e.id===selected))selected=visible[0]?.id;const e=visible.find(e=>e.id===selected),i=visible.indexOf(e);$('count').textContent=visible.length+' of '+events.length+' events';draw();const detail=$('event-detail');detail.replaceChildren();if(e){const link=node('a','', 'Read source and context');link.href='sources.html#source-'+e.source;detail.append(node('div','kicker',e.label+' / '+e.type),node('h3','',e.title),node('p','event-detail-text',e.desc),link)}else detail.append(node('h3','','No matching events'));$('position').textContent=e?(i+1)+' of '+visible.length:'0 events';$('prev').disabled=i<=0;$('next').disabled=i<0||i===visible.length-1;$('event-list').replaceChildren(...visible.map(v=>{const b=node('button','timeline-row');b.type='button';b.dataset.event=v.id;b.setAttribute('aria-pressed',String(v.id===selected));b.append(node('span','',v.label),node('strong','',v.title),node('span','small',v.type));b.onclick=()=>choose(v.id,'list');return b}));}
for(const id of ['query','category','period'])$(id).addEventListener(id==='query'?'input':'change',()=>{render();$('track').scrollLeft=0});$('reset').onclick=()=>{$('query').value='';$('category').value='all';$('period').value='all';$('scale').value='1';selected=events[0].id;render();$('track').scrollLeft=0};$('scale').oninput=()=>{draw();if(positions[selected]!==undefined)$('track').scrollLeft=positions[selected]-$('track').clientWidth/2};$('back').onclick=()=>$('track').scrollBy({left:-300,behavior:'smooth'});$('forward').onclick=()=>$('track').scrollBy({left:300,behavior:'smooth'});$('prev').onclick=()=>{let i=visible.findIndex(e=>e.id===selected);if(i>0)choose(visible[i-1].id,true)};$('next').onclick=()=>{let i=visible.findIndex(e=>e.id===selected);if(i<visible.length-1)choose(visible[i+1].id,true)};document.addEventListener('keydown',e=>{if($('chronology').hidden||e.defaultPrevented||e.target.closest?.('dialog')||/INPUT|SELECT|TEXTAREA|BUTTON/.test(e.target.tagName)||e.target=== $('track'))return;if(e.key==='ArrowLeft')$('prev').click();if(e.key==='ArrowRight')$('next').click()});for(const [name,color] of Object.entries(colors)){const label=node('span'),dot=node('i','dot');dot.style.background=color;label.append(dot,document.createTextNode(name));$('legend').append(label)}window.addEventListener('resize',draw);
if(new URLSearchParams(location.search).get('period')==='dec26'){
 $('period').value='dec26';
 selected=events[events.length-1].id;
}
render();
if($('period').value==='dec26') $('track').scrollLeft=positions[selected]-$('track').clientWidth/2;
