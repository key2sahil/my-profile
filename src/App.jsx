import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import Experience from './components/Experience';
import Domains from './components/Domains';
import BotWidget from './components/AIBot/Widget';
import './styles/global.css';

function App() {
  const [theme, setTheme] = useState('dark');
  const { t, i18n } = useTranslation();

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const changeLanguage = (e) => {
    i18n.changeLanguage(e.target.value);
  };

  const currentLanguages = [
    { code: 'en', label: 'English' },
    { code: 'es', label: 'Español' },
    { code: 'nl', label: 'Nederlands' },
    { code: 'ja', label: '日本語' },
    { code: 'fr', label: 'Français' },
  ];

  return (
    <div className="app-wrapper">
      <nav className="glass-panel" style={{ position: 'fixed', top: 0, width: '100%', height: 'var(--nav-height)', zIndex: 50, borderRadius: 0, borderTop: 'none', borderLeft: 'none', borderRight: 'none', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 2rem' }}>
        <h2 className="text-gradient" style={{ margin: 0, fontSize: '1.5rem' }}>{t('nav.title')}</h2>
        
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <select 
            onChange={changeLanguage} 
            value={i18n.language}
            style={{
              padding: '0.4rem 0.8rem',
              borderRadius: 'var(--radius-sm)',
              background: 'var(--glass-bg)',
              color: 'var(--text-primary)',
              border: '1px solid var(--border-color)',
              fontFamily: 'inherit',
              cursor: 'pointer',
              outline: 'none'
            }}
          >
            {currentLanguages.map(lng => (
              <option key={lng.code} value={lng.code}>{lng.label}</option>
            ))}
          </select>

          <button 
            onClick={toggleTheme}
            style={{
              padding: '0.5rem 1rem',
              background: 'var(--brand-gradient)',
              color: 'white',
              borderRadius: 'var(--radius-full)',
              fontWeight: '600',
              transition: 'transform var(--transition-fast)'
            }}
            onMouseOver={e => e.currentTarget.style.transform = 'scale(1.05)'}
            onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'}
          >
            {theme === 'light' ? '🌙' : '☀️'}
          </button>
        </div>
      </nav>

      <main className="container" style={{ paddingTop: 'calc(var(--nav-height) + 2rem)', minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <section className="animate-fade-up text-center" style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center', paddingTop: '4rem', paddingBottom: '4rem' }}>
          <h1 className="text-gradient" style={{ marginBottom: '1rem' }}>{t('hero.greeting')}</h1>
          <h3 style={{ color: 'var(--text-primary)', marginBottom: '1.5rem', fontWeight: 500 }}>{t('hero.subtitle')}</h3>
          <p style={{ fontSize: '1.125rem', color: 'var(--text-secondary)', marginBottom: '2.5rem' }}>
            {t('hero.description')}
          </p>
          <button style={{
            padding: '1rem 2.5rem',
            background: 'var(--brand-gradient)',
            color: 'white',
            borderRadius: 'var(--radius-full)',
            fontSize: '1.125rem',
            fontWeight: '600',
            boxShadow: '0 10px 25px -5px rgba(59, 130, 246, 0.5)',
            transition: 'all var(--transition-fast)',
            cursor: 'pointer'
          }}
          onClick={() => document.getElementById('experience').scrollIntoView({ behavior: 'smooth' })}
          onMouseOver={e => {
            e.currentTarget.style.transform = 'translateY(-2px)';
            e.currentTarget.style.boxShadow = '0 20px 25px -5px rgba(59, 130, 246, 0.6)';
          }}
          onMouseOut={e => {
            e.currentTarget.style.transform = 'none';
            e.currentTarget.style.boxShadow = '0 10px 25px -5px rgba(59, 130, 246, 0.5)';
          }}
          >
            {t('hero.cta')}
          </button>
        </section>

        <Experience />
        <Domains />
      </main>
      <BotWidget />
    </div>
  );
}

export default App;
