import { Link } from "react-router-dom";
import {
  ShieldCheck,
  LockKeyhole,
  Users,
  Clock3,
  ArrowRight,
  Fingerprint,
  CheckCircle2,
} from "lucide-react";

function Feature({ icon: Icon, title, description }) {
  return (
    <div className="feature-card">
      <div className="feature-icon">
        <Icon size={23} />
      </div>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}

export default function Home() {
  return (
    <div className="home-page">
      <nav className="navbar">
        <Link to="/" className="brand">
          <span className="brand-icon"><ShieldCheck size={23} /></span>
          DigiWill<span className="brand-dot">.</span>
        </Link>

        <div className="nav-links">
          <a href="#features">Features</a>
          <a href="#how-it-works">How it works</a>
        </div>

        <div className="nav-actions">
          <Link to="/login" className="login-link">Log in</Link>
          <Link to="/register" className="btn btn-primary">
            Get started <ArrowRight size={16} />
          </Link>
        </div>
      </nav>

      <main>
        <section className="hero section-container">
          <div className="hero-content">
            <div className="eyebrow">
              <span className="status-dot" />
              YOUR DIGITAL LEGACY, PROTECTED
            </div>

            <h1>
              Your digital life.
              <br />
              <span>Safeguarded for tomorrow.</span>
            </h1>

            <p className="hero-description">
              Securely organize your important digital assets and define
              how trusted people can access them if you become unavailable.
              Your legacy deserves more than a password.
            </p>

            <div className="hero-actions">
              <Link to="/register" className="btn btn-primary btn-large">
                Create your secure vault <ArrowRight size={18} />
              </Link>
              <a href="#how-it-works" className="btn btn-secondary btn-large">
                Explore how it works
              </a>
            </div>

            <div className="trust-row">
              <span><CheckCircle2 size={16} /> Encrypted storage design</span>
              <span><CheckCircle2 size={16} /> Controlled access</span>
            </div>
          </div>

          <div className="hero-visual">
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="security-card">
              <div className="security-card-top">
                <span className="mini-label">DIGIWILL VAULT</span>
                <LockKeyhole size={19} />
              </div>
              <div className="vault-symbol">
                <Fingerprint size={76} strokeWidth={1.1} />
              </div>
              <div className="vault-status">
                <span className="status-dot" />
                <span>Protection enabled</span>
              </div>
              <div className="security-divider" />
              <div className="security-stats">
                <div><strong>256-bit</strong><small>Encryption design</small></div>
                <div><strong>Multi-party</strong><small>Release approval</small></div>
              </div>
            </div>
            <div className="floating-tag tag-top">
              <ShieldCheck size={17} /> Secure by design
            </div>
            <div className="floating-tag tag-bottom">
              <Users size={17} /> Trusted nominees
            </div>
          </div>
        </section>

        <section className="features-section section-container" id="features">
          <div className="section-heading">
            <span className="eyebrow">BUILT FOR DIGITAL PEACE OF MIND</span>
            <h2>Everything important. <span>One protected place.</span></h2>
            <p>Tools to organize, protect and plan access to your digital legacy.</p>
          </div>

          <div className="feature-grid">
            <Feature
              icon={LockKeyhole}
              title="Encrypted digital vault"
              description="Organize sensitive records and documents with an encryption-focused storage design."
            />
            <Feature
              icon={Clock3}
              title="Periodic check-ins"
              description="Set a check-in schedule with reminders and a configurable grace period."
            />
            <Feature
              icon={Users}
              title="Trusted nominees"
              description="Designate trusted people and define a multi-party verification workflow."
            />
            <Feature
              icon={ShieldCheck}
              title="Controlled handover"
              description="Use staged approval and a review period before a simulated release."
            />
          </div>
        </section>

        <section className="how-section section-container" id="how-it-works">
          <div className="section-heading">
            <span className="eyebrow">A CLEAR PROCESS</span>
            <h2>Protection with <span>purpose.</span></h2>
          </div>

          <div className="steps-grid">
            <div className="step-card">
              <span>01</span>
              <h3>Create your vault</h3>
              <p>Add the digital records and instructions you want to organize.</p>
            </div>
            <div className="step-card">
              <span>02</span>
              <h3>Choose nominees</h3>
              <p>Identify trusted contacts for the handover verification process.</p>
            </div>
            <div className="step-card">
              <span>03</span>
              <h3>Stay in touch</h3>
              <p>Respond to scheduled check-ins to keep your account active.</p>
            </div>
            <div className="step-card">
              <span>04</span>
              <h3>Verify before release</h3>
              <p>Use multiple approvals and a cooling-off period in the prototype workflow.</p>
            </div>
          </div>
        </section>

        <section className="cta-section section-container">
          <div>
            <span className="eyebrow">START PLANNING TODAY</span>
            <h2>Your digital legacy deserves a plan.</h2>
            <p>Create your DigiWill account and start organizing your digital future.</p>
          </div>
          <Link to="/register" className="btn btn-primary btn-large">
            Get started <ArrowRight size={18} />
          </Link>
        </section>
      </main>

      <footer className="footer">
        <Link to="/" className="brand">
          <span className="brand-icon"><ShieldCheck size={20} /></span>
          DigiWill<span className="brand-dot">.</span>
        </Link>
        <p>Digital legacy planning prototype. Not a substitute for legal estate planning.</p>
        <span>© {new Date().getFullYear()} DigiWill</span>
      </footer>
    </div>
  );
}