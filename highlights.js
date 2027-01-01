'use strict';
(() => {
  const stories = [...document.querySelectorAll('.story')];
  const buttons = [...document.querySelectorAll('.filters button')];
  const expand = document.querySelector('#expand');
  const visible = () => stories.filter(story => !story.hidden);
  function syncExpand(){
    const allOpen = visible().every(story => story.open);
    expand.textContent = allOpen ? 'Collapse all' : 'Expand all';
  }
  function filter(kind){
    buttons.forEach(b => b.setAttribute('aria-pressed',String(b.dataset.filter===kind)));
    stories.forEach(story => { story.hidden = kind !== 'all' && story.dataset.kind !== kind; });
    syncExpand();
  }
  function restore(){
    const url = new URL(location.href);
    const target = stories.find(s => '#'+s.id === url.hash);
    const kind = url.searchParams.get('show');
    filter(['lead','finding'].includes(kind) && (!target || target.dataset.kind===kind) ? kind : 'all');
    if (target) {
      target.open = true;
      requestAnimationFrame(()=>target.scrollIntoView({block:'start',behavior:'instant'}));
    }
  }
  buttons.forEach(b => b.addEventListener('click',()=>{
    const kind=b.dataset.filter, url=new URL(location.href);
    url.hash='';
    if(kind==='all')url.searchParams.delete('show');
    else url.searchParams.set('show',kind);
    history.replaceState(null,'',url);
    filter(kind);
  }));
  expand.addEventListener('click',()=>{
    const items=visible(), next=!items.every(s=>s.open);
    items.forEach(s=>{s.open=next});
    syncExpand();
  });
  for(const story of stories){
    story.addEventListener('toggle',syncExpand);
    const button = document.createElement('button');
    button.type='button';
    button.className='plain';
    button.textContent='Copy link';
    button.setAttribute('aria-live','polite');
    button.addEventListener('click',async ()=>{
      const url = new URL(location.href);
      url.search='';
      url.hash=story.id;
      try{
        await navigator.clipboard.writeText(url.href);
        button.textContent='Link copied';
        window.setTimeout(()=>button.textContent='Copy link',2200);
      }catch{
        const field=document.createElement('input');
        field.type='text';field.readOnly=true;field.value=url.href;
        field.setAttribute('aria-label','Link to this highlight');
        button.replaceWith(field);field.focus();field.select();
        field.addEventListener('blur',()=>field.replaceWith(button),{once:true});
      }
    });
    story.querySelector('.source-links').append(button);
  }
  document.querySelector('.digest-tools').hidden=false;
  window.addEventListener('hashchange',restore);
  restore();
})();
