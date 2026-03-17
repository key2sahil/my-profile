export const processQuery = (input, translate) => {
  const query = input.toLowerCase();

  // Keyword matching logic
  if (query.includes('experience') || query.includes('years')) {
    return {
      text: translate('hero.description'),
      action: null
    };
  }
  
  if (query.includes('stack') || query.includes('tech') || query.includes('angular') || query.includes('node')) {
    return {
      text: "I specialize in Node.js, Angular, Laravel, along with databases like MySQL, PostgreSQL, and MS SQL. I've built both monoliths and microservices.",
      action: null
    };
  }

  if (query.includes('contact') || query.includes('hire') || query.includes('email') || query.includes('invest')) {
    return {
      text: "Excellent! Let's get in touch. Please provide your email address below, and I will reach out to you promptly.",
      action: 'CONTACT_FORM'
    };
  }

  // Fallback
  return {
    text: "I'm an AI assistant. You can ask me about my 10 years of experience, my tech stack, or how to contact me!",
    action: null
  };
};
