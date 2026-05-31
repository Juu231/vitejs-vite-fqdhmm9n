import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { GoogleGenerativeAI } from '@google/generative-ai';
import {
  ShieldAlert,
  Mail,
  Lock,
  KeyRound,
  ArrowRight,
  Search,
  Activity,
  Link,
  ExternalLink,
  Cpu,
  Globe,
  Eye,
  LayoutDashboard,
  History as HistoryIcon,
  Settings,
  LogOut,
  Terminal,
  AlertCircle,
  CheckCircle2,
  Bot,
  UserCircle,
  Fingerprint,
  Network,
  ShieldCheck,
} from 'lucide-react';
import './index.css';

const steps = [
  {
    icon: <KeyRound size={40} color="#ff4444" />,
    title: 'Step 1: Generate Access Token',
    text: 'BustBuzzer processes neural diagnostics locally for data anonymity. Create your API key below.',
    showLink: true,
  },
  {
    icon: <Link size={40} color="#ff4444" />,
    title: 'Step 2: Feeding Signatures',
    text: 'Paste your Gemini Access Token directly into the configuration module, then paste any suspect TikTok or Instagram link.',
    showLink: false,
  },
  {
    icon: <Activity size={40} color="#ff4444" />,
    title: 'Step 3: Node Diagnostics',
    text: 'The platform queries metadata clusters, scanning for unnatural automated patterns and co-ordinated bot networks.',
    showLink: false,
  },
];

function App() {
  const [currentScreen, setCurrentScreen] = useState('landing');
  const [step, setStep] = useState(0);
  const [activeMenu, setActiveMenu] = useState('overview');

  const [userName, setUserName] = useState('');

  const [apiKey, setApiKey] = useState('');
  const [videoLink, setVideoLink] = useState('');
  const [loading, setLoading] = useState(false);
  const [report, setReport] = useState(null);
  const [error, setError] = useState('');
  const [history, setHistory] = useState([]);

  const [config, setConfig] = useState({
    deepScan: true,
    telemetry: false,
    autoSave: true,
    darkCore: true,
  });

  const toggleConfig = (key) => {
    setConfig((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  // Triggered when a fake Google account is selected
  const handleAccountSelection = (name) => {
    setUserName(name);
    setCurrentScreen('setup-profile');
  };

  const generateBuzzerReport = async (e) => {
    e.preventDefault();
    if (!apiKey) {
      setError('Please provide a valid Gemini API Key token.');
      return;
    }
    if (!videoLink) {
      setError('Please specify an operational target link.');
      return;
    }

    setLoading(true);
    setError('');
    setReport(null);
    let targetAccount = videoLink;
    try {
      if (videoLink.includes('tiktok.com')) {
        const match = videoLink.match(/@([a-zA-Z0-9_.-]+)/);
        if (match) targetAccount = '@' + match[1];
      } else if (videoLink.includes('instagram.com')) {
        const match = videoLink.match(/instagram\.com\/([a-zA-Z0-9_.-]+)/);
        if (match) targetAccount = '@' + match[1];
      }
    } catch (err) {
      console.warn('Regex parsing bypassed.');
    }

    try {
      const genAI = new GoogleGenerativeAI(apiKey);
      const model = genAI.getGenerativeModel({ model: 'gemini-3.5-flash' });
      const prompt = `Analyze: "${targetAccount}". Return JSON object EXACTLY like this: {"status": "BUZZER" or "NORMAL", "score": 85, "summary": "Short 1 sentence summary", "details": ["Detail 1", "Detail 2", "Detail 3"]}`;
      const result = await model.generateContent(prompt);
      const jsonText = result.response.text().replace(/```json|```/g, '');
      const reportData = JSON.parse(jsonText);

      setReport(reportData);

      if (config.autoSave) {
        setHistory((prev) => [
          {
            ...reportData,
            link: videoLink,
            date:
              new Date().toLocaleDateString() +
              ' ' +
              new Date().toLocaleTimeString(),
          },
          ...prev,
        ]);
      }
    } catch (err) {
      setError('Analysis routing failure. Verify your Google Access Key.');
    } finally {
      setLoading(false);
    }
  };

  // --- 0. EXPANDED LANDING PAGE ---
  if (currentScreen === 'landing')
    return (
      <div className="landing-page">
        <nav className="navbar">
          <div className="nav-brand">
            <ShieldAlert color="#ff4444" size={28} /> BustBuzzer
          </div>
          <div className="nav-links">
            <button
              className="text-btn"
              onClick={() => setCurrentScreen('login')}
            >
              Log In
            </button>
            <button
              className="primary-btn nav-cta"
              onClick={() => setCurrentScreen('login')}
            >
              Get Started
            </button>
          </div>
        </nav>

        <header className="hero-section">
          <h1>
            Expose the <span className="highlight">Echo Chamber</span>
          </h1>
          <p>
            The premier social media forensics engine. Detect paid political
            buzzers, synthetic propaganda networks, and fake engagement rings
            instantly.
          </p>
          <button
            className="primary-btn hero-btn"
            onClick={() => setCurrentScreen('login')}
          >
            Initiate Operational Radar
          </button>

          {/* Visual Mockup inside Hero */}
          <div className="hero-mockup">
            <div className="mockup-header">
              <div className="mockup-dot r"></div>
              <div className="mockup-dot y"></div>
              <div className="mockup-dot g"></div>
            </div>
            <div className="mockup-body">
              <div className="mockup-sidebar">
                <div
                  className="mockup-sidebar-item"
                  style={{ background: '#ff4444', width: '80%' }}
                ></div>
                <div className="mockup-sidebar-item"></div>
                <div className="mockup-sidebar-item"></div>
              </div>
              <div className="mockup-panel">
                <div className="mockup-badge">BUZZER DETECTED</div>
                <div className="mockup-score">91% Risk</div>
              </div>
              <div className="mockup-panel" style={{ background: '#050505' }}>
                <div
                  className="mockup-sidebar-item"
                  style={{ width: '100%', marginBottom: '10px' }}
                ></div>
                <div
                  className="mockup-sidebar-item"
                  style={{ width: '70%', marginBottom: '10px' }}
                ></div>
                <div
                  className="mockup-sidebar-item"
                  style={{ width: '85%' }}
                ></div>
              </div>
            </div>
          </div>
        </header>

        {/* NEW: How it Works Workflow Section */}
        <section className="workflow-section">
          <h2>System Architecture</h2>
          <div className="workflow-grid">
            <div className="workflow-step">
              <div className="workflow-number">1</div>
              <h3>Target Acquisition</h3>
              <p>
                Input any public TikTok or Instagram URL. Our engine bypasses UI
                layers to extract raw metadata.
              </p>
            </div>
            <div className="workflow-step">
              <div className="workflow-number">2</div>
              <h3>Neural Analysis</h3>
              <p>
                Gemini LLM cross-references engagement velocities, syntax loops,
                and posting timestamps.
              </p>
            </div>
            <div className="workflow-step">
              <div className="workflow-number">3</div>
              <h3>Threat Output</h3>
              <p>
                Receive a definitive Bot Probability Score along with structured
                forensic evidence points.
              </p>
            </div>
          </div>
        </section>

        <section className="features-section">
          <h2>Forensic Capabilities</h2>
          <div className="features-grid">
            <div className="feature-card">
              <Network className="feature-icon" size={36} />
              <h3>Network Cross-Matching</h3>
              <p>
                Analyzes narrative alignment velocities to catch coordinated
                behaviors acting on political directives.
              </p>
            </div>
            <div className="feature-card">
              <Globe className="feature-icon" size={36} />
              <h3>Metadata Ingestion</h3>
              <p>
                Deconstructs timestamp anomalies to distinguish organic
                distributions from scheduled scripts.
              </p>
            </div>
            <div className="feature-card">
              <ShieldCheck className="feature-icon" size={36} />
              <h3>Data Sovereignty</h3>
              <p>
                Your API key remains local. Queries are routed directly from
                your browser to Google AI.
              </p>
            </div>
          </div>
        </section>

        <section className="pricing-section">
          <h2>Intelligence Subscriptions</h2>
          <div className="pricing-grid">
            <div className="pricing-card">
              <h3
                style={{ color: '#fff', fontSize: '1.5rem', fontWeight: '500' }}
              >
                Civilian Track
              </h3>
              <div className="price">Free</div>
              <ul>
                <li>
                  <CheckCircle2 size={18} color="#4af626" /> 5 Diagnostic Scans
                  / Day
                </li>
                <li>
                  <CheckCircle2 size={18} color="#4af626" /> Basic Account
                  Scoring Matrix
                </li>
              </ul>
              <button
                className="outline-btn"
                onClick={() => setCurrentScreen('login')}
              >
                Deploy Free Track
              </button>
            </div>
            <div className="pricing-card pro">
              <div className="popular-badge">INVESTIGATOR</div>
              <h3
                style={{
                  color: '#ff4444',
                  fontSize: '1.5rem',
                  fontWeight: '500',
                }}
              >
                Pro Clearance
              </h3>
              <div className="price">
                $15<span>/mo</span>
              </div>
              <ul>
                <li>
                  <CheckCircle2 size={18} color="#ff4444" /> Unlimited Forensics
                  Processing
                </li>
                <li>
                  <CheckCircle2 size={18} color="#ff4444" /> Deep Session
                  History Storage Log
                </li>
                <li>
                  <CheckCircle2 size={18} color="#ff4444" /> Advanced Neural
                  Threat Details
                </li>
              </ul>
              <button
                className="primary-btn"
                onClick={() => setCurrentScreen('login')}
              >
                Acquire Clearance
              </button>
            </div>
          </div>
        </section>
        <footer className="footer">
          <p>
            © 2026 BustBuzzer Forensics Group. Engineered for Google Solution
            Challenge.
          </p>
        </footer>
      </div>
    );

  // --- 1. LOGIN ---
  if (currentScreen === 'login')
    return (
      <div className="auth-container">
        <div className="auth-card">
          <div className="auth-header">
            <ShieldAlert size={48} color="#ff4444" />
            <h2>Terminal Access</h2>
          </div>

          {/* Triggers the realistic Google Popup */}
          <button
            className="sso-btn sso-google"
            onClick={() => setCurrentScreen('google-oauth')}
          >
            <svg width="20" height="20" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              />
            </svg>
            Continue with Google
          </button>

          <button
            className="sso-btn sso-apple"
            onClick={() => setCurrentScreen('setup-profile')}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
              <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.04 2.26-.74 3.58-.79 1.56-.11 2.89.56 3.63 1.46-3.11 1.87-2.58 6.01.5 7.23-.74 1.77-1.63 3.37-2.79 4.27zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.32 2.37-2.05 4.31-3.74 4.25z" />
            </svg>
            Continue with Apple
          </button>

          <div className="sso-divider">OR</div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              setCurrentScreen('setup-profile');
            }}
            className="auth-form"
          >
            <div className="input-group">
              <div className="input-wrapper">
                <Mail size={18} color="#666" />
                <input type="email" placeholder="agent@network.com" required />
              </div>
            </div>
            <button type="submit" className="primary-btn">
              Email Sign In <ArrowRight size={16} />
            </button>
          </form>
        </div>
      </div>
    );

  // --- 1.5 REALISTIC GOOGLE OAUTH POPUP MOCKUP ---
  if (currentScreen === 'google-oauth')
    return (
      <div className="google-auth-container">
        <div className="google-auth-card">
          <svg
            className="google-logo"
            viewBox="0 0 74 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M9.74 11.96V8.63h8.92c.11.58.17 1.23.17 1.95 0 2.32-.62 4.49-1.64 6.04-1.28 1.95-3.35 3.12-5.74 3.12-3.88 0-7.22-2.67-8.4-6.3-1.18-3.63 1.18-7.27 4.96-8.45 1.59-.5 3.33-.5 4.92 0 1.92.61 3.51 1.98 4.41 3.82l-3.23 1.6c-.46-1.1-1.42-1.93-2.61-2.23-1.19-.3-2.48-.12-3.52.48s-1.8 1.59-2.09 2.74c-.29 1.14-.06 2.35.63 3.31s1.77 1.52 2.92 1.52c1.47 0 2.77-.73 3.55-1.95.53-.83.82-1.8.84-2.8H9.74z"
              fill="#4285F4"
            />
            <path
              d="M26.43 13.06c0 3.73-3 6.72-6.72 6.72s-6.72-3-6.72-6.72 3-6.72 6.72-6.72 6.72 2.99 6.72 6.72zm-3.32 0c0-2.31-1.46-4.04-3.4-4.04s-3.4 1.73-3.4 4.04c0 2.29 1.46 4.02 3.4 4.02s3.4-1.73 3.4-4.02z"
              fill="#EA4335"
            />
            <path
              d="M41.01 13.06c0 3.73-3 6.72-6.72 6.72s-6.72-3-6.72-6.72 3-6.72 6.72-6.72 6.72 2.99 6.72 6.72zm-3.32 0c0-2.31-1.46-4.04-3.4-4.04s-3.4 1.73-3.4 4.04c0 2.29 1.46 4.02 3.4 4.02s3.4-1.73 3.4-4.02z"
              fill="#FBBC05"
            />
            <path
              d="M54.51 6.8v12.44c0 4.54-2.98 6.4-6.31 6.4-3.21 0-5.26-2.18-6.01-3.95l2.9-1.22c.45 1.09 1.63 2.5 3.11 2.5 2.05 0 3.33-1.27 3.33-3.69v-1.02h-.11c-.69.85-1.9 1.53-3.26 1.53-3.11 0-6.06-2.61-6.06-6.49 0-3.9 2.95-6.52 6.06-6.52 1.36 0 2.57.68 3.26 1.5h.11V6.8h3.32v.01zm-3.1 6.28c0-2.28-1.45-4.01-3.29-4.01-1.86 0-3.42 1.74-3.42 4.01 0 2.29 1.56 4.04 3.42 4.04 1.84 0 3.29-1.75 3.29-4.04z"
              fill="#4285F4"
            />
            <path d="M59.18 1.1h3.32v18.15h-3.32V1.1z" fill="#34A853" />
            <path
              d="M72.05 15.65l2.64 1.78c-.84 1.27-2.88 2.36-4.99 2.36-3.8 0-6.66-2.89-6.66-6.72 0-3.93 2.92-6.72 6.34-6.72 3.46 0 5.48 2.85 6.01 4.39l.34.85-8.91 3.74c.73 1.44 1.88 2.16 3.35 2.16 1.47 0 2.59-.72 3.26-1.84h.02zm-5.74-2.73l5.51-2.31c-.31-.76-1.3-1.3-2.52-1.3-1.63-.01-3.47 1.09-3.47 3.61v.01z"
              fill="#EA4335"
            />
          </svg>
          <h2>Sign in</h2>
          <p>
            Choose an account to continue to <b>BustBuzzer</b>
          </p>

          <div className="account-list">
            {/* Personalized Google Mock Account Option */}
            <div
              className="account-item"
              onClick={() => handleAccountSelection('Anthony Jayson')}
            >
              <div className="account-avatar" style={{ background: '#1a73e8' }}>
                A
              </div>
              <div className="account-details">
                <span className="account-name">Anthony Jayson</span>
                <span className="account-email">
                  anthony.j.wiranata@gmail.com
                </span>
              </div>
            </div>

            <div
              className="account-item"
              onClick={() => handleAccountSelection('UPH Informatics')}
            >
              <div className="account-avatar" style={{ background: '#ea4335' }}>
                U
              </div>
              <div className="account-details">
                <span className="account-name">UPH Informatics</span>
                <span className="account-email">student@uph.edu</span>
              </div>
            </div>

            <div
              className="account-item"
              style={{
                justifyContent: 'center',
                color: '#1a73e8',
                fontWeight: '500',
                padding: '18px',
              }}
              onClick={() => setCurrentScreen('login')}
            >
              Use another account
            </div>
          </div>
        </div>
      </div>
    );

  // --- 2. PROFILE ALIAS SETUP ---
  if (currentScreen === 'setup-profile')
    return (
      <div className="auth-container">
        <div className="auth-card">
          <div className="auth-header">
            <UserCircle size={48} color="#ff4444" />
            <h2>Agent Configuration</h2>
            <p style={{ color: '#888', fontSize: '0.85rem' }}>
              Review and confirm your operational alias
            </p>
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setCurrentScreen('onboarding');
            }}
            className="auth-form"
          >
            <div className="input-group">
              <label>Agent Name / Alias</label>
              <div className="input-wrapper">
                <input
                  type="text"
                  placeholder="e.g. John Doe"
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  required
                />
              </div>
            </div>
            <button type="submit" className="primary-btn">
              Establish Identity
            </button>
          </form>
        </div>
      </div>
    );

  // --- 3. ONBOARDING ---
  if (currentScreen === 'onboarding')
    return (
      <div className="onboarding-container">
        <div className="onboarding-card">
          <div className="onboarding-icon-wrap">{steps[step].icon}</div>
          <h2>{steps[step].title}</h2>
          <p>{steps[step].text}</p>

          {steps[step].showLink && (
            <div>
              <a
                href="https://aistudio.google.com/"
                target="_blank"
                rel="noreferrer"
                className="api-guide-link"
              >
                Go to Google AI Studio <ExternalLink size={14} />
              </a>
            </div>
          )}

          <div className="step-indicator">
            {steps.map((_, i) => (
              <div
                key={i}
                className={`dot ${i === step ? 'active' : ''}`}
              ></div>
            ))}
          </div>
          <button
            className="primary-btn"
            onClick={() =>
              step < 2 ? setStep(step + 1) : setCurrentScreen('dashboard')
            }
          >
            {step < 2 ? 'Proceed to Next Step' : 'Initialize Control Cockpit'}
          </button>
        </div>
      </div>
    );

  // --- 4. OPERATION COCKPIT ---
  return (
    <div className="dashboard-layout">
      {/* Sidebar Command Module */}
      <aside className="dashboard-sidebar">
        <div
          className="nav-brand"
          style={{ color: '#fff', marginBottom: '10px' }}
        >
          <ShieldAlert color="#ff4444" size={24} /> BustBuzzer
        </div>
        <nav className="sidebar-nav">
          <button
            className={`nav-item ${activeMenu === 'overview' ? 'active' : ''}`}
            onClick={() => setActiveMenu('overview')}
          >
            <LayoutDashboard size={18} /> Radar Console
          </button>
          <button
            className={`nav-item ${activeMenu === 'history' ? 'active' : ''}`}
            onClick={() => setActiveMenu('history')}
          >
            <HistoryIcon size={18} /> Threat Records
          </button>
          <button
            className={`nav-item ${activeMenu === 'settings' ? 'active' : ''}`}
            onClick={() => setActiveMenu('settings')}
          >
            <Settings size={18} /> Configuration
          </button>
        </nav>

        {/* User Identity Section with Robot Avatar */}
        <div className="sidebar-profile">
          <div className="robot-avatar">
            <Bot size={24} />
          </div>
          <div className="profile-info">
            <span className="profile-name">{userName || 'Agent Unknown'}</span>
            <span className="profile-role">Clearance: Level 3</span>
          </div>
          <LogOut
            size={18}
            color="#555"
            style={{ marginLeft: 'auto', cursor: 'pointer', flexShrink: 0 }}
            onClick={() => setCurrentScreen('landing')}
          />
        </div>
      </aside>

      {/* Main Panel Frame Segment */}
      <div className="dashboard-main-view">
        <header className="dashboard-taskbar">
          <div className="taskbar-left">
            <div className="system-breadcrumb">
              <span>Main Root</span>
              <span style={{ color: '#444' }}>/</span>
              <span style={{ color: '#ff4444', fontWeight: '500' }}>
                {activeMenu} Radar
              </span>
            </div>
          </div>
          <div className="taskbar-right">
            <div className="system-status-indicator">
              <span className="status-pulse-dot"></span>
              <span>SYSTEM MATRIX: ONLINE</span>
            </div>
            <div
              style={{
                borderLeft: '1px solid #333',
                height: '24px',
                paddingLeft: '20px',
                marginLeft: '20px',
                display: 'flex',
                alignItems: 'center',
              }}
            >
              <span style={{ color: '#888', fontSize: '0.85rem' }}>
                Global Node AP-01
              </span>
            </div>
          </div>
        </header>

        {/* Dynamic Content Routing */}
        <div className="dashboard-content">
          {/* TAB 1: OVERVIEW RADAR */}
          {activeMenu === 'overview' && (
            <div className="overview-grid">
              <div className="control-panel">
                <div className="panel-brand">
                  <Terminal size={22} color="#ff4444" />
                  <h2>Radar Registry Input</h2>
                </div>
                <form onSubmit={generateBuzzerReport} className="config-form">
                  <div className="input-group" style={{ marginBottom: 0 }}>
                    <label>Gemini API Token</label>
                    <div className="input-wrapper">
                      <Lock size={16} color="#666" />
                      <input
                        type="password"
                        placeholder="AIzaSy..."
                        value={apiKey}
                        onChange={(e) => setApiKey(e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="input-group" style={{ marginBottom: 0 }}>
                    <label>Target Signature (TikTok / IG)</label>
                    <div className="input-wrapper">
                      <Search size={16} color="#666" />
                      <input
                        type="text"
                        placeholder="Paste URL..."
                        value={videoLink}
                        onChange={(e) => setVideoLink(e.target.value)}
                      />
                    </div>
                  </div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="primary-btn"
                    style={{ marginTop: '10px' }}
                  >
                    {loading
                      ? 'Processing Neural Logs...'
                      : 'Execute Forensics Trace'}
                  </button>
                </form>
                {error && (
                  <div className="error-box">
                    <AlertCircle size={16} style={{ flexShrink: 0 }} />
                    <span className="error-message">{error}</span>
                  </div>
                )}
              </div>

              <div className="results-panel">
                {report ? (
                  <div
                    style={{
                      background:
                        report.status === 'BUZZER'
                          ? 'rgba(255,68,68,0.03)'
                          : 'rgba(74,246,38,0.03)',
                      padding: '40px',
                      borderRadius: '20px',
                      border: `1px solid ${
                        report.status === 'BUZZER'
                          ? 'rgba(255,68,68,0.2)'
                          : 'rgba(74,246,38,0.2)'
                      }`,
                    }}
                  >
                    <span
                      style={{
                        background:
                          report.status === 'BUZZER' ? '#ff4444' : '#4af626',
                        padding: '8px 16px',
                        borderRadius: '20px',
                        fontSize: '0.85rem',
                        fontWeight: 'bold',
                        color: '#000',
                      }}
                    >
                      {report.status} CLASSIFICATION
                    </span>
                    <h2
                      style={{
                        fontSize: '4rem',
                        margin: '20px 0',
                        fontWeight: '600',
                        color:
                          report.status === 'BUZZER' ? '#ff4444' : '#4af626',
                      }}
                    >
                      {report.score}% Risk
                    </h2>
                    <h3
                      style={{
                        fontSize: '1.2rem',
                        marginBottom: '30px',
                        color: '#fff',
                        fontWeight: '400',
                        lineHeight: '1.6',
                      }}
                    >
                      {report.summary}
                    </h3>
                    <div
                      style={{
                        background: '#0a0a0a',
                        padding: '24px',
                        borderRadius: '16px',
                        border: '1px solid #222',
                      }}
                    >
                      <h4
                        style={{
                          color: '#666',
                          marginBottom: '16px',
                          fontSize: '0.9rem',
                        }}
                      >
                        COGNITIVE THREAT BRIEFINGS
                      </h4>
                      <ul style={{ marginLeft: '20px', color: '#aaa' }}>
                        {report.details.map((d, i) => (
                          <li
                            key={i}
                            style={{
                              marginBottom: '12px',
                              fontSize: '0.95rem',
                              lineHeight: '1.5',
                            }}
                          >
                            {d}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ) : (
                  <div className="empty-state">
                    <Activity
                      size={48}
                      color="#222"
                      style={{ marginBottom: '16px' }}
                    />
                    <p style={{ color: '#555', fontSize: '1.1rem' }}>
                      Awaiting target entry stream...
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 2: HISTORY / THREAT RECORDS */}
          {activeMenu === 'history' && (
            <div className="full-panel-card">
              <div
                className="panel-brand"
                style={{
                  marginBottom: '30px',
                  borderBottom: '1px solid #222',
                  paddingBottom: '20px',
                }}
              >
                <HistoryIcon size={28} color="#ff4444" />
                <h2 style={{ fontSize: '1.5rem' }}>Global Threat Records</h2>
              </div>
              {history.length === 0 ? (
                <div className="empty-state" style={{ minHeight: '400px' }}>
                  <Fingerprint
                    size={56}
                    color="#222"
                    style={{ marginBottom: '20px' }}
                  />
                  <p style={{ fontSize: '1.1rem' }}>
                    No telemetry recorded in current session.
                  </p>
                </div>
              ) : (
                <table className="history-table">
                  <thead>
                    <tr>
                      <th>Status</th>
                      <th>Target Vector</th>
                      <th>Threat Score</th>
                      <th>Timestamp</th>
                    </tr>
                  </thead>
                  <tbody>
                    {history.map((record, idx) => (
                      <tr key={idx}>
                        <td>
                          <span
                            style={{
                              color:
                                record.status === 'BUZZER'
                                  ? '#ff4444'
                                  : '#4af626',
                              fontWeight: 'bold',
                            }}
                          >
                            {record.status}
                          </span>
                        </td>
                        <td
                          style={{
                            maxWidth: '350px',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap',
                          }}
                        >
                          {record.link}
                        </td>
                        <td style={{ fontWeight: '600' }}>{record.score}%</td>
                        <td>{record.date}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          )}

          {/* TAB 3: CONFIGURATION SETTINGS */}
          {activeMenu === 'settings' && (
            <div
              className="full-panel-card"
              style={{ maxWidth: '900px', margin: '0 auto' }}
            >
              <div
                className="panel-brand"
                style={{
                  marginBottom: '20px',
                  borderBottom: '1px solid #222',
                  paddingBottom: '20px',
                }}
              >
                <Settings size={28} color="#ff4444" />
                <h2 style={{ fontSize: '1.5rem' }}>System Configuration</h2>
              </div>

              <div className="settings-row">
                <div className="settings-info">
                  <h3>Automated Session Logging</h3>
                  <p>
                    Automatically store operational scan results to Threat
                    Records panel.
                  </p>
                </div>
                <div
                  className={`toggle-switch ${config.autoSave ? 'active' : ''}`}
                  onClick={() => toggleConfig('autoSave')}
                >
                  <div className="toggle-circle"></div>
                </div>
              </div>

              <div className="settings-row">
                <div className="settings-info">
                  <h3>Deep Node Telemetry Matrix</h3>
                  <p>
                    Utilize secondary platform checks for higher accuracy threat
                    scoring (requires longer processing).
                  </p>
                </div>
                <div
                  className={`toggle-switch ${config.deepScan ? 'active' : ''}`}
                  onClick={() => toggleConfig('deepScan')}
                >
                  <div className="toggle-circle"></div>
                </div>
              </div>

              <div className="settings-row">
                <div className="settings-info">
                  <h3>Anonymous Google Analytics</h3>
                  <p>
                    Share completely anonymized metadata with BustBuzzer
                    engineers to improve the model.
                  </p>
                </div>
                <div
                  className={`toggle-switch ${
                    config.telemetry ? 'active' : ''
                  }`}
                  onClick={() => toggleConfig('telemetry')}
                >
                  <div className="toggle-circle"></div>
                </div>
              </div>

              <div className="settings-row" style={{ borderBottom: 'none' }}>
                <div className="settings-info">
                  <h3>Dark Core Interface</h3>
                  <p>
                    Forces the UI into low-light tactical mode to prevent eye
                    strain during night operations.
                  </p>
                </div>
                <div
                  className={`toggle-switch ${config.darkCore ? 'active' : ''}`}
                  onClick={() => toggleConfig('darkCore')}
                >
                  <div className="toggle-circle"></div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

const root = createRoot(document.getElementById('app'));
root.render(<App />);
