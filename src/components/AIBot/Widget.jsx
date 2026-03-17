import { useState, useRef, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { processQuery } from './Logic';
import '../../styles/global.css';

const Widget = () => {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { sender: 'bot', text: t('hero.greeting') + '. How can I help you understand my profile?' }
  ]);
  const [input, setInput] = useState('');
  const [isContactFlow, setIsContactFlow] = useState(false);
  const endOfMessagesRef = useRef(null);

  useEffect(() => {
    endOfMessagesRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    // Add user message
    const userMsg = input.trim();
    setMessages(prev => [...prev, { sender: 'user', text: userMsg }]);
    setInput('');

    // Process logic
    setTimeout(() => {
      if (isContactFlow) {
        setMessages(prev => [...prev, { sender: 'bot', text: `Thanks! I've received ${userMsg}. I will contact you soon.` }]);
        setIsContactFlow(false);
        return;
      }

      const response = processQuery(userMsg, t);
      setMessages(prev => [...prev, { sender: 'bot', text: response.text }]);
      
      if (response.action === 'CONTACT_FORM') {
        setIsContactFlow(true);
      }
    }, 500);
  };

  return (
    <div style={{ position: 'fixed', bottom: '2rem', right: '2rem', zIndex: 100 }}>
      {/* Chat Window */}
      {isOpen && (
        <div className="glass-panel" style={{ 
          width: '350px', 
          height: '450px', 
          marginBottom: '1rem', 
          display: 'flex', 
          flexDirection: 'column',
          overflow: 'hidden',
          animation: 'fadeInUp 0.3s ease-out'
        }}>
          <div style={{ background: 'var(--brand-gradient)', padding: '1rem', color: 'white', fontWeight: 'bold', display: 'flex', justifyContent: 'space-between' }}>
            <span>{t('bot.title')} 🤖</span>
            <button onClick={() => setIsOpen(false)} style={{ color: 'white', fontSize: '1.2rem' }}>&times;</button>
          </div>
          
          <div style={{ flex: 1, padding: '1rem', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
            {messages.map((msg, idx) => (
              <div key={idx} style={{ 
                alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                background: msg.sender === 'user' ? 'var(--accent-primary)' : 'var(--bg-tertiary)',
                color: msg.sender === 'user' ? 'white' : 'var(--text-primary)',
                padding: '0.8rem 1rem',
                borderRadius: 'var(--radius-lg)',
                borderBottomRightRadius: msg.sender === 'user' ? '0' : 'var(--radius-lg)',
                borderBottomLeftRadius: msg.sender === 'bot' ? '0' : 'var(--radius-lg)',
                maxWidth: '85%',
                fontSize: '0.9rem'
              }}>
                {msg.text}
              </div>
            ))}
            <div ref={endOfMessagesRef} />
          </div>

          <form onSubmit={handleSend} style={{ display: 'flex', padding: '1rem', borderTop: '1px solid var(--border-color)', background: 'var(--bg-secondary)' }}>
            <input 
              type={isContactFlow ? "email" : "text"}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={isContactFlow ? "Enter your email..." : t('bot.placeholder')}
              style={{
                flex: 1,
                padding: '0.8rem',
                borderRadius: 'var(--radius-full)',
                border: '1px solid var(--border-color)',
                outline: 'none',
                background: 'var(--bg-primary)',
                color: 'var(--text-primary)',
                fontFamily: 'inherit'
              }}
            />
            <button type="submit" style={{
              marginLeft: '0.5rem',
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              background: 'var(--brand-gradient)',
              color: 'white',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M2.01 21L23 12L2.01 3L2 10L17 12L2 14L2.01 21Z" fill="currentColor"/>
              </svg>
            </button>
          </form>
        </div>
      )}

      {/* Toggle Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        style={{
          width: '60px',
          height: '60px',
          borderRadius: '50%',
          background: 'var(--brand-gradient)',
          color: 'white',
          fontSize: '1.5rem',
          boxShadow: '0 4px 14px 0 rgba(0,0,0,0.3)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transition: 'transform var(--transition-fast)'
        }}
        onMouseOver={e => e.currentTarget.style.transform = 'scale(1.1)'}
        onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'}
      >
        {isOpen ? '✕' : '💬'}
      </button>
    </div>
  );
};

export default Widget;
