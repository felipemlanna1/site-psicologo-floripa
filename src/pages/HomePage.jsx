import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Link } from 'react-router-dom'
import { List, X, WhatsappLogo, Star, Brain, Heart, Users, ShieldCheck, MapPin, Clock, Phone, GoogleLogo, PuzzlePiece, Heartbeat, ChatCircleDots, Tree } from '@phosphor-icons/react'

const servicos = [
  { icon: Brain, title: 'Avaliação Neuropsicológica', desc: 'Avaliação completa de funções cognitivas com instrumentos validados internacionalmente.' },
  { icon: PuzzlePiece, title: 'Avaliação de Autismo (ADOS-2)', desc: 'Pioneiros em Florianópolis na avaliação ADOS-2 e ADI-R para diagnóstico preciso de TEA.' },
  { icon: ChatCircleDots, title: 'Psicoterapia Individual', desc: 'Atendimento personalizado para adultos, adolescentes e crianças com diversas abordagens.' },
  { icon: Users, title: 'Terapia de Casal e Família', desc: 'Mediação de conflitos e fortalecimento de vínculos familiares.' },
  { icon: Heartbeat, title: 'Psicologia Infantil', desc: 'Atendimento especializado para crianças com foco em desenvolvimento e bem-estar.' },
  { icon: Tree, title: 'Orientação Profissional', desc: 'Autoconhecimento e planejamento de carreira com base em avaliação psicológica.' },
]

const reviews = [
  { name: 'Cristiane P.', text: 'Clínica excelente! A avaliação neuropsicológica do meu filho foi detalhada e esclarecedora. Equipe muito acolhedora.', stars: 5 },
  { name: 'Roberto M.', text: 'Profissionais de altíssimo nível. O diagnóstico ADOS-2 foi conduzido com muita competência e sensibilidade.', stars: 5 },
  { name: 'Juliana S.', text: 'Faço terapia há 1 ano e a transformação na minha vida foi enorme. Ambiente acolhedor e profissional.', stars: 5 },
  { name: 'Fernando L.', text: 'Aceitam Unimed, o que facilita muito. O atendimento é humanizado e os profissionais são muito qualificados.', stars: 5 },
]

function S({ children, id, bg = '#F9FAF8', style = {} }) {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })
  return <motion.section ref={ref} id={id} initial={{ opacity: 0, y: 40 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8 }} style={{ padding: 'clamp(80px, 10vw, 140px) 40px', background: bg, ...style }}>{children}</motion.section>
}

export default function HomePage() {
  const [sc, setSc] = useState(false)
  const [mo, setMo] = useState(false)
  useEffect(() => { const h = () => setSc(window.scrollY > 50); window.addEventListener('scroll', h); return () => window.removeEventListener('scroll', h) }, [])

  return (<>
    <nav style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000, padding: sc ? '12px 0' : '20px 0', background: sc ? 'rgba(249,250,248,0.95)' : 'rgba(249,250,248,0.6)', backdropFilter: 'blur(20px)', transition: 'all 0.4s' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 40px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <a href="#" style={{ fontFamily: "'Libre Caslon Display', serif", fontSize: 18, color: '#2A3344' }}>Psicólogo <span style={{ color: '#5B8A72' }}>Floripa</span></a>
        <div className="nd" style={{ display: 'flex', gap: 28, alignItems: 'center' }}>
          {['Serviços', 'Sobre', 'Avaliações', 'Contato'].map(l => <a key={l} href={`#${l.toLowerCase()}`} style={{ fontSize: 12, letterSpacing: 1.5, color: '#888', textTransform: 'uppercase' }}>{l}</a>)}
          <a href="https://wa.me/5548999473675?text=Olá!%20Gostaria%20de%20agendar%20uma%20sessão." style={{ padding: '10px 24px', background: '#5B8A72', color: '#fff', fontSize: 11, letterSpacing: 1, borderRadius: 8 }}>Agendar</a>
        </div>
        <button className="mb" onClick={() => setMo(!mo)} style={{ display: 'none', background: 'none', border: 'none', cursor: 'pointer' }}>{mo ? <X size={24} /> : <List size={24} />}</button>
      </div>
      {mo && <div style={{ position: 'fixed', inset: 0, background: 'rgba(249,250,248,0.98)', zIndex: 999, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 28 }}>
        <button onClick={() => setMo(false)} style={{ position: 'absolute', top: 20, right: 20, background: 'none', border: 'none', cursor: 'pointer' }}><X size={28} /></button>
        {['Serviços', 'Sobre', 'Contato'].map(l => <a key={l} href={`#${l.toLowerCase()}`} onClick={() => setMo(false)} style={{ fontFamily: "'Libre Caslon Display', serif", fontSize: 24, color: '#2A3344' }}>{l}</a>)}
      </div>}
      <style>{`@media(max-width:768px){.nd{display:none!important}.mb{display:block!important}}`}</style>
    </nav>

    <section style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', background: 'linear-gradient(165deg, #F9FAF8 0%, #EDF2ED 40%, #E2EBE4 100%)', padding: '140px 40px 80px', textAlign: 'center' }}>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: '#fff', padding: '8px 20px', borderRadius: 30, marginBottom: 28, boxShadow: '0 2px 12px rgba(91,138,114,0.1)' }}>
        <ShieldCheck size={16} weight="fill" color="#5B8A72" /><span style={{ fontSize: 13, color: '#5B8A72', fontWeight: 500 }}>30+ profissionais · Unimed · Bradesco</span>
      </motion.div>
      <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', fontWeight: 400, color: '#2A3344', lineHeight: 1.1, maxWidth: 700 }}>
        Cuidar da mente é<br /><span style={{ color: '#5B8A72', fontStyle: 'italic' }}>cuidar de tudo</span>
      </motion.h1>
      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }} style={{ fontSize: 16, color: '#6B7B80', maxWidth: 500, lineHeight: 1.8, marginTop: 28 }}>
        Clínica de Psicologia no Centro de Florianópolis. Pioneira em avaliação ADOS-2 para autismo. Mais de 30 psicólogos especializados.
      </motion.p>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1 }} style={{ display: 'flex', gap: 14, marginTop: 40, flexWrap: 'wrap', justifyContent: 'center' }}>
        <a href="https://wa.me/5548999473675?text=Olá!%20Gostaria%20de%20agendar%20uma%20sessão." style={{ padding: '16px 36px', background: '#5B8A72', color: '#fff', fontSize: 13, fontWeight: 500, borderRadius: 10, display: 'inline-flex', alignItems: 'center', gap: 10 }}><WhatsappLogo size={18} weight="fill" /> Agendar Sessão</a>
        <a href="tel:+554830360955" style={{ padding: '16px 36px', border: '1px solid #5B8A72', color: '#5B8A72', fontSize: 13, borderRadius: 10, display: 'inline-flex', alignItems: 'center', gap: 10 }}><Phone size={18} /> (48) 3036-0955</a>
      </motion.div>
    </section>

    <S id="serviços" bg="#fff">
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <p style={{ fontSize: 11, letterSpacing: 4, textTransform: 'uppercase', color: '#5B8A72', marginBottom: 12, textAlign: 'center' }}>Serviços</p>
        <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', color: '#2A3344', marginBottom: 60, textAlign: 'center' }}>Como podemos <span style={{ fontStyle: 'italic', color: '#5B8A72' }}>ajudar</span></h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 16 }}>
          {servicos.map((s, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} style={{ padding: 28, background: '#F9FAF8', borderRadius: 12, border: '1px solid rgba(91,138,114,0.08)' }}>
              <s.icon size={28} weight="duotone" color="#5B8A72" style={{ marginBottom: 14 }} />
              <h3 style={{ fontSize: 18, color: '#2A3344', marginBottom: 8 }}>{s.title}</h3>
              <p style={{ fontSize: 14, color: '#6B7B80', lineHeight: 1.7 }}>{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </S>

    <S id="sobre" bg="#2A3344">
      <div style={{ maxWidth: 800, margin: '0 auto', textAlign: 'center' }}>
        <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', color: '#F9FAF8', marginBottom: 32 }}>Sobre a <span style={{ fontStyle: 'italic', color: '#5B8A72' }}>Clínica</span></h2>
        <p style={{ color: 'rgba(249,250,248,0.5)', lineHeight: 1.9, maxWidth: 600, margin: '0 auto 48px' }}>
          A Clínica Psicólogo Floripa conta com mais de 30 profissionais especializados em diversas áreas da psicologia. Somos pioneiros em Florianópolis na avaliação de autismo utilizando ADOS-2 e ADI-R, protocolos reconhecidos mundialmente. Localizada no Centro de Florianópolis com 6 salas de atendimento, oferecemos um ambiente acolhedor e seguro. Aceitamos Unimed e Bradesco Saúde.
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 48, flexWrap: 'wrap' }}>
          {[{ n: '30+', d: 'Profissionais' }, { n: '200+', d: 'Avaliações' }, { n: '4.7', d: 'Estrelas' }, { n: '6', d: 'Salas' }].map((s, i) => (
            <div key={i}><p style={{ fontSize: 36, color: '#5B8A72', fontFamily: "'Libre Caslon Display', serif" }}>{s.n}</p><p style={{ fontSize: 11, color: 'rgba(249,250,248,0.4)', letterSpacing: 2, marginTop: 4 }}>{s.d}</p></div>
          ))}
        </div>
      </div>
    </S>

    <S id="avaliações" bg="#F9FAF8">
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 48 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(91,138,114,0.08)', padding: '8px 20px', borderRadius: 30, marginBottom: 16 }}>
            <GoogleLogo size={16} weight="bold" color="#5B8A72" /><span style={{ fontSize: 13, fontWeight: 500 }}>4.7 · 200 avaliações</span>
          </div>
          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', color: '#2A3344' }}>Quem <span style={{ fontStyle: 'italic', color: '#5B8A72' }}>confia</span></h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))', gap: 16 }}>
          {reviews.map((r, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} style={{ padding: 28, background: '#fff', borderRadius: 12 }}>
              <div style={{ display: 'flex', gap: 2, marginBottom: 12 }}>{[...Array(r.stars)].map((_, j) => <Star key={j} size={14} weight="fill" color="#5B8A72" />)}</div>
              <p style={{ fontSize: 15, color: '#2A3344', lineHeight: 1.7, fontStyle: 'italic', marginBottom: 14 }}>"{r.text}"</p>
              <p style={{ fontSize: 12, color: '#6B7B80' }}>{r.name}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </S>

    <S id="contato" bg="#2A3344">
      <div style={{ maxWidth: 700, margin: '0 auto', textAlign: 'center' }}>
        <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', color: '#F9FAF8', marginBottom: 16 }}>Agende sua <span style={{ fontStyle: 'italic', color: '#5B8A72' }}>sessão</span></h2>
        <p style={{ color: 'rgba(249,250,248,0.4)', marginBottom: 40 }}>Dê o primeiro passo. Estamos aqui para acolher você.</p>
        <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
          <a href="https://wa.me/5548999473675?text=Olá!%20Gostaria%20de%20agendar%20uma%20sessão." style={{ display: 'inline-flex', alignItems: 'center', gap: 12, padding: '18px 40px', background: '#5B8A72', color: '#fff', borderRadius: 10, fontSize: 14, fontWeight: 500 }}><WhatsappLogo size={22} weight="fill" /> WhatsApp</a>
          <a href="tel:+554830360955" style={{ display: 'inline-flex', alignItems: 'center', gap: 12, padding: '18px 40px', border: '1px solid rgba(249,250,248,0.15)', color: '#F9FAF8', borderRadius: 10, fontSize: 14 }}><Phone size={22} /> (48) 3036-0955</a>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 32, marginTop: 56, paddingTop: 32, borderTop: '1px solid rgba(249,250,248,0.06)' }}>
          <div><MapPin size={20} weight="light" color="#5B8A72" style={{ marginBottom: 8 }} /><p style={{ fontSize: 14, color: '#F9FAF8' }}>Av. Rio Branco, 404</p><p style={{ fontSize: 13, color: 'rgba(249,250,248,0.4)' }}>Sala 1207, Torre 1 — Centro</p></div>
          <div><Clock size={20} weight="light" color="#5B8A72" style={{ marginBottom: 8 }} /><p style={{ fontSize: 14, color: '#F9FAF8' }}>Seg — Sex: 8h — 22h</p><p style={{ fontSize: 13, color: 'rgba(249,250,248,0.4)' }}>Sáb: 8h — 12h</p></div>
          <div><ShieldCheck size={20} weight="light" color="#5B8A72" style={{ marginBottom: 8 }} /><p style={{ fontSize: 14, color: '#F9FAF8' }}>Convênios</p><p style={{ fontSize: 13, color: 'rgba(249,250,248,0.4)' }}>Unimed · Bradesco Saúde</p></div>
        </div>
      </div>
    </S>

    <footer style={{ padding: '32px 40px', background: '#1E2530' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
        <p style={{ fontFamily: "'Libre Caslon Display', serif", fontSize: 14, color: '#F9FAF8' }}>Psicólogo <span style={{ color: '#5B8A72' }}>Floripa</span></p>
        <Link to="/manual-da-marca" style={{ fontSize: 11, color: '#5B8A72', letterSpacing: 2, textTransform: 'uppercase' }}>Manual da Marca</Link>
      </div>
      <p style={{ maxWidth: 1200, margin: '16px auto 0', fontSize: 11, color: 'rgba(249,250,248,0.2)', textAlign: 'center' }}>Clínica Psicólogo Floripa — Centro — Florianópolis/SC — CRP-12</p>
    </footer>

    <motion.a href="https://wa.me/5548999473675?text=Olá!" target="_blank" rel="noopener" animate={{ scale: [1, 1.05, 1] }} transition={{ repeat: Infinity, duration: 3 }} style={{ position: 'fixed', bottom: 28, right: 28, zIndex: 1000, width: 56, height: 56, borderRadius: '50%', background: '#25D366', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 20px rgba(37,211,102,0.35)' }}><WhatsappLogo size={28} weight="fill" color="#fff" /></motion.a>
  </>)
}
