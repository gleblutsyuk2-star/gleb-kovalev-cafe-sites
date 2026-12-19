function mountArt(host,id,still) {
 let T=window.THREE, R, S, C, root, refs=[], w=0,h=0, size=1, xx=0, yy=0, active=true, motion=!still, frame, last=0,time=0;
 let el=host.querySelector('.art');
 if(!T||!el) return;
 try{R=new T.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true,powerPreference:'low-power'})}catch{return}
 S=new T.Scene();root=new T.Group();S.add(root);C=new T.OrthographicCamera(-1,1,1,-1,.1,4000);C.position.z=2000;
 R.setClearColor(0,0);R.domElement.setAttribute('aria-hidden','true');el.append(R.domElement);
 const PI=Math.PI, mu=(a,b,t)=>a+(b-a)*t;
 const vs='varying vec3 N,P; void main(){N=normalMatrix*normal;P=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}';
 const fs=String.raw`
 varying vec3 N,P;
 uniform float materialId;
 float mult(float k,float w,float y){return smoothstep(k-w,k,y)*(1.-smoothstep(k,k+w,y));}
 vec3 studio(vec3 r){
   float y=r.y+.12*r.x+.12*sin(2.7*r.x-.8*r.z)+.09*r.z;
   vec3 tint=vec3(.93,.957,1.0), warm=vec3(1.,.989,.94);
   vec3 col=.047*tint;
   col+=tint*.51*smoothstep(-.02,.52,y);
   col+=tint*.55*smoothstep(.35,.8,y);
   col+=warm*.46*mult(-.43,.44,y);
   col*=1.-.91*smoothstep(.19,.28,y)*(1.-smoothstep(.45,.46,y));
   col+=.6*tint*mult(.11,.105,y);
   col+=warm*.83*mult(-.65,.14,y);
   col+=tint*.88*mult(-.855,.035,y);
   float right=r.x+.43*r.z+.07*r.y;
   float left=r.x-.5*r.z;
   col=mix(col,vec3(.027,.027,.039),smoothstep(.40,.43,left)*(1.-smoothstep(.74,.77,left)));
   col+=vec3(.92,.93,.97)*(mult(.77,.025,left)+.6*mult(.81,.021,left));
   col+=vec3(1.)*smoothstep(.605,.655,right)*(1.-smoothstep(.80,.89,right));
   col+=vec3(1.)*mult(-.69,.06,right);
   col*=1.-.78*mult(-.95,.16,right);
   col+=.64*tint*mult(-.72,.052,y+.09*r.z);
   col+=.33*tint*mult(.33,.044,y-.21*r.x);
   return col;
 }
 void main(){
   vec3 n=normalize(N);
   if(materialId==1.) n=normalize(n+vec3(.12*P.x+.086*sin(P.y*2.),.15*P.y+.065*sin(P.x*2.+P.y),0.));
   vec3 r=reflect(vec3(0.,0.,-1.),n);
   float edge=pow(1.-abs(n.z),2.5);
   vec3 col=studio(r);
   if(materialId==2. || materialId==3.){
     float light=dot(n,normalize(vec3(-.48,.81,.39)));
     float refl=pow(max(0.,dot(n,normalize(vec3(-.43,.54,.75)))),15.);
     col=mix(vec3(.29,.012,.05),vec3(.996,.238,.313),smoothstep(-.86,.6,light));
     col+=vec3(.06,.21,.23)*max(0.,light)*max(0.,light)+vec3(.14)*refl+edge*vec3(.34,.09,.077);
     if(materialId==3.) col*=.67+smoothstep(-.4,.85,P.y)*.33;
   } else{
    float red=materialId==1.?smoothstep(.46,.93,r.x)*smoothstep(.22,.96,-r.y)+.94*mult(-.25,.18,r.y+.32*r.x)*smoothstep(.3,.96,-r.z):0.;
    col=mix(col,vec3(.75,.05,.15)+col*vec3(.4,.13,.14),red);
    col=mix(col,vec3(.84,.86,.89),edge*.56);
   }
   float grain=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,4.1414)))*43758.5453)-.5;
   gl_FragColor=vec4(clamp(col+grain*.022,0.,1.),1.);
 }
 `;
 function mat(t){return new T.ShaderMaterial({vertexShader:vs,fragmentShader:fs,uniforms:{materialId:{value:t}},side:T.DoubleSide})}
 function mesh(g,m,p=root){const j=new T.Mesh(g,m);p.add(j);return j}
 function arrow(p){
  let shape=new T.Shape();
  let pts=[[-1.28,1.5],[-.99,-1.23],[-.31,-.59],[.55,-1.78],[1.13,-1.36],[.24,-.20],[1.22,.19]];
  const mid=(q,z,k)=>q.map((v,i)=>mu(v,z[i],k));
  let prev=pts.at(-1),v,after;
  shape.moveTo(...mid(prev,pts[0],.5));
  pts.forEach((v,i)=>{after=pts[(i+1)%pts.length];let a=i==0?.045:.062;const lerp=(z)=>mid(v,z,Math.min(.25,a/Math.hypot(z[0]-v[0],z[1]-v[1])));shape.lineTo(...lerp(prev));shape.quadraticCurveTo(...v,...lerp(after));prev=v});
  shape.closePath();
  const g=new T.ExtrudeGeometry(shape,{depth:.28,bevelThickness:.14,bevelSize:.115,bevelSegments:12,curveSegments:8});
  g.center();return mesh(g,mat(1),p);
 }
 function loop(p,major,r,turns){
  let g=new T.TorusGeometry(major,r,60,turns*12),q=g.attributes.position;
  for(let i=0;i<q.count;i++){
   let x=q.getX(i),y=q.getY(i),z=q.getZ(i),a=Math.atan2(y,x),l=Math.hypot(x,y);
   let k=Math.pow(.5-.5*Math.cos(a*turns),3)*.06+1;
   let t=(major+(l-major)*k)/l;
   q.setXYZ(i,t*x,t*y,z*k);
  }
  g.computeVertexNormals();return mesh(g,mat(2),p)
 }
 if(id===5){
  // Two polished shells around a soft enamel face.
  function shell(s,z,d,bevel,material){
   const shape=new T.Shape();
   shape.moveTo(0,1.56);
   shape.bezierCurveTo(.65,1.56,1.02,1.22,1.45,1.16);
   shape.bezierCurveTo(1.59,1.14,1.62,1.02,1.62,.84);
   shape.lineTo(1.56,-.12);
   shape.bezierCurveTo(1.48,-1.05,.49,-1.65,.09,-1.8);
   shape.quadraticCurveTo(0,-1.84,-.09,-1.8);
   shape.bezierCurveTo(-.49,-1.65,-1.48,-1.05,-1.56,-.12);
   shape.lineTo(-1.62,.84);
   shape.bezierCurveTo(-1.62,1.02,-1.59,1.14,-1.45,1.16);
   shape.bezierCurveTo(-1.02,1.22,-.65,1.56,0,1.56);
   const m=mesh(new T.ExtrudeGeometry(shape,{depth:d,bevelThickness:bevel,bevelSize:bevel,bevelSegments:12,curveSegments:26}),mat(material));
   m.scale.set(s,s,1);m.position.z=z
  }
  shell(.98,-.38,.34,.15,1);shell(.91,.03,.13,.09,0);shell(.83,.19,.09,.078,3);
  const c=new T.Shape();c.moveTo(-.78,-.04);c.lineTo(-.62,.14);c.lineTo(-.25,-.2);
  c.lineTo(.64,.68);c.lineTo(.8,.5);c.lineTo(-.24,-.56);c.closePath();
  const mark=mesh(new T.ExtrudeGeometry(c,{depth:.125,bevelThickness:.092,bevelSize:.082,bevelSegments:12}),mat(1));mark.position.z=.45;
 }
 if(id==0){
   let o=loop(root,1.54,.48,108);o.rotation.set(.59,.53,.2);o.position.set(.13,-.04,-.3);refs.push(o);
   let a=arrow(root);a.position.set(-.21,.19,1.48);a.rotation.set(-.15,.42,.13);a.scale.setScalar(1.055);refs.push(a);
 }
 if(id==1){
   let knot=mesh(new T.TorusKnotGeometry(.82,.31,300,42,2,3),mat(0));knot.rotation.set(.34,-.6,.33);refs.push(knot);
   let c=arrow(root);c.scale.setScalar(.43);refs.push(c);
   let tor=loop(root,.76,.32,76);refs.push(tor);
 }
 if(id==3){
  let c=arrow(root);c.scale.setScalar(1.03);refs.push(c);
 }
 let uni={ratio:{value:1},t:{value:0},cursor:{value:new T.Vector2()}};
 if(id==4){
  const bg=new T.ShaderMaterial({uniforms:uni,vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:String.raw`
  uniform float t,ratio;
  uniform vec2 cursor;
  varying vec2 v;
  float hump(float k,float w,float y){return exp(-pow(abs(y-k)/w,2.));}
  void main(){
    float small=step(ratio,1.);
    float x=v.x+.04*cursor.x;
    float y=v.y+.03*cursor.y;
    float phase=sin(.5*t+.27);
    float wave=.455+atan(7.*(x-.77+.062*phase))*.34+.062*sin(x*9.+t*.42+.5);
    float gap=.079+.048*cos(x*5.7+.3+t*.34);
    if(small>.5){
     wave=.695+.071*cos(x*4.5+.51*t)+.145*(x-.5);
     gap=.046+.021*cos(x*4.8+.51*t);
    }
    vec3 col=vec3(.048,.048,.052);
    for(int i=0;i<17;i++){
      float k=float(i)-8.;
      float w=wave-k*gap+.034*cos(x*7.+k*.43-.38*t)*mix(1.,.51,small);
      float d=(w-y)/gap;
      float z=8.6*x+k*.43-.34*t;
      float h=.49+.35*cos(z-.73)+.16*cos(z*2.7+.7*k+1.6);
      float edge=.19+.08*cos(x*7.-k*.39+t*.24);
      float g=clamp(.17+.85*h,0.,1.);
      vec3 steel=vec3(.046,.046,.054)+vec3(.77,.79,.84)*pow(g,1.8)*(.48*hump(.0,.48,d)+.47*hump(.0,edge,d)+.43*hump(.02,.027,d));
      steel+=vec3(.19,.19,.2)*hump(.6,.9,d)*hump(.78,.32,x+.048*k+.14*phase);
      steel*=1.-.72*smoothstep(.15,.83,d);
      steel*=1.-smoothstep(4.5,8.5,abs(k));
      if(i==8) steel=vec3(.25,.02,.036)+vec3(.85,.21,.29)*(.63+g)*(.57*hump(.0,.56,d)+.18*hump(.002,edge,d)+.38*hump(.015,.03,d));
      col=mix(col,steel,smoothstep(-.013,.013,d));
    }
    float mask=ratio>1.0?mix(.12,1.,smoothstep(.31,.67,v.x)):mix(.085,1.,smoothstep(.41,.70,v.y));
    mask*=1.-.8*smoothstep(.858,.955,v.y);
    col=mix(vec3(.04,.04,.045),col,mask);
    float grain=fract(sin(dot(gl_FragCoord.xy,vec2(54.171,14.319)))*43758.5453)-.5;
    gl_FragColor=vec4(col+grain*.03,1.);
  }
  `});mesh(new T.PlaneGeometry(2,2),bg);
 }
 let x=0,y=0;
 function draw(){
  if(!w||!h) return;
  let f=time;
  if(id===5){
   root.rotation.set(-.19-yy*.31+.045*Math.cos(.92*f),-.38+xx*.43+.12*Math.sin(.82*f),-.14+.055*Math.sin(.8*f));
   root.position.y=.1+.06*Math.sin(1.5*f);
  }
  if(id==0){
   root.rotation.set(-yy*.36+Math.sin(f*.76)*.045,xx*.46+Math.sin(f*.68)*.085,yy*.066);
   refs[0].rotation.set(.59+Math.sin(f*.39)*.12,.53+.11*Math.sin(f*.56),.2+f*.08);
   refs[1].rotation.set(-.15+Math.sin(f*.59)*.095,.42+Math.sin(f*.84)*.09,.13+.07*Math.sin(f*.77));refs[1].position.y=.19+Math.sin(f*1.25)*.065;
  }
  if(id==1){
    let r=w/h, mobile=r<1, sx=mobile?-.49:-.451, sy=mobile?-.39:-.105;
    refs[0].position.set(w*sx,h*(sy+.015*Math.sin(f*.9)),0);refs[0].scale.setScalar(size*(mobile?.132:.160));
    refs[0].rotation.set(.43+f*.09,-.46+xx*.36,.51+f*.09);
    refs[1].scale.setScalar(size*.072);refs[1].position.set(w*(mobile?.37:.36),h*((mobile?.35:.273)+.014*Math.sin(f+.14)),1);refs[1].rotation.set(-.2,.36+xx*.23,-.13+.095*Math.sin(f));
    refs[2].position.set(w*(mobile?.47:.457),h*((mobile?-.39:-.257)+.016*Math.sin(f)),0);refs[2].scale.setScalar(size*(mobile?.146:.17));
    refs[2].rotation.set(.43+.1*yy,.86+.13*Math.cos(f),.91);
  }
  if(id==3)refs[0].rotation.set(-.31+yy*.3,.42+xx*.42,.14+.095*Math.sin(f*1.5));
  if(id==4){uni.t.value=f;uni.cursor.value.set(xx,yy);uni.ratio.value=w/h}
  R.render(S,C);
 }
 function resize(){
  let b=el.getBoundingClientRect();
  w=b.width;h=b.height;if(!w||!h)return;
  R.setPixelRatio(Math.min(2,Math.max(1,window.devicePixelRatio),Math.sqrt(2350000/(w*h))));
  R.setSize(w,h,false);size=Math.min(w,h);
  let u=(id==1 || id==4)?1:(id==0||id==5?4.7:4.12)/size;
  C.left=-w*u*.5;C.right=-C.left;C.top=h*u*.5;C.bottom=-C.top;C.updateProjectionMatrix();draw();
 }
 function tick(t){
  if(!active||!motion)return;
  if(!document.hidden&&t-last>1000/40){
    time+=Math.min(.055,(t-last)*.001);last=t;
    xx+=(x-xx)*.09;yy+=(y-yy)*.09;draw()
  }
  frame=requestAnimationFrame(tick)
 }
 function move(e){let b=el.getBoundingClientRect();x=Math.max(-1,Math.min(1,(e.clientX-b.left)/w*2-1));y=Math.max(-1,Math.min(1,(e.clientY-b.top)/h*2-1))}
 function leave(){x=y=0}
 host.addEventListener('pointermove',move);host.addEventListener('pointerdown',move);host.addEventListener('pointerleave',leave);
 let ro=new ResizeObserver(resize);ro.observe(el);resize();if(motion)frame=requestAnimationFrame(tick);
 return {
  pause(st){motion=!st;cancelAnimationFrame(frame);if(motion) frame=requestAnimationFrame(tick)},
  destroy(){active=false;cancelAnimationFrame(frame);ro.disconnect();host.removeEventListener('pointermove',move);host.removeEventListener('pointerdown',move);host.removeEventListener('pointerleave',leave);S.traverse(ch=>{if(ch.isMesh){ch.geometry.dispose();ch.material.dispose()}});R.dispose();R.forceContextLoss();R.domElement.remove()},
  still(){return R.domElement.toDataURL('image/webp',.94)}
 }
}
