'use strict';
(() => {
  const toggle = document.getElementById('site-menu');
  const sidebar = document.getElementById('site-sidebar');
  const narrow = matchMedia('(max-width: 780px)');
  let desktopOpen = true, mobileOpen = false;
  try { desktopOpen = localStorage.getItem('public-record-menu') !== 'closed'; } catch {}
  function apply() {
    const open = narrow.matches ? mobileOpen : desktopOpen;
    if (!open && sidebar.contains(document.activeElement)) toggle.focus();
    sidebar.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
    document.body.classList.toggle('menu-closed', !open);
  }
  function setOpen(open) {
    if (narrow.matches) mobileOpen = open;
    else {
      desktopOpen = open;
      try { localStorage.setItem('public-record-menu', open ? 'open' : 'closed'); } catch {}
    }
    apply();
    if (!narrow.matches) window.dispatchEvent(new Event('resize'));
  }
  toggle.hidden = false;
  toggle.addEventListener('click', () => setOpen(sidebar.hidden));
  sidebar.addEventListener('click', event => {
    const link = event.target.closest('a');
    if (link && narrow.matches && !event.metaKey && !event.ctrlKey && !event.shiftKey) setOpen(false);
  });
  document.addEventListener('click', event => {
    if(narrow.matches && mobileOpen && !sidebar.contains(event.target) && !toggle.contains(event.target)) setOpen(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && narrow.matches && !sidebar.hidden) setOpen(false);
  });
  narrow.addEventListener('change', () => { mobileOpen = false; apply(); });
  function markSection() {
    const links = [...sidebar.querySelectorAll('a')].filter(link => link.pathname === location.pathname);
    const active = links.find(link => link.hash && link.hash === location.hash) || links.find(link => !link.hash) || links[0];
    for (const link of links) {
      if (link === active) link.setAttribute('aria-current', link.hash === location.hash && link.hash ? 'location' : 'page');
      else link.removeAttribute('aria-current');
    }
  }
  window.addEventListener('hashchange', markSection);
  apply();
  markSection();
})();

(() => {
  const dialog=document.createElement('dialog');
  dialog.className='record-dialog';
  if(typeof dialog.showModal !== 'function')return;
  dialog.setAttribute('aria-labelledby','record-dialog-label');
  const bar=document.createElement('div'),title=document.createElement('strong'),close=document.createElement('button'),body=document.createElement('div');
  bar.className='record-dialog-bar';
  title.id='record-dialog-label';
  close.type='button';
  close.textContent='Close';
  close.autofocus=true;
  body.className='record-dialog-body';
  bar.append(title,close);
  dialog.append(bar,body);
  document.body.append(dialog);
  let anchor,panel,returnTo,originScroll;
  function restore(restoreFocus=true){
    if(!panel)return;
    anchor.replaceWith(panel);
    const trigger=returnTo?.();
    panel=anchor=returnTo=null;
    if(restoreFocus){
      trigger?.focus({preventScroll:true});
      window.scrollTo({top:originScroll,behavior:'instant'});
    }
  }
  function dismiss(restoreFocus=true){
    if(!dialog.open)return;
    dialog.close();
    restore(restoreFocus);
  }
  close.addEventListener('click',()=>dismiss());
  dialog.addEventListener('close',()=>{if(!dialog.open)restore()});
  dialog.addEventListener('cancel',e=>{e.preventDefault();dismiss()});
  dialog.addEventListener('click',e=>{
    if(e.target!==dialog)return;
    const r=dialog.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dismiss();
  });
  window.showRecordDetail=(content,label,getTrigger,y=window.scrollY)=>{
    if(dialog.open)dismiss(false);
    anchor=document.createElement('div');
    anchor.setAttribute('aria-hidden','true');
    const style=getComputedStyle(content);
    anchor.style.height=content.getBoundingClientRect().height+'px';
    anchor.style.marginBlockStart=style.marginBlockStart;
    anchor.style.marginBlockEnd=style.marginBlockEnd;
    content.before(anchor);
    panel=content;
    returnTo=getTrigger;
    originScroll=y;
    title.textContent=label;
    body.append(content);
    dialog.showModal();
    dialog.scrollTop=0;
    close.focus({preventScroll:true});
    window.scrollTo({top:y,behavior:'instant'});
  };
  window.closeRecordDetail=dismiss;
})();
