import { useTranslation } from 'react-i18next';
import '../styles/global.css';

const Domains = () => {
  const { t } = useTranslation();

  const domainList = [
    { name: 'E-commerce', icon: '🛍️', desc: 'High-volume transaction systems and seamless shopping experiences.' },
    { name: 'Retail', icon: '🏬', desc: 'Inventory management, POS integrations, and unified commerce solutions.' },
    { name: 'Education', icon: '📚', desc: 'LMS platforms, student portals, and scalable eLearning architectures.' },
    { name: 'Event Management', icon: '🎟️', desc: 'Ticketing, attendee tracking, and real-time event analytics.' },
    { name: 'eChallan & Gov', icon: '🚦', desc: 'Secure, compliant traffic management and penalty systems.' }
  ];

  return (
    <section id="domains" className="container animate-fade-up" style={{ padding: '6rem 2rem', background: 'var(--bg-tertiary)', borderRadius: 'var(--radius-xl)', marginTop: '4rem', marginBottom: '4rem' }}>
      <h2 className="text-gradient" style={{ textAlign: 'center', marginBottom: '3rem' }}>
        {t('nav.domains')}
      </h2>
      
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem', justifyContent: 'center', maxWidth: '1000px', margin: '0 auto' }}>
        {domainList.map((domain, idx) => (
          <div key={idx} className="glass-panel" style={{ 
            padding: '2rem', 
            width: 'calc(33.333% - 1.5rem)', 
            minWidth: '280px',
            textAlign: 'center',
            transition: 'all var(--transition-normal)'
          }}
          onMouseOver={e => {
            e.currentTarget.style.transform = 'translateY(-10px)';
            e.currentTarget.style.borderColor = 'var(--accent-primary)';
          }}
          onMouseOut={e => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.borderColor = 'var(--glass-border)';
          }}
          >
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>{domain.icon}</div>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '0.75rem', color: 'var(--text-primary)' }}>{domain.name}</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{domain.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Domains;
