import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import AOS from 'aos'
import 'aos/dist/aos.css'
import './AboutUs.css'
import madamImage from '../assets/madam.png'
import kalpanaMadam from '../assets/kalpana_madam.png'
import pulkitMadam from '../assets/pulkit_madam2.png'
import mansimranMadam from '../assets/mansimran_madam.png'
import nehaMadam from '../assets/nehamadam2.png'
import rajatKumarImg from '../assets/rajatkumar.png'
import kripaSirImg from '../assets/Kripasirpsychologist.png'
import ramanBhatiaImg from '../assets/RamanBhatiaColorful.png'
import nehaMelkaniImg from '../assets/SqnLdrNehaMelkani( Rtd ).png'
import {
  Shield,
  Target,
  Award,
  Users,
  BookOpen,
  Compass,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  HeartHandshake,
  ChevronLeft,
  ChevronRight
} from 'lucide-react'

const mentors = [
  {
    name: 'Kalpana Madam',
    subject: 'Mathematics & Quantitative Aptitude',
    category: 'Academic Faculty',
    qualification: 'B.E. Mechanical & M.E. Thermal',
    exp: '15+ Years Guiding Defence Aspirants',
    strengths: 'Concept clarity, shortcut methods & speed problem-solving for NDA & CDS examinations.',
    quote: 'Making Mathematics logical, simple and high-scoring for every serious defence aspirant.',
    image: kalpanaMadam,
    ctaLink: 'https://forms.gle/XhFBUjSRyocVCNFn6',
    ctaText: 'Enroll in Batch',
  },
  {
    name: 'Pulkit Madam',
    subject: 'English Language & Communication',
    category: 'Academic Faculty',
    qualification: 'B.Ed. & M.A. English (Linguistics)',
    exp: '9+ Years Guiding Defence Aspirants',
    strengths: 'Grammar precision, vocabulary retention, comprehension & exam-oriented fluency.',
    quote: 'Building accuracy, confidence and commanding fluency over English for written and SSB.',
    image: pulkitMadam,
    ctaLink: 'https://forms.gle/XhFBUjSRyocVCNFn6',
    ctaText: 'Enroll in Batch',
  },
  {
    name: 'Mansimran Madam',
    subject: 'GAT - Science (Physics, Chem & Bio)',
    category: 'Academic Faculty',
    qualification: 'B.Ed. & M.Sc. (Chemistry)',
    exp: '8+ Years Guiding Defence Aspirants',
    strengths: 'Conceptual science explanations, practical applications & rapid MCQ elimination methods.',
    quote: 'Making science intuitive, understandable and directly connected to daily life examples.',
    image: mansimranMadam,
    ctaLink: 'https://forms.gle/XhFBUjSRyocVCNFn6',
    ctaText: 'Enroll in Batch',
  },
  {
    name: 'Neha Madam',
    subject: 'GAT - Humanities & Current Affairs',
    category: 'Academic Faculty',
    qualification: 'B.Ed. & M.A. (Economics) • SSB Rec.',
    exp: '7+ Years Guiding Defence Aspirants',
    strengths: 'History, Geography, Polity, Defence awareness & strategic Current Affairs connections.',
    quote: 'Connecting factual knowledge with current events to make learning impactful and memorable.',
    image: nehaMadam,
    ctaLink: 'https://forms.gle/XhFBUjSRyocVCNFn6',
    ctaText: 'Enroll in Batch',
  },
  {
    name: 'Lt Col KVS (Retd)',
    role: 'Psychologist',
    subject: 'SSB Psychologist (Psychology Wing)',
    wing: 'Psychology Wing',
    category: 'Defence Services',
    qualification: '2 Years at SSB • Ex-Psychologist',
    exp: 'Assessed 2,700+ SSB Candidates',
    strengths: 'Psychological assessment, TAT/WAT/SRT analysis, self-awareness & candidate diagnosis.',
    quote: 'Helping aspirants understand psychological assessment and develop genuine self-awareness.',
    image: kripaSirImg,
    initial: 'K',
    ctaLink: 'https://forms.gle/XhFBUjSRyocVCNFn6',
    ctaText: 'Book 1-on-1 Guidance',
  },
  {
    name: 'Col Rajat Kumar (Retd)',
    role: 'Group Testing Officer',
    subject: 'Group Testing Officer (GTO Wing)',
    wing: 'GTO Ground Wing',
    category: 'Defence Services',
    qualification: '4 Years at SSB • Ex-GTO Trainer',
    exp: 'Assessed 1,500+ SSB Candidates',
    strengths: 'Teamwork dynamics, practical leadership, obstacle tactics & proactive participation.',
    quote: 'Guiding aspirants in teamwork, practical leadership and confident participation in tasks.',
    image: rajatKumarImg,
    initial: 'R',
    ctaLink: 'https://forms.gle/XhFBUjSRyocVCNFn6',
    ctaText: 'Book 1-on-1 Guidance',
  },
  {
    name: 'Col RD Bhatia (Retd)',
    role: 'Interviewing Officer',
    subject: 'Interviewing Officer (Interview Wing)',
    wing: 'Interview Wing',
    category: 'Defence Services',
    qualification: '6+ Years at SSB • Ex-Interviewing Officer',
    exp: 'Assessed 3,500+ SSB Candidates',
    strengths: 'PIQ deconstruction, structured communication, interview authenticity & answer clarity.',
    quote: 'Helping aspirants communicate with clarity and approach interviews with true authenticity.',
    image: ramanBhatiaImg,
    initial: 'R',
    ctaLink: 'https://forms.gle/XhFBUjSRyocVCNFn6',
    ctaText: 'Book 1-on-1 Guidance',
  },
  {
    name: 'Sqn Ldr Neha Melkani (Retd.)',
    role: 'Aeronautical Engineer & IAF Veteran',
    subject: 'Leadership, Communication & Interview Readiness',
    wing: 'IAF Technical & Leadership Wing',
    category: 'Defence Services',
    qualification: 'Ex-IAF (10 Yrs) • M.Tech (Gold Medalist) • MBA • IIM-V',
    exp: '10 Years Distinguished IAF Service',
    strengths: 'Leadership presence, self-awareness, communication, interview readiness & empowering women aspirants.',
    quote: 'Leadership is not about being given a place at the table — it is about having the courage, competence and character to create your own.',
    image: nehaMelkaniImg,
    initial: 'N',
    ctaLink: 'https://forms.gle/XhFBUjSRyocVCNFn6',
    ctaText: 'Book 1-on-1 Guidance',
  },
]


const pillars = [
  {
    icon: <Shield className="pillar-icon" />,
    title: 'Officer-Oriented Focus',
    desc: 'Preparation goes beyond passing a test. We systematically nurture the 15 Officer Like Qualities (OLQs), leadership traits, and situational decision-making from day one.',
  },
  {
    icon: <Target className="pillar-icon" />,
    title: 'Written + SSB Integrated Curriculum',
    desc: 'Written preparation and SSB orientation run concurrently. Candidates master academic subjects while building positive psychology (TAT/WAT) and public speaking skills.',
  },
  {
    icon: <BookOpen className="pillar-icon" />,
    title: 'Scientific Revision Architecture',
    desc: 'Spaced repetition, daily micro-tests, and deep error analysis replace last-minute cramming, ensuring permanent memory retention and pinpoint accuracy.',
  },
  {
    icon: <Users className="pillar-icon" />,
    title: 'Personal Mentorship & Small Batches',
    desc: 'Every aspirant is tracked individually with personalized weak-area diagnosis, customized study plans, and 1-on-1 doubt resolution.',
  },
  {
    icon: <HeartHandshake className="pillar-icon" />,
    title: 'Parent Visibility & Accountability',
    desc: 'Structured weekly performance updates and milestone reports keep parents informed and active partners in the aspirant’s transformation journey.',
  },
  {
    icon: <Compass className="pillar-icon" />,
    title: 'Physical & Mental Conditioning',
    desc: 'Under certified fitness mentorship (CSCS-USA), students receive guidance on physical stamina, agility, and mental resilience needed for military academies.',
  },
]

const values = [
  {
    title: 'Discipline',
    desc: 'The bedrock of armed forces life. We instill unwavering punctuality, consistency, and habit systems.',
  },
  {
    title: 'Clarity',
    desc: 'No vague shortcuts. Every topic is mapped to the NDA/CDS blueprint with crystalline fundamental depth.',
  },
  {
    title: 'Courage',
    desc: 'Fostering moral and physical courage to overcome failures, conquer stage fright, and lead from the front.',
  },
  {
    title: 'Integrity',
    desc: 'Uncompromising dedication to truth, sportsmanship, and ethics in academics and personal character.',
  },
]

export default function AboutUs() {
  const [currentFaculty, setCurrentFaculty] = useState(0)

  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      offset: 60,
      easing: 'ease-out-cubic',
    })
  }, [])

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentFaculty((prev) => (prev + 1) % mentors.length)
    }, 2500)
    return () => clearInterval(timer)
  }, [])

  const nextFaculty = () => {
    setCurrentFaculty((prev) => (prev + 1) % mentors.length)
  }

  const prevFaculty = () => {
    setCurrentFaculty((prev) => (prev - 1 + mentors.length) % mentors.length)
  }

  return (
    <div className="about-page">
      {/* HERO SECTION */}
      <section className="about-hero" data-aos="fade-in">
        <div className="about-hero-backdrop"></div>
        <div className="about-hero-container">
          <div className="about-breadcrumbs" data-aos="fade-down" data-aos-delay="100">
            <Link to="/">Home</Link>
            <span className="breadcrumb-separator">/</span>
            <span className="current-page">About Us</span>
          </div>

          <div className="about-hero-badge" data-aos="zoom-in" data-aos-delay="200">
            <Sparkles size={16} />
            <span>ABOUT WAARR ACADEMY</span>
          </div>

          <h1 className="about-hero-title" data-aos="fade-up" data-aos-delay="300">
            Empowering The Future <br />
            <span className="text-highlight">Leaders of the Armed Forces</span>
          </h1>

          <p className="about-hero-subtitle" data-aos="fade-up" data-aos-delay="400">
            WAARR is not merely a coaching institute—it is a comprehensive officer preparation ecosystem designed to shape young aspirants into disciplined, confident, and mission-driven officers for the Indian Army, Navy, and Air Force.
          </p>

          <div className="about-stats-grid" data-aos="fade-up" data-aos-delay="500">
            <div className="stat-card">
              <span className="stat-number">10+</span>
              <span className="stat-label">Years Leadership</span>
            </div>
            <div className="stat-card">
              <span className="stat-number">15+</span>
              <span className="stat-label">Expert Faculty Years</span>
            </div>
            <div className="stat-card">
              <span className="stat-number">10-Step</span>
              <span className="stat-label">Officer Journey Map</span>
            </div>
            <div className="stat-card">
              <span className="stat-number">100%</span>
              <span className="stat-label">OLQ & Exam Synergy</span>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION - DIRECTOR'S MESSAGE (SAME AS HOMEPAGE) */}
      <section className="about-section" id="about" style={{ padding: '60px 0', backgroundColor: '#fcfcfd' }} data-aos="fade-up">
        <div className="about-card">
          <div className="about-image-wrapper">
            <img src={madamImage} alt="Director" className="about-img" />
            <div className="about-quote-overlay">
              <div className="quote-icon"></div>
              <div className="quote-lines">
                <p>Guiding aspirants with clarity.</p>
                <p>Building officers with confidence.</p>
              </div>
            </div>
          </div>

          <div className="about-content">
            <span className="about-eyebrow">DIRECTOR’S MESSAGE</span>
            <h2 className="about-title">Message From The Director</h2>

            <h3 className="about-greeting">DEAR ASPIRANTS</h3>

            <div className="about-paragraphs">
              <p>
                WAARR has a clear mission: to help young aspirants grow through NDA preparation and sports. We aim to develop the knowledge, discipline, confidence and character they need to pursue their goals.
              </p>
              <p>
                NDA preparation goes beyond books and question papers. Sports, too, demand more than physical ability. Both journeys call for consistent practice, mental resilience, teamwork, communication and a willingness to improve.
              </p>
              <p>
                At WAARR, we support each aspirant with structured teaching, regular testing, individual mentoring, physical training, sports development and SSB-oriented personality development. We also keep parents informed about their progress.
              </p>
              <p>
                Whether your goal is to become an officer in the Indian Armed Forces, excel in sports or pursue both, WAARR will guide you with clarity, encouragement and accountability.
              </p>
              <p>Your journey towards becoming your best starts today.</p>
            </div>

            <div className="about-footer">
              <div className="director-info">
                <h4 className="director-name">Monika Sharma</h4>
                {/* <p className="director-title">Director, WAARR, M.A. (English), M.Ed.</p> */}
                <p className="director-qual">CSCS-USA (Strength and Conditioning Coach)</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MISSION & VISION */}
      <section className="about-mission-section">
        <div className="about-container">
          <div className="mission-grid">
            <div className="mission-card" data-aos="fade-right">
              <div className="mission-icon-box">
                <Target size={32} />
              </div>
              <h3>Our Mission</h3>
              <p>
                To provide India’s most effective, structured, and affordable officer preparation ecosystem—democratizing access to high-caliber mentorship, scientific learning methods, and holistic personality development for every deserving defence aspirant.
              </p>
              <ul className="mission-points">
                <li><CheckCircle2 size={18} /> Transparent, concept-driven live teaching</li>
                <li><CheckCircle2 size={18} /> Integrated SSB personality orientation from day one</li>
                <li><CheckCircle2 size={18} /> Unmatched parent-mentor collaboration</li>
              </ul>
            </div>

            <div className="mission-card highlight" data-aos="fade-left">
              <div className="mission-icon-box">
                <Award size={32} />
              </div>
              <h3>Our Vision</h3>
              <p>
                To be the most trusted and transformative defence preparatory institution in India, producing officers who exemplify supreme courage, impeccable integrity, intellectual acumen, and self-sacrificing devotion to the nation.
              </p>
              <ul className="mission-points">
                <li><CheckCircle2 size={18} /> Empowering youth from all backgrounds into military leadership</li>
                <li><CheckCircle2 size={18} /> Instilling lifelong habits of discipline and excellence</li>
                <li><CheckCircle2 size={18} /> Nurturing leaders worthy of the Indian Armed Forces</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* THE 6 PILLARS OF WAARR */}
      <section className="about-pillars-section">
        <div className="about-container">
          <div className="section-center-heading" data-aos="fade-up">
            <div className="section-pill">OUR METHODOLOGY</div>
            <h2 className="section-title">What Makes WAARR Different?</h2>
            <p className="section-subtitle">
              We have eliminated the gaps found in conventional coaching to build an all-inclusive officer development system.
            </p>
          </div>

          <div className="pillars-grid">
            {pillars.map((pillar, idx) => (
              <div
                className="pillar-card"
                key={idx}
                data-aos="fade-up"
                data-aos-delay={(idx % 3) * 120}
              >
                <div className="pillar-icon-wrapper">{pillar.icon}</div>
                <h3 className="pillar-title">{pillar.title}</h3>
                <p className="pillar-desc">{pillar.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CORE VALUES */}
      <section className="about-values-section">
        <div className="about-container">
          <div className="section-center-heading" data-aos="fade-up">
            <div className="section-pill">OUR ETHOS</div>
            <h2 className="section-title">The Core Values That Drive Us</h2>
            <p className="section-subtitle">
              These four pillars shape the daily culture and character training of every student at WAARR.
            </p>
          </div>

          <div className="values-grid">
            {values.map((val, idx) => (
              <div
                className="value-card"
                key={idx}
                data-aos="fade-up"
                data-aos-delay={idx * 120}
              >
                <div className="value-number">0{idx + 1}</div>
                <h3>{val.title}</h3>
                <p>{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EXPERT FACULTY SLIDER (SAME AS HOMEPAGE) */}
      <section className="faculty-section section" id="faculty" data-aos="fade-up">
        <div className="faculty-container">
          <div className="section-heading">
            <div className="sec-pill" style={{ marginBottom: '8px' }}>EXPERIENCED EDUCATORS</div>
            <h2>Meet Our Distinguished Faculty</h2>
            <p className="faculty-subtitle">
              Learn from passionate educators with decades of combined experience in cracking NDA, CDS, and SSB benchmarks.
            </p>
          </div>

          <div className="faculty-slider-wrapper">
            <button
              type="button"
              className="faculty-nav-btn faculty-prev-btn"
              onClick={prevFaculty}
              aria-label="Previous faculty member"
            >
              <ChevronLeft size={24} />
            </button>

            <button
              type="button"
              className="faculty-nav-btn faculty-next-btn"
              onClick={nextFaculty}
              aria-label="Next faculty member"
            >
              <ChevronRight size={24} />
            </button>

            <div className="faculty-slider">
              {mentors.map((member, index) => (
                <article
                  className={`faculty-slide-card ${index === currentFaculty ? 'active' : ''}`}
                  key={index}
                  style={{ transform: `translateX(-${currentFaculty * 100}%)` }}
                >
                  <div className="faculty-card-inner">
                    <div className="faculty-image-box">
                      {member.image ? (
                        <img src={member.image} alt={member.name} />
                      ) : (
                        <div className="faculty-initial-avatar">
                          <span className="avatar-crest">🛡️</span>
                          <span className="avatar-letter">{member.initial || member.name[0]}</span>
                          <span className="avatar-badge">{member.wing || 'SSB Assessor'}</span>
                        </div>
                      )}
                    </div>
                    <div className="faculty-info">
                      {member.category && (
                        <span className="faculty-category-pill">
                          {member.category} • {member.wing || 'Subject Specialist'}
                        </span>
                      )}
                      <h3>{member.name}</h3>
                      <p className="faculty-subject">
                        {member.role ? 'Designation' : 'Subject Expert'}: <strong>{member.subject}</strong>
                      </p>
                      <p className="faculty-detail">Qualification / Tenure: {member.qualification}</p>
                      <p className="faculty-detail">Experience: {member.exp}</p>
                      <div className="faculty-separator"></div>
                      <div className="faculty-strengths">
                        <strong>Key Strengths / Experience:</strong>
                        <p>{member.strengths}</p>
                      </div>
                      <p className="faculty-quote">"{member.quote}"</p>
                      {member.ctaLink && (
                        <div className="faculty-cta-wrapper">
                          <a
                            href={member.ctaLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-hero-primary"
                            style={{ display: 'inline-flex', padding: '10px 24px', fontSize: '0.9rem' }}
                          >
                            {member.ctaText || 'Book 1-on-1 Guidance'} &rarr;
                          </a>
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="faculty-controls-row">
            <button
              type="button"
              className="faculty-arrow-pill"
              onClick={prevFaculty}
              aria-label="Previous faculty member"
            >
              <ChevronLeft size={18} />
            </button>

            <div className="faculty-dots">
              {mentors.map((_, index) => (
                <span
                  key={index}
                  className={`dot ${index === currentFaculty ? 'active' : ''}`}
                  onClick={() => setCurrentFaculty(index)}
                />
              ))}
            </div>

            <button
              type="button"
              className="faculty-arrow-pill"
              onClick={nextFaculty}
              aria-label="Next faculty member"
            >
              <ChevronRight size={18} />
            </button>
          </div>

          <div className="faculty-cta-wrapper" style={{ textAlign: 'center', marginTop: '40px' }}>
            <button
              type="button"
              onClick={() => setIsEnrollModalOpen(true)}
              className="nav-btn cursor-pointer"
              style={{ padding: '15px 40px', fontSize: '1.1rem' }}
            >
              Enroll in WAARR Programs
            </button>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="about-cta-section" data-aos="fade-up">
        <div className="about-container">
          <div className="about-cta-card">
            <div className="about-cta-content">
              <span className="cta-eyebrow">YOUR OFFICER CAREER STARTS HERE</span>
              <h2>Ready to Wear the Uniform with Pride?</h2>
              <p>
                Join our comprehensive 3-Month NDA 2026 Batch with daily live classes, 1-on-1 mentorship, and integrated SSB orientation.
              </p>
              <div className="cta-actions">
                <a
                  href="https://forms.gle/XhFBUjSRyocVCNFn6"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-cta-primary cursor-pointer inline-flex items-center gap-2"
                >
                  <span>Enroll in NDA Batch</span>
                  <ArrowRight size={18} />
                </a>
                <Link to="/" className="btn-cta-secondary">
                  Back to Homepage
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
