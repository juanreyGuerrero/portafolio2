import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowRight, ArrowUpRight, Code2, Mail, MapPin, Menu, MonitorSmartphone, X } from 'lucide-react'
import './App.css'

const work = [
  { no: '01', title: 'MusicFlow', type: 'Aplicación móvil · Música', text: 'Una experiencia de streaming para descubrir música, crear listas y disfrutar cada reproducción.', tools: ['Flutter', 'Dart', 'Firebase'], kind: 'music', live: 'https://1drv.ms/p/c/0bff7bc00afc723f/EaoKbQKsRZ5AuSf1nlxfhgoBkU9SZ_T6UKoZUl9QTPQfjg?e=4C3u62', code: 'https://github.com/juanreyGuerrero/musicflow' },
  { no: '02', title: 'CGT DO SRL', type: 'Sitio web · Energía y seguridad', text: 'Presencia digital para una empresa dominicana de energía solar, cámaras y soluciones web.', tools: ['Vue.js', 'SQL', 'Docker'], kind: 'solar', live: 'https://cgt.do/' },
  { no: '03', title: 'TransporteRD', type: 'Plataforma · Transporte empresarial', text: 'Gestión de empresas y pasajeros con invitaciones digitales y control de abordaje mediante código QR.', tools: ['Flutter', 'Supabase', 'QR'], kind: 'transport', live: 'https://github.com/juanreyGuerrero/transporteRD', code: 'https://github.com/juanreyGuerrero/transporteRD' },
  { no: '04', title: 'deeXy', type: 'Asistente virtual · IA', text: 'Asistente inteligente para apoyar el trabajo con generación de texto, imágenes y video.', tools: ['Flutter', 'ChatGPT API'], kind: 'ai', live: 'https://github.com/juanreyGuerrero/chat-flutter', code: 'https://github.com/juanreyGuerrero/chat-flutter' },
]
const stacks = [
  ['01', 'Frontend', ['React', 'TypeScript', 'Vue.js', 'Tailwind CSS']],
  ['02', 'Backend', ['Node.js', 'Python', 'Express', 'Django', 'REST APIs']],
  ['03', 'Mobile & tools', ['Flutter', 'Git', 'Docker', 'AWS', 'Figma', 'Jira']],
]
const reveal = { hidden: { opacity: 0, y: 22 }, visible: { opacity: 1, y: 0, transition: { duration: .6, ease: [.22, 1, .36, 1] } } }
function Constellation({ reduced }) {
  const canvasRef = useRef(null)
  useEffect(() => {
    const canvas = canvasRef.current
    const host = canvas?.parentElement
    const ctx = canvas?.getContext('2d')
    if (!canvas || !host || !ctx) return
    let width = 0, height = 0, frame = 0
    let pointer = { x: -1000, y: -1000 }
    let points = []
    const resize = () => {
      const box = host.getBoundingClientRect()
      const ratio = Math.min(window.devicePixelRatio || 1, 2)
      width = box.width; height = box.height
      canvas.width = Math.round(width * ratio); canvas.height = Math.round(height * ratio)
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
      const count = Math.max(34, Math.min(88, Math.round(width * height / 12500)))
      points = Array.from({ length: count }, () => ({ x: Math.random() * width, y: Math.random() * height, vx: (Math.random() - .5) * .24, vy: (Math.random() - .5) * .24, r: Math.random() * 1.25 + .7 }))
      draw()
    }
    const move = event => {
      const box = host.getBoundingClientRect()
      pointer = { x: event.clientX - box.left, y: event.clientY - box.top }
      if (reduced) draw()
    }
    const leave = () => { pointer = { x: -1000, y: -1000 }; if (reduced) draw() }
    const draw = () => {
      ctx.clearRect(0, 0, width, height)
      const reach = Math.min(150, Math.max(105, width * .12))
      for (let i = 0; i < points.length; i++) {
        const a = points[i]
        if (!reduced) {
          a.x += a.vx; a.y += a.vy
          if (a.x < 0 || a.x > width) a.vx *= -1
          if (a.y < 0 || a.y > height) a.vy *= -1
          const dx = pointer.x - a.x, dy = pointer.y - a.y, distance = Math.hypot(dx, dy)
          if (distance < 145 && distance > 0) { a.x += dx / distance * .16; a.y += dy / distance * .16 }
        }
        for (let j = i + 1; j < points.length; j++) {
          const b = points[j], distance = Math.hypot(a.x - b.x, a.y - b.y)
          if (distance < reach) {
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y)
            ctx.strokeStyle = 'rgba(194,249,112,' + ((1 - distance / reach) * .22) + ')'; ctx.lineWidth = .7; ctx.stroke()
          }
        }
        const near = Math.hypot(pointer.x - a.x, pointer.y - a.y) < 145
        ctx.beginPath(); ctx.arc(a.x, a.y, near ? a.r + 1.1 : a.r, 0, Math.PI * 2)
        ctx.fillStyle = near ? 'rgba(194,249,112,.88)' : 'rgba(194,249,112,.48)'; ctx.fill()
      }
      if (!reduced) frame = requestAnimationFrame(draw)
    }
    const observer = new ResizeObserver(resize)
    observer.observe(host)
    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('pointerleave', leave)
    resize()
    return () => { cancelAnimationFrame(frame); observer.disconnect(); window.removeEventListener('pointermove', move); window.removeEventListener('pointerleave', leave) }
  }, [reduced])
  return <canvas ref={canvasRef} className="constellation-canvas" aria-hidden="true" />
}

function App() {
  const [open, setOpen] = useState(false)
  const reduced = useReducedMotion()
  const revealProps = reduced ? {} : { initial: 'hidden', whileInView: 'visible', viewport: { once: true, amount: .18 }, variants: reveal }
  const nav = (id, label) => <a href={id} onClick={() => setOpen(false)}>{label}</a>
  return <div className="page">
    <header className="header">
      <a href="#top" className="brand"><span className="monogram">JG</span><span><b>JUAN GUERRERO</b><small>SOFTWARE DEVELOPER</small></span></a>
      <button className="menu" aria-label={open ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
      <motion.nav className="nav" initial={reduced ? false : {opacity:0,y:-10}} animate={reduced ? {} : {opacity:1,y:0}} transition={{duration:.45,delay:.12}}>{nav('#work','Proyectos')}{nav('#about','Sobre mí')}{nav('#skills','Habilidades')}<a className="nav-cta" href="#contact">Hablemos <ArrowUpRight size={15}/></a></motion.nav>
      <AnimatePresence>{open && <motion.nav className="mobile-nav" initial={{opacity:0,y:-8}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-8}}>{nav('#work','Proyectos')}{nav('#about','Sobre mí')}{nav('#skills','Habilidades')}{nav('#contact','Contacto')}</motion.nav>}</AnimatePresence>
    </header>
    <main id="top">
      <section className="hero">
        <Constellation reduced={reduced}/>
        <div className="hero-copy">
          <motion.div className="eyebrow" initial={reduced ? false : {opacity:0,y:8}} animate={reduced ? {} : {opacity:1,y:0}}><i/> PORTAFOLIO PERSONAL <span>— 2026</span></motion.div>
          <motion.h1 initial={reduced ? false : {opacity:0,y:18}} animate={reduced ? {} : {opacity:1,y:0}} transition={{duration:.7,delay:.08}}>Diseño y código<br/><em>con propósito.</em></motion.h1>
          <motion.p className="lede" initial={reduced ? false : {opacity:0}} animate={reduced ? {} : {opacity:1}} transition={{delay:.2}}>Soy Juan Guerrero, desarrollador de software. Construyo productos digitales claros, útiles y memorables.</motion.p>
          <div className="actions"><a className="button primary" href="https://github.com/juanreyGuerrero" target="_blank" rel="noreferrer">Explorar proyectos <ArrowDown size={16}/></a><a className="button secondary" href="#contact">Conversemos <ArrowUpRight size={16}/></a></div>
          <div className="hero-meta"><span><MapPin size={14}/> Santo Domingo, RD</span><i/> Web · Mobile · Product</div>
        </div>
        <motion.div className="hero-art" initial={reduced ? false : {opacity:0,scale:.94}} animate={reduced ? {} : {opacity:1,scale:1}} transition={{duration:.8,delay:.15}}>
          <div className="art-grid"/><img className="portrait" src="/juan-guerrero.jpeg" alt="Retrato de Juan Guerrero"/>
          <label className="art-top"><Code2 size={14}/> CREATIVIDAD + TECNOLOGÍA</label><label className="art-bottom"><i/> DISPONIBLE PARA CREAR</label>
          <small className="coordinates">18° 28' N<br/>69° 56' W</small><small className="art-number">001 — 026</small>
        </motion.div>
        <a className="scroll" href="#work">SCROLL PARA DESCUBRIR <b/></a>
      </section>
      <div className="ticker"><b>UNA IDEA, BIEN EJECUTADA</b><span/><p>De la primera conversación al último detalle.</p><strong>✳</strong></div>

      <section className="section" id="work">
        <motion.div className="section-head" {...revealProps}><div><small>01 / PROYECTOS SELECCIONADOS</small><h2>Trabajo que<br/><em>habla por sí mismo.</em></h2></div><p>Una selección de proyectos donde estrategia, diseño y desarrollo se unen para resolver problemas reales.</p></motion.div>
        <div className="work-grid">{work.map((p,i)=><motion.article className={'work-card '+(i===0?'featured':'')} key={p.title} initial={reduced?false:{opacity:0,y:24}} whileInView={reduced?{}:{opacity:1,y:0}} viewport={{once:true,amount:.15}} transition={{duration:.55,delay:i*.08}}>
          <div className={'visual '+p.kind}>
            {p.kind==='music' && <div className="music-ui"><small>NOW PLAYING　•••</small><div className="album"><b>MF</b></div><strong>Afterglow</strong><span>Nova Sound</span><div className="progress"/><div className="play">‹　　 Ⅱ　　 ›</div></div>}
            {p.kind==='solar' && <><div className="sun"/><div className="solar-grid"/><div className="web-card"><small>cgt.do</small><b>CGT<span>.</span></b><hr/><i/><i/><label>ENERGÍA PARA AVANZAR ↗</label></div></>}
            {p.kind==='transport' && <div className='route-ui'><header><b>TR</b><span>TRANSPORTERD</span><i>EN RUTA</i></header><div className='route-map'><span className='route-line'/><i className='route-stop start'/><i className='route-stop end'/><div className='route-label pickup'>PUNTO DE RECOGIDA</div><div className='route-label destination'>DESTINO · EMPRESA</div></div><footer><b>CONTROL DE PASAJEROS</b><span>QR　●●●●</span></footer></div>}
            {p.kind==='ai' && <div className="chat-ui"><header><b>d</b> deeXy assistant <i/></header><p className="bubble user">Ayúdame a llevar esta idea más lejos.</p><p className="bubble">✳　Claro. Empecemos con un plan concreto.</p><small>Escribe tu siguiente idea　↗</small></div>}
          </div>
          <div className="work-info"><small className="project-type">{p.no} / {p.type}<i/></small><div className="title-row"><h3>{p.title}</h3><a className="open" href={p.live} target="_blank" rel="noreferrer" aria-label={'Abrir '+p.title}><ArrowUpRight size={19}/></a></div><p>{p.text}</p><div className="work-bottom"><div>{p.tools.map(t=><span className="tag" key={t}>{t}</span>)}</div>{p.code&&<a href={p.code} target="_blank" rel="noreferrer"><Code2 size={14}/> Código</a>}</div></div>
        </motion.article>)}</div>
      </section>

      <section className="about" id="about">
        <motion.aside {...revealProps}><small>02 / SOBRE MÍ</small><div className="about-mark">JG</div><label><MapPin size={14}/> REPÚBLICA DOMINICANA</label></motion.aside>
        <motion.div className="about-copy" {...revealProps}><h2>Me gusta convertir<br/>la complejidad en <em>claridad.</em></h2><strong>Soy Juan, desarrollador dominicano y apasionado por la computación desde niño.</strong><p>Trabajo en experiencias web y aplicaciones móviles, combinando creatividad técnica con atención a la usabilidad y el rendimiento. Me interesa entender el problema primero, cuidar cada detalle y entregar soluciones que aporten valor de verdad.</p><div className="facts"><div><b>13<span>+</span></b><small>PROYECTOS</small></div><div><b>Web<span>/</span>App</b><small>PLATAFORMAS</small></div><div><b>UI<span>+</span>UX</b><small>ENFOQUE</small></div></div><a className="text-link" href="#contact">Conoce más de mi trabajo <ArrowRight size={16}/></a></motion.div>
      </section>

      <section className="section skills" id="skills"><motion.div className="section-head" {...revealProps}><div><small>03 / STACK & HABILIDADES</small><h2>Las herramientas<br/>para <em>hacerlo posible.</em></h2></div><MonitorSmartphone className="stack-icon"/></motion.div><div className="stack-grid">{stacks.map(([n,title,items],i)=><motion.div className="stack-card" key={title} initial={reduced?false:{opacity:0,y:20}} whileInView={reduced?{}:{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.09}}><div><small>{n}</small><span>↗</span></div><h3>{title}</h3>{items.map(item=><span className="skill" key={item}>{item}</span>)}</motion.div>)}</div></section>

      <section className="contact" id="contact"><motion.div {...revealProps}><small>04 / CONTACTO</small><span className="contact-icon"><Mail size={20}/></span></motion.div><motion.h2 {...revealProps}>¿Tienes una idea<br/>en <em>mente?</em></motion.h2><motion.div className="contact-bottom" {...revealProps}><p>Cuéntame qué quieres construir. Estoy a un mensaje de distancia.</p><a href="mailto:contacto@juanreyguerrero.com">Escríbeme <ArrowUpRight size={19}/></a></motion.div><div className="contact-links"><a href="mailto:contacto@juanreyguerrero.com"><Mail size={14}/> contacto@juanreyguerrero.com</a><a href="tel:+18096178615">↗ 809-617-8615</a><a href="https://linkedin.com/in/juan-rey-guerrero-117b0a115/" target="_blank" rel="noreferrer"><ArrowUpRight size={14}/> LinkedIn</a><a href="https://github.com/juanreyGuerrero" target="_blank" rel="noreferrer"><Code2 size={14}/> GitHub</a></div></section>
    </main>
    <footer className="footer"><a className="brand" href="#top"><span className="monogram">JG</span><span><b>JUAN GUERRERO</b><small>HECHO CON INTENCIÓN</small></span></a><span>© {new Date().getFullYear()} Juan Guerrero</span><a href="#top">VOLVER ARRIBA ↑</a></footer>
  </div>
}
export default App










