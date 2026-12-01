(function(){
  // A missing local dataset must not look like a valid empty map.
  let failed=false;
  function show(){if(!failed||!document.body||document.getElementById('previewFailure'))return;const p=document.createElement('p');p.id='previewFailure';p.setAttribute('role','alert');p.style.cssText='padding:20px;margin:20px;border:2px solid #d8755e;background:var(--panel,#fff);color:var(--ink,#222);font:16px/1.5 sans-serif';p.textContent='This map did not load completely. Some data or controls may be unavailable. Reload the page before interpreting any missing results; missing data is not zero exposure.';document.body.prepend(p);}
  window.addEventListener('error',()=>{failed=true;show();},true);
  window.addEventListener('unhandledrejection',()=>{failed=true;show();});
  document.addEventListener('DOMContentLoaded',show);
})();
