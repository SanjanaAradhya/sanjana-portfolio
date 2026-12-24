import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail, Download, Menu, X, Code2, Database, BrainCircuit, Layers3, Sparkles } from "lucide-react";

const projects = [
  {id:"01", title:"Intelligent Exam Seating", category:"AI / AUTOMATION", desc:"An AI-assisted exam seating platform designed to allocate 500+ students while respecting room capacity, subject separation and seating constraints.", stack:["Python","Flask","MySQL","Genetic Algorithm","Graph Coloring"], metric:"500+", metricText:"STUDENTS", github:"https://github.com/SanjanaAradhya?tab=repositories"},
  {id:"02", title:"ECHO EATS", category:"VOICE / COMMERCE", desc:"A voice-assisted food ordering experience combining speech recognition, text-to-speech, cart and order workflows, REST APIs and payment integration.", stack:["Django","React","REST APIs","Speech Recognition","Razorpay"], metric:"VOICE", metricText:"LED ORDERING", github:"https://github.com/SanjanaAradhya?tab=repositories"},
  {id:"03", title:"Online Voting System", category:"WEB / SECURITY", desc:"A responsive voting platform with role-based authentication, election workflows, data integrity and real-time result tabulation.", stack:["HTML","CSS","JavaScript","SQL","Authentication"], metric:"01", metricText:"VOTE PER USER", github:"https://github.com/SanjanaAradhya?tab=repositories"}
];
const skills = [
  {icon:Code2,title:"Development",text:"Python · JavaScript · ReactJS · Django · HTML5 · CSS3 · Bootstrap"},
  {icon:Database,title:"Data & APIs",text:"SQL · MySQL · REST APIs · Pandas · NumPy"},
  {icon:BrainCircuit,title:"Problem solving",text:"DSA · OOP · DBMS · AI/ML fundamentals · Scikit-learn"},
  {icon:Layers3,title:"Workflow",text:"Git · GitHub · VS Code · Streamlit · Matplotlib · Seaborn"}
];
const reveal = {hidden:{opacity:0,y:34},show:{opacity:1,y:0,transition:{duration:.7,ease:[.2,.7,.2,1]}}};

function ParticleField(){
 const canvasRef=useRef(null);
 useEffect(()=>{
  const canvas=canvasRef.current;
  if(!canvas) return;
  const reduced=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  if(reduced) return;
  const ctx=canvas.getContext("2d",{alpha:true});
  if(!ctx) return;
  let raf=0, particles=[], w=0, h=0, lastFrame=0, stopped=false;
  const pointer={x:-1000,y:-1000};
  const resize=()=>{
   const dpr=Math.min(window.devicePixelRatio||1,1.5);
   w=canvas.clientWidth; h=canvas.clientHeight;
   canvas.width=Math.max(1,Math.floor(w*dpr)); canvas.height=Math.max(1,Math.floor(h*dpr));
   ctx.setTransform(dpr,0,0,dpr,0,0);
   const mobile=window.matchMedia?.("(max-width: 700px)").matches;
   const count=mobile?14:Math.min(30,Math.max(16,Math.floor(w/42)));
   particles=Array.from({length:count},()=>({x:Math.random()*w,y:Math.random()*h,vx:(Math.random()-.5)*.16,vy:(Math.random()-.5)*.16,r:Math.random()*1.3+.45,p:Math.random()*Math.PI*2}));
  };
  const move=e=>{const r=canvas.getBoundingClientRect();pointer.x=e.clientX-r.left;pointer.y=e.clientY-r.top;};
  const draw=now=>{
   if(stopped) return;
   raf=requestAnimationFrame(draw);
   if(now-lastFrame<(window.matchMedia?.("(max-width: 700px)").matches?66:50)) return;
   lastFrame=now;
   ctx.clearRect(0,0,w,h);
   for(let i=0;i<particles.length;i++){
    const p=particles[i]; p.x+=p.vx; p.y+=p.vy; p.p+=.012;
    if(p.x<0||p.x>w)p.vx*=-1; if(p.y<0||p.y>h)p.vy*=-1;
    const dx=p.x-pointer.x,dy=p.y-pointer.y,d=Math.hypot(dx,dy);
    if(d<100&&d>0){p.x+=dx/d*.2;p.y+=dy/d*.2;}
    ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
    ctx.fillStyle=`rgba(210,174,255,${.22+.2*(Math.sin(p.p)+1)/2})`;ctx.fill();
    for(let j=i+1;j<particles.length;j++){
     const q=particles[j],dist=Math.hypot(p.x-q.x,p.y-q.y);
     if(dist<82){ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);ctx.strokeStyle=`rgba(164,115,226,${(1-dist/82)*.12})`;ctx.lineWidth=.6;ctx.stroke();}
    }
   }
  };
  const onVisibility=()=>{if(document.hidden){stopped=true;cancelAnimationFrame(raf);}else if(stopped){stopped=false;lastFrame=0;raf=requestAnimationFrame(draw);}};
  resize(); raf=requestAnimationFrame(draw);
  window.addEventListener("resize",resize,{passive:true});
  document.addEventListener("visibilitychange",onVisibility);
  const leave=()=>{pointer.x=-1000;pointer.y=-1000;};
  canvas.addEventListener("pointermove",move,{passive:true});
  canvas.addEventListener("pointerleave",leave,{passive:true});
  return()=>{stopped=true;cancelAnimationFrame(raf);window.removeEventListener("resize",resize);document.removeEventListener("visibilitychange",onVisibility);canvas.removeEventListener("pointermove",move);canvas.removeEventListener("pointerleave",leave);};
 },[]);
 return <canvas ref={canvasRef} className="particle-field" aria-hidden="true"/>;
}

function InView({children,className=""}){return <motion.div className={className} variants={reveal} initial={false} whileInView="show" viewport={{once:true,amount:.08,margin:"0px 0px -40px 0px"}}>{children}</motion.div>}

export default function App(){
 const [menu,setMenu]=useState(false);
 const {scrollYProgress}=useScroll(); const scaleX=useTransform(scrollYProgress,[0,1],[0,1]);
 return <div className="site">
  <motion.div className="scroll-progress" style={{scaleX}}/>
  <div className="cosmic-backdrop"/><ParticleField/><div className="noise"/>
  <header className="nav">
   <a className="logo" href="#home">S<span>.</span>BS</a>
   <div className="nav-status"><i/> AVAILABLE FOR IT OPPORTUNITIES</div>
   <button className="menu-btn" onClick={()=>setMenu(!menu)} aria-label="Toggle navigation">{menu?<X/>:<Menu/>}</button>
   <nav className={menu?"nav-links opened":"nav-links"}>{[["About","about"],["Work","work"],["Skills","skills"],["Contact","contact"]].map(([n,id])=><a key={id} href={`#${id}`} onClick={()=>setMenu(false)}>{n}</a>)}<a className="nav-cta" href="mailto:sanjanabs315@gmail.com">LET'S TALK ↗</a></nav>
  </header>
  <main id="home">
   <section className="hero">
    <div className="hero-meta"><span>PORTFOLIO — 2026 / PERSONAL UNIVERSE</span><span>BENGALURU, INDIA <b className="live-dot"/></span></div>
    <div className="hero-main">
     <div className="hero-copy">
      <motion.div className="hello" initial={{opacity:0,x:-20}} animate={{opacity:1,x:0}} transition={{delay:.15}}><Sparkles size={15}/> HELLO, I'M SANJANA B S</motion.div>
      <motion.h1 initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} transition={{duration:.8,delay:.2}}>I TURN<br/><span className="outline">IDEAS</span><br/><span className="orange">INTO CODE.</span></motion.h1>
      <motion.p initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.8}}>Computer Science graduate building thoughtful web experiences with Python, React and a little bit of AI. Curious by nature. Developer by practice.</motion.p>
      <motion.div className="hero-actions" initial={{opacity:0,y:15}} animate={{opacity:1,y:0}} transition={{delay:1}}><a className="button-solid" href="#work">EXPLORE MY WORK <ArrowDown size={16}/></a><a className="under-link" href="/resume.pdf" target="_blank">VIEW RESUME ↗</a></motion.div>
     </div>
     <motion.div className="hero-visual" initial={{opacity:0,scale:.88,rotate:3}} animate={{opacity:1,scale:1,rotate:0}} transition={{duration:1,delay:.35}}>
      <div className="visual-orbit orbit-a"/><div className="visual-orbit orbit-b"/><div className="orbit-node node-a">01</div><div className="orbit-node node-b">✳</div>
      <div className="photo-card"><img src="/profile.webp" alt="Sanjana B S portrait" loading="eager" fetchPriority="high" decoding="async"/><div className="photo-caption">THE MIND<br/>BEHIND THE<br/>BUILD <b>✳</b></div></div>
      <div className="float-chip chip-one">PYTHON <span>↗</span></div><div className="float-chip chip-two">REACT / DJANGO</div>
      <div className="visual-stamp">CURIOUS<br/>BY DESIGN</div><div className="scroll-cue">SCROLL<br/><span>↓</span></div>
     </motion.div>
    </div>
    <div className="hero-foot"><span>SCROLL TO EXPLORE <ArrowDown size={14}/></span><span>CODE · CREATE · REPEAT</span></div>
   </section>
   <div className="marquee"><div>THINK IN SYSTEMS <b>✳</b> BUILD WITH PURPOSE <b>✳</b> KEEP EXPLORING <b>✳</b> THINK IN SYSTEMS <b>✳</b> BUILD WITH PURPOSE <b>✳</b> KEEP EXPLORING <b>✳</b></div></div>
   <section className="about section" id="about">
    <InView><div className="section-label">01 / THE PERSON</div><div className="about-layout"><h2>Curiosity<br/>meets <em>creation.</em></h2><div className="about-copy"><p className="large">I’m a Computer Science and Engineering graduate who enjoys making technology feel simple, useful and human.</p><p>I graduated from Government Sri Krishna Rajendra Silver Jubilee Technological Institute, Bangalore, with a CGPA of <b>8.8 / 10</b>. At QSpiders, I trained as a Python Full Stack Intern, working with Python, Django, React, JavaScript, MySQL and REST APIs.</p><p>I like learning by building, breaking down problems and improving a solution one thoughtful step at a time.</p><div className="stats"><div><b>8.8</b><small>CGPA / 10</small></div><div><b>2026</b><small>GRADUATE</small></div><div><b>03</b><small>FEATURED BUILDS</small></div></div></div></div></InView>
   </section>
   <section className="work section" id="work">
    <InView><div className="section-label">02 / SELECTED WORK</div><div className="work-heading"><h2>Ideas made<br/><em>real.</em></h2><p>Three projects. Different challenges. One consistent goal: make the experience work better.</p></div></InView>
    <div className="project-list">{projects.map((p,i)=><InView key={p.id} className={`project-row project-tone-${i+1}`}><div className="project-number">{p.id}<span> / 03</span></div><div className="project-content"><div className="project-category">{p.category}</div><h3>{p.title}</h3><p>{p.desc}</p><div className="tags">{p.stack.map(t=><span key={t}>{t}</span>)}</div><a className="project-live" href={p.github} target="_blank" rel="noreferrer" aria-label={`Browse Sanjana’s GitHub repositories for ${p.title}`}><i/><span>FIND REPOSITORY ON GITHUB</span><b>↗</b></a></div><div className="project-art"><div className="art-ring"/><div className="art-number">{p.metric}</div><div className="art-label">{p.metricText}</div><div className="art-cross">✳</div><div className="art-corner">CASE STUDY<br/>NO. {p.id}</div></div></InView>)}</div>
   </section>
   <section className="skills section" id="skills">
    <InView><div className="section-label">03 / THE TOOLKIT</div><div className="skills-heading"><h2>A toolkit for<br/><em>what’s next.</em></h2><p>A growing set of skills, backed by curiosity and a practical, build-first mindset.</p></div></InView>
    <div className="skill-grid">{skills.map((s,i)=>{const Icon=s.icon;return <InView key={s.title} className="skill-card"><div className="skill-top"><Icon size={23}/><span>0{i+1}</span></div><h3>{s.title}</h3><p>{s.text}</p></InView>})}</div>
    <InView className="education"><div><span className="section-label">EDUCATION / EXPERIENCE</span><h3>Learning is<br/>part of the job.</h3></div><div className="edu-list"><article><small>JAN — MAY 2026 / INTERNSHIP</small><b>Python Full Stack Intern · QSpiders</b><p>Worked on ECHO EATS and full-stack development workflows.</p></article><article><small>2022 — 2026 / EDUCATION</small><b>B.E. Computer Science & Engineering</b><p>Government Sri Krishna Rajendra Silver Jubilee Technological Institute, Bangalore · CGPA 8.8.</p></article></div></InView>
   </section>
   <section className="contact section" id="contact"><InView><div className="section-label">04 / YOUR TURN</div><div className="contact-inner"><div><h2>LET'S BUILD<br/><em>WHAT’S NEXT.</em></h2><p>Looking for an opportunity to contribute, learn and grow as a Software Engineer, Python Developer or Full-Stack Developer.</p><a className="email-link" href="mailto:sanjanabs315@gmail.com">sanjanabs315@gmail.com <ArrowUpRight/></a></div><div className="contact-side"><span>HAVE A ROLE IN MIND?</span><a href="mailto:sanjanabs315@gmail.com" className="contact-circle">SAY<br/>HELLO ↗</a></div></div><div className="socials"><a href="https://linkedin.com/in/sanjana-b-s-4b9094280" target="_blank" rel="noreferrer"><Linkedin size={16}/> LINKEDIN</a><a href="tel:+919738100092">+91 97381 00092</a><a href="/resume.pdf" target="_blank"><Download size={16}/> RESUME</a><span>© 2026 SANJANA B S</span></div></InView></section>
  </main>
  <footer><a className="logo" href="#home">S<span>.</span>BS</a><span>MADE WITH CURIOSITY · BUILT WITH PURPOSE</span><a href="#home">BACK TO TOP ↑</a></footer>

 </div>
}
