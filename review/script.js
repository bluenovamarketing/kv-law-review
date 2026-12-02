const dialog=document.querySelector('[data-preview-dialog]');
const openButton=document.querySelector('[data-preview-open]');
const closeButton=document.querySelector('[data-preview-close]');
const pageSelect=document.querySelector('[data-preview-page]');
const previewFrame=document.querySelector('[data-preview-frame]');
const frameShell=document.querySelector('[data-preview-frame-shell]');
const newTabLink=document.querySelector('[data-preview-new-tab]');
const sizeLabel=document.querySelector('[data-preview-size]');
const deviceButtons=[...document.querySelectorAll('[data-preview-device]')];
const pageCards=[...document.querySelectorAll('.mockup-card')];
const deviceSizes={desktop:['1180','Desktop'],tablet:['768','Tablet'],mobile:['390','Mobile']};

pageCards.forEach((card,index)=>{
  const option=document.createElement('option');
  option.value=card.href;
  option.textContent=`${String(index+1).padStart(2,'0')} · ${card.querySelector('h4')?.textContent?.trim()||'Page'}`;
  pageSelect?.append(option);
});

const updatePage=()=>{
  const selected=pageSelect?.selectedOptions[0];
  if(!selected||!previewFrame||!newTabLink)return;
  previewFrame.src=selected.value;
  previewFrame.title=`${selected.textContent.replace(/^\d+\s·\s/,'')} responsive preview`;
  newTabLink.href=selected.value;
};

const setDevice=device=>{
  const [width,label]=deviceSizes[device]||deviceSizes.desktop;
  if(frameShell)frameShell.dataset.device=device;
  deviceButtons.forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.previewDevice===device)));
  if(sizeLabel)sizeLabel.textContent=`${label} preview · ${width} pixels wide`;
};

openButton?.addEventListener('click',()=>{
  updatePage();
  if(typeof dialog?.showModal==='function')dialog.showModal();else dialog?.setAttribute('open','');
  closeButton?.focus();
});
closeButton?.addEventListener('click',()=>dialog?.close());
pageSelect?.addEventListener('change',updatePage);
deviceButtons.forEach(button=>button.addEventListener('click',()=>setDevice(button.dataset.previewDevice)));
dialog?.addEventListener('click',event=>{if(event.target===dialog)dialog.close();});
dialog?.addEventListener('close',()=>openButton?.focus());
