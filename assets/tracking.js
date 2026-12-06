(function(){
  var ENDPOINT='https://templates-lead-capture-qzc3z6-preview.freebuff.site/api/leads';
  var UTM_KEYS=['utm_source','utm_medium','utm_campaign','utm_term','utm_content'];
  function getUtm(){
    try{
      var stored={};
      try{ stored=JSON.parse(sessionStorage.getItem('dts_utm')||'{}')||{}; }catch(e){ stored={}; }
      var changed=false;
      var params=new URLSearchParams(location.search);
      UTM_KEYS.forEach(function(k){
        var v=params.get(k);
        if(v){ stored[k]=v; changed=true; }
      });
      if(changed) sessionStorage.setItem('dts_utm',JSON.stringify(stored));
      return stored;
    }catch(e){ return {}; }
  }
  var utm=getUtm();
  window.dtsUtm=utm;
  window.dtsTrack=function(name,props){
    try{
      var p=Object.assign({kind:'analytics',event:name,path:location.pathname,ts:new Date().toISOString()}, utm, props||{});
      var body=JSON.stringify(p);
      if(navigator.sendBeacon){
        try{ navigator.sendBeacon(ENDPOINT,new Blob([body],{type:'application/json'})); }catch(e){}
      } else {
        fetch(ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json'},body:body,keepalive:true}).catch(function(){});
      }
    }catch(e){}
  };
  function pageview(){ window.dtsTrack('pageview',{}); }
  if(document.readyState==='loading'){ document.addEventListener('DOMContentLoaded',pageview); } else { pageview(); }
  document.addEventListener('click',function(e){
    var el=e.target && e.target.closest && e.target.closest('[data-track]');
    if(el){ window.dtsTrack('cta_click',{label:el.getAttribute('data-track')}); }
  },true);
})();
