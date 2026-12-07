"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowUpRight, Copy, Mail, MoveUpRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

type Tone = "orange" | "violet" | "lime" | "blue" | "cyan" | "pink";

type Project = {
  number: string;
  title: string;
  category: string;
  tech: string;
  year: string;
  href: string;
  live?: string;
  tone: Tone;
  description: string;
};

const projects: Project[] = [
  {
    number: "01",
    title: "SketchMaster",
    category: "AI / COMPUTER VISION",
    tech: "PYTHON · PYTORCH · FASTAPI · NEXT.JS",
    year: "2026",
    href: "https://github.com/Rixshi04/sketch2code-AI-based-sketch-interpretation-for-human-centric-html-css-code-generation",
    tone: "orange",
    description:
      "Hand-drawn interface sketches transformed into responsive UI code, with component detection, layout inference, live preview and an interactive editor.",
  },
  {
    number: "02",
    title: "DeepFake Detector",
    category: "DEEP LEARNING / MEDIA",
    tech: "CNN · LSTM · PYTORCH · OPENCV",
    year: "2026",
    href: "https://github.com/Rixshi04/Deep-Fake-video-audio-detector-using-Artificial-intelligence-and-Machine-Learning-",
    live: "https://deepfake-video-detector.vercel.app",
    tone: "violet",
    description:
      "A multimodal pipeline that combines visual CNN features, temporal LSTM modeling and audio spectrogram analysis for manipulated-media detection.",
  },
  {
    number: "03",
    title: "Carbon Footprint Tracker",
    category: "DATA / SUSTAINABILITY",
    tech: "JAVASCRIPT · ANALYTICS · DASHBOARDS",
    year: "2026",
    href: "https://github.com/Rixshi04/carbon-foot-print-tracker",
    tone: "lime",
    description:
      "A practical analytics concept for tracking emissions, measuring progress and turning activity data into understandable sustainability insights.",
  },
  {
    number: "04",
    title: "Car Price Prediction",
    category: "MACHINE LEARNING",
    tech: "PYTHON · PANDAS · SCIKIT-LEARN",
    year: "2025",
    href: "https://github.com/Rixshi04/Car-Price-Prediction-with-Machine-Learning",
    tone: "blue",
    description:
      "An end-to-end regression workflow covering preprocessing, exploratory analysis, feature encoding, training and model evaluation.",
  },
  {
    number: "05",
    title: "Iris Classification",
    category: "MACHINE LEARNING",
    tech: "PYTHON · KNN · SCIKIT-LEARN",
    year: "2025",
    href: "https://github.com/Rixshi04/Iris-Flower-Classification-with-Machine-Learning",
    tone: "cyan",
    description:
      "A compact classification project with standardized features and evaluation using accuracy, confusion matrix, precision, recall and F1-score.",
  },
  {
    number: "06",
    title: "Unemployment Analysis",
    category: "DATA / STATISTICS",
    tech: "PYTHON · PANDAS · SCIPY",
    year: "2025",
    href: "https://github.com/Rixshi04/Unemployment-Analysis-with-Python",
    tone: "pink",
    description:
      "Exploration of unemployment trends using data preparation, EDA, statistical testing, linear regression and forecasting-oriented analysis.",
  },
  {
    number: "07",
    title: "FaceFare",
    category: "DEEP LEARNING / COMPUTER VISION",
    tech: "PYTHON · OPENCV · FACENET · TENSORFLOW · FLASK · SQLITE",
    year: "2026",
    href: "https://github.com/Rixshi04/-FaceFare-AI-Powered-Facial-Recognition-and-Automated-Fare-Collection-System-",
    tone: "cyan",
    description:
      "A contactless public transit fare collection prototype using OpenCV SSD face detection, pre-trained FaceNet embeddings and Euclidean distance matching. Integrates passenger boarding and exit tracking, stop-based fare calculation, wallet deductions and a live Flask-SocketIO dashboard.",
  },
];

const skills = [
  "Python", "Java", "SQL", "PyTorch", "TensorFlow", "OpenCV",
  "YOLO", "Pandas", "NumPy", "FastAPI", "Flask", "Next.js",
  "React", "TypeScript", "Tailwind CSS", "Docker", "AWS", "Git",
];


function InteractiveMesh() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mobile = window.matchMedia("(pointer: coarse)").matches || window.innerWidth <= 768;
    if (reduce || mobile) return;

    const gl = canvas.getContext("webgl2", {
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    if (!gl) return;

    const vertex = `#version 300 es
      precision highp float;
      layout(location=0) in vec2 aPosition;

      uniform float uTime;
      uniform float uScroll;
      uniform float uScene;
      uniform vec2 uPointer;
      uniform vec2 uResolution;
      uniform float uLayer;
      uniform float uPointPass;

      out float vGlow;
      out float vDepth;
      out float vScene;

      float hash(vec2 p){
        p = fract(p * vec2(127.1,311.7));
        p += dot(p,p + 34.7);
        return fract(p.x*p.y);
      }

      float noise(vec2 p){
        vec2 i=floor(p);
        vec2 f=fract(p);
        f=f*f*(3.0-2.0*f);
        float a=hash(i);
        float b=hash(i+vec2(1.0,0.0));
        float c=hash(i+vec2(0.0,1.0));
        float d=hash(i+vec2(1.0,1.0));
        return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);
      }

      void main(){
        vec2 p=aPosition;
        float t=uTime*0.00022;
        float s=uScene;

        float n=noise(p*2.5 + vec2(t*1.4,-t*.8));
        float n2=noise(p*5.3 + vec2(-t*.7,t*1.1));

        float ripple=sin(length(p)*7.0 - t*7.0 + n*3.0);
        float folds=sin((p.x*2.4-p.y*3.1)*(3.0+s*.8)+t*4.0);
        float cross=cos((p.x+p.y*1.7)*5.0-t*2.6);
        float wave=mix(ripple,folds,clamp(s/3.0,0.0,1.0));
        wave += cross*.22 + n2*.34;

        float d=distance(p,uPointer);
        float force=exp(-d*d*5.0);
        vec2 dir=normalize(p-uPointer+vec2(.0001));
        p += dir * force * (.075 + s*.018);
        p.y += wave*(.035 + uLayer*.018) + sin(p.x*8.0+t*3.0)*.018;

        float depth=.22+n*.65+wave*.06;
        float perspective=1.0/(1.0+depth*(.22+uLayer*.09));
        vec2 q=p*perspective;
        float aspect=uResolution.x/max(1.0,uResolution.y);
        q.x/=aspect;

        float drift=sin(t*1.8+s)*.022;
        q.x += drift*(.7-uLayer*.25);
        q.y += sin(t*1.35+s*1.7)*.012;

        gl_Position=vec4(q,0.0,1.0);
        gl_PointSize=1.3+force*5.0+uLayer*.35;
        vGlow=force;
        vDepth=depth;
        vScene=s;
      }
    `;

    const fragment = `#version 300 es
      precision highp float;
      uniform vec3 uColorA;
      uniform vec3 uColorB;
      uniform float uPointPass;
      in float vGlow;
      in float vDepth;
      in float vScene;
      out vec4 outColor;

      void main(){
        vec3 c=mix(uColorA,uColorB,clamp(vDepth*.75,0.0,1.0));
        float alpha=.10+(1.0-vDepth)*.42+vGlow*1.8;

        if(uPointPass>.5){
          float d=distance(gl_PointCoord,vec2(.5));
          float soft=smoothstep(.5,.05,d);
          outColor=vec4(c*(1.0+vGlow*4.0),soft*(.2+vGlow*1.5));
        }else{
          outColor=vec4(c*(1.0+vGlow*2.1),alpha);
        }
      }
    `;

    const compile=(type:number,source:string)=>{
      const shader=gl.createShader(type);
      if(!shader) throw new Error("shader");
      gl.shaderSource(shader,source);
      gl.compileShader(shader);
      if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS)){
        throw new Error(gl.getShaderInfoLog(shader)||"compile");
      }
      return shader;
    };

    const program=gl.createProgram();
    if(!program) return;
    const vs=compile(gl.VERTEX_SHADER,vertex);
    const fs=compile(gl.FRAGMENT_SHADER,fragment);
    gl.attachShader(program,vs);
    gl.attachShader(program,fs);
    gl.linkProgram(program);
    if(!gl.getProgramParameter(program,gl.LINK_STATUS)) return;

    const size=52;
    const positions:number[]=[];
    const lines:number[]=[];
    for(let y=0;y<size;y++){
      for(let x=0;x<size;x++){
        positions.push((x/(size-1)-.5)*2,(y/(size-1)-.5)*2);
      }
    }
    for(let y=0;y<size;y++){
      for(let x=0;x<size-1;x++){ const a=y*size+x; lines.push(a,a+1); }
    }
    for(let x=0;x<size;x++){
      for(let y=0;y<size-1;y++){ const a=y*size+x; lines.push(a,a+size); }
    }

    const vao=gl.createVertexArray();
    const vbo=gl.createBuffer();
    const ebo=gl.createBuffer();
    if(!vao||!vbo||!ebo) return;

    gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER,vbo);
    gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(positions),gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ebo);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint32Array(lines),gl.STATIC_DRAW);

    const uTime=gl.getUniformLocation(program,"uTime");
    const uScroll=gl.getUniformLocation(program,"uScroll");
    const uScene=gl.getUniformLocation(program,"uScene");
    const uPointer=gl.getUniformLocation(program,"uPointer");
    const uResolution=gl.getUniformLocation(program,"uResolution");
    const uLayer=gl.getUniformLocation(program,"uLayer");
    const uPointPass=gl.getUniformLocation(program,"uPointPass");
    const uColorA=gl.getUniformLocation(program,"uColorA");
    const uColorB=gl.getUniformLocation(program,"uColorB");

    const pointer={x:0,y:0,tx:0,ty:0};
    const scroll={value:0,target:0};
    const scene={value:0,target:0};
    let raf=0;
    let last=performance.now();

    const palette=[
      [1.0,.22,.04],[.18,.65,1.0],
      [.30,.92,.49],[.78,.47,1.0],[.98,.34,.65]
    ];

    const resize=()=>{
      const dpr=Math.min(window.devicePixelRatio||1,1.5);
      canvas.width=Math.max(1,Math.floor(innerWidth*dpr));
      canvas.height=Math.max(1,Math.floor(innerHeight*dpr));
      gl.viewport(0,0,canvas.width,canvas.height);
    };
    const move=(ev:PointerEvent)=>{
      pointer.tx=(ev.clientX/innerWidth-.5)*2;
      pointer.ty=(.5-ev.clientY/innerHeight)*2;
    };
    const onScroll=()=>{
      const max=Math.max(1,document.documentElement.scrollHeight-innerHeight);
      scroll.target=scrollY/max;
    };
    const onScene=(ev:Event)=>{
      const custom=ev as CustomEvent<number>;
      scene.target=Number.isFinite(custom.detail)?custom.detail:0;
    };

    const draw=(now:number)=>{
      const dt=Math.min(.05,(now-last)/1000);
      last=now;
      pointer.x+=(pointer.tx-pointer.x)*Math.min(1,dt*4.8);
      pointer.y+=(pointer.ty-pointer.y)*Math.min(1,dt*4.8);
      scroll.value+=(scroll.target-scroll.value)*Math.min(1,dt*2.8);
      scene.value+=(scene.target-scene.value)*Math.min(1,dt*2.4);

      const index=Math.floor(scene.value)%palette.length;
      const next=(index+1)%palette.length;
      const mixV=scene.value-index;
      const a=palette[index], b=palette[next];

      gl.clearColor(0,0,0,0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
      gl.useProgram(program);
      gl.bindVertexArray(vao);
      gl.uniform1f(uTime,now);
      gl.uniform1f(uScroll,scroll.value);
      gl.uniform1f(uScene,scene.value);
      gl.uniform2f(uPointer,pointer.x,pointer.y);
      gl.uniform2f(uResolution,canvas.width,canvas.height);

      for(let layer=0;layer<3;layer++){
        gl.uniform1f(uLayer,layer);
        gl.uniform1f(uPointPass,0);
        gl.uniform3f(uColorA,a[0],a[1],a[2]);
        gl.uniform3f(uColorB,b[0],b[1],b[2]);
        gl.uniform1f(uScene,scene.value+mixV*.15);
        gl.drawElements(gl.LINES,lines.length,gl.UNSIGNED_INT,0);
      }

      gl.uniform1f(uLayer,.5);
      gl.uniform1f(uPointPass,1);
      gl.uniform3f(uColorA,1,.28,.08);
      gl.uniform3f(uColorB,1,.65,.25);
      gl.drawArrays(gl.POINTS,0,positions.length/2);

      raf=requestAnimationFrame(draw);
    };

    resize();
    onScroll();
    window.addEventListener("resize",resize);
    window.addEventListener("pointermove",move,{passive:true});
    window.addEventListener("scroll",onScroll,{passive:true});
    window.addEventListener("portfolio:scene",onScene as EventListener);
    raf=requestAnimationFrame(draw);

    return()=>{
      cancelAnimationFrame(raf);
      window.removeEventListener("resize",resize);
      window.removeEventListener("pointermove",move);
      window.removeEventListener("scroll",onScroll);
      window.removeEventListener("portfolio:scene",onScene as EventListener);
      gl.deleteBuffer(vbo);
      gl.deleteBuffer(ebo);
      gl.deleteVertexArray(vao);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  },[]);

  return <canvas className="interactiveMesh" ref={canvasRef} aria-hidden="true" />;
}


type SharedAudio = {
  ctx: AudioContext;
  master: GainNode;
  filter: BiquadFilterNode;
  pan: StereoPannerNode;
  padGain: GainNode;
  started: boolean;
  lastNote: number;
  lastTrigger: number;
  lastScrollTrigger: number;
  lastScrollY: number;
};

let sharedAudio: SharedAudio | null = null;
const soundSubscribers = new Set<(enabled: boolean) => void>();
let soundInteractionRefs = 0;
let soundInteractionCleanup: (() => void) | null = null;

const notifySoundState = (enabled: boolean) => {
  soundSubscribers.forEach((subscriber) => subscriber(enabled));
  window.dispatchEvent(new CustomEvent("portfolio:sound-state", { detail: enabled }));
};

const createSharedAudio = () => {
  if (sharedAudio) return sharedAudio;

  const AudioCtor =
    window.AudioContext ||
    (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtor) return null;

  const ctx = new AudioCtor();
  const master = ctx.createGain();
  const filter = ctx.createBiquadFilter();
  const pan = ctx.createStereoPanner();
  const padGain = ctx.createGain();

  master.gain.value = 0.34;
  filter.type = "lowpass";
  filter.frequency.value = 2600;
  filter.Q.value = 0.45;
  pan.pan.value = 0;
  padGain.gain.value = 0;

  padGain.connect(filter);
  filter.connect(pan);
  pan.connect(master);
  master.connect(ctx.destination);

  const mobile = window.matchMedia("(pointer: coarse)").matches || window.innerWidth <= 768;
  if (!mobile) {
    const padA = ctx.createOscillator();
    const padB = ctx.createOscillator();
    padA.type = "sine";
    padB.type = "triangle";
    padA.frequency.value = 146.83;
    padB.frequency.value = 220;
    padA.detune.value = -4;
    padB.detune.value = 5;
    padA.connect(padGain);
    padB.connect(padGain);
    padA.start();
    padB.start();
  }

  sharedAudio = {
    ctx,
    master,
    filter,
    pan,
    padGain,
    started: false,
    lastNote: -1,
    lastTrigger: 0,
    lastScrollTrigger: 0,
    lastScrollY: window.scrollY,
  };

  return sharedAudio;
};

const midiToFrequency = (midi: number) => 440 * Math.pow(2, (midi - 69) / 12);

const playSharedNote = (
  midi: number,
  options?: { duration?: number; gain?: number; filter?: number; detune?: number }
) => {
  const audio = sharedAudio;
  if (!audio || !audio.started || audio.ctx.state !== "running") return;

  const now = audio.ctx.currentTime;
  const duration = options?.duration ?? 0.72;
  const gainAmount = options?.gain ?? 0.16;
  const filterFrequency = options?.filter ?? 3200;
  const detune = options?.detune ?? 0;

  const osc = audio.ctx.createOscillator();
  const noteGain = audio.ctx.createGain();

  osc.type = "sine";
  osc.frequency.setValueAtTime(midiToFrequency(midi), now);
  osc.detune.setValueAtTime(detune, now);

  audio.filter.frequency.setTargetAtTime(filterFrequency, now, 0.08);

  noteGain.gain.setValueAtTime(0.0001, now);
  noteGain.gain.exponentialRampToValueAtTime(gainAmount, now + 0.028);
  noteGain.gain.exponentialRampToValueAtTime(0.012, now + Math.min(.18, duration * .3));
  noteGain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(noteGain);
  noteGain.connect(audio.filter);
  osc.start(now);
  osc.stop(now + duration + 0.03);
};

const startSharedSound = async () => {
  const audio = createSharedAudio();
  if (!audio) return false;
  if (audio.ctx.state === "suspended") await audio.ctx.resume();

  const now = audio.ctx.currentTime;
  const mobile = window.matchMedia("(pointer: coarse)").matches || window.innerWidth <= 768;
  if (!mobile) {
    audio.padGain.gain.cancelScheduledValues(now);
    audio.padGain.gain.setValueAtTime(Math.max(0.0001, audio.padGain.gain.value), now);
    audio.padGain.gain.linearRampToValueAtTime(0.12, now + 1.15);
  }

  const osc = audio.ctx.createOscillator();
  const noteGain = audio.ctx.createGain();
  osc.type = "sine";
  osc.frequency.setValueAtTime(261.63, now);
  noteGain.gain.setValueAtTime(0.0001, now);
  noteGain.gain.exponentialRampToValueAtTime(mobile ? 0.11 : 0.15, now + 0.025);
  noteGain.gain.exponentialRampToValueAtTime(0.001, now + (mobile ? 0.42 : 0.9));
  osc.connect(noteGain);
  noteGain.connect(audio.master);
  osc.start(now);
  osc.stop(now + 0.95);

  audio.started = true;
  audio.lastScrollY = window.scrollY;
  notifySoundState(true);
  return true;
};

const stopSharedSound = () => {
  const audio = sharedAudio;
  if (!audio) {
    notifySoundState(false);
    return;
  }

  const now = audio.ctx.currentTime;
  audio.padGain.gain.cancelScheduledValues(now);
  audio.padGain.gain.setValueAtTime(audio.padGain.gain.value, now);
  audio.padGain.gain.linearRampToValueAtTime(0, now + 0.45);
  audio.started = false;
  notifySoundState(false);
};

const installSharedSoundInteractions = () => {
  soundInteractionRefs += 1;
  if (soundInteractionCleanup || typeof window === "undefined") return;

  const onPointerDown = () => {
    const audio = sharedAudio;
    if (audio && audio.ctx.state === "suspended") {
      void audio.ctx.resume();
    }
  };

  const onPointerMove = (event: PointerEvent) => {
    const audio = sharedAudio;
    if (!audio || !audio.started || audio.ctx.state !== "running") return;

    const x = event.clientX / Math.max(1, innerWidth);
    const y = event.clientY / Math.max(1, innerHeight);
    const panValue = x * 2 - 1;
    const brightness = 900 + (1 - y) * 4200;

    audio.pan.pan.setTargetAtTime(panValue * 0.42, audio.ctx.currentTime, 0.08);
    audio.filter.frequency.setTargetAtTime(brightness, audio.ctx.currentTime, 0.16);

    const scale = [0, 2, 4, 7, 9, 12];
    const octave = y < 0.34 ? 2 : y < 0.67 ? 1 : 0;
    const degree = Math.min(scale.length - 1, Math.floor(x * scale.length));
    const midi = 50 + octave * 12 + scale[degree];
    const nowMs = performance.now();

    if (Math.abs(audio.lastNote - midi) < 1 || nowMs - audio.lastTrigger < 155) return;

    audio.lastNote = midi;
    audio.lastTrigger = nowMs;
    playSharedNote(midi, {
      duration: 0.72,
      gain: 0.16,
      filter: 1300 + (1 - y) * 3000,
      detune: (x - 0.5) * 16,
    });
  };

  const onScroll = () => {
    const audio = sharedAudio;
    if (!audio || !audio.started || audio.ctx.state !== "running") return;

    const currentY = window.scrollY;
    const delta = currentY - audio.lastScrollY;
    audio.lastScrollY = currentY;

    const magnitude = Math.abs(delta);
    const nowMs = performance.now();
    const mobile = window.matchMedia("(pointer: coarse)").matches || window.innerWidth <= 768;
    const minDelta = mobile ? 8 : 3;
    const minInterval = mobile ? 220 : 145;

    if (magnitude < minDelta || nowMs - audio.lastScrollTrigger < minInterval) return;

    const progress =
      currentY / Math.max(1, document.documentElement.scrollHeight - innerHeight);
    const directionOctave = delta < 0 ? 1 : 0;
    const scale = [0, 2, 4, 7, 9, 12];
    const degree = Math.min(
      scale.length - 1,
      Math.floor(Math.min(1, magnitude / (mobile ? 40 : 24)) * scale.length)
    );
    const midi = 57 + directionOctave * 12 + scale[degree];

    audio.lastScrollTrigger = nowMs;
    playSharedNote(midi, {
      duration: mobile ? 0.18 : 0.42 + Math.min(0.28, magnitude / 80),
      gain: mobile ? 0.06 : 0.10 + Math.min(0.045, magnitude / 260),
      filter: 1500 + progress * 2600,
      detune: delta < 0 ? -7 : 5,
    });
  };

  window.addEventListener("pointerdown", onPointerDown, { passive: true });
  window.addEventListener("pointermove", onPointerMove, { passive: true });
  window.addEventListener("scroll", onScroll, { passive: true });

  soundInteractionCleanup = () => {
    window.removeEventListener("pointerdown", onPointerDown);
    window.removeEventListener("pointermove", onPointerMove);
    window.removeEventListener("scroll", onScroll);
    soundInteractionCleanup = null;
  };
};

const uninstallSharedSoundInteractions = () => {
  soundInteractionRefs = Math.max(0, soundInteractionRefs - 1);
  if (soundInteractionRefs === 0 && soundInteractionCleanup) {
    soundInteractionCleanup();
  }
};

function InteractiveSound({ className = "" }: { className?: string }) {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const subscriber = (nextEnabled: boolean) => setEnabled(nextEnabled);
    soundSubscribers.add(subscriber);
    setEnabled(Boolean(sharedAudio?.started));
    installSharedSoundInteractions();

    return () => {
      soundSubscribers.delete(subscriber);
      uninstallSharedSoundInteractions();
    };
  }, []);

  const toggleSound = async () => {
    if (sharedAudio?.started) {
      stopSharedSound();
      return;
    }
    await startSharedSound();
  };

  return (
    <button
      type="button"
      className={`soundToggle ${enabled ? "isOn" : ""} ${className}`}
      onClick={toggleSound}
      aria-label={enabled ? "Mute ambient and scroll sound" : "Enable ambient and scroll sound"}
      title={enabled ? "Mute ambient and scroll sound" : "Enable ambient and scroll sound"}
    >
      <span className="soundBars" aria-hidden="true"><i /><i /><i /><i /></span>
      <span>{enabled ? "SOUND ON" : "SOUND OFF"}</span>
    </button>
  );
}

function ScrollRail() {
  return (
    <div className="scrollRail" aria-hidden="false">
      <span className="scrollRailLabel">SCROLL</span>
      <div className="scrollRailTrack">
        <span className="scrollRailPulse" />
        <span className="scrollRailFill" />
      </div>
      <div className="scrollRailEnd">
        <span className="scrollRailEndGlow" />
        <div className="scrollRailSound">
          <InteractiveSound />
        </div>
      </div>
    </div>
  );
}

function SolarSystemBackdrop() {
  return (
    <div className="solarSystem" aria-hidden="true">
      <svg className="solarFilterDefs" aria-hidden="true" width="0" height="0">
        <defs>
          <filter id="solarHeat" x="-20%" y="-20%" width="140%" height="140%">
            <feTurbulence type="fractalNoise" baseFrequency="0.012 0.018" numOctaves="2" seed="7" result="noise">
              <animate attributeName="baseFrequency" dur="9s" values="0.010 0.016;0.014 0.010;0.010 0.016" repeatCount="indefinite" />
            </feTurbulence>
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="7" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </defs>
      </svg>
      <div className="solarStars" />
      <div className="solarScene">
        <div className="solarSun"><span /><b className="solarHeat" /></div>
        <div className="solarFlare">
          <i className="flareCore" />
          <i className="flareStreak" />
          <i className="flareGhost flareGhostA" />
          <i className="flareGhost flareGhostB" />
        </div>
        <div className="solarOrbit solarOrbit1"><div className="solarPlanetTrack"><i className="solarPlanet planet1" /></div></div>
        <div className="solarOrbit solarOrbit2"><div className="solarPlanetTrack"><i className="solarPlanet planet2" /></div></div>
        <div className="solarOrbit solarOrbit3"><div className="solarPlanetTrack"><i className="solarPlanet planet3" /></div></div>
        <div className="solarOrbit solarOrbit4"><div className="solarPlanetTrack"><i className="solarPlanet planet4" /></div></div>
        <div className="solarOrbit solarOrbit5"><div className="solarPlanetTrack"><i className="solarPlanet planet5" /></div></div>
        <div className="solarLabel solarLabelSun">01 / SUN</div>
        <div className="solarLabel solarLabelSystem">SOLAR SYSTEM / SCROLL TO ZOOM OUT</div>
      </div>
    </div>
  );
}

function ProjectVisual({ project }: { project: Project }) {
  if (project.number === "01") {
    return (
      <div className="projectVisual sketchVisual">
        <div className="pvHeader"><span>SKETCH → CODE</span><span>LIVE</span></div>
        <div className="sketchWindow">
          <div className="sketchToolbar"><i /><i /><i /><span>home.sketch</span></div>
          <div className="sketchCanvas">
            <div className="wirePhone">
              <div className="wireBlock wireHero" />
              <div className="wireBlock wireLine" />
              <div className="wireBlock wireLine short" />
              <div className="wireCards"><i /><i /><i /></div>
              <div className="wireButton" />
            </div>
            <div className="sketchCursor">⌁</div>
            <div className="codeChip">&lt;Button /&gt;</div>
          </div>
        </div>
        <div className="pvBottom"><span>COMPONENT DETECTION</span><strong>RESPONSIVE</strong></div>
      </div>
    );
  }

  if (project.number === "02" || project.number === "07") {
    const isFaceFare = project.number === "07";
    return (
      <div className="projectVisual deepfakeVisual">
        <div className="scannerGrid" />
        <div className="faceScanner">
          <div className="scanFace">
            <span className="eye eyeL" /><span className="eye eyeR" />
            <i className="nose" /><i className="mouth" />
          </div>
          <div className="scanCorners" />
          <div className="scanLine" />
        </div>
        <div className="signalPanel">
          <span>{isFaceFare ? "DETECT" : "VISUAL"}</span><i />
          <span>{isFaceFare ? "MATCH" : "AUDIO"}</span><i />
          <span>{isFaceFare ? "FARE" : "TEMPORAL"}</span><i />
        </div>
        <div className="waveform"><span/><span/><span/><span/><span/><span/><span/><span/><span/><span/><span/><span/></div>
        <div className="pvStatus">{isFaceFare ? "FACEFARE / RECOGNITION" : "MULTIMODAL ANALYSIS"} <b>{isFaceFare ? "PROTOTYPE" : "RUNNING"}</b></div>
      </div>
    );
  }

  if (project.number === "03") {
    return (
      <div className="projectVisual carbonVisual">
        <div className="carbonTop"><span>CARBON / 2026</span><span>−12.4%</span></div>
        <div className="carbonOrb">
          <div className="carbonCore">2.84<small>tCO₂e</small></div>
          <div className="carbonRing ringA" />
          <div className="carbonRing ringB" />
          <div className="carbonLeaf">↗</div>
        </div>
        <div className="carbonBars">
          <i style={{height:"44%"}} /><i style={{height:"67%"}} /><i style={{height:"35%"}} /><i style={{height:"78%"}} /><i style={{height:"54%"}} /><i style={{height:"31%"}} />
        </div>
        <div className="carbonLegend"><span>ENERGY</span><span>TRAVEL</span><span>FOOD</span></div>
      </div>
    );
  }

  if (project.number === "04") {
    return (
      <div className="projectVisual carVisual">
        <div className="carTopline"><span>PRICE MODEL</span><span>REGRESSION</span></div>
        <div className="carStage">
          <div className="carGlow" />
          <div className="carShape">
            <div className="carCabin" />
            <div className="carBody" />
            <i className="wheel wheelL" /><i className="wheel wheelR" />
            <b className="headlight" />
          </div>
          <div className="carTrack" />
        </div>
        <div className="priceChart"><span/><span/><span/><span/><span/><span/><span/></div>
        <div className="priceLabel">PREDICTION <b>PRICE ESTIMATE</b></div>
      </div>
    );
  }

  if (project.number === "05") {
    return (
      <div className="projectVisual irisVisual">
        <div className="irisTopline"><span>IRIS / KNN</span><span>150 SAMPLES</span></div>
        <div className="irisFlower">
          {[0,1,2,3,4,5].map((petal) => <i key={petal} style={{"--p":petal} as React.CSSProperties} />)}
          <div className="irisCore" />
        </div>
        <div className="classifierNodes">
          <i /><i /><i /><i /><i />
          <b>SETOSA</b><b>VERSICOLOR</b><b>VIRGINICA</b>
        </div>
        <div className="irisMetric"><span>CLASSIFIER</span><strong>KNN</strong></div>
      </div>
    );
  }

  return (
    <div className="projectVisual unemploymentVisual">
      <div className="unemploymentTop"><span>UNEMPLOYMENT / TREND</span><span>2019—2025</span></div>
      <div className="unemploymentChart">
        <div className="uAxis" />
        <div className="uBars"><i/><i/><i/><i/><i/><i/><i/><i/></div>
        <svg className="trendLine" viewBox="0 0 600 220" preserveAspectRatio="none">
          <path d="M0 150 C70 128,90 160,150 106 S240 86,290 120 S370 92,420 72 S490 36,600 58" />
          <circle cx="420" cy="72" r="4" />
        </svg>
      </div>
      <div className="trendData"><span>METHOD</span><b>EDA</b><span>MODEL</span><b>LINEAR</b></div>
    </div>
  );
}
function SplitLineText({ children, className = "" }: { children: string; className?: string }) {
  return (
    <span className={`splitLineText ${className}`}>
      {children.split(" ").map((word, index) => (
        <span className="wordClip" key={`${word}-${index}`}>
          <span className="word">{word}{index < children.split(" ").length - 1 ? "\u00a0" : ""}</span>
        </span>
      ))}
    </span>
  );
}

function Reveal({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  return <div className={`reveal ${className}`} style={{ "--delay": `${delay}ms` } as React.CSSProperties}>{children}</div>;
}

function Magnetic({ children, className = "", ...props }: React.ComponentPropsWithoutRef<"a"> & { children: React.ReactNode }) {
  const ref = useRef<HTMLAnchorElement>(null);

  const onMove = (event: React.PointerEvent<HTMLAnchorElement>) => {
    const node = ref.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const x = event.clientX - rect.left - rect.width / 2;
    const y = event.clientY - rect.top - rect.height / 2;
    node.style.setProperty("--mx", `${Math.max(-12, Math.min(12, x * 0.18))}px`);
    node.style.setProperty("--my", `${Math.max(-12, Math.min(12, y * 0.18))}px`);
  };

  const reset = () => {
    ref.current?.style.setProperty("--mx", "0px");
    ref.current?.style.setProperty("--my", "0px");
  };

  return <a {...props} ref={ref} className={`magnetic ${className}`} onPointerMove={onMove} onPointerLeave={reset}>{children}</a>;
}

export default function Home() {
  const [activeProject, setActiveProject] = useState(0);
  const [copied, setCopied] = useState(false);
  const [loaded, setLoaded] = useState(false);
  
  const selected = useMemo(() => projects[activeProject], [activeProject]);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = window.setTimeout(() => setLoaded(true), reduce ? 0 : 850);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const mobile = window.matchMedia("(pointer: coarse)").matches || window.innerWidth <= 768;
    const lenis = mobile ? null : new Lenis({
      autoRaf: false,
      anchors: true,
      lerp: 0.075,
      smoothWheel: true,
      wheelMultiplier: 0.84,
      syncTouch: false,
      respectReducedMotion: true,
    });

    const tick = (time:number) => {
      if (lenis) lenis.raf(time * 1000);
    };

    if (lenis) {
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    }

    const root=document.documentElement;
    const onMove=(event:PointerEvent)=>{
      root.style.setProperty("--cursor-x", `${event.clientX}px`);
      root.style.setProperty("--cursor-y", `${event.clientY}px`);
    };
    window.addEventListener("pointermove",onMove,{passive:true});

    const sections=Array.from(document.querySelectorAll<HTMLElement>("section[id]"));
    const sectionMap:Record<string,number>={top:0,works:1,about:2,skills:3,contact:4};
    const sceneObservers=sections.map((section)=>{
      const io=new IntersectionObserver((entries)=>{
        entries.forEach((entry)=>{
          if(entry.isIntersecting){
            const scene=sectionMap[section.id] ?? 3;
            window.dispatchEvent(new CustomEvent("portfolio:scene",{detail:scene}));
          }
        });
      },{threshold:.3});
      io.observe(section);
      return io;
    });

    const ctx=gsap.context(()=>{
      if(!reduce){
        gsap.utils.toArray<HTMLElement>(".reveal").forEach((el)=>{
          if (el.closest(".heroTitle")) return;
          const delay = Number.parseInt(el.style.getPropertyValue("--delay")) || 0;
          gsap.fromTo(el,
            { y: 55, opacity: 0, filter: "blur(8px)" },
            {
              y: 0, opacity: 1, filter: "blur(0px)",
              duration: .9, delay: delay / 1000,
              ease: "expo.out",
              scrollTrigger: {
                trigger: el,
                start: "top 91%",
                once: true
              }
            }
          );
        });

        gsap.set(".heroName .reveal",{opacity:1,yPercent:0});
        gsap.fromTo(".heroName .reveal",
          {yPercent:115,opacity:0},
          {yPercent:0,opacity:1,duration:1.15,delay:.22,stagger:.12,ease:"expo.out"}
        );

        gsap.fromTo(".heroTitleWrap",
          {y:48, opacity:0},
          {y:0, opacity:1, duration:1.05, delay:.05, ease:"expo.out"}
        );
        gsap.to(".heroTitleWrap",{yPercent:-14,rotateX:1.5,scrollTrigger:{
          trigger:".heroStage",start:"top top",end:"bottom top",scrub:1.2
        }});

        gsap.utils.toArray<HTMLElement>(".sectionHead h2").forEach((el)=>{
          gsap.fromTo(el,{y:90,rotate:1.5,opacity:0},{
            y:0,rotate:0,opacity:1,duration:1.15,ease:"expo.out",
            scrollTrigger:{trigger:el,start:"top 88%",once:true}
          });
        });

        gsap.utils.toArray<HTMLElement>(".aboutLead,.aboutCopy,.selectedVisual,.contactBig,.socialGrid").forEach((el,i)=>{
          gsap.fromTo(el,{y:70,opacity:0,filter:"blur(8px)"},{
            y:0,opacity:1,filter:"blur(0px)",duration:.95,delay:i*.035,ease:"power3.out",
            scrollTrigger:{trigger:el,start:"top 88%",once:true}
          });
        });

        gsap.utils.toArray<HTMLElement>(".projectVisual").forEach((el)=>{
          gsap.to(el,{yPercent:-5,scrollTrigger:{trigger:el, start:"top bottom",end:"bottom top",scrub:1.4}});
        });

        gsap.utils.toArray<HTMLElement>(".skillWall > .reveal").forEach((el,i)=>{
          gsap.fromTo(el,{y:35,rotate: i%2?-2:2,opacity:0},{
            y:0,rotate:0,opacity:1,duration:.7,delay:(i%6)*.045,ease:"back.out(1.5)",
            scrollTrigger:{trigger:el,start:"top 92%",once:true}
          });
        });

        gsap.to(".contactSection",{backgroundPosition:"50% 20%",scrollTrigger:{
          trigger:".contactSection",start:"top bottom",end:"bottom top",scrub:1.2
        }});
      } else {
        gsap.set(".reveal,.sectionHead h2,.aboutLead,.aboutCopy,.selectedVisual,.contactBig,.socialGrid",{
          opacity:1,y:0,filter:"none"
        });
      }
    });

    ScrollTrigger.refresh();

    const onScroll=()=>{
      const max=Math.max(1,document.documentElement.scrollHeight-innerHeight);
      const progress=scrollY/max;
      const solarProgress=Math.min(1,scrollY/Math.max(1,innerHeight*7.2));
      root.style.setProperty("--scroll-progress",String(progress));
      root.style.setProperty("--solar-progress",String(solarProgress));
    };
    window.addEventListener("scroll",onScroll,{passive:true});
    onScroll();

    return()=>{
      ctx.revert();
      sceneObservers.forEach((io)=>io.disconnect());
      window.removeEventListener("pointermove",onMove);
      window.removeEventListener("scroll",onScroll);
      if (lenis) {
        gsap.ticker.remove(tick);
        lenis.destroy();
      }
    };
  },[]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText("s.rishikumar04@gmail.com");
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      window.location.href = "mailto:s.rishikumar04@gmail.com";
    }
  };

  return (
    <main className={`site ${loaded ? "siteLoaded" : ""}`}>
      <InteractiveMesh />
      <SolarSystemBackdrop />
      <div className="ambientOrbs" aria-hidden="true"><span/><span/><span/></div>
      <div className="loader" aria-hidden={!loaded}>
        <div className="loaderTop"><span>RISHI KUMAR</span><span>2026</span></div>
        <div className="loaderCounter">0<span>%</span></div>
        <div className="loaderBar"><span /></div>
        <div className="loaderBottom"><span>MACHINE LEARNING / AI / COMPUTER VISION</span><span>CHENNAI, INDIA</span></div>
      </div>

      <div className="cursor">
        <span className="cursorDot" />
        <span className="cursorRing" />
      </div>

      <ScrollRail />

      <header className="topbar">
        <a href="#top" className="wordmark">RISHI KUMAR<span>.</span></a>
        <p className="descriptor">
          MACHINE LEARNING ENGINEER<br />
          AI · COMPUTER VISION · DATA
        </p>
        <nav className="topnav">
          <a href="#works">Works</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <section id="top" className="heroStage">
        <div className="heroTopline">
          <span>00 — INTRO</span>
          <span>CHENNAI, INDIA</span>
          <span>AVAILABLE FOR OPPORTUNITIES</span>
        </div>

        <div className="heroTitleWrap">
          <Reveal className="heroMicro"><span>01 / RISHI KUMAR</span></Reveal>
          <h1 className="heroName">
            <Reveal delay={100}><span>RISHI</span></Reveal>
            <Reveal delay={180}><span>KUMAR<span className="accentText">.</span></span></Reveal>
          </h1>
          <Reveal className="heroHeadline" delay={280}>
            <span>MACHINE LEARNING</span>
            <span>ENGINEER · AI · COMPUTER VISION</span>
          </Reveal>
          <Reveal className="heroSoundReveal heroSoundFloat" delay={340}>
            <InteractiveSound />
          </Reveal>
          <div className="heroUtility">
            <Reveal className="heroDescription" delay={390}>
              <p>I design machine learning, computer vision and data products where models become useful, understandable software.</p>
            </Reveal>
            <Reveal className="heroHeroCTA" delay={420}>
              <a href="#works">EXPLORE SELECTED WORK <MoveUpRight size={15} strokeWidth={1.7} /></a>
            </Reveal>
            <Reveal className="heroMeta" delay={470}>
              <span>PYTHON / PYTORCH / OPENCV / NEXT.JS</span>
              <span>SCROLL ↓</span>
            </Reveal>
          </div>
        </div>

        <div className="heroSideNote">
          <Reveal delay={450}>
            <span>SCROLL TO EXPLORE</span>
            <span className="sideArrow">↓</span>
          </Reveal>
        </div>

        <div className="heroFooter">
          <span>OPEN TO WORK</span>
          <span>PYTHON / PYTORCH / NEXT.JS</span>
          <span>01 / 04</span>
        </div>
      </section>

      <div className="scrollProgress" aria-hidden="true"><span /></div>

      <section className="tickerSection">
        <div className="tickerTrack">
          <span>AI ENGINEERING</span><b>✳</b><span>MACHINE LEARNING</span><b>✳</b><span>COMPUTER VISION</span><b>✳</b>
          <span>AI ENGINEERING</span><b>✳</b><span>MACHINE LEARNING</span><b>✳</b><span>COMPUTER VISION</span><b>✳</b>
        </div>
      </section>

      <section id="works" className="worksSection sectionShell">
        <div className="sectionHead">
          <span className="sectionNumber">01</span>
          <div>
            <p className="eyebrow">SELECTED WORKS</p>
            <h2><SplitLineText>PROJECTS</SplitLineText><br /><em><SplitLineText>IN MOTION.</SplitLineText></em></h2>
          </div>
          <p className="sectionMeta">{String(projects.length).padStart(2, "0")} PROJECTS<br />CLICK A PROJECT TO OPEN</p>
        </div>

        <div className="workIndex">
          <div className="workList">
            {projects.map((project, index) => {
              const isActive = activeProject === index;
              return (
                <Reveal key={project.title} delay={index * 45} className={`workReveal ${isActive ? "activeReveal" : ""}`}>
                  <div
                    className={`workRow ${isActive ? "isActive" : ""}`}
                    onMouseEnter={() => setActiveProject(index)}
                  >
                    <a
                      href={project.href}
                      target="_blank"
                      rel="noreferrer"
                      className="workLink"
                      onPointerDown={(event) => {
                        if (event.pointerType === "touch") {
                          setActiveProject(index);
                        }
                      }}
                      onClick={(event) => {
                        if (window.matchMedia("(pointer: coarse)").matches) {
                          event.preventDefault();
                          setActiveProject(index);
                          window.requestAnimationFrame(() => {
                            document.querySelector(".selectedVisual")?.scrollIntoView({
                              behavior: "smooth",
                              block: "center",
                            });
                          });
                        }
                      }}
                    >
                      <span className="workNo">{project.number}</span>
                      <span className="workTitle">{project.title}</span>
                      <span className="workType">{project.category}</span>
                      <span className="workYear">{project.year}</span>
                      <MoveUpRight size={16} className="workArrow" />
                    </a>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <aside className="selectedVisual">
            <div
              key={selected.title}
              className="selectedFrame"
              onPointerMove={(event) => {
                const rect = event.currentTarget.getBoundingClientRect();
                const x = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
                const y = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
                event.currentTarget.style.setProperty("--tilt-x", `${y * -4}deg`);
                event.currentTarget.style.setProperty("--tilt-y", `${x * 5}deg`);
                event.currentTarget.style.setProperty("--px", `${x * 18}px`);
                event.currentTarget.style.setProperty("--py", `${y * 18}px`);
              }}
              onPointerLeave={(event) => {
                event.currentTarget.style.setProperty("--tilt-x", "0deg");
                event.currentTarget.style.setProperty("--tilt-y", "0deg");
                event.currentTarget.style.setProperty("--px", "0px");
                event.currentTarget.style.setProperty("--py", "0px");
              }}
            >
              <ProjectVisual project={selected} />
              <div className="selectedInfo">
                <div>
                  <span>{selected.category}</span>
                  <strong>{selected.title}</strong>
                </div>
                <span>{selected.year}</span>
              </div>
            </div>
            <p className="selectedDescription">{selected.description}</p>
            {selected.number === "07" && <p className="selectedDescription">{selected.tech}</p>}
            <div className="selectedLinks">
              <a href={selected.href} target="_blank" rel="noreferrer">GitHub <MoveUpRight size={13} /></a>
              {selected.live && <a href={selected.live} target="_blank" rel="noreferrer">Live site <MoveUpRight size={13} /></a>}
            </div>
          </aside>
        </div>
      </section>

      <section id="about" className="aboutSection sectionShell">
        <div className="sectionHead">
          <span className="sectionNumber">02</span>
          <div>
            <p className="eyebrow">ABOUT / EXPERIENCE</p>
            <h2><SplitLineText>MODEL</SplitLineText><br /><em><SplitLineText>TO PRODUCT.</SplitLineText></em></h2>
          </div>
          <p className="sectionMeta">DRYTIS · GRADTWIN · COGNIBOT<br />PROFESSIONAL EXPERIENCE</p>
        </div>

        <div className="aboutGrid">
          <Reveal className="aboutLead">
            <p className="bigStatement">I like the part where an experiment stops being a notebook and starts behaving like a product.</p>
            <div className="aboutSignal">
              <span>CURRENT FOCUS</span>
              <strong>AI PRODUCT ENGINEERING</strong>
              <span>CHENNAI · INDIA</span>
            </div>
          </Reveal>
          <Reveal className="aboutCopy" delay={120}>
            <p>At Drytis, I work as an Artificial Intelligence Engineer, contributing to AI-focused engineering work.</p>
            <p>At GradTwin, I contributed to real-time client work, supporting practical project tasks and learning to work against client requirements.</p>
            <p>At Cognibot, I worked across model output review, data quality, Python ETL automation, reporting, validation and documentation.</p>
            <p>My projects follow the same loop: <strong>build → validate → improve.</strong></p>
            <div className="factGrid">
              <div><strong>20/20</strong><span>SketchMaster cases validated</span></div>
              <div><strong>12.25ms</strong><span>average inference time</span></div>
              <div><strong>22%</strong><span>output reduction after optimization</span></div>
              <div><strong>7.30</strong><span>graduated CGPA / 10</span></div>
            </div>
          </Reveal>
          <Reveal className="careerRail" delay={220}>
            <div><span>NOV 2026 — PRESENT</span><strong>DRYTIS</strong><small>ARTIFICIAL INTELLIGENCE ENGINEER</small></div>
            <div><span>01 MAR 2026 — 01 JUN 2026</span><strong>GRADTWIN</strong><small>DATA ANALYST · 4-MONTH INTERNSHIP · REAL-TIME CLIENT WORK</small></div>
            <div><span>09.2025 — 10.2025</span><strong>COGNIBOT</strong><small>MACHINE LEARNING INTERN</small></div>
            <div><span>02.2025</span><strong>NSIC</strong><small>AI MODEL DEVELOPMENT USING MLOPS</small></div>
            <div><span>02.2026</span><strong>DELOITTE</strong><small>DATA ANALYTICS & VISUALISATION</small></div>
          </Reveal>
        </div>

        <div className="educationBlock">
          <div className="educationHeading">
            <span className="eyebrow">EDUCATION</span>
            <span className="educationIndex">01 / ACADEMIC BACKGROUND</span>
          </div>
          <div className="educationCard">
            <div className="educationMain">
              <span className="educationDegree">B.E. · COMPUTER SCIENCE AND ENGINEERING (DATA SCIENCE)</span>
              <h3>Sathyabama Institute of Science and Technology</h3>
              <p>Chennai, Tamil Nadu</p>
            </div>
            <div className="educationMeta">
              <strong>7.30 <small>/ 10 CGPA</small></strong>
              <span>GRADUATED · 2026</span>
            </div>
          </div>
        </div>
      </section>

      <section id="skills" className="skillsSection sectionShell">
        <div className="sectionHead">
          <span className="sectionNumber">03</span>
          <div>
            <p className="eyebrow">TOOLS / STACK</p>
            <h2><SplitLineText>THINGS</SplitLineText><br /><em><SplitLineText>I BUILD WITH.</SplitLineText></em></h2>
          </div>
        </div>
        <div className="skillsIntro">
          <Reveal><p>Tools I use to turn models, data and ideas into working applications.</p></Reveal>
          <Reveal delay={90}><span>18 CORE TOOLS / 04 DOMAINS</span></Reveal>
        </div>
        <div className="skillWall">
          {skills.map((skill, index) => (
            <Reveal key={skill} delay={index * 22}>
              <span>{skill}</span>
            </Reveal>
          ))}
        </div>
        <div className="skillFooter">
          <span>ML / AI</span><span>COMPUTER VISION</span><span>WEB / APIS</span><span>CLOUD / DEV</span>
        </div>
      </section>

      <section id="contact" className="contactSection sectionShell">
        <div className="sectionHead">
          <span className="sectionNumber">04</span>
          <div>
            <p className="eyebrow">CONTACT</p>
            <h2><SplitLineText>LET&apos;S MAKE</SplitLineText><br /><em><SplitLineText>SOMETHING USEFUL.</SplitLineText></em></h2>
          </div>
        </div>

        <div className="contactGrid">
          <Reveal className="contactBig">
            <div className="contactPrompt">HAVE AN IDEA,<br /><em>PROJECT, OR ROLE?</em></div>
            <button onClick={copyEmail} className="emailButton" type="button">
              <span>{copied ? "EMAIL COPIED" : "s.rishikumar04@gmail.com"}</span>
              <Copy size={17} />
            </button>
            <div className="contactMicro">AVAILABLE FOR INTERNSHIPS / ENTRY-LEVEL ROLES / AI & ML PROJECTS</div>
          </Reveal>

          <Reveal className="socialGrid" delay={130}>
            <Magnetic className="socialItem" href="https://github.com/Rixshi04" target="_blank" rel="noreferrer">GitHub <span>GH</span></Magnetic>
            <Magnetic className="socialItem" href="https://www.linkedin.com/in/rishi-kumar-632a58152/" target="_blank" rel="noreferrer">LinkedIn <span>in</span></Magnetic>
            <Magnetic className="socialItem" href="mailto:s.rishikumar04@gmail.com">Email <Mail size={15} /></Magnetic>
          </Reveal>
        </div>
      </section>

      <footer className="footer">
        <span>© 2026 RISHI KUMAR</span>
        <span>BUILT WITH NEXT.JS · TYPESCRIPT</span>
        <a href="#top">BACK TO TOP ↑</a>
      </footer>
    </main>
  );
}
