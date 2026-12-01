"use client";

import { useEffect, useRef } from "react";

/**
 * Le foyer : une lumière incandescente rendue en WebGL (aucune vidéo,
 * aucune dépendance). Chaleur qui monte, lit de braises qui respire
 * sur un cycle de 6 s, synchronisé avec la lumière CSS de la scène.
 *
 * Repli : le dégradé CSS de .hearth reste visible tant que le premier
 * rendu n'est pas prêt, ou si WebGL est indisponible.
 * Pause hors écran et onglet masqué ; image fixe si mouvement réduit.
 */

const VERT = `attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`;

const FRAG = `precision mediump float;
uniform vec2 r;uniform float t;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int k=0;k<5;k++){v+=a*n(p);p=p*2.02+vec2(1.7,9.2);a*=.5;}return v;}
vec3 ramp(float x){
 vec3 c0=vec3(.07,.05,.04),c1=vec3(.29,.16,.09),c2=vec3(.79,.47,.23),c3=vec3(.95,.72,.40),c4=vec3(1.,.94,.82);
 return x<.3?mix(c0,c1,x/.3):x<.62?mix(c1,c2,(x-.3)/.32):x<.86?mix(c2,c3,(x-.62)/.24):mix(c3,c4,min((x-.86)/.14,1.));}
void main(){
 vec2 uv=gl_FragCoord.xy/r;float asp=r.x/r.y;
 float breathe=.5+.5*sin(t*1.0472);
 vec2 q=vec2((uv.x-.5)*asp,uv.y);
 float haze=fbm(vec2(q.x*3.,q.y*2.5-t*.35))-.5;
 q.x+=haze*.05*(1.-uv.y);
 float rise=fbm(vec2(q.x*2.2,q.y*1.6-t*.22));
 float rise2=fbm(vec2(q.x*4.5+3.,q.y*3.2-t*.5));
 float core=exp(-pow(q.x*1.55,2.)*2.2)*exp(-uv.y*2.1);
 float bed=smoothstep(.24,.0,uv.y)*(.55+.6*fbm(vec2(q.x*7.,t*.12)));
 float coals=smoothstep(.62,.9,fbm(vec2(q.x*11.,uv.y*6.+t*.05)))*smoothstep(.2,.02,uv.y);
 float heat=core*(.75+.5*rise)+bed*.55+coals*.6+rise2*.12*(1.-uv.y);
 heat*=.86+.14*breathe;
 heat*=smoothstep(1.05,.25,uv.y+abs(q.x)*.35);
 vec3 col=ramp(clamp(heat,0.,1.));
 col+=vec3(.9,.55,.25)*pow(max(core,0.),3.)*.25*breathe;
 float vig=smoothstep(.98,.35,length(vec2((uv.x-.5)*1.6,(uv.y-.35)*1.1)));
 col*=.35+.65*vig;
 col+=(h(gl_FragCoord.xy+t)-.5)/255.;
 gl_FragColor=vec4(col,1.);
}`;

export function ForgeFire() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl", { antialias: false, alpha: false, powerPreference: "low-power", premultipliedAlpha: false });
    if (!gl) return;

    const compile = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null;
    };
    const vs = compile(gl.VERTEX_SHADER, VERT);
    const fs = compile(gl.FRAGMENT_SHADER, FRAG);
    if (!vs || !fs) return;
    const prog = gl.createProgram()!;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const uR = gl.getUniformLocation(prog, "r");
    const uT = gl.getUniformLocation(prog, "t");

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarse = window.matchMedia("(pointer: coarse)").matches || window.innerWidth < 768;
    // contenu flou par nature : une résolution réduite suffit et ménage le GPU
    const scale = Math.min(window.devicePixelRatio || 1, 1.5) * (coarse ? 0.45 : 0.6);
    const frameMs = coarse ? 1000 / 30 : 1000 / 60;

    const resize = () => {
      const w = Math.max(2, Math.round(canvas.clientWidth * scale));
      const hgt = Math.max(2, Math.round(canvas.clientHeight * scale));
      if (canvas.width !== w || canvas.height !== hgt) {
        canvas.width = w;
        canvas.height = hgt;
        gl.viewport(0, 0, w, hgt);
      }
      gl.uniform2f(uR, w, hgt);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    let raf = 0;
    let visible = true;
    let last = 0;
    const t0 = performance.now();
    const draw = (now: number) => {
      gl.uniform1f(uT, reduce ? 12 : (now - t0) / 1000 + 12);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (now - last < frameMs - 1) return;
      last = now;
      draw(now);
    };
    draw(performance.now());
    canvas.classList.add("is-ready");

    const start = () => {
      if (!raf && !reduce && visible && !document.hidden) raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) start();
      else stop();
    });
    io.observe(canvas);
    const onVis = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVis);
    start();

    return () => {
      stop();
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" />;
}
