import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Hexagon, Cpu, Activity, ArrowRight, CheckCircle, MessageSquare, Layers, Shield } from 'lucide-react';

const Home = () => {
  const { user } = useContext(AuthContext);

  const getDashboardPath = () => {
    if (!user) return '/login';
    if (user.role === 'ADMIN') return '/admin';
    if (user.role === 'AGENT') return '/agent';
    return '/dashboard';
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '4rem' }}>
      {/* Hero Banner Section */}
      <section style={{ textAlign: 'center', padding: '5rem 1rem 3rem 1rem', maxWidth: '900px', margin: '0 auto', position: 'relative' }}>
        
        {/* Glow orb behind text */}
        <div style={{ position: 'absolute', top: '20%', left: '50%', transform: 'translate(-50%, -50%)', width: '300px', height: '300px', background: 'var(--blue-glow)', borderRadius: '50%', filter: 'blur(80px)', zIndex: -1 }}></div>

        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.6rem',
            background: 'rgba(139, 92, 246, 0.1)',
            color: 'var(--blue-light)',
            padding: '0.5rem 1.25rem',
            borderRadius: 'var(--radius-pill)',
            fontSize: '0.9rem',
            fontWeight: '600',
            marginBottom: '1.75rem',
            border: '1px solid rgba(139, 92, 246, 0.3)'
          }}
        >
          <Hexagon size={16} /> Nexus Core Issue Matrix
        </div>

        <h1
          style={{
            fontSize: '4rem',
            fontWeight: '800',
            lineHeight: '1.1',
            marginBottom: '1.5rem',
            color: 'var(--text-bright)',
            letterSpacing: '-0.03em'
          }}
        >
          Next-Gen Issue &{' '}
          <span style={{ 
            background: 'var(--blue-gradient)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            textShadow: '0 0 30px rgba(139, 92, 246, 0.4)'
          }}>
            Resolution Matrix
          </span>
        </h1>

        <p
          style={{
            color: 'var(--text-muted)',
            fontSize: '1.15rem',
            lineHeight: '1.7',
            marginBottom: '3.5rem',
            maxWidth: '750px',
            margin: '0 auto 3.5rem auto'
          }}
        >
          Accelerate your support infrastructure with cyber-grade ticket tracking, secure communication nodes, and advanced workload telemetry.
        </p>

        <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          {user ? (
            <Link to={getDashboardPath()} className="btn-neon-primary" style={{ padding: '0.85rem 2.2rem', fontSize: '1.05rem' }}>
              Initialize Workspace <ArrowRight size={18} />
            </Link>
          ) : (
            <>
              <Link to="/register" className="btn-neon-primary" style={{ padding: '0.85rem 2.2rem', fontSize: '1.05rem' }}>
                Establish Link <ArrowRight size={18} />
              </Link>
              <Link to="/login" className="btn-glass-secondary" style={{ padding: '0.85rem 2.2rem', fontSize: '1.05rem' }}>
                System Login
              </Link>
            </>
          )}
        </div>
      </section>

      {/* Statistics Section */}
      <section className="hud-metrics-grid">
        <div className="glass-card hud-metric-card" style={{ '--accent-color': 'var(--status-resolved)' }}>
          <div className="hud-metric-info">
            <span className="hud-metric-label">System Uptime</span>
            <div className="hud-metric-value">99.99%</div>
          </div>
          <div className="hud-metric-icon">
            <Activity size={26} />
          </div>
        </div>

        <div className="glass-card hud-metric-card" style={{ '--accent-color': 'var(--status-progress)' }}>
          <div className="hud-metric-info">
            <span className="hud-metric-label">Avg. Node Resolution</span>
            <div className="hud-metric-value">1.4 hrs</div>
          </div>
          <div className="hud-metric-icon">
            <Cpu size={26} />
          </div>
        </div>

        <div className="glass-card hud-metric-card" style={{ '--accent-color': 'var(--status-pending)' }}>
          <div className="hud-metric-info">
            <span className="hud-metric-label">Satisfaction Index</span>
            <div className="hud-metric-value">4.95 / 5</div>
          </div>
          <div className="hud-metric-icon">
            <CheckCircle size={26} />
          </div>
        </div>
      </section>

      {/* Feature Grid */}
      <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', paddingBottom: '3rem' }}>
        <div className="glass-card" style={{ padding: '2rem' }}>
          <div className="hud-metric-icon" style={{ marginBottom: '1.25rem' }}>
            <Layers size={28} />
          </div>
          <h3 style={{ fontSize: '1.3rem', fontWeight: '700', marginBottom: '0.75rem', color: 'var(--text-bright)' }}>
            Centralized Matrix
          </h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '1rem', lineHeight: '1.6' }}>
            Navigate through comprehensive data grids and detailed incident reports without latency or clutter.
          </p>
        </div>

        <div className="glass-card" style={{ padding: '2rem' }}>
          <div className="hud-metric-icon" style={{ marginBottom: '1.25rem', color: 'var(--status-progress)' }}>
            <MessageSquare size={28} />
          </div>
          <h3 style={{ fontSize: '1.3rem', fontWeight: '700', marginBottom: '0.75rem', color: 'var(--text-bright)' }}>
            Real-Time Comms
          </h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '1rem', lineHeight: '1.6' }}>
            Establish direct secure channels with our support operatives for instant resolution tracking.
          </p>
        </div>

        <div className="glass-card" style={{ padding: '2rem' }}>
          <div className="hud-metric-icon" style={{ marginBottom: '1.25rem', color: 'var(--status-resolved)' }}>
            <Shield size={28} />
          </div>
          <h3 style={{ fontSize: '1.3rem', fontWeight: '700', marginBottom: '0.75rem', color: 'var(--text-bright)' }}>
            Fortified Security
          </h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '1rem', lineHeight: '1.6' }}>
            Built on encrypted protocols with rigorous access controls and secure data segregation.
          </p>
        </div>
      </section>
    </div>
  );
};

export default Home;
