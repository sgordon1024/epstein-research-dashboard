'use strict';
(() => {
  const {records,edges,checks} = window.connectionRecords;
  const get = id => document.getElementById(id);
  const topics = {
    money:['Money','#17675c'], bank:['Banking','#315e96'], flights:['Flights','#8252a0'],
    ranch:['Zorro Ranch','#a63d27'], case:['Prosecution','#805b21'], access:['Disclosure','#4f6737']
  };
  const labels = {record:'Documented',analysis:'Analysis',unverified:'Unverified'};
  const keys = Object.keys(topics), byId = new Map(records.map(r=>[r.id,r]));
  const shortDate = new Intl.DateTimeFormat('en-GB',{timeZone:'UTC',day:'numeric',month:'short',year:'numeric'});
  const dollars = new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'});
  const money = cents=>dollars.format(cents/100);
  const mobile = matchMedia('(max-width:960px)');
  const list=get('stream-list'), panel=get('record'), sheet=get('phone-reader');
  const search=get('find-record'), year=get('which-year'), status=get('which-status');
  const el=(tag,cls,text)=>{
    const node=document.createElement(tag);
    if(cls)node.className=cls;
    if(text!==undefined)node.textContent=text;
    return node;
  };
  function button(cls,text,handler) {
    const node=el('button',cls,text);
    node.type='button';
    node.addEventListener('click', handler);
    return node;
  }
  function icon(d,size=17){
    const ns='http://www.w3.org/2000/svg', svg=document.createElementNS(ns,'svg');
    svg.setAttribute('width',size); svg.setAttribute('height',size);
    svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');
    svg.setAttribute('fill','none');svg.setAttribute('stroke','currentColor');svg.setAttribute('stroke-width','1.7');
    const p=document.createElementNS(ns,'path'); p.setAttribute('d',d);svg.append(p);
    return svg;
  }
  function date(r){
    const t=el('time','',shortDate.format(new Date(r.date)));
    t.dateTime=r.date;
    return t;
  }
  function tag(r){
    const node=el('span', r.status==='unverified'?'flag':'');
    if(r.status==='unverified')node.append(el('i','open-mark'));
    node.append(labels[r.status]);return node;
  }
  function color(node,r){node.style.setProperty('--c',topics[r.topic][1])}
  function external(label,href){
    const a=el('a','',label+' ↗');
    a.href=href;a.target='_blank';a.rel='noreferrer noopener';return a;
  }
  const sort=(a,b)=>b.date.localeCompare(a.date)||a.id.localeCompare(b.id);
  for(const r of records){
    r.links=edges.filter(e=>e.a===r.id||e.b===r.id).map(e=>({to:byId.get(e.a===r.id?e.b:e.a),why:e.why})).sort((a,b)=>sort(a.to,b.to));
    r.searchText=[topics[r.topic][0],r.title,r.body,r.date,shortDate.format(new Date(r.date)),r.limit,labels[r.status],...r.sources.map(s=>s[0])].join(' ').toLowerCase();
  }
  let topic='', active='', trace='', ascending=false, visible=[], mode='', lastTrigger;
  const historyStack=[];
  for(const t of ['',...keys]){
    const b=button('topic', t?topics[t][0]:'All topics',()=>{
      topic=t;trace='';active='';render();save(false);
    });
    b.dataset.topic=t;
    if(t){b.style.setProperty('--c',topics[t][1]);b.prepend(el('i','pip'))}
    get('topics').append(b);
  }
  for(const y of [...new Set(records.map(r=>r.date.slice(0,4)))].sort().reverse()) year.add(new Option(y,y));
  const searchable = s=>s.toLowerCase().replace(/[$,]/g,'').trim();
  function filtered(which=status.value){
    const words=searchable(search.value).split(/\s+/);
    const focus=byId.get(trace);
    return records.filter(r=>focus ? r.id===trace||focus.links.some(l=>l.to===r)
      : (!topic||r.topic===topic)&&(!which||r.status===which)
        && r.date.startsWith(year.value)&&words.every(w=>searchable(r.searchText).includes(w)))
      .sort((a,b)=>ascending?sort(b,a):sort(a,b));
  }
  function clear(){
    topic='';trace='';search.value='';year.value='';status.value='';
  }
  function save(push){
    const url=new URL(location.href);
    url.search='';url.hash='';
    for(const [name,value] of Object.entries({topic,year:year.value,status:status.value,q:search.value.trim(),order:ascending?'oldest':'',trace,event:active})){
      if(value)url.searchParams.set(name,value);
    }
    if(url.href!==location.href)history[push?'pushState':'replaceState']({},'',url);
  }
  function rowFor(id){return list.querySelector('[data-id="'+id+'"]')}
  function reveal(id){
    const node=rowFor(id);
    if(!node)return;
    const r=node.getBoundingClientRect();
    if(r.top<70||r.bottom>innerHeight)node.scrollIntoView({block:'center',behavior:'instant'});
  }
  function select(id,fromLink=false,remember=true){
    if(!byId.has(id))return;
    if(sheet.open&&remember&&active!==id) historyStack.push(active);
    if(!visible.some(r=>r.id===id))clear();
    active=id;
    render();
    save(true);
    if(mobile.matches)openPhone();
    else {
      reveal(id);
      if(fromLink)panel.querySelector('h2').focus({preventScroll:true});
      else rowFor(id)?.focus({preventScroll:true});
    }
  }
  function openPhone(){
    if(!active)return;
    if(!sheet.open){
      lastTrigger=active;
      get('phone-content').append(panel);
      sheet.showModal();
    }
    get('return-event').textContent=historyStack.length?'← Previous record':'← Timeline';
    sheet.scrollTop=0;
    panel.querySelector('h2')?.focus({preventScroll:true});
  }
  function closePhone(focus=true){
    if(sheet.open)sheet.close();
    historyStack.length=0;
    get('desktop-reader').append(panel);
    if(focus&&active){
      reveal(active);
      (rowFor(active)||rowFor(lastTrigger))?.focus({preventScroll:true});
    }
  }
  get('return-event').onclick=()=>{
    if(historyStack.length)select(historyStack.pop(),true,false);
    else closePhone();
  };
  get('phone-exit').onclick=()=>closePhone();
  sheet.addEventListener('cancel',e=>{e.preventDefault();closePhone()});
  sheet.addEventListener('click',e=>{if(e.target===sheet&&e.clientY<sheet.getBoundingClientRect().top)closePhone()});
  mobile.addEventListener('change',()=>{if(!mobile.matches&&sheet.open)closePhone(false);drawLines()});

  function row(r){
    const b=button('entry '+r.status,'',()=>select(r.id));
    b.setAttribute('aria-pressed',String(r.id===active));
    b.setAttribute('aria-haspopup',mobile.matches?'dialog':'false');
    b.dataset.id=r.id;color(b,r);
    const station=el('span','station');
    station.setAttribute('aria-hidden','true');
    const x=topic?50:(keys.indexOf(r.topic)+.5)*100/keys.length;
    station.style.setProperty('--x',x+'%');
    station.append(el('i'));
    const copy=el('span','entry-copy'), meta=el('span','meta');
    meta.append(date(r),el('span','topic-name',topics[r.topic][0]));
    if(r.status!=='record')meta.append(tag(r));
    copy.append(meta,el('strong','entry-name',r.title));
    const count=el('span','entry-count');
    count.title=r.links.length+' linked events';
    count.setAttribute('aria-label',count.title);
    count.append(icon('M5 4a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0 M5 20a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0 M15 7a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0 M7.5 6.5v11 M7.5 16c0-5 10 0 10-6.5'),String(r.links.length));
    b.append(station,copy,count);return b;
  }
  // The topic rails are an index. Only the selected record's explicit edges are drawn.
  function drawLines(){
    const svg=get('lines');
    if(!svg||!visible.length||mode!=='connections'||!list.clientWidth)return;
    const ns='http://www.w3.org/2000/svg';
    const base=list.getBoundingClientRect(), w=list.querySelector('.station').offsetWidth;
    const point=id=>{
      const box=rowFor(id)?.querySelector('.station i').getBoundingClientRect();
      return box&&{x:box.x-base.x+box.width/2,y:box.y-base.y+box.height/2};
    };
    const nodes=new Map(visible.map(r=>[r.id,point(r.id)]));
    const path=(d,c,width,opacity,dash=false)=>{
      const p=document.createElementNS(ns,'path');p.setAttribute('d',d);
      p.setAttribute('fill','none');p.setAttribute('stroke',c);
      p.setAttribute('stroke-width',width);p.setAttribute('opacity',opacity);
      if(dash)p.setAttribute('stroke-dasharray','4 4');
      svg.append(p);
    };
    svg.replaceChildren();
    const lanes=topic?[topic]:keys;
    lanes.forEach((t,i)=>{
      const x=(i+.5)*w/lanes.length;
      const rows=visible.filter(r=>r.topic===t);
      if(!rows.length)return;
      const a=nodes.get(rows[0].id).y,b=nodes.get(rows.at(-1).id).y;
      path('M'+x+' '+Math.max(0,a-38)+' V'+Math.min(base.height,b+38),topics[t][1],1.5,.23);
    });
    const root=byId.get(trace||active);
    if(!root||!nodes.has(root.id))return;
    const a=nodes.get(root.id);
    for(const {to} of root.links){
      const b=nodes.get(to.id);
      if(!b)continue;
      const dir=Math.sign(b.y-a.y), len=Math.min(42,Math.abs(b.y-a.y)/3);
      const cx=topic?5:(a.x===b.x ? a.x+(a.x>w/2?-1:1)*w/(keys.length*2) : (a.x+b.x)/2);
      const d='M'+a.x+' '+a.y+' C'+a.x+' '+(a.y+dir*len/2)+' '+cx+' '+(a.y+dir*len/2)+' '+cx+' '+(a.y+dir*len)+' V'+(b.y-dir*len)+' C'+cx+' '+(b.y-dir*len/2)+' '+b.x+' '+(b.y-dir*len/2)+' '+b.x+' '+b.y;
      path(d,topics[root.topic][1],2,0.77,[root.status,to.status].includes('unverified'));
    }
  }
  new ResizeObserver(drawLines).observe(list);

  function reconciliation(){
    const div=el('div','calc');
    const sum=items=>items.reduce((s,r)=>s+r[2],0);
    const kept=checks.filter(r=>r[0]!==1370);
    for(const [label,value] of [['Figure 31 · 16 checks',money(sum(checks))],['Vendor check 1370','− '+money(sum(checks)-sum(kept))],['Revised · 15 checks',money(sum(kept))]]){
      const line=el('div');line.append(el('span','',label),el('span','',value));div.append(line);
    }
    const d=el('details'),table=el('table');
    d.append(el('summary','','Compare all 16 checks'));
    const tr=table.createTHead().insertRow();
    for(const h of ['Date (US)','Check','Amount'])tr.append(el('th','',h));
    const body=table.createTBody();
    for(const [n,when,cents] of checks){
      const r=body.insertRow();
      if(n===1370)r.className='excluded';
      r.append(el('td','',when),el('td','',n+(n===1370?' *':'')),el('td','',money(cents)));
    }
    d.append(table,el('p','reason','* Excluded. Dates follow the expert table. The first 14 retained entries match the August register. Check 1134 came later.'));
    div.append(d);return div;
  }
  function related({to,why}){
    const b=button('relationship','',()=>select(to.id,true));
    color(b,to);
    const wrap=el('span'), m=el('span','rel-meta');
    m.append(el('i','pip'),date(to));
    if(to.status!=='record')m.append(tag(to));
    m.append(el('b','','→'));
    wrap.append(m,el('strong','rel-title',to.title),el('span','reason',why));
    b.append(wrap);return b;
  }
  async function copyLink(b,id){
    const url=new URL(location.href);url.search='';url.hash='';url.searchParams.set('event',id);
    try{
      await navigator.clipboard.writeText(url.href);
      b.lastChild.textContent='Link copied';
      setTimeout(()=>b.lastChild.textContent='Copy link',1800);
    }catch{
      const field=el('input');field.readOnly=true;field.value=url.href;field.style.width='55%';
      field.setAttribute('aria-label','Link to this event');
      b.replaceWith(field);field.focus();field.select();
      field.onblur=()=>field.replaceWith(b);
    }
  }
  function reader(r){
    panel.replaceChildren();get('desktop-reader').scrollTop=0;
    if(!r)return;
    color(panel,r);
    const top=el('div','info-head'),topicLabel=el('span','topic-key',topics[r.topic][0]);
    topicLabel.prepend(el('i','pip'));
    const copy=button('copy-event','Copy link',()=>copyLink(copy,r.id));
    copy.setAttribute('aria-live','polite');
    copy.prepend(icon('M10 13a4.5 4.5 0 0 0 6.4 0l4-4a4.5 4.5 0 0 0-6.4-6.4l-2 2M14 11a4.5 4.5 0 0 0-6.4 0l-4 4A4.5 4.5 0 0 0 10 21.4l2-2'));
    top.append(topicLabel,copy);
    const body=el('div','event-text'), meta=el('div','event-date'),h=el('h2','',r.title);
    h.tabIndex=-1;
    meta.append(date(r),tag(r));
    body.append(meta,h,el('p','',r.body));
    if(r.id==='cash-review')body.append(reconciliation());
    const limit=el('p','limit'+(r.status==='unverified'?' unknown':''),r.limit);
    if(r.status==='unverified')limit.prepend(el('strong','','What would settle it? '));
    body.append(limit,el('h3','sources-label','Sources'));
    const refs=el('div','evidence-links');
    for(const s of r.sources)refs.append(external(...s));
    body.append(refs);
    if(r.highlight){
      const a=el('a','story-link','Read the highlight →');a.href='highlights.html#'+r.highlight;body.append(a);
    }
    const links=el('div','links-head');
    const focus=button('trace',trace===r.id?'Show all events':'Show linked only',()=>{
      const undo=trace===r.id;clear();trace=undo?'':r.id;
      closePhone(false);render();save(true);reveal(r.id);rowFor(r.id)?.focus({preventScroll:true});
    });
    links.append(el('h3','',r.links.length+' linked event'+(r.links.length===1?'':'s')),focus);
    const nav=el('div','event-nav');
    const i=visible.indexOf(r);
    const prev=button('','← Previous',()=>select(visible[i-1].id,true)),next=button('','Next →',()=>select(visible[i+1].id,true));
    prev.disabled=i===0;next.disabled=i===visible.length-1;
    nav.append(prev,el('span','',(i+1)+' / '+visible.length),next);
    panel.append(top,body,links,...r.links.map(related),nav);
  }
  function render(){
    visible=filtered();
    if(!visible.some(r=>r.id===active))active=visible[0]?.id||'';
    for(const b of get('topics').children)b.setAttribute('aria-pressed',String(b.dataset.topic===topic));
    const n=visible.length;
    get('result-size').textContent=n+' of '+records.length+' events';
    const open=get('show-open');
    const num=filtered('unverified').length;
    open.lastElementChild.textContent=trace?'Show all events':status.value==='unverified'?'Show all evidence':'Unverified · '+num;
    open.setAttribute('aria-pressed',String(status.value==='unverified'));
    open.querySelector('i').hidden=!!trace;
    get('sort-dates').replaceChildren(icon(ascending?'M8 20V4M3 9l5-5 5 5M14 12h5M14 16h7M14 20h9':'M8 4v16m-5-5 5 5 5-5M14 4h9M14 8h7M14 12h5'),ascending?'Oldest':'Newest');
    get('sort-dates').setAttribute('aria-label',ascending?'Oldest first. Show newest first':'Newest first. Show oldest first');
    list.classList.toggle('single',!!topic);
    const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
    svg.id='lines';svg.setAttribute('aria-hidden','true');
    list.replaceChildren(svg,...visible.map(row));
    get('desktop-reader').hidden=!n;
    if(!n)list.append(el('p','no-hits','No matching events. Try another search or reset the filters.'),button('try-again','Reset filters',reset));
    get('trace-note')?.remove();
    if(trace){
      const note=el('div','trace-note');note.id='trace-note';
      note.append(el('strong','','Linked to '),byId.get(trace).title);
      list.before(note);
    }
    reader(byId.get(active));drawLines();
  }
  function refresh(){trace='';active='';render();save(false)}
  function reset(){clear();ascending=false;refresh()}
  search.oninput=refresh;
  year.onchange=status.onchange=refresh;
  get('clear-search').onclick=reset;
  get('sort-dates').onclick=()=>{ascending=!ascending;active=trace;render();save(false)};
  get('show-open').onclick=()=>{status.value=trace||status.value==='unverified'?'':'unverified';refresh()};
  function restore(){
    const params=new URL(location.href).searchParams;
    mode=['#chronology','#trump-fbi-claim'].includes(location.hash)?location.hash.slice(1):params.get('period')==='dec26'?'chronology':'connections';
    const other=mode!=='connections';
    for(const id of ['connections','chronology','trump-fbi-claim']){
      get(id==='connections'?'links-view':id).hidden=id!==mode;
      const a=get('mode-'+id);
      if(id===mode)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');
    }
    const intro=get('mode-intro');
    intro.textContent=mode==='chronology'?'Explore case milestones, court decisions and public disclosures.':mode==='trump-fbi-claim'?'Compare the original case referral with later accounts of a phone call.':'Select an event to follow its connections. Dashed circles mark unverified links.';
    if(other){
      closePhone(false);
      if(mode==='chronology')window.dispatchEvent(new Event('resize'));
      return;
    }
    clear();
    topic=keys.includes(params.get('topic'))?params.get('topic'):'';
    status.value=params.get('status')||'';year.value=params.get('year')||'';
    if(year.selectedIndex<0)year.value='';
    if(status.selectedIndex<0)status.value='';
    search.value=params.get('q')||'';
    ascending=params.get('order')==='oldest';
    trace=byId.has(params.get('trace'))?params.get('trace'):'';
    if(trace){const id=trace;clear();trace=id}
    active=byId.has(params.get('event'))?params.get('event'):'';
    const explicit=active;
    render();
    if(explicit&&active===explicit){
      if(mobile.matches&&!trace)openPhone();
      else {closePhone(false);requestAnimationFrame(()=>{if(visible[0]?.id!==active)reveal(active)})}
    }else closePhone(false);
  }
  document.querySelectorAll('.modes a').forEach(a=>a.addEventListener('click',e=>{
    if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
    e.preventDefault();
    if(a.href!==location.href)history.pushState({},'',a.href);
    window.dispatchEvent(new Event('hashchange'));
    window.scrollTo({top:0,behavior:'instant'});
  }));
  window.addEventListener('popstate',()=>{historyStack.length=0;restore()});
  window.addEventListener('hashchange',restore);
  restore();
})();
