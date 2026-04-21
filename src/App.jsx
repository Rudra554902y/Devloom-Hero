import { useEffect, useState } from 'react'
import AOS from 'aos'
import 'aos/dist/aos.css'
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Cloud,
  Code2,
  Cpu,
  Globe,
  Layers,
  Mail,
  Menu,
  Phone,
  Rocket,
  ShieldCheck,
  Users,
  Workflow,
  X,
} from 'lucide-react'

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Solutions', href: '#solutions' },
  { label: 'About', href: '#about' },
  { label: 'Blog', href: '#blog' },
  { label: 'Contact', href: '#contact' },
]

const stats = [
  { value: '9+', label: 'Years of Experience' },
  { value: '220+', label: 'Successful Projects' },
  { value: '140+', label: 'Happy Clients' },
  { value: '48+', label: 'Team Members' },
]

const features = [
  {
    title: 'Custom Product Engineering',
    description:
      'From discovery to deployment, we design reliable software products tailored to your growth roadmap.',
    icon: Code2,
  },
  {
    title: 'Cloud Native Platforms',
    description:
      'Scale confidently with resilient infrastructure, observability, and secure cloud architecture.',
    icon: Cloud,
  },
  {
    title: 'AI-Ready Workflows',
    description:
      'Embed intelligent automation and data pipelines that turn operations into strategic advantage.',
    icon: Workflow,
  },
  {
    title: 'Enterprise Security',
    description:
      'Harden your stack with proactive controls, compliance-focused delivery, and secure SDLC practices.',
    icon: ShieldCheck,
  },
]

const differentiators = [
  'Strategy-first delivery that aligns every sprint with measurable business outcomes.',
  'Cross-functional experts in product, engineering, and cloud working as one unit.',
  'Transparent communication, predictable timelines, and architecture built for scale.',
]

const technologies = [
  'React',
  'Next.js',
  'Node.js',
  'TypeScript',
  'MongoDB',
  'PostgreSQL',
  'AWS',
  'Docker',
  'Kubernetes',
  'Terraform',
  'GraphQL',
  'Redis',
]

const initialForm = {
  fullName: '',
  email: '',
  company: '',
  phone: '',
  subject: '',
  message: '',
}

function App() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [formData, setFormData] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [status, setStatus] = useState({ type: '', message: '' })
  const [parallax, setParallax] = useState({ x: 0, y: 0 })

  useEffect(() => {
    AOS.init({ duration: 800, once: true, easing: 'ease-out-cubic', offset: 80 })
  }, [])

  const validate = () => {
    const nextErrors = {}
    if (!formData.fullName.trim()) nextErrors.fullName = 'Full name is required.'
    if (!formData.email.trim()) {
      nextErrors.email = 'Email address is required.'
    } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      nextErrors.email = 'Enter a valid email address.'
    }
    if (!formData.company.trim()) nextErrors.company = 'Company is required.'
    if (!formData.subject.trim()) nextErrors.subject = 'Subject is required.'
    if (!formData.message.trim() || formData.message.trim().length < 20) {
      nextErrors.message = 'Message should be at least 20 characters.'
    }
    return nextErrors
  }

  const onFieldChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    const nextErrors = validate()
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      setStatus({ type: 'error', message: 'Please fix the highlighted fields.' })
      return
    }

    try {
      setIsSubmitting(true)
      setStatus({ type: '', message: '' })
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      const payload = await response.json()
      if (!response.ok) {
        throw new Error(payload.message || 'Unable to submit form right now.')
      }

      setStatus({
        type: 'success',
        message:
          'Thanks for reaching out. We have sent a confirmation email and our team will respond shortly.',
      })
      setFormData(initialForm)
      setErrors({})
    } catch (error) {
      setStatus({
        type: 'error',
        message: error.message || 'Something went wrong. Please try again.',
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const updateParallax = (event) => {
    const bounds = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - bounds.left) / bounds.width - 0.5
    const y = (event.clientY - bounds.top) / bounds.height - 0.5
    setParallax({ x, y })
  }

  return (
    <div className="site-shell">
      <header className="top-nav" id="home">
        <a className="logo-wrap" href="#home" aria-label="DevLoom Technologies">
          <img className="brand-icon" src="/logo-mark.svg" alt="DevLoom logo" />
          <span className="logo-text">DevLoom Technologies</span>
        </a>

        <button
          className="menu-toggle"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        <nav className={`nav-links ${mobileOpen ? 'open' : ''}`} aria-label="Primary">
          {navLinks.map((link) => (
            <a key={link.label} href={link.href} onClick={() => setMobileOpen(false)}>
              {link.label}
            </a>
          ))}
        </nav>

        <a href="#contact" className="btn btn-nav">
          Schedule Demo
        </a>
      </header>

      <main>
        <section className="hero" onMouseMove={updateParallax}>
          <div className="hero-grid">
            <div className="hero-copy" data-aos="fade-right">
              <p className="eyebrow">Innovation Engineered for Tomorrow</p>
              <h1>Transform Ideas Into Intelligent Solutions</h1>
              <p className="subhead">
                DevLoom Technologies weaves innovation into reality. We design and
                engineer transformative software that accelerates growth and unlocks
                tomorrow&apos;s possibilities.
              </p>
              <div className="hero-cta-row">
                <a className="btn btn-primary" href="#contact">
                  Get Started <ArrowRight size={16} />
                </a>
                <a className="btn btn-secondary" href="#solutions">
                  Watch Demo
                </a>
              </div>
            </div>

            <div className="hero-visual" data-aos="fade-left">
              <div
                className="orb orb-cyan"
                style={{ transform: `translate(${parallax.x * 18}px, ${parallax.y * 18}px)` }}
              />
              <div
                className="orb orb-purple"
                style={{ transform: `translate(${parallax.x * -14}px, ${parallax.y * -12}px)` }}
              />
              <article className="glass-card floating">
                <Cpu size={20} />
                <h2>Smart Architecture</h2>
                <p>Performance, reliability, and scale built into every release.</p>
              </article>
              <article className="glass-card offset-card floating-delayed">
                <Rocket size={20} />
                <h2>Rapid Delivery</h2>
                <p>Ship high-impact features faster with modern engineering workflows.</p>
              </article>
            </div>
          </div>
        </section>

        <section className="stats" aria-label="Company achievements">
          {stats.map((stat, index) => (
            <div className="stat-card" key={stat.label} data-aos="fade-up" data-aos-delay={index * 90}>
              <p className="stat-value">{stat.value}</p>
              <p>{stat.label}</p>
            </div>
          ))}
        </section>

        <section id="solutions" className="section-block" data-aos="fade-up">
          <h2 className="section-title">Core Services</h2>
          <div className="feature-grid">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <article key={feature.title} className="feature-card" data-aos="zoom-in" data-aos-delay={index * 100}>
                  <span className="icon-wrap" aria-hidden="true">
                    <Icon size={18} />
                  </span>
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </article>
              )
            })}
          </div>
        </section>

        <section id="about" className="section-block split-block" data-aos="fade-up">
          <div>
            <h2 className="section-title">Why Choose Us</h2>
            <p className="section-intro">
              We combine strategic product thinking with engineering excellence to
              deliver software that performs in the real world.
            </p>
            <ul className="check-list">
              {differentiators.map((item) => (
                <li key={item}>
                  <CheckCircle2 size={18} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <aside className="about-aside" aria-label="Value highlights">
            <div>
              <Users size={18} />
              <p>Dedicated multidisciplinary team aligned with your mission.</p>
            </div>
            <div>
              <Layers size={18} />
              <p>Composable systems designed to evolve as your product grows.</p>
            </div>
            <div>
              <Globe size={18} />
              <p>Global delivery capability with local ownership and accountability.</p>
            </div>
          </aside>
        </section>

        <section id="blog" className="section-block" data-aos="fade-up">
          <h2 className="section-title">Technology Stack</h2>
          <p className="section-intro">
            Modern, battle-tested technologies selected for speed, security, and maintainability.
          </p>
          <div className="tech-grid" role="list" aria-label="Technology stack badges">
            {technologies.map((tech) => (
              <span key={tech} role="listitem" className="tech-pill" title={`${tech} expertise`}>
                {tech}
              </span>
            ))}
          </div>
        </section>

        <section className="cta-band" data-aos="zoom-in">
          <h2>Ready to Start Your Journey?</h2>
          <p>Bring your vision to life with secure, scalable software tailored to your goals.</p>
          <div className="hero-cta-row center">
            <a href="#contact" className="btn btn-primary">
              Start a Project
            </a>
            <a href="#contact" className="btn btn-secondary">
              Book a Strategy Call
            </a>
          </div>
        </section>

        <section id="contact" className="section-block" data-aos="fade-up">
          <h2 className="section-title">Let&apos;s Build Something Exceptional</h2>
          <p className="section-intro">
            Tell us about your project and we will get back to you with a strategic next step.
          </p>

          <form className="contact-form" onSubmit={handleSubmit} noValidate>
            <label>
              Full Name
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={onFieldChange}
                aria-invalid={Boolean(errors.fullName)}
                required
              />
              {errors.fullName ? <span className="error-text">{errors.fullName}</span> : null}
            </label>

            <label>
              Email Address
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={onFieldChange}
                aria-invalid={Boolean(errors.email)}
                required
              />
              {errors.email ? <span className="error-text">{errors.email}</span> : null}
            </label>

            <label>
              Company / Organization
              <input
                type="text"
                name="company"
                value={formData.company}
                onChange={onFieldChange}
                aria-invalid={Boolean(errors.company)}
                required
              />
              {errors.company ? <span className="error-text">{errors.company}</span> : null}
            </label>

            <label>
              Phone Number (Optional)
              <input type="tel" name="phone" value={formData.phone} onChange={onFieldChange} />
            </label>

            <label>
              Subject
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={onFieldChange}
                aria-invalid={Boolean(errors.subject)}
                required
              />
              {errors.subject ? <span className="error-text">{errors.subject}</span> : null}
            </label>

            <label className="full-width">
              Message / Project Description
              <textarea
                name="message"
                rows="5"
                value={formData.message}
                onChange={onFieldChange}
                aria-invalid={Boolean(errors.message)}
                required
              />
              {errors.message ? <span className="error-text">{errors.message}</span> : null}
            </label>

            <div className="form-actions full-width">
              <button className="btn btn-primary" type="submit" disabled={isSubmitting}>
                {isSubmitting ? <span className="spinner" aria-hidden="true" /> : 'Send Message'}
              </button>
              {status.message ? (
                <p className={`form-status ${status.type}`} role="status" aria-live="polite">
                  {status.type === 'success' ? <CheckCircle2 size={16} /> : null}
                  <span>{status.message}</span>
                </p>
              ) : null}
            </div>
          </form>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-brand">
          <img className="footer-logo" src="/devloom-logo.svg" alt="DevLoom Technologies" />
          <p>
            We engineer software experiences that empower teams, accelerate operations,
            and create measurable digital advantage.
          </p>
        </div>
        <div className="footer-links">
          {navLinks.map((link) => (
            <a key={link.label} href={link.href}>
              {link.label}
            </a>
          ))}
        </div>
        <div className="footer-contact">
          <p>
            <Mail size={15} /> kanhaiyajaiswal1812@gmail.com
          </p>
          <p>
            <Building2 size={15} /> Innovation Hub, Global Delivery
          </p>
          <p>
            <Phone size={15} /> +91 90000 00000
          </p>
          <div className="social-row" aria-label="Social links">
            <a href="https://www.linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <Globe size={16} />
            </a>
            <a href="https://github.com" target="_blank" rel="noreferrer" aria-label="GitHub">
              <Code2 size={16} />
            </a>
          </div>
        </div>
        <p className="copyright">© {new Date().getFullYear()} DevLoom Technologies. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default App
