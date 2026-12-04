(function(){
  const content=window.BIDWELL_CONTENT;
  if(!content)return;
  const tabs=document.getElementById('capability-tabs');
  const panel=document.getElementById('capability-panel');
  const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const graphic=(motif,name)=>`<div class="capability-art motif-${esc(motif)}" role="img" aria-label="Abstract illustration for ${esc(name)}"><span class="motif-shape shape-a"></span><span class="motif-shape shape-b"></span><span class="motif-shape shape-c"></span><span class="motif-caption">${esc(name)} / Connected capability</span></div>`;
  function renderCapability(id,focus=false){
    const item=content.capabilities.find(c=>c.id===id)||content.capabilities[0];
    tabs.innerHTML=content.capabilities.map((c,i)=>`<button class="capability-tab ${c.id===item.id?'active':''}" id="tab-${c.id}" type="button" role="tab" aria-selected="${c.id===item.id}" aria-controls="capability-panel" tabindex="${c.id===item.id?'0':'-1'}" data-capability="${c.id}"><span>${c.symbol}</span>${esc(c.name)}<b aria-hidden="true">↗</b></button>`).join('');
    panel.setAttribute('aria-labelledby',`tab-${item.id}`);
    panel.innerHTML=`<div class="cap-copy"><p class="eyebrow">${esc(item.category)}</p><h3>${esc(item.headline)}</h3><p class="cap-description">${esc(item.description)}</p><h4>What it brings together</h4><ul class="feature-list">${item.features.map(f=>`<li>${esc(f)}</li>`).join('')}</ul><div class="outcome"><span>Business outcome</span><p>${esc(item.outcome)}</p></div></div>${graphic(item.motif,item.name)}`;
    if(focus)tabs.querySelector('.active')?.focus();
  }
  renderCapability(content.capabilities[0].id);
  tabs.addEventListener('click',e=>{const b=e.target.closest('[data-capability]');if(b)renderCapability(b.dataset.capability)});
  tabs.addEventListener('keydown',e=>{if(!['ArrowRight','ArrowLeft','Home','End'].includes(e.key))return;e.preventDefault();let i=content.capabilities.findIndex(c=>c.id===document.activeElement.dataset.capability);if(e.key==='ArrowRight')i=(i+1)%content.capabilities.length;if(e.key==='ArrowLeft')i=(i-1+content.capabilities.length)%content.capabilities.length;if(e.key==='Home')i=0;if(e.key==='End')i=content.capabilities.length-1;renderCapability(content.capabilities[i].id,true)});
  document.getElementById('timeline').innerHTML=content.implementation.map(s=>`<article class="timeline-step"><span>${esc(s.number)}</span><h3>${esc(s.title)}</h3><p>${esc(s.description)}</p></article>`).join('');
  document.getElementById('year').textContent=new Date().getFullYear();
  const toggle=document.querySelector('.menu-toggle'),nav=document.getElementById('primary-nav');
  toggle.addEventListener('click',()=>{const expanded=toggle.getAttribute('aria-expanded')==='true';toggle.setAttribute('aria-expanded',String(!expanded));nav.classList.toggle('open',!expanded)});
  nav.addEventListener('click',e=>{if(e.target.closest('a')){toggle.setAttribute('aria-expanded','false');nav.classList.remove('open')}});
  const form=document.getElementById('inquiry-form'),status=document.getElementById('form-status');
  form.addEventListener('submit',e=>{e.preventDefault();status.textContent='';form.querySelectorAll('[aria-invalid="true"]').forEach(el=>el.removeAttribute('aria-invalid'));
    let firstInvalid=null;
    for(const field of form.querySelectorAll('[required]')){if(!field.value.trim()||(field.type==='email'&&!field.validity.valid)){field.setAttribute('aria-invalid','true');firstInvalid ||= field}}
    if(firstInvalid){status.textContent='Please enter your name, company and a valid work email.';firstInvalid.focus();return}
    status.textContent='Your details passed the prototype check, but this form is not connected to an inbox. Nothing was sent or saved.';
  });
})();
