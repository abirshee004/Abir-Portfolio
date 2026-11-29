document.addEventListener('DOMContentLoaded',()=>{
  const tabs=[...document.querySelectorAll('.focus-tab')];
  const panels=[...document.querySelectorAll('.focus-panel')];
  tabs.forEach(tab=>tab.addEventListener('click',()=>{
    const key=tab.dataset.focus;
    tabs.forEach(item=>{const active=item===tab;item.classList.toggle('active',active);item.setAttribute('aria-pressed',String(active))});
    panels.forEach(panel=>{
      const active=panel.dataset.focusPanel===key;
      panel.hidden=!active;
      if(active){panel.classList.remove('replay');requestAnimationFrame(()=>panel.classList.add('replay'))}
    });
  }));
  const visual=document.querySelector('.hero-visual');
  const canMove=window.matchMedia('(pointer:fine)').matches&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(visual&&canMove){
    visual.addEventListener('pointermove',event=>{
      const box=visual.getBoundingClientRect();
      const x=(event.clientX-box.left)/box.width-.5;
      const y=(event.clientY-box.top)/box.height-.5;
      visual.style.setProperty('--hero-x',`${x*12}px`);
      visual.style.setProperty('--hero-y',`${y*12}px`);
    });
    visual.addEventListener('pointerleave',()=>{visual.style.setProperty('--hero-x','0px');visual.style.setProperty('--hero-y','0px')});
  }
  document.querySelectorAll('.focus-panel').forEach(panel=>panel.addEventListener('pointermove',event=>{
    const box=panel.getBoundingClientRect();
    panel.style.setProperty('--focus-x',`${event.clientX-box.left}px`);
    panel.style.setProperty('--focus-y',`${event.clientY-box.top}px`);
  }));
});
