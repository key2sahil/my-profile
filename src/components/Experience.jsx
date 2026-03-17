import { useTranslation } from 'react-i18next';
import '../styles/global.css';

const Experience = () => {
  const { t } = useTranslation();

  // For real-world usage, text could be fully externalized into translation files. 
  // For demonstration, we keep the structure here.
  const experiences = [
    {
      role: 'Senior Software Engineer',
      duration: 'Present, 10+ Years Total Experience',
      domain: 'Enterprise & Microservices Architecture',
      description: 'Architecting and developing highly scalable enterprise applications across diverse domains such as E-commerce, Retail, Education, Event Management, and eChallan.',
      tech: ['Node.js', 'Angular', 'Laravel', 'MySQL', 'PostgreSQL', 'Firebase']
    },
    {
      role: 'Full Stack Developer',
      duration: 'Previous Roles',
      domain: 'Monolithic to Microservices Evolution',
      description: 'Led the transition from legacy monolithic architectures to modern, agile microservices, fundamentally improving deployment times and horizontal scalability.',
      tech: ['PHP', 'JavaScript', 'MS SQL', 'REST APIs', 'Monoliths']
    }
  ];

  return (
    <section id="experience" className="container animate-fade-up" style={{ padding: '6rem 2rem' }}>
      <h2 className="text-gradient" style={{ textAlign: 'center', marginBottom: '3rem' }}>
        {t('nav.experience')}
      </h2>
      <div style={{ display: 'grid', gap: '2rem', maxWidth: '800px', margin: '0 auto' }}>
        {experiences.map((exp, idx) => (
          <div key={idx} className="glass-panel" style={{ padding: '2rem', transition: 'transform var(--transition-normal)' }}
            onMouseOver={e => e.currentTarget.style.transform = 'translateY(-5px)'}
            onMouseOut={e => e.currentTarget.style.transform = 'translateY(0)'}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', marginBottom: '1rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>
              <h3 style={{ margin: 0 }}>{exp.role}</h3>
              <span style={{ color: 'var(--accent-primary)', fontWeight: '600' }}>{exp.duration}</span>
            </div>
            <h4 style={{ color: 'var(--text-secondary)', marginBottom: '1rem', fontSize: '1.1rem' }}>{exp.domain}</h4>
            <p style={{ color: 'var(--text-tertiary)', marginBottom: '1.5rem' }}>{exp.description}</p>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              {exp.tech.map((tech, tIdx) => (
                <span key={tIdx} style={{
                  padding: '0.3rem 0.8rem',
                  background: 'var(--bg-tertiary)',
                  borderRadius: 'var(--radius-full)',
                  fontSize: '0.875rem',
                  color: 'var(--text-primary)',
                  border: '1px solid var(--border-color)'
                }}>
                  {tech}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
