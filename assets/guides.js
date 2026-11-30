(function(){
  var q=document.getElementById("guide-search"); if(!q) return;
  var chips=document.querySelectorAll("[data-gfilter]"), cards=document.querySelectorAll("[data-gcard]");
  var groups=document.querySelectorAll("[data-ggroup]"), empty=document.getElementById("guide-empty");
  var cat="all";
  function run(){
    var s=q.value.trim().toLowerCase(), shown=0;
    cards.forEach(function(c){
      var g=c.closest("[data-ggroup]").getAttribute("data-ggroup");
      var ok=(cat==="all"||g===cat)&&(!s||c.getAttribute("data-gtext").indexOf(s)>-1);
      c.style.display=ok?"":"none"; if(ok) shown++;
    });
    groups.forEach(function(g){
      var any=false; g.querySelectorAll("[data-gcard]").forEach(function(c){ if(c.style.display!=="none") any=true; });
      g.style.display=any?"":"none";
    });
    empty.style.display=shown?"none":"block";
  }
  q.addEventListener("input",run);
  chips.forEach(function(b){ b.addEventListener("click",function(){
    cat=b.getAttribute("data-gfilter");
    chips.forEach(function(x){x.classList.remove("active");}); b.classList.add("active"); run();
  });});
})();
