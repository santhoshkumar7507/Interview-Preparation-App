import { useState, useEffect } from 'react';
import { interviewService } from '../services/api';
import { Bar, Radar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, RadialLinearScale, PointElement, LineElement, Filler } from 'chart.js';
import { BookOpen, Award, Target, ChevronRight, Play, MessageSquare, Terminal, Plus, Star, Sparkles, Zap, LayoutGrid, BarChart4, PieChart, Activity, Globe, Database, Cpu } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

ChartJS.register(CategoryScale, LinearScale, BarElement, RadialLinearScale, PointElement, LineElement, Filler, Title, Tooltip, Legend);

const Dashboard = () => {
  const [performance, setPerformance] = useState({});
  const [loading, setLoading] = useState(true);
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [showDifficulty, setShowDifficulty] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0); // For the new Analytics Carousel
  const navigate = useNavigate();

  useEffect(() => {
    const fetchPerformance = async () => {
      try {
        const data = await interviewService.getResults();
        setPerformance(data);
      } catch (err) {
        console.error("Failed to fetch performance", err);
      } finally {
        setLoading(false);
      }
    };
    fetchPerformance();
  }, []);

  const topics = [
    { name: 'Python', icon: '🐍', description: 'Core Python, libraries, and expert-level internals.', color: '#3776AB' },
    { name: 'Java', icon: '☕', description: 'Multithreading, JVM, and OOP design patterns.', color: '#007396' },
    { name: 'JavaScript', icon: 'JS', description: 'ES6+, Async architecture, and V8 optimization.', color: '#F7DF1E' },
    { name: 'React', icon: '⚛️', description: 'Hooks, Fiber architecture, and state management.', color: '#61DAFB' },
    { name: 'SQL', icon: '🗄️', description: 'Query optimization, indexing, and normalization.', color: '#4479A1' },
    { name: 'System Design', icon: '🏗️', description: 'Scalability, Distributed systems, and Load balancing.', color: '#FF9900' },
    { name: 'Data Structures', icon: '📊', description: 'Complexity analysis, Trees, and Graph algorithms.', color: '#EF4444' },
    { name: 'Cloud Computing', icon: '☁️', description: 'Microservices, Docker, Kubernetes, and AWS.', color: '#232F3E' }
  ];

  const chartData = {
    labels: Object.keys(performance),
    datasets: [
      {
        label: 'Proficiency (%)',
        data: Object.values(performance),
        backgroundColor: 'rgba(99, 102, 241, 0.4)',
        borderColor: 'rgba(99, 102, 241, 1)',
        borderWidth: 2,
        borderRadius: 12,
        hoverBackgroundColor: 'rgba(99, 102, 241, 0.7)',
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: 'rgba(15, 23, 42, 0.9)',
        titleFont: { family: 'Outfit', size: 14 },
        bodyFont: { family: 'Inter', size: 13 },
        padding: 12,
        cornerRadius: 8,
        displayColors: false
      }
    },
    scales: {
      y: { beginAtZero: true, max: 100, grid: { color: 'rgba(255, 255, 255, 0.05)' }, ticks: { color: '#94a3b8', font: { size: 12 } } },
      x: { grid: { display: false }, ticks: { color: '#94a3b8', font: { size: 12 } } }
    },
  };

  const radarData = {
    labels: Object.keys(performance).length > 0 ? Object.keys(performance) : ['Python', 'Java', 'JS', 'SQL', 'System Design'],
    datasets: [
      {
        label: 'Current Mastery',
        data: Object.keys(performance).length > 0 ? Object.values(performance) : [65, 59, 90, 81, 56],
        backgroundColor: 'rgba(99, 102, 241, 0.2)',
        borderColor: 'rgba(99, 102, 241, 1)',
        borderWidth: 2,
        pointBackgroundColor: 'rgba(99, 102, 241, 1)',
        pointBorderColor: '#fff',
        pointHoverBackgroundColor: '#fff',
        pointHoverBorderColor: 'rgba(99, 102, 241, 1)'
      }
    ]
  };

  const radarOptions = {
    plugins: { legend: { display: false } },
    scales: {
      r: {
        angleLines: { color: 'rgba(255, 255, 255, 0.1)' },
        grid: { color: 'rgba(255, 255, 255, 0.1)' },
        pointLabels: { color: '#94a3b8', font: { size: 12, family: 'Outfit' } },
        ticks: { display: false, max: 100 }
      }
    }
  };

  const [showAddModal, setShowAddModal] = useState(false);
  const [newQ, setNewQ] = useState({ 
    topic: '', difficulty: 'Intermediate', question_text: '', 
    options: ['', '', '', ''], correct_option: '', explanation: '' 
  });

  const handleAddSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = { ...newQ, options: JSON.stringify(newQ.options) };
      await interviewService.createQuestion(payload);
      alert("Question contributed successfully!");
      setShowAddModal(false);
      setNewQ({ topic: '', difficulty: 'Intermediate', question_text: '', options: ['', '', '', ''], correct_option: '', explanation: '' });
    } catch (err) {
      alert("Failed to add question.");
    }
  };

  return (
    <div style={{ marginTop: 'var(--nav-height)' }} className="fade-in-up">
      <div className="container" style={{ padding: '4rem 2rem' }}>
        <header style={{ marginBottom: '5rem', textAlign: 'center' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(99, 102, 241, 0.1)', padding: '8px 16px', borderRadius: '100px', marginBottom: '1.5rem', color: 'var(--primary)', fontSize: '0.85rem', fontWeight: 700 }}>
            <Sparkles size={16} /> Welcome to the Next Generation
          </div>
          <h1 style={{ fontSize: '4.5rem', marginBottom: '1.5rem', fontWeight: 800 }}>Master Your <span className="gradient-text">Future</span></h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.25rem', maxWidth: '700px', margin: '0 auto', lineHeight: '1.6' }}>
            Preparation AI combines deep technical analysis with personalized feedback to elevate your interview intelligence.
          </p>
        </header>

        {/* Stats Section */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem', marginBottom: '6rem' }}>
          <div className="glass-card stat-card" style={{ position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: '-10px', right: '-10px', opacity: 0.1 }}><Award size={120} /></div>
            <div className="stat-label">Mastery Index</div>
            <div className="stat-value gradient-text">
              {Object.keys(performance).length > 0 
                ? Math.round(Object.values(performance).reduce((a, b) => a + b, 0) / Object.keys(performance).length) 
                : 0}%
            </div>
            <p style={{ color: 'var(--text-dim)', fontSize: '0.9rem' }}>Global proficiency across all specializations</p>
          </div>

          <div className="glass-card stat-card" style={{ position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: '-10px', right: '-10px', opacity: 0.1 }}><BookOpen size={120} /></div>
            <div className="stat-label">Active Domains</div>
            <div className="stat-value">
              {Object.keys(performance).length}
            </div>
            <p style={{ color: 'var(--text-dim)', fontSize: '0.9rem' }}>Technical specializations currently being tracked</p>
          </div>

          <div className="glass-card stat-card" style={{ position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: '-10px', right: '-10px', opacity: 0.1 }}><Zap size={120} /></div>
            <div className="stat-label">AI Readiness</div>
            <div className="stat-value">
              {Object.keys(performance).length > 0 ? "High" : "Discovery"}
            </div>
            <p style={{ color: 'var(--text-dim)', fontSize: '0.9rem' }}>Real-time evaluation based on practice results</p>
          </div>
        </div>


        {/* Specializations Grid */}
        <section style={{ marginBottom: '4rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
            <h2 style={{ fontSize: '2.5rem' }}>Expert <span className="gradient-text">Specializations</span></h2>
            <div style={{ display: 'flex', gap: '1rem' }} className="desktop-only">
              <span className="token-chip" style={{ background: 'rgba(16, 185, 129, 0.1)', color: 'var(--success)', borderColor: 'transparent' }}>Adaptive Learning</span>
              <span className="token-chip" style={{ background: 'rgba(99, 102, 241, 0.1)', color: 'var(--primary)', borderColor: 'transparent' }}>MNC Standards</span>
            </div>
          </div>

          <div className="grid-3 staggered-list">
            {topics.map((topic, index) => (
              <div key={topic.name} className="glass-card topic-card">
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
                    <div className="topic-icon" style={{ background: `${topic.color}15`, color: topic.color }}>{topic.icon}</div>
                    <button 
                      onClick={() => { setShowAddModal(true); setNewQ({...newQ, topic: topic.name}); }}
                      className="btn"
                      style={{ padding: '8px', minWidth: 'auto', background: 'rgba(255,255,255,0.05)', color: 'var(--text-muted)' }}
                      title="Contribute Expert Question"
                    >
                      <Plus size={18} />
                    </button>
                  </div>
                  <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>{topic.name}</h3>
                  <p style={{ color: 'var(--text-dim)', marginBottom: '2.5rem', fontSize: '0.95rem', lineHeight: '1.6' }}>{topic.description}</p>
                </div>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <div style={{ display: 'flex', gap: '0.75rem' }}>
                    <button 
                      onClick={() => { setSelectedTopic(topic.name); setShowDifficulty(true); }}
                      className="btn btn-primary" 
                      style={{ flex: 1, padding: '10px' }}
                    >
                      <Play size={16} /> Practice
                    </button>
                    <button 
                      onClick={() => navigate(`/compiler?topic=${topic.name}`)}
                      className="btn btn-secondary" 
                      style={{ flex: 1, padding: '10px' }}
                    >
                      <Terminal size={16} /> IDE
                    </button>
                  </div>
                  <button 
                    onClick={() => navigate(`/interview?topic=${topic.name}`)}
                    className="btn btn-outline" 
                    style={{ width: '100%', padding: '10px' }}
                  >
                    <MessageSquare size={16} /> AI Interview
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Premium Analytics Carousel Section (Moved to Bottom) */}
        <section className="analytics-carousel-container" style={{ marginBottom: '6rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
            <div>
              <h2 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Intelligence <span className="gradient-text">Matrix</span></h2>
              <p style={{ color: 'var(--text-muted)' }}>Real-time telemetry and ecosystem evolution tracking.</p>
            </div>
            <div className="carousel-nav" style={{ display: 'flex', gap: '0.5rem' }}>
              <button onClick={() => setCurrentSlide(0)} className={`carousel-dot ${currentSlide === 0 ? 'active' : ''}`}></button>
              <button onClick={() => setCurrentSlide(1)} className={`carousel-dot ${currentSlide === 1 ? 'active' : ''}`}></button>
              <button onClick={() => setCurrentSlide(2)} className={`carousel-dot ${currentSlide === 2 ? 'active' : ''}`}></button>
            </div>
          </div>

          <div className="glass-card slide-wrapper" style={{ minHeight: '550px', padding: '0', display: 'flex' }}>
            {currentSlide === 2 ? (
              <div className="slide-content fade-in" style={{ width: '100%', padding: '4rem', display: 'flex', flexDirection: 'column', gap: '3rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                  <div>
                    <div style={{ background: 'rgba(16, 185, 129, 0.1)', width: 'fit-content', padding: '10px', borderRadius: '12px', marginBottom: '1.5rem' }}>
                      <Database size={24} color="var(--success)" />
                    </div>
                    <h3 style={{ fontSize: '2rem', marginBottom: '1rem' }}>MNC Intelligence <span className="gradient-text">Vault</span></h3>
                    <p style={{ color: 'var(--text-muted)', maxWidth: '600px' }}>
                      A comprehensive repository of expert-vetted questions. Every language module is connected to our advanced IDE and AI Evaluation engine.
                    </p>
                  </div>
                  <button className="btn btn-outline" style={{ height: 'fit-content' }}>Search Archive</button>
                </div>

                <div className="vault-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem' }}>
                  {[
                    { name: 'Python Core', count: 1240, color: '#3776AB', icon: '🐍' },
                    { name: 'Modern SQL', count: 850, color: '#4479A1', icon: '🗄️' },
                    { name: 'JavaScript V8', count: 920, color: '#F7DF1E', icon: 'JS' },
                    { name: 'Java JDK 17', count: 680, color: '#007396', icon: '☕' },
                    { name: 'C++ 20', count: 450, color: '#00599C', icon: 'C++' },
                    { name: 'System Design', count: 320, color: '#FF9900', icon: '🏗️' },
                    { name: 'Cloud Native', count: 540, color: '#232F3E', icon: '☁️' },
                    { name: 'DSA Advanced', count: 1100, color: '#EF4444', icon: '📊' }
                  ].map((vault, idx) => (
                    <div key={idx} className="vault-item" style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '18px', padding: '1.5rem', transition: 'all 0.3s' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                        <span style={{ fontSize: '1.5rem' }}>{vault.icon}</span>
                        <div style={{ background: `${vault.color}20`, color: vault.color, fontSize: '0.7rem', fontWeight: 800, padding: '2px 8px', borderRadius: '4px' }}>VERIFIED</div>
                      </div>
                      <div style={{ fontWeight: 700, marginBottom: '0.25rem' }}>{vault.name}</div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-dim)', marginBottom: '1.5rem' }}>{vault.count} Challenges</div>
                      <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <button onClick={() => navigate(`/compiler?topic=${vault.name.split(' ')[0]}`)} style={{ flex: 1, padding: '6px', fontSize: '0.75rem', borderRadius: '8px' }} className="btn btn-secondary">IDE</button>
                        <button onClick={() => navigate(`/practice?topic=${vault.name.split(' ')[0]}&difficulty=Intermediate`)} style={{ flex: 1, padding: '6px', fontSize: '0.75rem', borderRadius: '8px' }} className="btn btn-primary">Practice</button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : currentSlide === 0 ? (
              <div className="slide-content fade-in" style={{ width: '100%', padding: '4rem', display: 'grid', gridTemplateColumns: 'minmax(300px, 1fr) 1.5fr', gap: '4rem' }}>
                <div>
                  <div className="slide-header" style={{ marginBottom: '3rem' }}>
                    <div style={{ background: 'rgba(99, 102, 241, 0.1)', width: 'fit-content', padding: '10px', borderRadius: '12px', marginBottom: '1.5rem' }}>
                      <Activity size={24} color="var(--primary)" />
                    </div>
                    <h3 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Multi-Dimensional <span className="gradient-text">Mastery</span></h3>
                    <p style={{ color: 'var(--text-muted)', lineHeight: '1.6' }}>
                      Our AI tracks your performance across various cognitive domains, charting your growth from a candidate to an industry veteran.
                    </p>
                  </div>
                  
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <div className="benefit-item" style={{ display: 'flex', gap: '1rem', alignItems: 'start' }}>
                      <div style={{ marginTop: '4px' }}><Star size={16} color="var(--success)" /></div>
                      <div>
                        <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>Precision Mapping</div>
                        <div style={{ fontSize: '0.85rem', color: 'var(--text-dim)' }}>Exact identification of knowledge gaps.</div>
                      </div>
                    </div>
                    <div className="benefit-item" style={{ display: 'flex', gap: '1rem', alignItems: 'start' }}>
                      <div style={{ marginTop: '4px' }}><Zap size={16} color="var(--primary)" /></div>
                      <div>
                        <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>Adaptive Evaluation</div>
                        <div style={{ fontSize: '0.85rem', color: 'var(--text-dim)' }}>Challenges that scale with your intellect.</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div style={{ background: 'rgba(255, 255, 255, 0.02)', borderRadius: '24px', padding: '2rem', border: '1px solid rgba(255,255,255,0.03)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {loading ? <p>Loading Neural Matrix...</p> : (
                    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                      <div style={{ height: '250px', position: 'relative' }}>
                        <Radar data={radarData} options={radarOptions} />
                      </div>
                      <div style={{ height: '150px' }}>
                        <Bar data={chartData} options={chartOptions} />
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="slide-content fade-in" style={{ width: '100%', padding: '4rem', display: 'grid', gridTemplateColumns: 'minmax(300px, 1fr) 1.5fr', gap: '4rem' }}>
                <div>
                  <div className="slide-header" style={{ marginBottom: '3rem' }}>
                    <div style={{ background: 'rgba(139, 92, 246, 0.1)', width: 'fit-content', padding: '10px', borderRadius: '12px', marginBottom: '1.5rem' }}>
                      <Plus size={24} color="var(--secondary)" />
                    </div>
                    <h3 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Ecosystem <span className="gradient-text">Evolution</span></h3>
                    <p style={{ color: 'var(--text-muted)', lineHeight: '1.6' }}>
                      Preparation AI is a living platform. Every expert contribution expands our neural network of challenges, ensuring you're always testing against the latest MNC standards.
                    </p>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                    <div className="metric-box" style={{ background: 'var(--bg-surface)', padding: '1.5rem', borderRadius: '16px', border: '1px solid var(--border-color)' }}>
                      <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-dim)', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Total Challenges</div>
                      <div style={{ fontSize: '1.75rem', fontWeight: 800 }}>4,250+</div>
                    </div>
                    <div className="metric-box" style={{ background: 'var(--bg-surface)', padding: '1.5rem', borderRadius: '16px', border: '1px solid var(--border-color)' }}>
                      <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-dim)', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Monthly Growth</div>
                      <div style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--success)' }}>+24%</div>
                    </div>
                  </div>

                  <button 
                    onClick={() => { setShowAddModal(true); setNewQ({...newQ, topic: 'Python'}); }}
                    className="btn btn-primary" 
                    style={{ marginTop: '3rem' }}
                  >
                    <Plus size={18} /> Contribute to Ecosystem
                  </button>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1.5rem' }}>
                   {[
                     { name: 'Python', icon: <Database />, count: '850+ qns' },
                     { name: 'JavaScript', icon: <Globe />, count: '720+ qns' },
                     { name: 'Java', icon: <Cpu />, count: '640+ qns' },
                     { name: 'System Design', icon: <LayoutGrid />, count: '450+ qns' }
                   ].map((item, i) => (
                     <div key={i} className="growth-card" style={{ background: 'rgba(255,255,255,0.03)', borderRadius: '20px', padding: '2rem', border: '1px solid rgba(255,255,255,0.05)', display: 'flex', flexDirection: 'column', gap: '1rem', transition: 'all 0.3s' }}>
                       <div style={{ color: 'var(--primary)', opacity: 0.6 }}>{item.icon}</div>
                       <div style={{ fontWeight: 700 }}>{item.name}</div>
                       <div style={{ fontSize: '0.85rem', color: 'var(--text-dim)' }}>{item.count}</div>
                     </div>
                   ))}
                </div>
              </div>
            )}
          </div>
        </section>
      </div>

      {/* Difficulty Selection Modal */}
      {showDifficulty && (
        <div className="modal-overlay" onClick={() => setShowDifficulty(false)}>
          <div className="glass-card fade-in-up" onClick={e => e.stopPropagation()} style={{ padding: '3.5rem', maxWidth: '500px', width: '90%', textAlign: 'center' }}>
            <div style={{ display: 'inline-flex', background: 'rgba(99, 102, 241, 0.1)', padding: '12px', borderRadius: '16px', marginBottom: '1.5rem' }}>
              <Star color="var(--primary)" size={32} />
            </div>
            <h2 style={{ marginBottom: '1rem', fontSize: '2rem' }}>Set <span className="gradient-text">Difficulty</span></h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: '3rem' }}>Preparing high-performance challenges for <strong>{selectedTopic}</strong>.</p>
            
            <div style={{ display: 'grid', gap: '1rem' }}>
              <button 
                onClick={() => navigate(`/practice?topic=${selectedTopic}&difficulty=Beginner`)} 
                className="btn btn-secondary" 
                style={{ padding: '1.5rem' }}
              >
                Beginner Fundamentals
              </button>
              <button 
                onClick={() => navigate(`/practice?topic=${selectedTopic}&difficulty=Intermediate`)} 
                className="btn btn-secondary" 
                style={{ padding: '1.5rem' }}
              >
                Intermediate Systems
              </button>
              <button 
                onClick={() => navigate(`/practice?topic=${selectedTopic}&difficulty=Expert`)} 
                className="btn btn-primary" 
                style={{ padding: '1.5rem' }}
              >
                Expert Engineering
              </button>
            </div>
            <button onClick={() => setShowDifficulty(false)} style={{ marginTop: '2.5rem', background: 'none', border: 'none', color: 'var(--text-dim)', cursor: 'pointer', fontWeight: 600 }}>Dismiss</button>
          </div>
        </div>
      )}

      {/* Contribution Modal */}
      {showAddModal && (
        <div className="modal-overlay" onClick={() => setShowAddModal(false)}>
          <div className="glass-card modal-content fade-in-up" onClick={e => e.stopPropagation()} style={{ padding: '3.5rem', maxWidth: '700px', width: '95%', maxHeight: '90vh', overflowY: 'auto' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
              <div style={{ background: 'var(--primary-gradient)', padding: '10px', borderRadius: '12px' }}><Plus size={24} color="white" /></div>
              <h2 style={{ fontSize: '2rem' }}>Contribute to <span className="gradient-text">{newQ.topic}</span></h2>
            </div>
            <p style={{ color: 'var(--text-muted)', marginBottom: '3rem' }}>Your expertise helps scale the Preparation AI knowledge base.</p>
            
            <form onSubmit={handleAddSubmit} style={{ display: 'grid', gap: '2rem' }}>
              <div className="input-group">
                <label style={{ display: 'block', marginBottom: '0.75rem', fontSize: '0.9rem', fontWeight: 600 }}>Challenge Statement</label>
                <textarea 
                  required 
                  value={newQ.question_text} 
                  onChange={e => setNewQ({...newQ, question_text: e.target.value})}
                  placeholder="Describe the technical scenario..."
                  style={{ minHeight: '120px' }}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                {newQ.options.map((opt, i) => (
                  <div key={i}>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.8rem', color: 'var(--text-dim)' }}>Option {i+1}</label>
                    <input 
                      required 
                      value={opt} 
                      onChange={e => {
                        const next = [...newQ.options];
                        next[i] = e.target.value;
                        setNewQ({...newQ, options: next});
                      }}
                      placeholder={`Possible solution ${i+1}`}
                    />
                  </div>
                ))}
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '0.75rem', fontSize: '0.9rem', fontWeight: 600 }}>Correct Reference</label>
                  <input required value={newQ.correct_option} onChange={e => setNewQ({...newQ, correct_option: e.target.value})} placeholder="Match exact text" />
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '0.75rem', fontSize: '0.9rem', fontWeight: 600 }}>Internal Difficulty</label>
                  <select value={newQ.difficulty} onChange={e => setNewQ({...newQ, difficulty: e.target.value})}>
                    <option>Beginner</option>
                    <option>Intermediate</option>
                    <option>Expert</option>
                  </select>
                </div>
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '0.75rem', fontSize: '0.9rem', fontWeight: 600 }}>Technical Deep Dive (Explanation)</label>
                <textarea required value={newQ.explanation} onChange={e => setNewQ({...newQ, explanation: e.target.value})} placeholder="Why is this the optimal choice?" />
              </div>

              <div style={{ display: 'flex', gap: '1.5rem', marginTop: '1rem' }}>
                <button type="button" onClick={() => setShowAddModal(false)} className="btn btn-secondary" style={{ flex: 1 }}>Discard</button>
                <button type="submit" className="btn btn-primary" style={{ flex: 2 }}>Publish to Library</button>
              </div>
            </form>
          </div>
        </div>
      )}

      <style>{`
        .modal-overlay { position: fixed; top: 0; left: 0; right: 0; bottom: 0; background: rgba(2, 6, 17, 0.9); backdrop-filter: blur(12px); display: flex; align-items: center; justify-content: center; z-index: 2000; padding: 2rem; }
        .carousel-dot { width: 12px; height: 12px; border-radius: 50%; border: 2px solid var(--border-color); background: transparent; cursor: pointer; transition: all 0.3s; }
        .carousel-dot.active { border-color: var(--primary); background: var(--primary); width: 30px; border-radius: 10px; }
        .slide-wrapper { transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1); }
        .growth-card:hover, .vault-item:hover { border-color: var(--primary) !important; background: rgba(99, 102, 241, 0.05) !important; transform: translateY(-5px); }
        .vault-grid { scrollbar-width: thin; }
      `}</style>
    </div>
  );
};

export default Dashboard;
