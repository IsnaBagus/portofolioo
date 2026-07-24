import { useState, useEffect, useRef } from 'react'

// ─── Data ────────────────────────────────────────────────────────────────────

const CONTACT = {
  phone: '085601415825',
  email: 'isnabagus.2023@student.uny.ac.id',
  location: 'Klaten, Jawa Tengah, Indonesia',
}

const HARD_SKILLS = [
  'STM32', 'Arduino', 'ESP32', 'Embedded C/C++',
  'Python', 'ROS2', 'Computer Vision', 'Machine Learning',
  'YOLOv11', 'Image Processing', 'Kalman Filter', 'Fuzzy Logic',
  'PID Control', 'IoT', 'Telemetri', 'PCB Design',
  'Power Electronics', 'PLC', 'Instrumentasi', 'Pneumatik/Mekanik',
]

const SOFT_SKILLS = [
  'Kepemimpinan Struktural', 'Manajemen Proyek', 'Problem Solving',
  'Komunikasi Multidisiplin', 'Manajemen Risiko', 'Adaptabilitas',
  'Kerja Tim', 'Data-Driven Thinking',
]

const ACHIEVEMENTS = [
  {
    year: '2026',
    title: 'Juara 2 Tingkat Nasional',
    event: 'Kontes Robot ABU Indonesia (KRAI)',
    org: 'Belmawa, Kemendikbudristek',
    badge: 'gold',
    images: ['/images/portfolio/achievement-juara-2-nasional.jpg'],
  },
  {
    year: '2026',
    title: 'Best Strategy Award',
    event: 'Kontes Robot ABU Indonesia (KRAI) Tingkat Nasional',
    org: '',
    badge: 'cyan',
    images: ['/images/portfolio/achievement-best-strategy.jpg'],
  },
  {
    year: '2024 & 2025',
    title: 'Best Design Award',
    event: 'Kontes Robot ABU Indonesia (KRAI) Tingkat Nasional',
    org: '',
    badge: 'cyan',
    images: ['/images/portfolio/achievement-best-design.jpg'],
  },
  {
    year: '2024',
    title: 'Juara Favorit / Apresiasi Internasional',
    event: 'ABU Robocon',
    org: 'Asia-Pacific Broadcasting Union, Vietnam',
    badge: 'gold',
    images: ['/images/portfolio/achievement-abu-robocon-1.jpeg', '/images/portfolio/achievement-abu-robocon-2.jpeg'],
  },
  {
    year: '2024',
    title: 'Juara 1 Tingkat Nasional',
    event: 'Kontes Robot ABU Indonesia (KRAI)',
    org: 'Belmawa, Kemendikbudristek',
    badge: 'gold',
    images: ['/images/portfolio/achievement-juara-1-nasional.jpg'],
  },
  {
    year: '2024',
    title: 'Juara 1 Tingkat Wilayah',
    event: 'Kontes Robot ABU Indonesia (KRAI)',
    org: 'Belmawa, Kemendikbudristek',
    badge: 'gold',
    images: ['/images/portfolio/achievement-juara-1-wilayah.jpg'],
  },
]

const PROJECTS = [
  {
    title: 'Sistem Elektronik Robot KRAI 2026',
    role: 'Lead Electronics Engineer',
    year: '2026',
    tags: ['STM32', 'Embedded C', 'Electronics'],
    desc: 'Perancangan dan pengembangan sistem elektronik lengkap untuk robot kompetisi KRAI 2026.',
    images: ['/images/portfolio/krai-2026.jpg'],
  },
  {
    title: 'Robot Arm 5 DoF Berbasis Computer Vision & ROS2',
    role: 'Robotics & Software Engineer',
    year: '2026',
    tags: ['ROS2', 'Computer Vision', 'Python', 'Servo'],
    desc: 'Robot arm 5 derajat kebebasan yang dikendalikan berbasis persepsi visual menggunakan ROS2.',
    images: ['/images/portfolio/robot-arm-1.jpg', '/images/portfolio/robot-arm-2.jpg'],
  },
  {
    title: 'Tempat Sampah Pintar Berbasis Computer Vision',
    role: 'Embedded AI Engineer',
    year: '2026',
    tags: ['Computer Vision', 'ESP32', 'Python'],
    desc: 'Sistem klasifikasi sampah otomatis menggunakan algoritma computer vision pada edge device.',
    images: ['/images/portfolio/trash-smart.png'],
  },
  {
    title: 'Object Counting Berbasis YOLOv11',
    role: 'AI & Vision Engineer',
    year: '2025',
    tags: ['YOLOv11', 'Python', 'Deep Learning'],
    desc: 'Sistem penghitungan objek berdasarkan ID unik menggunakan model deteksi YOLOv11.',
    images: ['/images/portfolio/object-counting.png'],
  },
  {
    title: 'Robot Pembajak Sawah Autonomous',
    role: 'Autonomous System Engineer',
    year: '2025',
    tags: ['Path Planning', 'Arduino', 'Sensor'],
    desc: 'Robot pertanian otonom dengan algoritma path planning untuk navigasi lahan sawah.',
    images: ['/images/portfolio/path-plan-1.jpg', '/images/portfolio/path-plan-2.jpg'],
  },
  {
    title: 'Modul Slave Swerve Drive STM32F407VGT6',
    role: 'Embedded System Specialist',
    year: '2025',
    tags: ['STM32F407', 'CAN Bus', 'Motor Control'],
    desc: 'Modul kontrol roda swerve drive untuk robot shooter KRAI berbasis mikrokontroler STM32.',
    images: ['/images/portfolio/swerve-1.png', '/images/portfolio/swerve-2.png'],
  },
  {
    title: 'Reverse Engineering Seismic Streamer',
    role: 'Hardware & Reverse Engineer',
    year: '2025',
    tags: ['STM32F407', 'Amplifier', 'Signal Processing'],
    desc: 'Analisis dan rekayasa balik perangkat seismic streamer, modul amplifier, dan board STM32.',
    images: ['/images/portfolio/seismic-1.png', '/images/portfolio/seismic-2.png'],
  },
  {
    title: 'Trainer ADC Berbasis IoT (ESP32)',
    role: 'IoT Developer',
    year: '2025',
    tags: ['ESP32', 'IoT', 'ADC', 'Web'],
    desc: 'Modul trainer konversi ADC dengan monitoring data real-time berbasis platform IoT.',
    images: ['/images/portfolio/train-adc-1.jpg', '/images/portfolio/train-adc-2.jpg', '/images/portfolio/train-adc-3.png'],
  },
  {
    title: 'Kipas Otomatis — Kalman Filter & Fuzzy Logic',
    role: 'Control System Engineer',
    year: '2025',
    tags: ['Kalman Filter', 'Fuzzy Logic', 'Arduino'],
    desc: 'Purwarupa sistem kendali kipas cerdas menggunakan estimasi Kalman dan inferensi fuzzy.',
    images: ['/images/portfolio/fuzzy-1.jpg', '/images/portfolio/fuzzy-2.jpg', '/images/portfolio/fuzzy-3.png'],
  },
  {
    title: 'Sistem Elektronik Robot KRAI 2024 & PID Tuner',
    role: 'Electronics & Control Engineer',
    year: '2024',
    tags: ['PID', 'Line Follower', 'Embedded C'],
    desc: 'Desain elektronik robot KRAI 2024 dan pengembangan auto-tuner PID untuk line follower.',
    images: ['/images/portfolio/line-follower-1.jpg', '/images/portfolio/line-follower-2.jpg', '/images/portfolio/line-follower-3.jpg'],
  },
  {
    title: 'Assembly Modul Monitoring Tambang',
    role: 'Hardware Assembly Specialist',
    year: '2025',
    tags: ['Sensor', 'Hardware', 'Industrial'],
    desc: 'Perakitan dan kalibrasi modul sistem monitoring kondisi lingkungan tambang.',
    images: ['/images/portfolio/tambang-1.jpg', '/images/portfolio/tambang-2.jpg', '/images/portfolio/tambang-3.jpg'],
  },
  {
    title: 'Prototyping Peniris Gorengan & PCB Lampu Otomatis',
    role: 'Automation & Hardware Designer',
    year: '2023–2024',
    tags: ['PCB', 'Automation', 'Relay'],
    desc: 'Prototipe alat peniris gorengan otomatis dan desain PCB sistem lampu berbasis sensor.',
    images: ['/images/portfolio/peniris-1.jpg', '/images/portfolio/peniris-2.jpg'],
  },
]

const INTERNSHIP_IMAGES = [
  '/images/portfolio/internship-1.jpg',
  '/images/portfolio/internship-2.jpg',
]

const EDUCATION = [
  {
    institution: 'Universitas Negeri Yogyakarta',
    period: '2023 – Sekarang',
    degree: 'D4 – Teknik Elektronika',
    focus: 'Teknik Elektronika Daya dan Komunikasi',
    gpa: '3.89 / 4.00 (Semester 6)',
    courses: ['AI / Kecerdasan Buatan', 'Robotika', 'IoT', 'Sistem Kendali Cerdas', 'Telemetri', 'Mikrokontroler', 'PLC', 'Elektronika Daya'],
  },
  {
    institution: 'SMK Negeri 2 Klaten',
    period: '2019 – 2023',
    degree: 'Teknik Elektronika Daya dan Komunikasi',
    focus: 'Vokasi Teknik Elektronika',
    gpa: null,
    courses: ['Power Electronics', 'Radio/Data Communication', 'Kontrol Industri', 'Instrumentasi', 'Telekomunikasi'],
  },
]

const ORGANIZATIONS = [
  {
    org: 'Tim KRAI "Maestro Evo" UNY',
    role: 'Ketua Tim',
    period: 'Juli 2025 – Sekarang',
    points: [
      'Menakhodai koordinasi 19 anggota multidisiplin (mekanik, pemrograman, elektronik) untuk pengembangan robot kompetisi.',
      'Mengelola mitigasi risiko teknis, alokasi anggaran riset, dan keputusan darurat di lapangan pertandingan.',
      'Sukses bangkit meraih Juara 2 Nasional dan penghargaan Best Strategy KRAI 2026.',
    ],
  },
  {
    org: 'Beasiswa Sobat Bumi Pertamina Foundation',
    role: 'Penerima Beasiswa & Aktivis Komunitas',
    period: 'Februari 2025 – Sekarang',
    points: [
      'Terpilih melalui seleksi ketat nasional berdasarkan keunggulan akademik dan potensi kepemimpinan.',
      'Aktif dalam implementasi proyek sosial-lingkungan dan kampanye edukasi energi terbarukan.',
      'Mengikuti program pembinaan karakter dan jejaring profesional tingkat nasional.',
    ],
  },
  {
    org: 'UKM Rekayasa Teknologi (RESTEK) UNY',
    role: 'Anggota Divisi Robotika',
    period: 'Oktober 2023 – Sekarang',
    points: [
      'Berpartisipasi dalam proyek riset internal mengenai sistem kendali elektro dan otomasi cerdas.',
      'Berperan sebagai mentor bagi mahasiswa baru dalam pengenalan komponen elektronika.',
    ],
  },
  {
    org: 'Karang Taruna Desa Cucukan',
    role: 'Koordinator Sinom',
    period: 'Januari 2025 – Sekarang',
    points: [
      'Memimpin koordinasi pemuda dalam manajemen pelayanan acara adat dan hajatan kemasyarakatan.',
      'Mengelola pembagian tugas lapangan untuk kelancaran pelayanan sosial warga.',
    ],
  },
]

// ─── Nav ─────────────────────────────────────────────────────────────────────

const NAV_ITEMS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Education', href: '#education' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Organizations', href: '#organizations' },
]

function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState('#home')

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40)

      const sections = NAV_ITEMS.map(n => n.href.slice(1))
      let found = '#home'
      for (const id of sections) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= 100) found = '#' + id
      }
      setActive(found)
    }
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        transition: 'background 0.3s, box-shadow 0.3s',
        background: scrolled
          ? 'rgba(4, 9, 26, 0.92)'
          : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(30, 58, 95, 0.5)' : '1px solid transparent',
      }}
    >
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 64 }}>
        {/* Logo */}
        <a href="#home" style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.1rem', textDecoration: 'none', color: 'var(--accent)', letterSpacing: '-0.01em' }}>
          IBP<span style={{ color: '#3b82f6' }}>.dev</span>
        </a>

        {/* Desktop nav */}
        <div style={{ display: 'flex', gap: 28, alignItems: 'center' }} className="hidden-mobile">
          {NAV_ITEMS.map(item => (
            <a
              key={item.href}
              href={item.href}
              className={`nav-link ${active === item.href ? 'active' : ''}`}
              style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 500,
                fontSize: '0.85rem',
                textDecoration: 'none',
                color: active === item.href ? 'var(--accent)' : 'var(--text-sub)',
                letterSpacing: '0.02em',
              }}
            >
              {item.label}
            </a>
          ))}
          <a
            href={`mailto:${CONTACT.email}`}
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 600,
              fontSize: '0.82rem',
              padding: '7px 18px',
              borderRadius: 4,
              border: '1px solid var(--accent)',
              color: 'var(--accent)',
              textDecoration: 'none',
              transition: 'background 0.2s',
            }}
            onMouseEnter={e => (e.currentTarget.style.background = 'rgba(0,212,255,0.1)')}
            onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
          >
            Contact
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text)', padding: 4, display: 'none' }}
          className="show-mobile"
          aria-label="Toggle menu"
        >
          <svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
            {menuOpen
              ? <><line x1={18} y1={6} x2={6} y2={18}/><line x1={6} y1={6} x2={18} y2={18}/></>
              : <><line x1={3} y1={6} x2={21} y2={6}/><line x1={3} y1={12} x2={21} y2={12}/><line x1={3} y1={18} x2={21} y2={18}/></>}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div style={{ background: 'rgba(4, 9, 26, 0.98)', borderTop: '1px solid rgba(30,58,95,0.5)', padding: '16px 24px', display: 'flex', flexDirection: 'column', gap: 16 }}>
          {NAV_ITEMS.map(item => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              style={{ fontFamily: 'var(--font-display)', fontWeight: 500, fontSize: '0.9rem', textDecoration: 'none', color: active === item.href ? 'var(--accent)' : 'var(--text-sub)' }}
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  )
}

// ─── Hero ─────────────────────────────────────────────────────────────────────

function TypewriterText({ words }: { words: string[] }) {
  const [idx, setIdx] = useState(0)
  const [text, setText] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = words[idx % words.length]
    const timeout = setTimeout(() => {
      if (!deleting) {
        setText(current.slice(0, text.length + 1))
        if (text.length === current.length) {
          setTimeout(() => setDeleting(true), 1800)
        }
      } else {
        setText(current.slice(0, text.length - 1))
        if (text.length === 0) {
          setDeleting(false)
          setIdx(i => i + 1)
        }
      }
    }, deleting ? 60 : 90)
    return () => clearTimeout(timeout)
  }, [text, deleting, idx, words])

  return (
    <span style={{ color: 'var(--accent)', fontFamily: 'var(--font-mono)' }}>
      {text}<span className="cursor" />
    </span>
  )
}

function Hero() {
  return (
    <section id="home" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', position: 'relative', padding: '80px 24px 60px' }}>
      {/* Background */}
      <div className="dot-grid" style={{ position: 'absolute', inset: 0, opacity: 0.6 }} />
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 70% 60% at 60% 40%, rgba(0,212,255,0.06) 0%, transparent 70%)' }} />
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 200, background: 'linear-gradient(to bottom, transparent, var(--bg))' }} />

      <div style={{ maxWidth: 1200, margin: '0 auto', width: '100%', position: 'relative', zIndex: 1 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: 60, alignItems: 'center' }} className="hero-grid">
          <div>
            {/* Badge */}
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, marginBottom: 24, padding: '5px 14px', borderRadius: 20, background: 'rgba(0,212,255,0.08)', border: '1px solid rgba(0,212,255,0.2)', fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--accent)', letterSpacing: '0.08em' }}>
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--accent)', boxShadow: '0 0 6px var(--accent)', display: 'inline-block' }} />
              AVAILABLE FOR OPPORTUNITIES
            </div>

            <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'clamp(2.4rem, 6vw, 4.2rem)', lineHeight: 1.05, margin: '0 0 12px', letterSpacing: '-0.03em', color: '#f1f5f9' }}>
              Isna Bagus<br />
              <span className="gradient-text">Purnawan</span>
            </h1>

            <p style={{ fontFamily: 'var(--font-display)', fontWeight: 500, fontSize: 'clamp(1rem, 2.5vw, 1.25rem)', margin: '0 0 28px', color: 'var(--text-sub)', letterSpacing: '-0.01em' }}>
              Electronics Engineer &amp; <TypewriterText words={['Robotics Lead', 'Embedded Systems', 'AI Developer', 'KRAI Champion']} />
            </p>

            <p style={{ maxWidth: 560, lineHeight: 1.75, color: 'var(--text-sub)', marginBottom: 36, fontSize: '0.95rem' }}>
              Mahasiswa Berprestasi D4 Teknik Elektronika UNY (IPK 3.89/4.00) dengan spesialisasi embedded system, robotika, dan computer vision. Ketua Tim KRAI UNY 2026 — <strong style={{ color: '#e2e8f0' }}>Juara 1 Nasional 2024, Juara 2 Nasional 2026, dan ABU Robocon Internasional 2024.</strong>
            </p>

            <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
              <a
                href="#projects"
                style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '0.875rem', padding: '11px 28px', borderRadius: 4, background: 'var(--accent)', color: '#04091a', textDecoration: 'none', transition: 'opacity 0.2s, transform 0.2s' }}
                onMouseEnter={e => { e.currentTarget.style.opacity = '0.85'; e.currentTarget.style.transform = 'translateY(-1px)' }}
                onMouseLeave={e => { e.currentTarget.style.opacity = '1'; e.currentTarget.style.transform = 'translateY(0)' }}
              >
                View Projects
              </a>
              <a
                href={`mailto:${CONTACT.email}`}
                style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '0.875rem', padding: '11px 28px', borderRadius: 4, border: '1px solid rgba(0,212,255,0.35)', color: 'var(--accent)', textDecoration: 'none', background: 'transparent', transition: 'background 0.2s, transform 0.2s' }}
                onMouseEnter={e => { e.currentTarget.style.background = 'rgba(0,212,255,0.08)'; e.currentTarget.style.transform = 'translateY(-1px)' }}
                onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.transform = 'translateY(0)' }}
              >
                Get In Touch
              </a>
            </div>

            {/* Stats row */}
            <div style={{ display: 'flex', gap: 32, marginTop: 52, flexWrap: 'wrap' }}>
              {[
                { val: '3.89', label: 'IPK / 4.00' },
                { val: '6+', label: 'National Awards' },
                { val: '12+', label: 'Tech Projects' },
                { val: '19+', label: 'Team Members Led' },
              ].map(s => (
                <div key={s.label}>
                  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.7rem', color: 'var(--accent)', letterSpacing: '-0.03em', lineHeight: 1 }}>{s.val}</div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'var(--text-muted)', letterSpacing: '0.08em', marginTop: 4, textTransform: 'uppercase' }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Avatar / circuit card */}
          <div style={{ display: 'flex', justifyContent: 'center' }} className="hero-avatar">
            <div style={{ width: 320, height: 320, borderRadius: 16, border: '1px solid rgba(0,212,255,0.2)', background: 'linear-gradient(135deg, #0a1228 0%, #0f1a36 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden', boxShadow: '0 0 60px rgba(0,212,255,0.08), 0 20px 60px rgba(0,0,0,0.4)' }}>
              {/* Circuit decoration */}
              <svg width="100%" height="100%" style={{ position: 'absolute', inset: 0, opacity: 0.12 }} viewBox="0 0 280 280">
                <rect x={20} y={20} width={240} height={240} rx={8} fill="none" stroke="#00d4ff" strokeWidth={0.5} />
                <line x1={20} y1={80} x2={80} y2={80} stroke="#00d4ff" strokeWidth={0.5} />
                <line x1={80} y1={80} x2={80} y2={140} stroke="#00d4ff" strokeWidth={0.5} />
                <circle cx={80} cy={80} r={3} fill="#00d4ff" />
                <line x1={200} y1={140} x2={260} y2={140} stroke="#00d4ff" strokeWidth={0.5} />
                <circle cx={200} cy={140} r={3} fill="#00d4ff" />
                <line x1={140} y1={200} x2={140} y2={260} stroke="#00d4ff" strokeWidth={0.5} />
                <circle cx={140} cy={200} r={3} fill="#00d4ff" />
                <rect x={110} y={110} width={60} height={60} rx={4} fill="none" stroke="#3b82f6" strokeWidth={0.5} />
              </svg>

              <div style={{ textAlign: 'center', position: 'relative', zIndex: 1 }}>
                <div style={{ width: 180, height: 180, borderRadius: '50%', border: '2px solid rgba(0,212,255,0.6)', background: '#0a1228', margin: '0 auto 16px', overflow: 'hidden', boxShadow: '0 0 20px rgba(0,212,255,0.15)' }}>
                  <img
                    src="/images/portfolio/hero-profile.webp"
                    alt="Isna Bagus Purnawan"
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                  />
                </div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--accent)', letterSpacing: '0.1em' }}>ELECTRONICS ENG.</div>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.85rem', color: '#e2e8f0', marginTop: 4 }}>UNY · KRAI</div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll hint */}
        <div style={{ position: 'absolute', bottom: -20, left: '50%', transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, color: 'var(--text-muted)' }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6rem', letterSpacing: '0.15em' }}>SCROLL</span>
          <svg width={16} height={16} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.5} style={{ animation: 'fadeUp 1s ease infinite alternate' }}>
            <path d="M8 3v10M4 9l4 4 4-4" />
          </svg>
        </div>
      </div>
    </section>
  )
}

// ─── Section wrapper ──────────────────────────────────────────────────────────

function Section({ id, title, subtitle, children }: { id: string; title: string; subtitle?: string; children: React.ReactNode }) {
  const ref = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true) }, { threshold: 0.05 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  return (
    <section id={id} ref={ref} style={{ padding: 'clamp(60px, 8vw, 100px) 24px', maxWidth: 1200, margin: '0 auto' }}>
      <div style={{ opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(20px)', transition: 'opacity 0.6s ease, transform 0.6s ease' }}>
        <div style={{ marginBottom: 52 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 8 }}>
            <span style={{ display: 'block', width: 32, height: 2, background: 'var(--accent)' }} />
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--accent)', letterSpacing: '0.15em', textTransform: 'uppercase' }}>{title}</span>
          </div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'clamp(1.6rem, 4vw, 2.4rem)', margin: 0, color: '#f1f5f9', letterSpacing: '-0.03em' }}>
            {title}
          </h2>
          {subtitle && <p style={{ marginTop: 10, color: 'var(--text-sub)', maxWidth: 560, fontSize: '0.95rem' }}>{subtitle}</p>}
        </div>
        {children}
      </div>
    </section>
  )
}

// ─── About ───────────────────────────────────────────────────────────────────

function About() {
  return (
    <section id="about" style={{ background: 'rgba(10, 18, 40, 0.5)', borderTop: '1px solid rgba(30,58,95,0.3)', borderBottom: '1px solid rgba(30,58,95,0.3)' }}>
      <div style={{ padding: 'clamp(60px, 8vw, 100px) 24px', maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'center' }} className="about-grid">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 8 }}>
              <span style={{ display: 'block', width: 32, height: 2, background: 'var(--accent)' }} />
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--accent)', letterSpacing: '0.15em' }}>ABOUT ME</span>
            </div>
            <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'clamp(1.6rem, 4vw, 2.4rem)', margin: '0 0 24px', color: '#f1f5f9', letterSpacing: '-0.03em' }}>
              Engineered for<br /><span className="gradient-text">Excellence</span>
            </h2>
            <p style={{ color: 'var(--text-sub)', lineHeight: 1.8, marginBottom: 18, fontSize: '0.95rem' }}>
              Mahasiswa Berprestasi D4 Teknik Elektronika Universitas Negeri Yogyakarta dengan IPK 3.89/4.00 hingga Semester 6. Fokus mendalam pada <strong style={{ color: '#e2e8f0' }}>embedded system, robotika, dan integrasi sensor</strong>.
            </p>
            <p style={{ color: 'var(--text-sub)', lineHeight: 1.8, marginBottom: 24, fontSize: '0.95rem' }}>
              Berpengalaman kepemimpinan sebagai Ketua Tim KRAI UNY 2026, berhasil menakhodai tim robotika utama kampus meraih predikat nasional. Memiliki pemahaman kuat pada implementasi <strong style={{ color: '#e2e8f0' }}>AI, machine learning, dan computer vision</strong> pada mikrokontroler.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {[
                { icon: '📍', label: CONTACT.location },
                { icon: '📧', label: CONTACT.email },
                { icon: '📱', label: CONTACT.phone },
              ].map(c => (
                <div key={c.label} style={{ display: 'flex', alignItems: 'center', gap: 12, fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: 'var(--text-sub)' }}>
                  <span>{c.icon}</span>
                  <span>{c.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Stats cards */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            {[
              { val: '3.89', sub: 'IPK / 4.00', label: 'Academic Excellence', color: 'var(--accent)' },
              { val: '6+', sub: 'Penghargaan', label: 'National & International Awards', color: '#f59e0b' },
              { val: '12+', sub: 'Projects', label: 'Technical Projects Completed', color: '#8b5cf6' },
              { val: '2026', sub: 'KRAI Finalist', label: 'National Robotics Champion', color: '#10b981' },
            ].map(s => (
              <div
                key={s.label}
                className="card-hover"
                style={{ background: 'var(--card)', border: '1px solid rgba(30,58,95,0.6)', borderRadius: 10, padding: 24 }}
              >
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '2rem', color: s.color, letterSpacing: '-0.04em', lineHeight: 1 }}>{s.val}</div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: s.color, opacity: 0.7, letterSpacing: '0.08em', marginTop: 2 }}>{s.sub}</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: 8, lineHeight: 1.4 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── Skills ───────────────────────────────────────────────────────────────────

function Skills() {
  return (
    <Section id="skills" title="Skills" subtitle="Keahlian teknis dan interpersonal yang diasah melalui kompetisi nasional dan proyek nyata.">
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32 }} className="skills-grid">
        <div style={{ background: 'var(--card)', border: '1px solid rgba(30,58,95,0.6)', borderRadius: 12, padding: 32 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 24 }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', letterSpacing: '0.12em', color: 'var(--accent)', textTransform: 'uppercase', padding: '3px 10px', border: '1px solid rgba(0,212,255,0.3)', borderRadius: 3 }}>Hard Skills</span>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {HARD_SKILLS.map(s => (
              <span key={s} className="skill-tag">{s}</span>
            ))}
          </div>
        </div>

        <div style={{ background: 'var(--card)', border: '1px solid rgba(30,58,95,0.6)', borderRadius: 12, padding: 32 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 24 }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', letterSpacing: '0.12em', color: '#8b5cf6', textTransform: 'uppercase', padding: '3px 10px', border: '1px solid rgba(139,92,246,0.3)', borderRadius: 3, background: 'rgba(139,92,246,0.06)' }}>Soft Skills</span>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {SOFT_SKILLS.map(s => (
              <span
                key={s}
                style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', padding: '3px 10px', borderRadius: 3, border: '1px solid rgba(139,92,246,0.2)', background: 'rgba(139,92,246,0.06)', color: '#c4b5fd', transition: 'border-color 0.2s, background 0.2s', cursor: 'default' }}
              >
                {s}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Tech stack icons row */}
      <div style={{ marginTop: 32, background: 'var(--card)', border: '1px solid rgba(30,58,95,0.6)', borderRadius: 12, padding: '20px 32px', display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'var(--text-muted)', letterSpacing: '0.1em', marginRight: 4 }}>TECH STACK:</span>
        {['STM32', 'Arduino IDE', 'ESP-IDF', 'ROS2', 'Python', 'OpenCV', 'YOLO', 'Kalman', 'PID', 'Fuzzy'].map(t => (
          <span key={t} style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', padding: '4px 12px', borderRadius: 3, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', color: '#94a3b8' }}>{t}</span>
        ))}
      </div>
    </Section>
  )
}

// ─── Education ───────────────────────────────────────────────────────────────

function Education() {
  return (
    <Section id="education" title="Education" subtitle="Perjalanan akademik dari vokasi menuju perguruan tinggi terapan.">
      <div style={{ position: 'relative', paddingLeft: 32 }}>
        <div style={{ position: 'absolute', left: 7, top: 12, bottom: 0, width: 1, background: 'linear-gradient(to bottom, var(--accent), transparent)' }} />

        {EDUCATION.map((edu, i) => (
          <div key={i} style={{ position: 'relative', marginBottom: i < EDUCATION.length - 1 ? 40 : 0, paddingBottom: i < EDUCATION.length - 1 ? 40 : 0, borderBottom: i < EDUCATION.length - 1 ? '1px solid rgba(30,58,95,0.3)' : 'none' }}>
            <div className="timeline-dot" style={{ position: 'absolute', left: -32, top: 4 }} />
            <div style={{ background: 'var(--card)', border: '1px solid rgba(30,58,95,0.6)', borderRadius: 12, padding: 28 }} className="card-hover">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
                <div>
                  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.1rem', color: '#f1f5f9', marginBottom: 2 }}>{edu.degree}</div>
                  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 500, fontSize: '0.9rem', color: 'var(--accent)' }}>{edu.institution}</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', padding: '4px 12px', borderRadius: 3, background: 'rgba(0,212,255,0.08)', border: '1px solid rgba(0,212,255,0.2)', color: 'var(--accent)' }}>{edu.period}</span>
                  {edu.gpa && <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: '#fbbf24', marginTop: 6 }}>IPK: {edu.gpa}</div>}
                </div>
              </div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-sub)', marginBottom: 14 }}>{edu.focus}</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {edu.courses.map(c => (
                  <span key={c} style={{ fontFamily: 'var(--font-mono)', fontSize: '0.66rem', padding: '2px 8px', borderRadius: 2, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)', color: '#64748b' }}>{c}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  )
}

// ─── Experience ───────────────────────────────────────────────────────────────

function Experience() {
  return (
    <Section id="experience" title="Internship" subtitle="Pengalaman kerja industri dalam produksi elektronika dan quality control.">
      <div style={{ background: 'var(--card)', border: '1px solid rgba(0,212,255,0.2)', borderRadius: 12, padding: 32, position: 'relative', overflow: 'hidden' }} className="card-hover experience-grid">
        <div style={{ position: 'absolute', top: 0, left: 0, width: 3, height: '100%', background: 'linear-gradient(to bottom, var(--accent), #3b82f6)' }} />

        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12, marginBottom: 20 }}>
            <div>
              <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.15rem', color: '#f1f5f9', margin: 0, marginBottom: 4 }}>Production Product &amp; QC Product Specialist</h3>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '0.9rem', color: 'var(--accent)' }}>Ardutech (Inkubator Teknologi)</div>
            </div>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', padding: '4px 12px', borderRadius: 3, background: 'rgba(0,212,255,0.08)', border: '1px solid rgba(0,212,255,0.2)', color: 'var(--accent)', whiteSpace: 'nowrap' }}>Juni – Desember 2022</span>
          </div>

          <ul style={{ margin: 0, paddingLeft: 20, display: 'flex', flexDirection: 'column', gap: 10 }}>
            {[
              'Mengelola lini produksi dan perakitan komponen elektronika, modul mikrokontroler, serta sistem Trainer Kit berbasis IoT.',
              'Melakukan pengujian fungsional dan Quality Control (QC) ketat terhadap produk jadi guna memastikan kesesuaian dengan standar SOP perusahaan sebelum dipasarkan.',
              'Berhasil meminimalkan tingkat cacat produksi (defect rate) melalui kalibrasi sirkuit dan deteksi dini kegagalan komponen elektronika.',
            ].map((p, i) => (
              <li key={i} style={{ color: 'var(--text-sub)', fontSize: '0.9rem', lineHeight: 1.7 }}>{p}</li>
            ))}
          </ul>

          <div style={{ display: 'flex', gap: 8, marginTop: 20, flexWrap: 'wrap' }}>
            {['Quality Control', 'Elektronika', 'IoT', 'Mikrokontroler', 'Circuit Calibration'].map(t => (
              <span key={t} className="skill-tag">{t}</span>
            ))}
          </div>
        </div>

        <div className="internship-gallery">
          {INTERNSHIP_IMAGES.map((src, i) => (
            <img key={src} src={src} alt={`Dokumentasi internship ${i + 1}`} />
          ))}
        </div>
      </div>
    </Section>
  )
}

// ─── Projects ─────────────────────────────────────────────────────────────────

function Projects() {
  const [filter, setFilter] = useState('All')
  const [lightboxImage, setLightboxImage] = useState<{ src: string; alt: string } | null>(null)
  const filters = ['All', '2026', '2025', '2024', '2023–2024']
  const filtered = filter === 'All' ? PROJECTS : PROJECTS.filter(p => p.year === filter)

  return (
    <Section id="projects" title="Projects" subtitle="Proyek teknis dari kompetisi robotika, penelitian, dan pengembangan mandiri.">
      {/* Filter */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 32, flexWrap: 'wrap' }}>
        {filters.map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.72rem',
              padding: '6px 16px',
              borderRadius: 4,
              border: `1px solid ${filter === f ? 'var(--accent)' : 'rgba(30,58,95,0.6)'}`,
              background: filter === f ? 'rgba(0,212,255,0.1)' : 'transparent',
              color: filter === f ? 'var(--accent)' : 'var(--text-muted)',
              cursor: 'pointer',
              transition: 'all 0.2s',
              letterSpacing: '0.05em',
            }}
          >
            {f}
          </button>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 20 }}>
        {filtered.map((p, i) => (
          <div
            key={i}
            className="card-hover"
            style={{ background: 'var(--card)', border: '1px solid rgba(30,58,95,0.6)', borderRadius: 10, padding: 24, display: 'flex', flexDirection: 'column', gap: 12 }}
          >
            {p.images.length > 0 && (
              <div className="project-gallery">
                <button
                  type="button"
                  className="project-image-button"
                  onClick={() => setLightboxImage({ src: p.images[0], alt: p.title })}
                  aria-label={`Buka gambar ${p.title}`}
                >
                  <img src={p.images[0]} alt={p.title} />
                </button>
                {p.images.length > 1 && (
                  <div className="project-thumbnails">
                    {p.images.slice(1).map((src, imageIndex) => (
                      <button
                        key={src}
                        type="button"
                        className="project-thumbnail"
                        onClick={() => setLightboxImage({ src, alt: `${p.title}, dokumentasi ${imageIndex + 2}` })}
                        aria-label={`Buka dokumentasi ${imageIndex + 2} untuk ${p.title}`}
                      >
                        <img src={src} alt="" />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 }}>
              <div style={{ width: 36, height: 36, borderRadius: 8, background: 'rgba(0,212,255,0.08)', border: '1px solid rgba(0,212,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <svg width={16} height={16} viewBox="0 0 16 16" fill="none" stroke="var(--accent)" strokeWidth={1.5}>
                  <rect x={1} y={3} width={14} height={10} rx={1.5} />
                  <path d="M5 3V1M11 3V1M1 7h14" />
                </svg>
              </div>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'var(--text-muted)', letterSpacing: '0.05em' }}>{p.year}</span>
            </div>

            <div>
              <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.9rem', color: '#f1f5f9', margin: '0 0 4px', lineHeight: 1.3 }}>{p.title}</h3>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: 'var(--accent)', letterSpacing: '0.04em' }}>{p.role}</div>
            </div>

            <p style={{ fontSize: '0.82rem', color: 'var(--text-sub)', lineHeight: 1.65, margin: 0, flexGrow: 1 }}>{p.desc}</p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
              {p.tags.map(t => (
                <span key={t} style={{ fontFamily: 'var(--font-mono)', fontSize: '0.62rem', padding: '2px 7px', borderRadius: 2, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)', color: '#64748b' }}>{t}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
      {lightboxImage && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={lightboxImage.alt} onClick={() => setLightboxImage(null)}>
          <button type="button" className="lightbox-close" onClick={() => setLightboxImage(null)} aria-label="Tutup gambar">×</button>
          <img src={lightboxImage.src} alt={lightboxImage.alt} onClick={e => e.stopPropagation()} />
        </div>
      )}
    </Section>
  )
}

// ─── Achievements ─────────────────────────────────────────────────────────────

function Achievements() {
  const [lightboxImage, setLightboxImage] = useState<{ src: string; alt: string } | null>(null)

  return (
    <Section id="achievements" title="Achievements" subtitle="Penghargaan tingkat nasional dan internasional dalam kompetisi robotika.">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 20 }}>
        {ACHIEVEMENTS.map((a, i) => (
          <div
            key={i}
            className="card-hover"
            style={{
              background: a.badge === 'gold'
                ? 'linear-gradient(135deg, rgba(10,18,40,1) 0%, rgba(20,14,5,0.8) 100%)'
                : 'var(--card)',
              border: `1px solid ${a.badge === 'gold' ? 'rgba(251,191,36,0.25)' : 'rgba(0,212,255,0.2)'}`,
              borderRadius: 10,
              padding: 24,
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            {a.badge === 'gold' && (
              <div style={{ position: 'absolute', top: -20, right: -20, width: 80, height: 80, background: 'radial-gradient(circle, rgba(251,191,36,0.12) 0%, transparent 70%)' }} />
            )}

            {a.images.length > 0 && (
              <div className="achievement-gallery">
                <button
                  type="button"
                  className="achievement-image-button"
                  onClick={() => setLightboxImage({ src: a.images[0], alt: a.title })}
                  aria-label={`Buka foto ${a.title}`}
                >
                  <img src={a.images[0]} alt={a.title} />
                </button>
                {a.images.length > 1 && (
                  <div className="achievement-thumbnails">
                    {a.images.slice(1).map((src, imageIndex) => (
                      <button
                        key={src}
                        type="button"
                        className="achievement-thumbnail"
                        onClick={() => setLightboxImage({ src, alt: `${a.title}, dokumentasi ${imageIndex + 2}` })}
                        aria-label={`Buka dokumentasi ${imageIndex + 2} untuk ${a.title}`}
                      >
                        <img src={src} alt="" />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
              <span style={{ fontSize: '1.4rem' }}>{a.badge === 'gold' ? '🏆' : '🎯'}</span>
              <span style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.65rem',
                padding: '3px 10px',
                borderRadius: 3,
                letterSpacing: '0.05em',
                ...(a.badge === 'gold'
                  ? { background: 'rgba(251,191,36,0.12)', border: '1px solid rgba(251,191,36,0.3)', color: '#fbbf24' }
                  : { background: 'rgba(0,212,255,0.08)', border: '1px solid rgba(0,212,255,0.25)', color: 'var(--accent)' }),
              }}>{a.year}</span>
            </div>
            <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.95rem', color: a.badge === 'gold' ? '#fbbf24' : 'var(--accent)', margin: '0 0 6px', lineHeight: 1.3 }}>{a.title}</h3>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 500, fontSize: '0.85rem', color: '#e2e8f0', marginBottom: 4 }}>{a.event}</div>
            {a.org && <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{a.org}</div>}
          </div>
        ))}
      </div>
      {lightboxImage && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={lightboxImage.alt} onClick={() => setLightboxImage(null)}>
          <button type="button" className="lightbox-close" onClick={() => setLightboxImage(null)} aria-label="Tutup gambar">×</button>
          <img src={lightboxImage.src} alt={lightboxImage.alt} onClick={e => e.stopPropagation()} />
        </div>
      )}
    </Section>
  )
}

// ─── Organizations ────────────────────────────────────────────────────────────

function Organizations() {
  return (
    <Section id="organizations" title="Organizations" subtitle="Pengalaman kepemimpinan dan keterlibatan aktif dalam komunitas teknologi dan kemasyarakatan.">
      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        {ORGANIZATIONS.map((org, i) => (
          <div
            key={i}
            className="card-hover"
            style={{ background: 'var(--card)', border: '1px solid rgba(30,58,95,0.6)', borderRadius: 12, padding: 28, position: 'relative', overflow: 'hidden' }}
          >
            <div style={{ position: 'absolute', top: 0, left: 0, width: 3, height: '100%', background: i === 0 ? 'linear-gradient(to bottom, var(--accent), #3b82f6)' : `rgba(${i === 1 ? '16,185,129' : i === 2 ? '139,92,246' : '251,191,36'},0.6)` }} />

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 10, marginBottom: 16 }}>
              <div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1rem', color: '#f1f5f9', margin: 0, marginBottom: 4 }}>{org.org}</h3>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 500, fontSize: '0.85rem', color: 'var(--accent)' }}>{org.role}</div>
              </div>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', padding: '4px 12px', borderRadius: 3, background: 'rgba(0,212,255,0.06)', border: '1px solid rgba(0,212,255,0.15)', color: 'var(--text-sub)', whiteSpace: 'nowrap' }}>{org.period}</span>
            </div>

            <ul style={{ margin: 0, paddingLeft: 20, display: 'flex', flexDirection: 'column', gap: 7 }}>
              {org.points.map((pt, j) => (
                <li key={j} style={{ color: 'var(--text-sub)', fontSize: '0.875rem', lineHeight: 1.7 }}>{pt}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  )
}

// ─── Footer / Contact ─────────────────────────────────────────────────────────

function Footer() {
  return (
    <footer style={{ background: 'rgba(6,12,30,0.8)', borderTop: '1px solid rgba(30,58,95,0.4)', padding: '60px 24px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', textAlign: 'center' }}>
        <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '2rem', color: 'var(--accent)', letterSpacing: '-0.03em', marginBottom: 8 }}>
          Let"s Connect
        </div>
        <p style={{ color: 'var(--text-sub)', marginBottom: 32, maxWidth: 480, margin: '0 auto 32px', fontSize: '0.9rem', lineHeight: 1.7 }}>
          Tertarik berkolaborasi atau memiliki peluang menarik? Jangan ragu untuk menghubungi saya.
        </p>

        <div style={{ display: 'flex', justifyContent: 'center', gap: 16, flexWrap: 'wrap', marginBottom: 40 }}>
          <a
            href={`mailto:${CONTACT.email}`}
            style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '0.875rem', padding: '12px 32px', borderRadius: 4, background: 'var(--accent)', color: '#04091a', textDecoration: 'none', transition: 'opacity 0.2s' }}
            onMouseEnter={e => (e.currentTarget.style.opacity = '0.85')}
            onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
          >
            Email Me
          </a>
          <a
            href={`tel:${CONTACT.phone}`}
            style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '0.875rem', padding: '12px 32px', borderRadius: 4, border: '1px solid rgba(0,212,255,0.35)', color: 'var(--accent)', textDecoration: 'none', transition: 'background 0.2s' }}
            onMouseEnter={e => (e.currentTarget.style.background = 'rgba(0,212,255,0.08)')}
            onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
          >
            Call Me
          </a>
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', gap: 32, marginBottom: 32, flexWrap: 'wrap' }}>
          {[
            { icon: '📧', label: CONTACT.email },
            { icon: '📱', label: CONTACT.phone },
            { icon: '📍', label: CONTACT.location },
          ].map(c => (
            <div key={c.label} style={{ display: 'flex', alignItems: 'center', gap: 8, fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--text-muted)' }}>
              <span>{c.icon}</span>
              <span>{c.label}</span>
            </div>
          ))}
        </div>

        <div style={{ borderTop: '1px solid rgba(30,58,95,0.3)', paddingTop: 24, fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'var(--text-muted)', letterSpacing: '0.05em' }}>
          © 2026 Isna Bagus Purnawan · Electronics Engineer · UNY
        </div>
      </div>
    </footer>
  )
}

// ─── Responsive styles ────────────────────────────────────────────────────────

const responsiveCSS = `
@media (max-width: 900px) {
  .hero-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
  .hero-avatar { display: none !important; }
  .about-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
  .experience-grid { grid-template-columns: 1fr !important; }
  .internship-gallery { grid-template-columns: repeat(2, 1fr) !important; }
  .skills-grid { grid-template-columns: 1fr !important; }
  .hidden-mobile { display: none !important; }
  .show-mobile { display: block !important; }
}
`

// ─── App ──────────────────────────────────────────────────────────────────────

export default function App() {
  return (
    <>
      <style>{responsiveCSS}</style>
      <div style={{ background: 'var(--bg)', minHeight: '100vh' }}>
        <Navbar />
        <Hero />
        <About />
        <Skills />
        <Education />
        <Experience />
        <Projects />
        <Achievements />
        <Organizations />
        <Footer />
      </div>
    </>
  )
}
