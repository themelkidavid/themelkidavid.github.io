const canvas=document.querySelector('canvas'),ctx=canvas.getContext('2d'),button=document.querySelector('.motion')
const {sin,cos,PI,hypot}=Math
let phase=0,playing=!matchMedia('(prefers-reduced-motion: reduce)').matches,last=0
function draw(){
 const w=canvas.width,h=canvas.height,s=Math.min(w/8.4,h/8.6)
 ctx.resetTransform();ctx.clearRect(0,0,w,h)
 ctx.translate(w/2,h*.5);ctx.scale(s,s);ctx.rotate(-.39+.14*sin(phase))
 ctx.globalCompositeOperation='lighter'
 const a=.42+.33*sin(phase),b=.23+.23*cos(phase)
 function point(t){
 const x=sin(t)+2*sin(2*t),y=cos(t)-2*cos(2*t),z=-1.22*sin(3*t+phase*.3)
 const v=y*cos(a)-z*sin(a),d=z*cos(a)+y*sin(a)
 return [x*cos(b)+d*sin(b),v,d*cos(b)-x*sin(b)]
 }
 for(let i=0;i<440;i++){
 const t=2*PI*i/440,[x,y,z]=point(t),[u,v,d]=point(t+.001)
 const angle=Math.atan2(v-y,u-x),tilt=(d-z)/hypot(u-x,v-y,d-z)
 const r=.72+.14*sin(4*t+phase)+.06*z
 ctx.beginPath();ctx.ellipse(x,y,Math.abs(tilt)*r+.001,r,angle,0,2*PI)
 ctx.lineWidth=.009;ctx.strokeStyle='rgba(255,23,15,'+(.64+.125*z)+')';ctx.stroke()
 }
}
new ResizeObserver(()=>{canvas.width=canvas.clientWidth*2;canvas.height=canvas.clientHeight*2;draw()}).observe(canvas)
function frame(now){if(!playing)return
 if(now-last>40){phase+=.014;last=now;draw()}
 requestAnimationFrame(frame)}
function update(){
 const label=playing?'Pause motion':'Play motion'
 button.setAttribute('aria-label',label);button.firstChild.textContent=label.toUpperCase()
 button.classList.toggle('play',!playing)
 if(playing)requestAnimationFrame(frame)
}
button.onclick=()=>{playing=!playing;update()};update()
