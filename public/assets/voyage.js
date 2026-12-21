/* Top-down open sea with a rowing boat that follows the scroll.
   Used by index.html ("What I do") and about.html ("My process"): new Voyage(canvas, section).
   draw(dt) returns the smoothed progress 0..1 through the section. */
(function () {
const isDark=()=>document.documentElement.dataset.theme==='dark';
function rng(seed){let s=seed;return()=>{s|=0;s=s+0x6D2B79F5|0;let q=Math.imul(s^s>>>15,1|s);q=q+Math.imul(q^q>>>7,61|q)^q;return((q^q>>>14)>>>0)/4294967296}}
/* ================= voyage: open sea with a rowing boat ================= */
const VPAL={
  light:{base:'#38a6dd',patch:['84,186,234','46,148,206','108,201,238','62,172,222'],fish:'rgba(10,52,110,.26)',pad:['#6cc04a','#8fd86a','#4fa437'],dot:['#f6d36b','#9be3a8'],wake:1},
  dark:{base:'#0e3a66',patch:['21,75,125','10,46,85','27,90,140','18,62,110'],fish:'rgba(0,10,30,.45)',pad:['#3f8a33','#58a845','#2f6e27'],dot:['#d9b955','#6fbf86'],wake:.75}
};
class Voyage{
  constructor(canvas,section){
    this.c=canvas;this.x=canvas.getContext('2d');this.sec=section;this.p=0;this.tp=0;this.time=0;this.rip=[];this.prevS=0;
    this.resize();new ResizeObserver(()=>this.resize()).observe(canvas);
  }
  resize(){
    const P=this.pal=VPAL[isDark()?'dark':'light'];
    const r=this.c.getBoundingClientRect(),dpr=Math.min(devicePixelRatio||1,2);
    this.w=Math.max(1,r.width);this.h=Math.max(1,r.height);this.dpr=dpr;
    this.c.width=Math.round(this.w*dpr);this.c.height=Math.round(this.h*dpr);
    this.s=Math.min(1.2,Math.max(.62,Math.min(this.w,this.h)/700));
    const w=this.w,h=this.h,mobile=w<760;
    this.B=mobile?[[.5*w,1.12*h],[-.15*w,.62*h],[1.15*w,.38*h],[.5*w,-.15*h]]:[[.14*w,1.12*h],[.02*w,.45*h],[.98*w,.78*h],[.55*w,-.15*h]];
    const rand=rng(11);
    const o=document.createElement('canvas');o.width=this.c.width;o.height=this.c.height;const g=o.getContext('2d');g.scale(dpr,dpr);
    g.fillStyle=P.base;g.fillRect(0,0,w,h);
    for(let k=0;k<26;k++){ // flat organic patches like a printed illustration
      const cx=rand()*w,cy=rand()*h,rad=(60+rand()*180)*this.s,cl=P.patch[k%P.patch.length];
      g.fillStyle=`rgba(${cl},.55)`;g.beginPath();
      for(let i=0;i<=24;i++){const a=i/24*Math.PI*2,rr=rad*(.75+.25*Math.sin(a*3+k)+.1*Math.sin(a*7+k*2));i?g.lineTo(cx+Math.cos(a)*rr*1.4,cy+Math.sin(a)*rr):g.moveTo(cx+Math.cos(a)*rr*1.4,cy+Math.sin(a)*rr)}
      g.closePath();g.fill()}
    for(let k=0;k<(w*h)/900;k++){g.fillStyle=`rgba(255,255,255,${.04+rand()*.08})`;g.fillRect(rand()*w,rand()*h,1.2,1.2)}
    this.tex=o;
    this.fish=[];for(let k=0;k<6;k++)this.fish.push({x:rand()*w,y:rand()*h,a:rand()*Math.PI*2,sp:(8+rand()*14)*this.s,sz:(.6+rand()*1.3)*this.s,ph:rand()*6});
    this.pads=[];for(let k=0;k<7;k++)this.pads.push({x:rand()*w,y:rand()*h,r:(14+rand()*22)*this.s,a:rand()*6,ph:rand()*6});
    this.dots=[];for(let k=0;k<26;k++)this.dots.push({x:rand()*w,y:rand()*h,r:(2+rand()*4)*this.s,c:k%2,ph:rand()*6});
    this.p=this.tp=this.progress();this.draw(0);
  }
  bez(t){const [a,b,c,d]=this.B,u=1-t;return[u*u*u*a[0]+3*u*u*t*b[0]+3*u*t*t*c[0]+t*t*t*d[0],u*u*u*a[1]+3*u*u*t*b[1]+3*u*t*t*c[1]+t*t*t*d[1]]}
  tan(t){const [a,b,c,d]=this.B,u=1-t;const dx=3*u*u*(b[0]-a[0])+6*u*t*(c[0]-b[0])+3*t*t*(d[0]-c[0]),dy=3*u*u*(b[1]-a[1])+6*u*t*(c[1]-b[1])+3*t*t*(d[1]-c[1]);const l=Math.hypot(dx,dy)||1;return[dx/l,dy/l]}
  progress(){const r=this.sec.getBoundingClientRect();return Math.min(1,Math.max(0,-r.top/Math.max(1,r.height-innerHeight)))}
  draw(dt){
    const x=this.x,w=this.w,h=this.h,s=this.s,P=this.pal;this.time+=dt;
    this.tp=this.progress();this.p+=(this.tp-this.p)*Math.min(1,dt*6);
    const p=this.p,time=this.time;
    x.setTransform(this.dpr,0,0,this.dpr,0,0);x.drawImage(this.tex,0,0,w,h);
    // fish shadows
    x.fillStyle=P.fish;
    for(const f of this.fish){
      f.a+=Math.sin(time*.4+f.ph)*.004;f.x+=Math.cos(f.a)*f.sp*dt;f.y+=Math.sin(f.a)*f.sp*dt;
      if(f.x<-120)f.x=w+100;if(f.x>w+120)f.x=-100;if(f.y<-120)f.y=h+100;if(f.y>h+120)f.y=-100;
      x.save();x.translate(f.x,f.y);x.rotate(f.a);x.scale(f.sz,f.sz);const sw=Math.sin(time*3+f.ph)*.25;
      x.beginPath();x.ellipse(0,0,34,10,0,0,Math.PI*2);x.fill();
      x.beginPath();x.moveTo(-28,0);x.lineTo(-48,-11+sw*10);x.lineTo(-44,0);x.lineTo(-48,11+sw*10);x.closePath();x.fill();
      x.beginPath();x.moveTo(4,-8);x.lineTo(-8,-18);x.lineTo(-12,-8);x.closePath();x.fill();
      x.restore()}
    // glints
    for(const d of this.dots){x.fillStyle=P.dot[d.c];x.globalAlpha=.6+.4*Math.sin(time*1.5+d.ph);x.beginPath();x.arc(d.x,d.y+Math.sin(time+d.ph)*2,d.r,0,Math.PI*2);x.fill()}
    x.globalAlpha=1;
    // lily pads
    for(const L of this.pads){const by=Math.sin(time*.8+L.ph)*2;
      x.save();x.translate(L.x,L.y+by);x.rotate(L.a+Math.sin(time*.3+L.ph)*.05);
      x.fillStyle='rgba(0,30,60,.18)';x.beginPath();x.moveTo(0,0);x.arc(4,5,L.r,.3,Math.PI*2-.3);x.closePath();x.fill();
      x.fillStyle=P.pad[0];x.beginPath();x.moveTo(0,0);x.arc(0,0,L.r,.3,Math.PI*2-.3);x.closePath();x.fill();
      x.strokeStyle=P.pad[1];x.lineWidth=1.4;for(let i=1;i<7;i++){const a=.3+i*(Math.PI*2-.6)/7;x.beginPath();x.moveTo(0,0);x.lineTo(Math.cos(a)*L.r*.85,Math.sin(a)*L.r*.85);x.stroke()}
      x.restore()}
    // wake behind the boat
    const steps=50;x.lineCap='round';
    for(let i=1;i<=steps;i++){const pp=p-i*.004;if(pp<0)break;
      const [bx,by]=this.bez(pp),[tx,ty]=this.tan(pp),nx=-ty,ny=tx,sp=(8+i*2.4)*s,a=(1-i/steps)*.6*P.wake,len=9*s;
      x.strokeStyle=`rgba(255,255,255,${a})`;x.lineWidth=(2.6-i*.03)*s;
      for(const sg of[-1,1]){const cx=bx+nx*sp*sg,cy=by+ny*sp*sg;x.beginPath();x.moveTo(cx-tx*len,cy-ty*len);x.lineTo(cx+tx*len*.4,cy+ty*len*.4);x.stroke()}
      if(i<14){x.fillStyle=`rgba(255,255,255,${a*.5})`;x.beginPath();x.arc(bx+(Math.random()-.5)*4*s,by+(Math.random()-.5)*4*s,(3+i*.3)*s,0,Math.PI*2);x.fill()}
    }
    // ripples from the oars
    this.rip=this.rip.filter(r=>r.r<r.max);
    for(const r of this.rip){const a=1-r.r/r.max;x.strokeStyle=`rgba(255,255,255,${a*.7*P.wake})`;x.lineWidth=1.8*a+.4;x.beginPath();x.ellipse(r.x,r.y,r.r,r.r*.7,0,0,Math.PI*2);x.stroke();r.r+=.9*s}
    // the boat
    const [bx,by]=this.bez(p),[tx,ty]=this.tan(p),ang=Math.atan2(ty,tx)+Math.PI/2;
    const stroke=p*46*Math.PI*2+time*(this.tp>=1||this.tp<=0?1.4:.6),sv=Math.sin(stroke),oa=sv*.55;
    const Lb=118*s,W=46*s;
    x.save();x.translate(bx,by);x.rotate(ang+Math.sin(time*1.2)*.02);
    const hull=()=>{x.beginPath();x.moveTo(0,-Lb/2);x.bezierCurveTo(W/2,-Lb/2+Lb*.22,W/2,Lb*.26,W*.4,Lb/2);x.lineTo(-W*.4,Lb/2);x.bezierCurveTo(-W/2,Lb*.26,-W/2,-Lb/2+Lb*.22,0,-Lb/2);x.closePath()};
    x.save();x.translate(7*s,9*s);hull();x.fillStyle='rgba(0,25,60,.28)';x.fill();x.restore();
    hull();x.fillStyle='#b8743c';x.fill();
    x.save();x.scale(.82,.86);hull();x.fillStyle='#dc9d5e';x.fill();x.restore();
    x.strokeStyle='rgba(120,70,30,.35)';x.lineWidth=1.2;for(const px of[-.18,0,.18]){x.beginPath();x.moveTo(px*W,-Lb*.34);x.lineTo(px*W,Lb*.4);x.stroke()}
    x.fillStyle='#a8652f';x.fillRect(-W*.38,-Lb*.2,W*.76,7*s);x.fillRect(-W*.34,Lb*.26,W*.68,7*s);
    // oars
    const pivY=Lb*.02;
    const oars=[1,-1].map(sd=>{const dx=Math.cos(oa)*sd,dy=Math.sin(oa);const pv=[sd*W*.46,pivY];
      return{h:[pv[0]-dx*Lb*.22,pv[1]-dy*Lb*.22],b:[pv[0]+dx*Lb*.72,pv[1]+dy*Lb*.72],a:Math.atan2(dy,dx)}});
    for(const o of oars){x.strokeStyle='#e0b24a';x.lineWidth=3.4*s;x.beginPath();x.moveTo(o.h[0],o.h[1]);x.lineTo(o.b[0],o.b[1]);x.stroke();
      x.save();x.translate(o.b[0],o.b[1]);x.rotate(o.a);x.fillStyle='#f2c14e';x.beginPath();x.ellipse(0,0,11*s,5*s,0,0,Math.PI*2);x.fill();x.restore()}
    // rower
    x.strokeStyle='#f4f4f4';x.lineWidth=6*s;
    for(const o of oars){x.beginPath();x.moveTo(Math.sign(o.b[0])*W*.16,Lb*.08);x.lineTo(o.h[0],o.h[1]);x.stroke()}
    x.fillStyle='#f7f7f7';x.beginPath();x.ellipse(0,Lb*.1,W*.24,W*.14,0,0,Math.PI*2);x.fill();
    x.fillStyle='#f2c14e';x.beginPath();x.arc(0,Lb*.08,W*.2,0,Math.PI*2);x.fill();
    x.fillStyle='#dfa92f';x.beginPath();x.arc(0,Lb*.08,W*.11,0,Math.PI*2);x.fill();
    x.restore();
    // splash where the blades dip
    if(this.prevS<0&&sv>=0){for(const o of oars){const cx=bx+Math.cos(ang)*o.b[0]-Math.sin(ang)*o.b[1],cy=by+Math.sin(ang)*o.b[0]+Math.cos(ang)*o.b[1];this.rip.push({x:cx,y:cy,r:3,max:26*s})}}
    this.prevS=sv;
    return p;
  }
}
window.Voyage=Voyage;
})();
