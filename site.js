{
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)), ease=x=>{x=clamp(x);return x*x*(3-2*x)};

/* ---------- Staggered reveal: only things still below the screen are hidden first ---------- */
if(!calm&&'IntersectionObserver'in window){
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('go');requestAnimationFrame(()=>e.target.classList.remove('pre'));io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
  $$('[data-g]').forEach(g=>[...g.children].forEach((c,i)=>{c.dataset.r='';c.style.setProperty('--i',i)}));
  $$('.aw li').forEach((c,i)=>{c.dataset.r='';c.style.setProperty('--i',i%4)});
  $$('[data-r]').forEach(c=>{if(c.getBoundingClientRect().top>innerHeight){c.classList.add('pre');io.observe(c)}});
}

/* ---------- Micro-interactions ---------- */
if(!calm)$$('.shot').forEach(s=>{
  s.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;const b=s.getBoundingClientRect();
    s.style.setProperty('--ry',((e.clientX-b.left)/b.width-.5)*7+'deg');s.style.setProperty('--rx',(.5-(e.clientY-b.top)/b.height)*7+'deg')});
  s.addEventListener('pointerleave',()=>{s.style.setProperty('--ry','0deg');s.style.setProperty('--rx','0deg')});
});
$('#copy').addEventListener('click',async e=>{const b=e.currentTarget;
  try{await navigator.clipboard.writeText('shyamawasthi111@gmail.com');b.textContent='Email copied'}catch{b.textContent='Select it above'}
  setTimeout(()=>b.textContent='Copy email',2200)});
const links=$$('nav a[href^="#"]').slice(1);
const spy=new IntersectionObserver(es=>es.forEach(e=>{const l=links.find(a=>a.hash==='#'+e.target.id);if(l)e.isIntersecting?l.setAttribute('aria-current','true'):l.removeAttribute('aria-current')}),{rootMargin:'-45% 0px -50% 0px'});
links.forEach(l=>spy.observe($(l.hash)));

/* ---------- WebGL hero: one set of blocks, three arrangements, lit like a small studio set ---------- */
const rnd=(s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296})(11);
// piece = [x,y,z, width,height,depth, tone, roundness 0-1, axis]; tone 0 light, 1 mid, 2 ink, 3 accent, 4 water
const level=()=>{const B=[],W=28,D=16,g=.74,X=x=>(x-W/2+.5)*g,Z=z=>(z-D/2+.5)*g;
  const river=(x,z)=>Math.abs(x-10.5-Math.sin(z*.42)*1.6)<1.5;
  const h=(x,z)=>x<0||z<0||x>=W||z>=D?-1:river(x,z)?.5:Math.max(.75,Math.round((.95+x*.085+(z<6?(6-z)*.4:0)+Math.sin(x*.62+z*.45)*.42)*2.5)/2.5);
  for(let x=0;x<W;x++)for(let z=0;z<D;z++){const y=h(x,z);if(river(x,z)){B.push([X(x),.25,Z(z),g,.5,g,4,0]);continue}
    const low=Math.min(h(x-1,z),h(x+1,z),h(x,z-1),h(x,z+1));
    if(low<y-.2)B.push([X(x),(y-.2)/2,Z(z),g*.985,y-.2,g*.985,1,.08]);
    B.push([X(x),y-.11,Z(z),g*.985,.22,g*.985,0,.45])}
  const box=(x,y,z,w,k,d,t,r=.3)=>B.push([x,y,z,w,k,d,t,r]);
  // bridge
  for(let i=0;i<7;i++)box(X(7.6+i),1.12+Math.sin((i+.5)/7*3.14)*.3,Z(11),g*.9,.14,1.7,2,.4);
  // floating platforms with orbs
  [[6.5,3.2,3],[12,4.3,3],[17.5,5.3,4]].forEach(([x,y,n])=>{for(let i=0;i<n;i++)for(let j=0;j<2;j++)box(X(x+i*1.05),y,Z(6.4+j*1.05),.75,.42,.75,2,.35);
    for(let i=0;i<n;i++)box(X(x+i*1.05),y+.72,Z(6.9),.4,.4,.4,3,1)});
  // trees
  [[1.5,3.5,1.1],[4,1.4,1.25],[15.5,1.3,1.2],[19,3,.95],[25.5,2,1.35],[2.6,12,1],[17,12.6,.9],[25.6,8,1]].forEach(([x,z,s])=>{const y=h(Math.round(x),Math.round(z)),a=X(x),c=Z(z);
    box(a,y+.5*s,c,.2*s,1.1*s,.2*s,2,.7);[[0,1.55,0,1.15],[.36,1.25,.16,.85],[-.36,1.3,-.1,.9],[.02,1.2,.4,.78],[-.05,2.02,0,.78]].forEach(([i,j,k,w],n)=>box(a+i*s,y+j*s,c+k*s,w*s,w*s*.92,w*s,n==4||n==0?0:1,1))});
  // stones and tufts
  for(let i=0;i<26;i++){const x=rnd()*W|0,z=rnd()*D|0;if(river(x,z))continue;const w=.12+rnd()*.2;box(X(x)+rnd()*.3-.15,h(x,z)+w*.25,Z(z)+rnd()*.3-.15,w*1.3,w*.8,w,rnd()>.5?1:0,1)}
  // flag
  const fy=h(23,11),fx=X(23),fz=Z(11);box(fx,fy+2,fz,.1,4,.1,2,1);box(fx,fy+4.05,fz,.26,.26,.26,3,1);box(fx,fy+.08,fz,.7,.16,.7,2,.5);
  for(let i=0;i<6;i++)box(fx+.18+i*.25,fy+3.4+Math.sin(i*1.1)*.05,fz+Math.sin(i*1.15)*.12,.27,.95-i*.05,.07,3,.4);
  // player
  const px=X(4.5),pz=Z(10.5),py=h(4,10),P=(x,y,z,w,k,d,t,r)=>box(px+x,py+y,pz+z,w,k,d,t,r);
  P(-.19,.22,0,.27,.46,.32,2,.6);P(.19,.22,0,.27,.46,.32,2,.6);P(0,.8,0,.76,.8,.52,3,.6);P(-.5,.82,.04,.2,.62,.26,3,.9);P(.5,.82,.04,.2,.62,.26,3,.9);P(0,1.5,0,.74,.68,.66,0,.7);P(0,1.86,-.02,.8,.24,.72,2,.8);P(-.15,1.5,.33,.09,.14,.06,2,1);P(.15,1.5,.33,.09,.14,.06,2,1);
  return B};
const market=()=>{const B=[],n=32,g=.6;let v=9;const r=(s=>()=>{s=(s*16807)%2147483647;return s/2147483647})(42),mid=[];
  for(let i=0;i<n;i++){const x=(i-n/2+.5)*g,dip=i>8&&i<15||i>21&&i<27,up=dip?r()<.18:r()<.74,o=v;let k=.3+r()*1.05,c=o+(up?k:-k);
    const lo=Math.min(o,c),hi=Math.max(o,c),t=c>o?3:2;B.push([x,(lo+hi)/2,0,.42,hi-lo,.42,t,.28]);
    const a=lo-.15-r()*.55,b=hi+.15+r()*.55;B.push([x,(a+b)/2,0,.07,b-a,.07,t,1]);const q=.2+r()*1.15;B.push([x,q/2,1.7,.42,q,.42,1,.25]);v=c;mid.push((o+c)/2)}
  // fit the price path between the volume bars and the top of the set
  const pr=B.filter(p=>p[2]===0),lo=Math.min(...pr.map(p=>p[1]-p[4]/2)),hi=Math.max(...pr.map(p=>p[1]+p[4]/2)),q=6.6/(hi-lo),fit=y=>1.6+(y-lo)*q;
  pr.forEach(p=>{p[1]=fit(p[1]);p[4]*=q});mid.forEach((y,i)=>mid[i]=fit(y));
  // moving average as a string of beads
  const avg=mid.map((_,i)=>{const s=mid.slice(Math.max(0,i-5),i+1);return s.reduce((a,b)=>a+b)/s.length});
  for(let i=0;i<n-1;i++)for(let j=0;j<4;j++){const t=j/4;B.push([(i+t-n/2+.5)*g,avg[i]+(avg[i+1]-avg[i])*t,.62,.13,.13,.13,0,1])}
  for(let i=0;i<6;i++)B.push([0,.04+i*1.75,-1.1,20,.035,.035,1,1]);
  B.push([0,.06,.4,20.4,.12,4.4,0,.5]);return B};
const net=()=>{const B=[],L=[[5,1.36,-8],[4,1.5,-4],[4,1.5,0],[3,1.7,3.8]],cy=4,at=[];
  L.forEach(([n,g,x],l)=>{at[l]=[];for(let i=0;i<n;i++)for(let j=0;j<n;j++){const p=[x,cy+(i-(n-1)/2)*g,(j-(n-1)/2)*g],e=rnd(),s=.74;B.push([...p,s,s,s,e>.8?3:e>.6?2:e>.35?1:0,1]);at[l].push(p)}});
  at[4]=[2.1,0,-2.1].map(y=>[7.6,cy+y,0]);at[4].forEach((p,i)=>B.push([...p,1.35,1.35,1.35,[3,1,2][i],1]));
  for(let l=0;l<4;l++)at[l+1].forEach(b=>{for(let k=0;k<(l>2?9:4);k++){const a=l>2?at[l][k]:at[l][rnd()*at[l].length|0],d=b.map((v,i)=>v-a[i]),n=Math.hypot(...d);B.push([...a.map((v,i)=>(v+b[i])/2),n,.055,.055,1,1,d.map(v=>v/n)])}});
  return B};
const cv=$('#gl'), hero=$('#hero'), panes=$$('.pane'), dots=$$('.steps i');
const gl=cv.getContext('webgl2',{antialias:true,alpha:true,powerPreference:'high-performance'});
let draw=()=>{}, m=0, mouse=[9,9], look=[0,0], seen=true;
if(gl){
  const S=[level(),market(),net()],N=Math.max(...S.map(s=>s.length)),phone=Math.min(innerWidth,innerHeight)<600;
  S.forEach((s,k)=>{const real=s.length;while(s.length<N){const q=s[rnd()*real|0];s.push([q[0],q[1],q[2],0,0,0,q[6],1])}
    if(k)for(let i=N-1;i>0;i--){const j=rnd()*(i+1)|0;[s[i],s[j]]=[s[j],s[i]]}});
  // Shared: where each piece is right now
  const place=`#version 300 es
  precision highp float;precision highp int;
  layout(location=0)in vec3 sg;layout(location=1)in vec3 dr;
  layout(location=2)in vec3 p0;layout(location=3)in vec4 s0;layout(location=4)in vec3 p1;layout(location=5)in vec4 s1;layout(location=6)in vec3 p2;layout(location=7)in vec4 s2;layout(location=8)in vec2 r;layout(location=9)in vec3 ax;layout(location=10)in vec3 rr;
  uniform mat4 VP;uniform vec2 off,mouse;uniform float M,T,boot,asp;
  float e(float x){x=clamp(x,0.,1.);return x*x*(3.-2.*x);}
  float A,Bb;vec3 nrm;
  vec3 world(){
    float a=e((M-r.x*.4)/.6),b=e((M-1.-r.x*.4)/.6),k=e((boot-r.x*.6)/.4);A=a;Bb=b;
    vec3 p=mix(mix(p0,p1,a),p2,b),s=mix(mix(s0.xyz,s1.xyz,a),s2.xyz,b);
    p.y+=(sin(a*3.1416)+sin(b*3.1416))*(.5+r.y*2.6);
    if(rr.x>.99&&s0.w>2.5)p.y+=(1.-a)*sin(T*2.+p0.x)*.07;
    p.y+=(1.-k)*7.;s*=k;
    vec4 c=VP*vec4(p,1.);vec2 d=(c.xy/c.w+off-mouse)*vec2(asp,1.);p.y+=.6*exp(-dot(d,d)*26.)*(s0.w>3.5?a:1.);
    vec3 h=s*.5;float rad=min(h.x,min(h.y,h.z))*mix(mix(rr.x,rr.y,a),rr.z,b);
    vec3 l=sg*(h-rad)+dr*rad,u=normalize(mix(vec3(1,0,0),ax,b)),w=normalize(cross(u,vec3(0,1,0))),v=cross(w,u);
    mat3 R=mat3(u,v,w);nrm=R*dr;return p+R*l;
  }`;
  const vsMain=place+`
  uniform vec3 C[5];uniform float mir;out vec3 P,Nn,base;out vec2 mat;
  float rough(float t){return t<.5?.5:t<1.5?.62:t<2.5?.26:t<3.5?.2:.06;}
  void main(){vec3 w=world();P=w;Nn=nrm;
    base=mix(mix(C[int(s0.w+.5)],C[int(s1.w+.5)],A),C[int(s2.w+.5)],Bb)*(.93+.12*r.y);
    mat=vec2(mix(mix(rough(s0.w),rough(s1.w),A),rough(s2.w),Bb),Bb);
    if(s0.w>3.5)mat.y=-(1.-A);
    if(mir>.5)w.y=-w.y;gl_Position=VP*vec4(w,1.);gl_Position.xy+=off*gl_Position.w;}`;
  const vsDepth=place+`
  uniform mat4 LM;void main(){gl_Position=LM*vec4(world(),1.);}`;
  const light=`#version 300 es
  precision highp float;precision highp sampler2DShadow;
  uniform sampler2DShadow sun,sky;uniform mat4 LS,LK;uniform vec3 L,bg;uniform float dark;
  const vec2 K[12]=vec2[](vec2(-.326,-.406),vec2(-.840,-.074),vec2(-.696,.457),vec2(-.203,.621),vec2(.962,-.195),vec2(.473,-.480),vec2(.519,.767),vec2(.185,-.893),vec2(.507,.064),vec2(.896,.412),vec2(-.322,-.933),vec2(-.792,-.598));
  float tap(sampler2DShadow t,mat4 m,vec3 p,float rad,float bias){vec3 c=(m*vec4(p,1.)).xyz*.5+.5;float a=6.283*fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584)))),s=0.;mat2 R=mat2(cos(a),sin(a),-sin(a),cos(a));for(int i=0;i<12;i++)s+=texture(t,vec3(c.xy+R*K[i]*rad,c.z-bias));return s/12.;}
  float sunAt(vec3 p,float rad){return tap(sun,LS,p,rad,.0012);}
  float skyAt(vec3 p){return .5*tap(sky,LK,p,.018,.004)+.5*tap(sky,LK,p,.055,.006);}`;
  const fsMain=light+`
  in vec3 P,Nn,base;in vec2 mat;uniform vec3 eye,hot;uniform float T,mir;out vec4 o;
  // a studio around the set: soft gradient, one long softbox, one side strip
  vec3 env(vec3 d,float r){float g=mix(.32,.95,smoothstep(-.5,.9,d.y));float w=.06+r*.5;
    float a=smoothstep(w,-w,abs(dot(d,normalize(vec3(-.75,.1,-.5))))-.16)*smoothstep(.15,.55,d.y);
    float b=smoothstep(w,-w,abs(d.x-.72)-.09)*smoothstep(-.3,.2,d.y);
    return vec3(g*mix(1.,.3,dark)+(a*1.5+b*.8)*(1.-r*.6)*mix(1.,.8,dark));}
  void main(){
    vec3 n=normalize(Nn),V=normalize(eye-P);float ro=mat.x,wet=max(-mat.y,0.);
    if(wet>.01&&n.y>.5){vec2 q=P.xz;n=normalize(vec3(sin(q.y*5.+T*1.3+sin(q.x*3.))*.06+sin(q.x*9.-T*2.)*.03,1.,sin(q.x*4.+q.y*3.-T)*.05)*vec3(wet,1.,wet));}
    vec3 H=normalize(L+V),R=reflect(-V,n);float nl=max(dot(n,L),0.),nv=max(dot(n,V),.02),nh=max(dot(n,H),0.),vh=max(dot(V,H),0.);
    float sh=nl>0.?sunAt(P+n*.05,.004):0.,ao=mix(1.,skyAt(P+n*.09),.8);
    float a2=ro*ro*ro*ro,D=a2/(3.1416*pow(nh*nh*(a2-1.)+1.,2.)),k=(ro+1.)*(ro+1.)/8.,G=1./(4.*(nl*(1.-k)+k)*(nv*(1.-k)+k));
    float F=.045+.955*pow(1.-vh,5.),Fe=.045+(1.-ro*.75)*.6*pow(1.-nv,5.);
    vec3 up=vec3(.62,.61,.64)*mix(1.,.62,dark),dn=bg*mix(.42,.6,dark)+base*.08;
    vec3 amb=mix(dn,up,n.y*.5+.5)*ao;
    vec3 key=vec3(1.,.965,.93)*mix(.98,1.05,dark);
    vec3 c=base*(amb+key*nl*sh)+key*nl*sh*min(D*G*F,6.)*.8+env(R,ro)*Fe*mix(.35,1.,ao)*mix(1.,1.9,wet);
    c+=base*pow(1.-nv,3.)*.12*ao;
    // signals running through the network
    float net=max(mat.y,0.),pul=net*smoothstep(.90,1.,sin(T*1.5-P.x*.55+P.z*.12));c=mix(c,hot*mix(1.15,1.7,dark),pul*.85);
    c=c/(1.+max(max(c.r,max(c.g,c.b))-.82,0.)*.8);
    c=pow(max(c,0.),vec3(1./2.2));vec3 B=pow(bg,vec3(1./2.2));
    if(mir>.5)c=mix(B,c,exp(-max(P.y,0.)*.55));
    c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.99,78.23)))*43758.5)-.5)/255.;o=vec4(c,1.);}`;
  const vsFloor=`#version 300 es
  precision highp float;uniform mat4 VP;uniform vec2 off;out vec3 P;void main(){vec2 q=vec2(gl_VertexID&1,gl_VertexID>>1)*2.-1.;P=vec3(q.x*70.,0.,q.y*70.);gl_Position=VP*vec4(P,1.);gl_Position.xy+=off*gl_Position.w;}`;
  const fsFloor=light+`
  in vec3 P;uniform float solid;out vec4 o;void main(){float d=length(P.xz),in1=smoothstep(17.,12.,d);
    float s=(1.-sunAt(P+vec3(0,.02,0),.0085))*in1,a=(1.-skyAt(P+vec3(0,.02,0)))*in1;vec3 B=pow(bg,vec3(1./2.2));
    vec3 c=B*(1.-s*mix(.17,.5,dark)*vec3(.94,1.,.95))*(1.-a*mix(.3,.45,dark));
    c+=dark*.05*exp(-d*d*.012)*(1.-s)*(1.-a);
    o=vec4(c,mix(mix(.8,1.,smoothstep(8.,14.,d)),1.,solid));}`;
  const make=(v,f)=>{const P=gl.createProgram();[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]].forEach(([t,s])=>{const h=gl.createShader(t);gl.shaderSource(h,s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(h));gl.attachShader(P,h)});gl.linkProgram(P);if(!gl.getProgramParameter(P,gl.LINK_STATUS))console.error(gl.getProgramInfoLog(P));
    const u={};for(let i=0,n=gl.getProgramParameter(P,gl.ACTIVE_UNIFORMS);i<n;i++){const k=gl.getActiveUniform(P,i).name.replace('[0]','');u[k]=gl.getUniformLocation(P,k)}return{P,u}};
  const main=make(vsMain,fsMain),depth=make(vsDepth,`#version 300 es
  precision mediump float;void main(){}`),floor=make(vsFloor,fsFloor);
  // rounded-box mesh: each corner is a patch of a sphere, so roundness 1 gives a true ball
  const mesh=K=>{const o=[],ts=[];for(let i=K;i>=0;i--)ts.push([-1,Math.tan(i/K*Math.PI/4)]);for(let i=0;i<=K;i++)ts.push([1,Math.tan(i/K*Math.PI/4)]);
    for(let a=0;a<3;a++)for(const s of[-1,1]){const b=(a+1)%3,c=(a+2)%3,v=(i,j)=>{const g=[0,0,0],d=[0,0,0];g[a]=s;g[b]=ts[i][0];g[c]=ts[j][0];d[a]=s;d[b]=ts[i][0]*ts[i][1];d[c]=ts[j][0]*ts[j][1];const n=Math.hypot(...d);return[...g,...d.map(x=>x/n)]};
      for(let i=0;i<ts.length-1;i++)for(let j=0;j<ts.length-1;j++)for(const[p,q]of[[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]])o.push(...v(i+p,j+q))}return new Float32Array(o)};
  const D=[];for(let i=0;i<N;i++){const[a,b,c]=S.map(s=>s[i]);D.push(...a.slice(0,7),...b.slice(0,7),...c.slice(0,7),rnd(),rnd(),...(c[8]||[1,0,0]),a[7],b[7],c[7])}
  const inst=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,inst);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(D),gl.STATIC_DRAW);
  const vao=K=>{const g=mesh(K),v=gl.createVertexArray();gl.bindVertexArray(v);const at=(b,l,n,st,o,d)=>{gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,n,gl.FLOAT,false,st*4,o*4);gl.vertexAttribDivisor(l,d)};
    const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,g,gl.STATIC_DRAW);at(b,0,3,6,0,0);at(b,1,3,6,3,0);
    [[2,3,0],[3,4,3],[4,3,7],[5,4,10],[6,3,14],[7,4,17],[8,2,21],[9,3,23],[10,3,26]].forEach(([l,n,o])=>at(inst,l,n,29,o,1));return{v,n:g.length/6}};
  const fine=vao(phone?2:3),rougher=vao(1),none=gl.createVertexArray();
  const shadowMap=size=>{const t=gl.createTexture(),f=gl.createFramebuffer();gl.bindTexture(gl.TEXTURE_2D,t);gl.texStorage2D(gl.TEXTURE_2D,1,gl.DEPTH_COMPONENT24,size,size);
    [[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE],[gl.TEXTURE_COMPARE_FUNC,gl.LEQUAL]].forEach(([k,v])=>gl.texParameteri(gl.TEXTURE_2D,k,v));
    gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,t,0);gl.drawBuffers([gl.NONE]);gl.readBuffer(gl.NONE);gl.bindFramebuffer(gl.FRAMEBUFFER,null);return{t,f,size}};
  const sunMap=shadowMap(phone?1024:2048),skyMap=shadowMap(512);
  const norm=a=>{const n=Math.hypot(...a);return a.map(v=>v/n)},cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
  const ortho=(d,up,R,Z,c)=>{const x=norm(cross(up,d)),y=cross(d,x);return[x[0]/R,y[0]/R,-d[0]/Z,0,x[1]/R,y[1]/R,-d[1]/Z,0,x[2]/R,y[2]/R,-d[2]/Z,0,-dot(x,c)/R,-dot(y,c)/R,dot(d,c)/Z,1]};
  const L=norm([-.62,1,.42]),LS=ortho(L,[0,1,0],14.5,26,[0,3,0]),LK=ortho([0,1,0],[0,0,1],15,16,[0,5,0]);
  let look3={bg:[1,1,1],raw:[1,1,1],C:[],hot:[1,0,0],dark:0};
  const probe=document.createElement('i');probe.hidden=true;document.body.append(probe);
  const rgb=v=>{probe.style.color=`var(${v})`;return getComputedStyle(probe).color.match(/[\d.]+/g).slice(0,3).map(x=>x/255)},lin=c=>c.map(x=>x**2.2);
  const paint=()=>{const raw=rgb('--bg'),ink=lin(rgb('--b2'));look3={raw,bg:lin(raw),dark:raw[0]<.5?1:0,hot:lin(rgb('--pink')),C:[...lin(rgb('--b0')),...lin(rgb('--b1')),...ink,...lin(rgb('--pink')),...ink.map(x=>x*.7)]};draw()};
  const mul=(a,b)=>{const o=[];for(let c=0;c<4;c++)for(let r=0;r<4;r++)o[c*4+r]=a[r]*b[c*4]+a[4+r]*b[c*4+1]+a[8+r]*b[c*4+2]+a[12+r]*b[c*4+3];return o};
  const mix3=a=>{const i=Math.min(1,Math.floor(m)),t=ease(m-i);return a[i]+(a[i+1]-a[i])*t};
  const t0=performance.now();gl.enable(gl.DEPTH_TEST);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
  let res=2,mirror=!phone;
  draw=()=>{const w=cv.clientWidth,h=cv.clientHeight,dpr=Math.min(devicePixelRatio||1,res),W=w*dpr|0,H=h*dpr|0;if(!W||!H)return;if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H}
    const T=(performance.now()-t0)/1000,wide=w>=900,asp=w/h;
    const yaw=mix3([-.6,-.42,-.66])+look[0]*.12,pit=mix3([.52,.2,.2])-look[1]*.06,cy=mix3([1.6,3.7,3.7]);
    const share=wide?mix3([.52,.58,.58]):1.02,f=1/Math.tan(.24),dist=Math.max(24*f/(2*share*asp),13*f/(wide?1.5:.92));
    const sy=Math.sin(yaw),cY=Math.cos(yaw),sp=Math.sin(pit),cp=Math.cos(pit);
    const V=[cY,sy*sp,-sy*cp,0,0,cp,sp,0,sy,-cY*sp,cY*cp,0,0,-cy*cp,-cy*sp-dist,1],n=4,z=400,Pm=[f/asp,0,0,0,0,f,0,0,0,0,-(z+n)/(z-n),-1,0,0,-2*z*n/(z-n),0];
    const eye=[-sy*cp*dist,cy+sp*dist,cY*cp*dist],VP=mul(Pm,V),off=[wide?.42:0,wide?-.04:.36];
    const pose=({P,u})=>{gl.useProgram(P);gl.uniformMatrix4fv(u.VP,false,VP);gl.uniform2fv(u.off,off);if(u.M){gl.uniform2fv(u.mouse,mouse);gl.uniform1f(u.M,m);gl.uniform1f(u.boot,calm?1:clamp(T/1.8));gl.uniform1f(u.asp,asp)}if(u.T)gl.uniform1f(u.T,calm?1.2:T)};
    const lit=({u})=>{gl.uniform1i(u.sun,0);gl.uniform1i(u.sky,1);gl.uniformMatrix4fv(u.LS,false,LS);gl.uniformMatrix4fv(u.LK,false,LK);gl.uniform3fv(u.bg,look3.bg);gl.uniform1f(u.dark,look3.dark);if(u.L)gl.uniform3fv(u.L,L)};
    const all=g=>{gl.bindVertexArray(g.v);gl.drawArraysInstanced(gl.TRIANGLES,0,g.n,N)};
    // depth from the sun and from straight above (soft contact shading)
    gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,null);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,null);
    pose(depth);[[sunMap,LS],[skyMap,LK]].forEach(([s,M])=>{gl.bindFramebuffer(gl.FRAMEBUFFER,s.f);gl.viewport(0,0,s.size,s.size);gl.clear(gl.DEPTH_BUFFER_BIT);gl.uniformMatrix4fv(depth.u.LM,false,M);all(rougher)});
    gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,W,H);gl.clearColor(...look3.raw,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
    gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,sunMap.t);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,skyMap.t);
    const pieces=(k,g)=>{pose(main);lit(main);const u=main.u;gl.uniform3fv(u.C,look3.C);gl.uniform3fv(u.eye,eye);gl.uniform3fv(u.hot,look3.hot);gl.uniform1f(u.mir,k);all(g)};
    if(mirror)pieces(1,rougher);
    pose(floor);lit(floor);gl.uniform1f(floor.u.solid,mirror?0:1);gl.bindVertexArray(none);gl.enable(gl.BLEND);gl.disable(gl.DEPTH_TEST);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);gl.disable(gl.BLEND);gl.enable(gl.DEPTH_TEST);
    pieces(0,fine)};
  paint();
  new MutationObserver(paint).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
  matchMedia('(prefers-color-scheme:dark)').addEventListener('change',paint);
  if(!calm){let to=[0,0],aim=[9,9],last=0,slow=0,count=0;
    $('.stage').addEventListener('pointermove',e=>{const b=cv.getBoundingClientRect();aim=[(e.clientX-b.left)/b.width*2-1,1-(e.clientY-b.top)/b.height*2];to=aim;if(mouse[0]>5)mouse=aim});
    $('.stage').addEventListener('pointerleave',()=>{to=[0,0];aim=mouse=[9,9]});
    // slower devices step down in sharpness, then lose the reflection, so motion stays smooth
    const pace=t=>{const d=t-last;last=t;if(d>0&&d<400){count++;if(d>27)slow++}if(count>=50){if(slow>25){if(res>1)res=res>1.5?1.5:1;else if(mirror)mirror=false;else if(res>.75)res=.75}count=slow=0}};
    const loop=t=>{if(!seen||document.hidden){last=0;return void(run=0)}pace(t);look=look.map((v,i)=>v+(to[i]-v)*.06);mouse=mouse.map((v,i)=>v+(aim[i]-v)*.18);draw();run=requestAnimationFrame(loop)};
    let run=requestAnimationFrame(loop);const wake=()=>{if(!run&&seen)run=requestAnimationFrame(loop)};
    new IntersectionObserver(([e])=>{seen=e.isIntersecting;wake()}).observe(hero);document.addEventListener('visibilitychange',wake)}
}

// No WebGL2 in this browser: show a still of each arrangement instead
if(!gl){cv.remove();const dark=()=>getComputedStyle(document.documentElement).getPropertyValue('color-scheme').trim()==='dark'||!document.documentElement.dataset.theme&&matchMedia('(prefers-color-scheme:dark)').matches;
  const st=[1,2,3].map(i=>{const im=new Image(780,660);im.className='still';im.alt='';im.src=`img/scene-${i}-${dark()?'dark':'light'}.webp`;$('.stage').prepend(im);return im});
  draw=()=>st.forEach((im,i)=>im.style.opacity=clamp(1-(Math.abs(m-i)-.2)/.5))}

/* ---------- Scroll-linked motion ---------- */
const bar=$('#bar'),rows=$$('.role').filter(r=>$('i',r)),imgs=$$('.shot'),num=$('#book .n');
let queued=false;
const scroll=()=>{queued=false;const vh=innerHeight,doc=document.documentElement,hb=hero.getBoundingClientRect(),p=clamp(-hb.top/(hb.height-vh));
  bar.style.transform=`scaleX(${clamp(scrollY/(doc.scrollHeight-vh))})`;
  m=clamp((p-.1)/.3)+clamp((p-.55)/.3);
  panes.forEach((x,i)=>{const d=m-i,o=clamp(1-(Math.abs(d)-.12)/.26);x.style.opacity=o;x.style.visibility=o?'visible':'hidden';x.style.transform=calm?'':`translateY(${-d*70}px)`});
  dots.forEach((d,i)=>d.style.transform=`scaleX(${clamp(i?(m-i+1):1)})`);
  if(calm||!gl)draw();if(calm)return;
  rows.forEach(r=>r.style.setProperty('--p',ease((vh*.95-r.getBoundingClientRect().top)/(vh*.4))));
  imgs.forEach(s=>{const b=s.getBoundingClientRect();s.style.setProperty('--y',-clamp((vh-b.top)/(vh+b.height))*10.7+'%')});
  const b=num.getBoundingClientRect();num.style.setProperty('--x',(1-clamp((vh-b.top)/(vh*.6)))*Math.min(160,innerWidth*.12)+'px')};
const ask=()=>{if(!queued){queued=true;requestAnimationFrame(scroll)}};
addEventListener('scroll',ask,{passive:true});addEventListener('resize',ask);scroll();
}
