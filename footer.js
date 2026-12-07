// Shared footer. Edit here and every page updates.
(function(){
  var root = (document.currentScript && document.currentScript.getAttribute("data-root")) || "";
  var host = document.getElementById("site-footer");
  if(!host) return;
  var css = document.createElement("style");
  css.textContent =
  ".sbf{background:#0f0f0f;border-top:1px solid #2a2a2a;margin-top:80px;font-family:Arial,Helvetica,sans-serif;color:#9b9b9b}"+
  ".sbf-in{max-width:1100px;margin:0 auto;padding:48px 20px 28px;display:grid;grid-template-columns:1.6fr 1fr 1fr;gap:40px}"+
  ".sbf-logo{color:#ff4d4d;font-weight:bold;font-size:1.4rem;text-decoration:none}"+
  ".sbf p{line-height:1.7;font-size:.92rem;margin-top:12px;max-width:42ch}"+
  ".sbf h4{color:#ececec;font-size:.95rem;margin-bottom:12px}"+
  ".sbf ul{list-style:none}.sbf li{margin-bottom:9px;font-size:.92rem}"+
  ".sbf a{color:#9b9b9b;text-decoration:none}.sbf a:hover{color:#ff4d4d}"+
  ".sbf-bot{max-width:1100px;margin:0 auto;padding:18px 20px 30px;border-top:1px solid #1f1f1f;font-size:.85rem;line-height:1.6}"+
  "@media(max-width:720px){.sbf-in{grid-template-columns:1fr;gap:28px}}";
  document.head.appendChild(css);
  host.innerHTML =
  '<footer class="sbf"><div class="sbf-in">'+
    '<div><a class="sbf-logo" href="'+root+'index.html">SkillBridge</a>'+
    '<p>A learn, connect and earn platform for Indian tech students. Pick a domain, follow the path, build the projects and track your progress.</p></div>'+
    '<div><h4>Roadmaps</h4><ul>'+
      '<li><a href="'+root+'roadmaps/roadmap.html?r=backend">Backend Development</a></li>'+
      '<li><a href="'+root+'roadmaps/roadmap.html?r=frontend">Frontend Development</a></li>'+
      '<li><a href="'+root+'roadmaps/roadmap.html?r=python">Python</a></li>'+
      '<li><a href="'+root+'roadmaps/roadmap.html?r=devops">DevOps Engineering</a></li>'+
      '<li><a href="'+root+'roadmaps.html">All 12 roadmaps</a></li></ul></div>'+
    '<div><h4>Project</h4><ul>'+
      '<li><a href="'+root+'index.html#how">How it works</a></li>'+
      '<li><a href="'+root+'profile.html">Profile</a></li>'+
      '<li><a href="https://github.com/SkillBridge-tdp/skillbridge" target="_blank" rel="noopener">Source on GitHub</a></li></ul></div>'+
  '</div><div class="sbf-bot">Built by Aryan, Siddharth, Sarthak, Sandeep and Anish for the TDP project at VGU, under Ms. Rukamanee. &copy; 2026 SkillBridge.</div></footer>';
})();
