/* Общая основа сцены: свет, отражения, мягкие формы, рендер только на экране */
window.Kit3=function(box,o){o=o||{};if(!window.THREE)return null;var T=THREE,r;try{r=new T.WebGLRenderer({antialias:true,alpha:true,powerPreference:'high-performance'})}catch(e){return null}
var k={T:T,r:r,box:box,still:matchMedia('(prefers-reduced-motion:reduce)').matches,yaw:o.yaw||0,pit:o.pit||.25,vy:0,busy:false,w:1,h:1};
r.setPixelRatio(Math.min(devicePixelRatio||1,2));r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=o.exp||1.05;box.appendChild(r.domElement);box.classList.add('has3d');
var c=r.domElement;c.setAttribute('role','img');c.setAttribute('aria-label',o.label||'Объёмная сцена');
k.s=new T.Scene();k.cam=new T.PerspectiveCamera(o.fov||28,1,.1,120);
/* студия для отражений: комната со световыми панелями */
(function(){var e=new T.Scene(),g=new T.BoxGeometry(1,1,1);function p(col,i,x,y,z,w,h,d){var m=new T.Mesh(g,new T.MeshBasicMaterial({color:new T.Color(col).multiplyScalar(i),side:T.DoubleSide}));m.position.set(x,y,z);m.scale.set(w,h,d);e.add(m)}
p(o.room||'#b9b4ac',.55,0,0,0,20,12,20);p('#fff6e8',9,0,5.8,0,7,.1,5);p('#ffffff',6,-9.7,1.5,2,.1,5,6);p('#dfeaff',4,9.7,2,-3,.1,6,3);p('#ffffff',3,2,2,9.7,8,3,.1);p('#6b6560',.5,0,-5.9,0,20,.1,20);
var pm=new T.PMREMGenerator(r);k.s.environment=pm.fromScene(e,.035).texture;pm.dispose()})();
k.sun=function(col,i,x,y,z,n,sz){var l=new T.DirectionalLight(col,i);l.position.set(x,y,z);l.castShadow=true;l.shadow.mapSize.set(sz||2048,sz||2048);l.shadow.radius=6;l.shadow.bias=-.0005;l.shadow.normalBias=.025;var q=l.shadow.camera;q.left=q.bottom=-n;q.right=q.top=n;q.near=.5;q.far=40;k.s.add(l);k.s.add(l.target);return l};
k.floor=function(op,y){var m=new T.Mesh(new T.PlaneGeometry(80,80),new T.ShadowMaterial({opacity:op}));m.rotation.x=-Math.PI/2;m.position.y=y||0;m.receiveShadow=true;k.s.add(m);return m};
k.mat=function(c,ro,me,x){var p={color:c,roughness:ro==null?.6:ro,metalness:me||0};for(var i in x||{})p[i]=x[i];return new T.MeshPhysicalMaterial(p)};
k.rshape=function(w,h,q){var p=new T.Shape(),W=w/2,H=h/2;q=Math.min(q,W,H);p.moveTo(-W+q,-H);p.lineTo(W-q,-H);p.quadraticCurveTo(W,-H,W,-H+q);p.lineTo(W,H-q);p.quadraticCurveTo(W,H,W-q,H);p.lineTo(-W+q,H);p.quadraticCurveTo(-W,H,-W,H-q);p.lineTo(-W,-H+q);p.quadraticCurveTo(-W,-H,-W+q,-H);return p};
/* брусок со скруглением: w,h,d полные размеры, b радиус фаски, q радиус углов */
k.bar=function(w,h,d,b,q,seg){b=Math.min(b==null?.02:b,w/2.01,h/2.01,d/2.01);var g=new T.ExtrudeGeometry(k.rshape(w-2*b,h-2*b,q==null?b:q),{depth:Math.max(.0001,d-2*b),bevelEnabled:true,bevelThickness:b,bevelSize:b,bevelSegments:seg||3,curveSegments:6});g.center();return g};
k.add=function(p,g,m,x,y,z,ns){var a=new T.Mesh(g,m);a.position.set(x||0,y||0,z||0);if(!ns)a.castShadow=true;a.receiveShadow=true;p.add(a);return a};
k.lathe=function(a,n){return new T.LatheGeometry(a.map(function(v){return new T.Vector2(v[0],v[1])}),n||48)};
k.tex=function(w,h,f,rx,ry,data){var c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);var t=new T.CanvasTexture(c);if(rx){t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx,ry||rx)}if(!data)t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t};
k.pr=function(x,a,b){x=(x-a)/(b-a);return x<0?0:x>1?1:x};k.io=function(x){return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2};k.out=function(x){return 1-Math.pow(1-x,4)};k.back=function(x){var c=1.5;return x<=0?0:x>=1?1:1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};k.bounce=function(x){return x<.62?Math.pow(x/.62,2):x<.86?1-.09*(1-Math.pow((x-.74)/.12,2)):1-.022*(1-Math.pow((x-.93)/.07,2))};k.mix=function(a,b,t){return a+(b-a)*t};
k.size=function(){var w=box.clientWidth,h=box.clientHeight;if(!w||!h)return;k.w=w;k.h=h;r.setSize(w,h,false);k.cam.aspect=w/h;k.cam.updateProjectionMatrix();k.dirty=true};new ResizeObserver(k.size).observe(box);k.size();
if(o.drag!==false){var d=null;c.style.touchAction='pan-y';c.style.cursor='grab';c.addEventListener('pointerdown',function(e){d=[e.clientX,e.clientY];k.moved=0;k.touched=true;c.style.cursor='grabbing';if(e.pointerType==='mouse')c.setPointerCapture(e.pointerId)});c.addEventListener('pointermove',function(e){if(!d)return;var x=e.clientX-d[0];k.moved+=Math.abs(x);k.vy=x*.006;k.yaw-=k.vy;if(e.pointerType==='mouse')k.pit=Math.min(o.maxPit||1.1,Math.max(o.minPit||.04,k.pit+(e.clientY-d[1])*.004));d=[e.clientX,e.clientY];k.dirty=true});['pointerup','pointercancel','pointerleave'].forEach(function(n){c.addEventListener(n,function(){d=null;c.style.cursor='grab'})});k.dragging=function(){return!!d}}
/* попадание курсора */
k.pick=function(e,list){var b=c.getBoundingClientRect(),v=new T.Vector2((e.clientX-b.left)/b.width*2-1,1-(e.clientY-b.top)/b.height*2),y=new T.Raycaster();y.setFromCamera(v,k.cam);return y.intersectObjects(list,true)[0]};
k.orbit=function(t,dist){k.cam.position.set(t.x+Math.sin(k.yaw)*Math.cos(k.pit)*dist,t.y+Math.sin(k.pit)*dist,t.z+Math.cos(k.yaw)*Math.cos(k.pit)*dist);k.cam.lookAt(t)};
/* экранная точка объекта для подписей */
k.scr=function(v){var p=v.clone().project(k.cam);return[(p.x+1)/2*k.w,(1-p.y)/2*k.h,p.z]};
var on=false;new IntersectionObserver(function(e){on=e[e.length-1].isIntersecting;if(on&&!k.t0)k.t0=performance.now()},{rootMargin:'60px'}).observe(box);
k.run=function(f){(function l(){requestAnimationFrame(l);if(!on||document.hidden)return;if(!k.dragging||!k.dragging()){k.vy*=.93;k.yaw-=k.vy}var n=performance.now();f((n-(k.t0||n))/1000,n);r.render(k.s,k.cam)})()};return k};
