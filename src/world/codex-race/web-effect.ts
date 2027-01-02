// Shared canvas effect for WebGL overlay and fallback renderer.
export function drawWeb(c:CanvasRenderingContext2D,x:number,y:number,remaining:number,scale=1){
  const age=Math.max(0,1.7-remaining),open=Math.min(1,age/.22),fade=Math.min(1,remaining/.35);
  const radius=(12+23*(1-Math.pow(1-open,3)))*scale;
  c.save();c.translate(x,y);c.scale(1,.8);c.globalAlpha*=fade*.85;
  c.strokeStyle='#e7f6f7';c.lineWidth=1.1*scale;c.shadowColor='#9ed4dc';c.shadowBlur=3*scale;
  const n=9,point=(i:number,r:number)=>{const a=i/n*Math.PI*2+.18;return [Math.cos(a)*r,Math.sin(a)*r] as const;};
  for(let i=0;i<n;i++){const [px,py]=point(i,radius*(.92+.08*Math.sin(i*7)));c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(px*.45+Math.sin(age*12+i)*2,py*.45,px,py);c.stroke();}
  for(let ring=1;ring<=3;ring++){const rr=radius*ring/3;c.beginPath();const start=point(0,rr);c.moveTo(...start);for(let i=0;i<n;i++){const a=point(i,rr),b=point(i+1,rr);c.quadraticCurveTo((a[0]+b[0])*.42,(a[1]+b[1])*.42,b[0],b[1]);}c.stroke();}
  if(age<.32){c.globalAlpha=fade*(1-age/.32);c.strokeStyle='#d5fbff';c.lineWidth=2*scale;c.beginPath();c.arc(0,0,(10+age*95)*scale,0,Math.PI*2);c.stroke();for(let i=0;i<7;i++){const [px,py]=point(i,(18+age*95)*scale);c.fillStyle='#efffff';c.beginPath();c.arc(px,py,1.5*scale,0,Math.PI*2);c.fill();}}
  c.restore();
}
