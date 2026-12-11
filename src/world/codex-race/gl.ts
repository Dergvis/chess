// Small original WebGL2 renderer; no runtime dependency or CDN.
export type Vec = [number, number, number];
export type Color = [number, number, number, number];
export function rgb(hex: string, material = 0): Color { const v = parseInt(hex.replace('#', ''), 16); return [(v >> 16) / 255, ((v >> 8) & 255) / 255, (v & 255) / 255, material]; }
export const identity = () => new Float32Array([1,0,0,0, 0,1,0,0, 0,0,1,0, 0,0,0,1]);
export function multiply(a: Float32Array, b: Float32Array) { const out = new Float32Array(16); for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) for (let k = 0; k < 4; k++) out[j * 4 + i] += a[k * 4 + i] * b[j * 4 + k]; return out; }
function unit(v: Vec): Vec { const l = Math.hypot(...v) || 1; return [v[0]/l,v[1]/l,v[2]/l]; }
function cross(a: Vec,b: Vec): Vec { return [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]; }
export function lookAt(eye: Vec, at: Vec) {
  const z = unit([eye[0]-at[0],eye[1]-at[1],eye[2]-at[2]]), x = unit(cross([0,1,0],z)), y = cross(z,x);
  return new Float32Array([x[0],y[0],z[0],0, x[1],y[1],z[1],0, x[2],y[2],z[2],0, -x[0]*eye[0]-x[1]*eye[1]-x[2]*eye[2],-y[0]*eye[0]-y[1]*eye[1]-y[2]*eye[2],-z[0]*eye[0]-z[1]*eye[1]-z[2]*eye[2],1]);
}
export function perspective(aspect: number, fov = .76, near = 5, far = 2400) { const f = 1 / Math.tan(fov/2); return new Float32Array([f/aspect,0,0,0, 0,f,0,0, 0,0,(far+near)/(near-far),-1, 0,0,2*far*near/(near-far),0]); }
export function ortho(size: number) { const n = 1, f = 2200; return new Float32Array([1/size,0,0,0, 0,1/size,0,0, 0,0,-2/(f-n),0, 0,0,-(f+n)/(f-n),1]); }
export function model(x:number,y:number,z:number,sx:number,sy:number,sz:number,yaw=0,rx=0,rz=0) {
  const a=Math.cos(yaw),b=Math.sin(yaw),c=Math.cos(rx),d=Math.sin(rx),e=Math.cos(rz),f=Math.sin(rz);
  return new Float32Array([(a*e+b*d*f)*sx,c*f*sx,(-b*e+a*d*f)*sx,0, (-a*f+b*d*e)*sy,c*e*sy,(b*f+a*d*e)*sy,0, b*c*sz,-d*sz,a*c*sz,0,x,y,z,1]);
}
export function project(m:Float32Array,x:number,y:number,z:number,w:number,h:number) { const d=m[3]*x+m[7]*y+m[11]*z+m[15]; return { x:(m[0]*x+m[4]*y+m[8]*z+m[12])/d*w/2+w/2, y:h/2-(m[1]*x+m[5]*y+m[9]*z+m[13])/d*h/2 }; }

const VERT = `#version 300 es
precision highp float;
layout(location=0) in vec3 position;
layout(location=1) in vec3 normal;
layout(location=2) in mat4 instance;
layout(location=6) in vec4 color;
uniform mat4 camera; uniform mat4 lightCamera;
out vec3 world; out vec3 norm; out vec3 local; out vec4 tint; out vec4 lightPos;
void main(){ vec4 p=instance*vec4(position,1.); world=p.xyz; local=position; tint=color;
vec3 scale=vec3(dot(instance[0].xyz,instance[0].xyz),dot(instance[1].xyz,instance[1].xyz),dot(instance[2].xyz,instance[2].xyz));
norm=normalize(mat3(instance)*(normal/max(scale,vec3(.0001)))); lightPos=lightCamera*p; gl_Position=camera*p; }
`;
const FRAG = `#version 300 es
precision highp float;
in vec3 world; in vec3 norm; in vec3 local; in vec4 tint; in vec4 lightPos;
uniform vec3 eye; uniform sampler2D shadowMap; uniform sampler2D wood; uniform bool depthPass;
out vec4 frag;
void main(){ if(depthPass){frag=vec4(1.);return;}
vec3 n=normalize(norm), l=normalize(vec3(-.55,1.,.45)), v=normalize(eye-world); float diffuse=max(0.,dot(n,l));
vec3 base=tint.rgb; float mode=tint.a; float gloss=35.; float spec=.3;
if(mode>0.5&&mode<1.5){base*=texture(wood,world.xz/420.).rgb*1.15; gloss=16.;spec=.12;}
if(mode>1.5&&mode<2.5){float grain=sin(world.x*1.2+sin(world.z*.05)*2.);base*=.99+.01*grain;gloss=60.;spec=.22;}
if(mode>2.5&&mode<3.5){gloss=90.;spec=.75;}
if(mode>4.5){float weave=sin(world.x*3.)*sin(world.z*3.);float wear=sin(world.x*.019+sin(world.z*.015))*sin(world.z*.023);base*=.94+.035*weave+.035*wear;gloss=8.;spec=.04;}
vec3 sc=lightPos.xyz/lightPos.w*.5+.5; float shadow=0.;
if(sc.x>0.&&sc.x<1.&&sc.y>0.&&sc.y<1.){float bias=max(.0025,.005*(1.-dot(n,l)));for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++){shadow+=sc.z-bias>texture(shadowMap,sc.xy+vec2(float(x),float(y))/2048.).r?1.:0.;}shadow/=9.;}
float highlight=pow(max(0.,dot(n,normalize(l+v))),gloss)*spec*(1.-shadow*.85);
vec3 lit=base*(vec3(.40,.46,.51)+vec3(.68,.68,.65)*diffuse*(1.-shadow*.70))+vec3(1.,.93,.78)*highlight;
lit+=base*.1*pow(1.-max(dot(n,v),0.),3.);
if(mode>3.5&&mode<4.5)lit=base*1.22;
float fog=smoothstep(820.,1360.,length(world.xz-vec2(eye.x,-270.)));lit=mix(lit,vec3(.847,.682,.494),fog);
frag=vec4(pow(max(lit,vec3(0.)),vec3(.92)),1.); }
`;
type Geometry = { data: number[] };
function triangle(g:Geometry,a:Vec,b:Vec,c:Vec,na?:Vec,nb?:Vec,nc?:Vec){ const n=na||unit(cross([b[0]-a[0],b[1]-a[1],b[2]-a[2]],[c[0]-a[0],c[1]-a[1],c[2]-a[2]])); g.data.push(...a,...n,...b,...(nb||n),...c,...(nc||n)); }
export function box():Geometry {
  const g={data:[] as number[]};
  for(const [a,b,c,d] of [
    [[-.5,-.5,.5],[.5,-.5,.5],[.5,.5,.5],[-.5,.5,.5]],
    [[.5,-.5,-.5],[-.5,-.5,-.5],[-.5,.5,-.5],[.5,.5,-.5]],
    [[-.5,.5,.5],[.5,.5,.5],[.5,.5,-.5],[-.5,.5,-.5]],
    [[-.5,-.5,-.5],[.5,-.5,-.5],[.5,-.5,.5],[-.5,-.5,.5]],
    [[.5,-.5,.5],[.5,-.5,-.5],[.5,.5,-.5],[.5,.5,.5]],
    [[-.5,-.5,-.5],[-.5,-.5,.5],[-.5,.5,.5],[-.5,.5,-.5]],
  ] as Vec[][]){triangle(g,a,b,c);triangle(g,a,c,d);} return g;
}
export function lathe(profile: number[][], segments=24):Geometry {
  const g={data:[] as number[]};
  for(let j=0;j<profile.length-1;j++){
    const [r0,y0]=profile[j],[r1,y1]=profile[j+1], dy=y1-y0, dr=r1-r0;
    for(let i=0;i<segments;i++){
      const a=i/segments*Math.PI*2,b=(i+1)/segments*Math.PI*2;
      const p:Vec=[r0*Math.cos(a),y0,r0*Math.sin(a)],q:Vec=[r0*Math.cos(b),y0,r0*Math.sin(b)],r:Vec=[r1*Math.cos(b),y1,r1*Math.sin(b)],s:Vec=[r1*Math.cos(a),y1,r1*Math.sin(a)];
      const na=unit([dy*Math.cos(a),-dr,dy*Math.sin(a)]),nb=unit([dy*Math.cos(b),-dr,dy*Math.sin(b)]);
      triangle(g,p,r,q,na,nb,nb);triangle(g,p,s,r,na,na,nb);
    }
  } return g;
}
// Smooth arch mesh: wheel opening rather than a chain of separate blocks.
export function sportsCabin():Geometry {
  const g={data:[] as number[]};
  const lower:Vec[]=[[-.5,0,-.5],[.5,0,-.5],[.5,0,.5],[-.5,0,.5]];
  const upper:Vec[]=[[-.38,.5,-.22],[.38,.5,-.22],[.37,.5,.28],[-.37,.5,.28]];
  for(let i=0;i<4;i++){const j=(i+1)%4;triangle(g,lower[i],upper[j],lower[j]);triangle(g,lower[i],upper[i],upper[j]);}
  triangle(g,upper[0],upper[2],upper[1]);triangle(g,upper[0],upper[3],upper[2]);return g;
}
export function sportsShell():Geometry {
  const g={data:[] as number[]};
  // Longitudinal loft: nose, bonnet, cockpit shoulders and tapered rear.
  const rings=[[-.5,.30,.04],[-.46,.44,.10],[-.31,.50,.20],[-.12,.47,.23],[.12,.47,.22],[.34,.49,.18],[.47,.42,.13],[.5,.32,.05]];
  const n=32,vertices:Vec[][]=[];
  for(const [z,w,h] of rings){const row:Vec[]=[];for(let i=0;i<n;i++){const a=i/n*Math.PI*2;row.push([Math.cos(a)*w,Math.sin(a)>0?Math.pow(Math.sin(a),.35)*h:Math.sin(a)*.10,z]);}vertices.push(row);}
  const normals=vertices.map(row=>row.map(()=>[0,0,0] as Vec));
  const faces:number[][]=[];for(let j=0;j<rings.length-1;j++)for(let i=0;i<n;i++){const k=(i+1)%n;faces.push([j*n+i,j*n+k,(j+1)*n+k],[j*n+i,(j+1)*n+k,(j+1)*n+i]);}
  const flat=vertices.flat(),ns=normals.flat();for(const f of faces){const [a,b,c]=f.map(i=>flat[i]);const v=cross([b[0]-a[0],b[1]-a[1],b[2]-a[2]],[c[0]-a[0],c[1]-a[1],c[2]-a[2]]);for(const i of f)for(let k=0;k<3;k++)ns[i][k]+=v[k];}
  for(const f of faces)triangle(g,flat[f[0]],flat[f[1]],flat[f[2]],unit(ns[f[0]]),unit(ns[f[1]]),unit(ns[f[2]]));return g;
}
export function wheelArch():Geometry {
  const g={data:[] as number[]},n=28;
  for(let i=0;i<n;i++){
    const a=i/n*Math.PI,b=(i+1)/n*Math.PI;
    for(const side of [-1,1]){
      const p:Vec=[side*.5,Math.sin(a),Math.cos(a)],q:Vec=[side*.5,Math.sin(b),Math.cos(b)];
      const r:Vec=[side*.5,Math.sin(b)*.83,Math.cos(b)*.83],t:Vec=[side*.5,Math.sin(a)*.83,Math.cos(a)*.83];triangle(g,p,q,r);triangle(g,p,r,t);
    }
    const p:Vec=[-.5,Math.sin(a),Math.cos(a)],q:Vec=[.5,Math.sin(a),Math.cos(a)],r:Vec=[.5,Math.sin(b),Math.cos(b)],t:Vec=[-.5,Math.sin(b),Math.cos(b)];triangle(g,p,r,q);triangle(g,p,t,r);
  }return g;
}
export function sphere():Geometry { const p:number[][]=[]; for(let i=0;i<=16;i++){const a=i/16*Math.PI;p.push([Math.sin(a)*.5,-Math.cos(a)*.5]);}return lathe(p); }
export function bevelBox():Geometry {
  // Rounded box with smooth vertex normals across a small bevel; broad panels stay flat.
  const g={data:[] as number[]},n=10,r=.13;
  for(let axis=0;axis<3;axis++)for(const sign of [-1,1]){
    const u=(axis+1)%3,v=(axis+2)%3;
    const vertex=(i:number,j:number)=>{const p:Vec=[0,0,0];p[axis]=sign*.5;p[u]=i/n- .5;p[v]=j/n-.5;
      const core=p.map(t=>Math.max(-.5+r,Math.min(.5-r,t))) as Vec;
      const normal=unit([p[0]-core[0],p[1]-core[1],p[2]-core[2]]);
      return {p:core.map((t,k)=>t+normal[k]*r) as Vec,n:normal};};
    for(let i=0;i<n;i++)for(let j=0;j<n;j++){const a=vertex(i,j),b=vertex(i+1,j),c=vertex(i+1,j+1),d=vertex(i,j+1);if(sign>0){triangle(g,a.p,b.p,c.p,a.n,b.n,c.n);triangle(g,a.p,c.p,d.p,a.n,c.n,d.n);}else{triangle(g,a.p,c.p,b.p,a.n,c.n,b.n);triangle(g,a.p,d.p,c.p,a.n,d.n,c.n);}}
  }return g;
}
export class Batch {
  private vao:WebGLVertexArrayObject; private instances:WebGLBuffer; private geometry:WebGLBuffer;
  private data=new Float32Array(20*4096); count=0; vertices:number;
  constructor(private gl:WebGL2RenderingContext, geometry:Geometry){
    this.vertices=geometry.data.length/6;this.vao=gl.createVertexArray()!;gl.bindVertexArray(this.vao);
    this.geometry=gl.createBuffer()!;gl.bindBuffer(gl.ARRAY_BUFFER,this.geometry);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(geometry.data),gl.STATIC_DRAW);
    for(let i=0;i<2;i++){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,3,gl.FLOAT,false,24,i*12);}
    this.instances=gl.createBuffer()!;gl.bindBuffer(gl.ARRAY_BUFFER,this.instances);gl.bufferData(gl.ARRAY_BUFFER,this.data.byteLength,gl.DYNAMIC_DRAW);
    for(let i=0;i<5;i++){gl.enableVertexAttribArray(2+i);gl.vertexAttribPointer(2+i,4,gl.FLOAT,false,80,i*16);gl.vertexAttribDivisor(2+i,1);}gl.bindVertexArray(null);
  }
  add(matrix:Float32Array,color:Color){ if(this.count>=4096)return;const offset=this.count++*20;this.data.set(matrix,offset);this.data.set(color,offset+16); }
  upload(){const g=this.gl;g.bindBuffer(g.ARRAY_BUFFER,this.instances);g.bufferSubData(g.ARRAY_BUFFER,0,this.data.subarray(0,this.count*20));}
  draw(){if(!this.count)return;const g=this.gl;g.bindVertexArray(this.vao);g.drawArraysInstanced(g.TRIANGLES,0,this.vertices,this.count);}
  dispose(){this.gl.deleteBuffer(this.geometry);this.gl.deleteBuffer(this.instances);this.gl.deleteVertexArray(this.vao);}
}
export class Stage {
  readonly gl:WebGL2RenderingContext; readonly batches:Batch[]=[];
  private program:WebGLProgram;private depth:WebGLTexture;private framebuffer:WebGLFramebuffer;private wood:WebGLTexture;
  private uniform:Record<string,WebGLUniformLocation|null>={};
  private image = new Image();
  constructor(canvas:HTMLCanvasElement){
    const gl=canvas.getContext('webgl2',{antialias:true,alpha:false,powerPreference:'high-performance'});if(!gl)throw Error('WebGL2 unavailable');this.gl=gl;
    const shader=(type:number,source:string)=>{const s=gl.createShader(type)!;gl.shaderSource(s,source);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s)||'Shader compile');return s;};
    const vs=shader(gl.VERTEX_SHADER,VERT),fs=shader(gl.FRAGMENT_SHADER,FRAG);this.program=gl.createProgram()!;gl.attachShader(this.program,vs);gl.attachShader(this.program,fs);gl.linkProgram(this.program);gl.deleteShader(vs);gl.deleteShader(fs);if(!gl.getProgramParameter(this.program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(this.program)||'Shader link');
    for(const key of ['camera','lightCamera','eye','shadowMap','wood','depthPass'])this.uniform[key]=gl.getUniformLocation(this.program,key);
    this.depth=gl.createTexture()!;gl.bindTexture(gl.TEXTURE_2D,this.depth);gl.texImage2D(gl.TEXTURE_2D,0,gl.DEPTH_COMPONENT24,2048,2048,0,gl.DEPTH_COMPONENT,gl.UNSIGNED_INT,null);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.NEAREST);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.NEAREST);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
    this.framebuffer=gl.createFramebuffer()!;gl.bindFramebuffer(gl.FRAMEBUFFER,this.framebuffer);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,this.depth,0);gl.drawBuffers([gl.NONE]);gl.readBuffer(gl.NONE);if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE)throw Error('Shadow framebuffer');gl.bindFramebuffer(gl.FRAMEBUFFER,null);
    this.wood=gl.createTexture()!;gl.bindTexture(gl.TEXTURE_2D,this.wood);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([215,173,124,255]));
    const image=this.image;image.onload=()=>{gl.bindTexture(gl.TEXTURE_2D,this.wood);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,image);gl.generateMipmap(gl.TEXTURE_2D);};image.src='/world-art/codex-maple-v2.png';
    gl.enable(gl.DEPTH_TEST);gl.disable(gl.CULL_FACE);
  }
  batch(geometry:Geometry){const b=new Batch(this.gl,geometry);this.batches.push(b);return b;}
  render(camera:Float32Array,eye:Vec,light:Float32Array){
    const g=this.gl;g.useProgram(this.program);for(const b of this.batches)b.upload();
    g.uniformMatrix4fv(this.uniform.lightCamera,false,light);g.uniform3fv(this.uniform.eye,eye);
    g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_2D,this.wood);g.uniform1i(this.uniform.wood,1);
    // Do not bind the depth target for sampling while rendering into it.
    g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,null);g.uniform1i(this.uniform.shadowMap,0);
    g.bindFramebuffer(g.FRAMEBUFFER,this.framebuffer);g.viewport(0,0,2048,2048);g.clear(g.DEPTH_BUFFER_BIT);g.enable(g.POLYGON_OFFSET_FILL);g.polygonOffset(2,4);g.uniform1i(this.uniform.depthPass,1);g.uniformMatrix4fv(this.uniform.camera,false,light);for(const b of this.batches)b.draw();
    g.disable(g.POLYGON_OFFSET_FILL);g.bindFramebuffer(g.FRAMEBUFFER,null);g.viewport(0,0,g.canvas.width,g.canvas.height);g.clearColor(.847,.682,.494,1);g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT);g.bindTexture(g.TEXTURE_2D,this.depth);g.uniform1i(this.uniform.depthPass,0);g.uniformMatrix4fv(this.uniform.camera,false,camera);for(const b of this.batches)b.draw();
  }
  dispose(){this.image.onload=null;for(const b of this.batches)b.dispose();this.gl.deleteProgram(this.program);this.gl.deleteTexture(this.depth);this.gl.deleteTexture(this.wood);this.gl.deleteFramebuffer(this.framebuffer);}
}
