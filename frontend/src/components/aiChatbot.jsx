import React, { useState, useRef, useEffect } from 'react';

export default function AIChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'bot',
      content: 'Hi! I\'m WebSetu AI Assistant. I can help you build websites, explain features, and answer questions. How can I help you today?',
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    const userMessage = {
      id: Date.now(),
      type: 'user',
      content: inputMessage,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const aiResponse = generateAIResponse(inputMessage);
      const botMessage = {
        id: Date.now() + 1,
        type: 'bot',
        content: aiResponse,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botMessage]);
      setIsTyping(false);
    }, 1000 + Math.random() * 2000); // Random delay for realistic feel
  };

  const generateAIResponse = (userInput) => {
    const input = userInput.toLowerCase();
    
    // Website building help
    if (input.includes('how to') && input.includes('website')) {
      return 'To build a website with WebSetu AI:\n\n1. Choose your website type from the dropdown\n2. Describe your idea in detail\n3. Click "Generate Website"\n4. Use the Frontend Studio to customize\n5. Export your code when ready!\n\nWould you like me to explain any specific step?';
    }
    
    if (input.includes('website type') || input.includes('category')) {
      return 'We offer many website types:\n\n• Portfolio - for showcasing work\n• E-commerce - for online stores\n• Restaurant - for food businesses\n• Education - for learning platforms\n• Health - for medical services\n• And many more!\n\nYou can also choose "Others" to specify a custom type. What type of website are you looking to build?';
    }
    
    if (input.includes('ai') && input.includes('help')) {
      return 'Our AI can help you in several ways:\n\n🤖 **AI Code Generator**: Describe what you want and get code\n⚡ **Smart Templates**: Pre-built designs for different industries\n🎨 **Style Switching**: Change themes instantly\n📱 **Responsive Design**: Automatically mobile-friendly\n\nWhat would you like to know more about?';
    }
    
    if (input.includes('frontend studio') || input.includes('code editor')) {
      return 'The Frontend Studio is your coding playground:\n\n• **HTML Tab**: Structure your webpage\n• **CSS Tab**: Style and design\n• **JavaScript Tab**: Add interactivity\n• **Live Preview**: See changes instantly\n• **AI Assistant**: Get code suggestions\n• **Export**: Download your finished website\n\nIt\'s perfect for both beginners and experienced developers!';
    }
    
    if (input.includes('export') || input.includes('download')) {
      return 'To export your website:\n\n1. Build your website in the Frontend Studio\n2. Click the "Download" button\n3. You\'ll get three files:\n   - index.html (structure)\n   - styles.css (design)\n   - script.js (functionality)\n4. Upload these to any web hosting service\n\nNeed help with hosting? I can recommend some options!';
    }
    
    if (input.includes('templates') || input.includes('themes')) {
      return 'We have 20+ professional templates:\n\n• **Portfolio**: Modern and creative designs\n• **Business**: Professional layouts\n• **E-commerce**: Shopping-focused designs\n• **Restaurant**: Food industry templates\n• **Education**: Learning platform designs\n\nEach template comes with:\n- Responsive design\n- SEO optimization\n- Modern UI/UX\n- Easy customization\n\nWhich industry interests you?';
    }
    
    if (input.includes('responsive') || input.includes('mobile')) {
      return 'All WebSetu websites are automatically responsive! This means:\n\n📱 **Mobile-first design**\n�� **Tablet optimized**\n��️ **Desktop perfect**\n\nOur AI ensures your website looks great on all devices. No extra coding needed!';
    }
    
    if (input.includes('seo') || input.includes('search engine')) {
      return 'WebSetu websites are SEO-optimized by default:\n\n🔍 **Clean HTML structure**\n📝 **Semantic markup**\n⚡ **Fast loading**\n📱 **Mobile-friendly**\n�� **Proper meta tags**\n\nThis helps your website rank better in search engines!';
    }
    
    if (input.includes('hosting') || input.includes('deploy')) {
      return 'Great hosting options for your WebSetu website:\n\n�� **Free options**:\n- GitHub Pages\n- Netlify\n- Vercel\n\n�� **Paid options**:\n- Bluehost\n- HostGator\n- SiteGround\n\nMost hosting providers support static HTML websites. Need help choosing?';
    }
    
    if (input.includes('customize') || input.includes('edit')) {
      return 'Customize your website in the Frontend Studio:\n\n�� **Visual Editor**: Change colors, fonts, layouts\n📝 **Code Editor**: Modify HTML, CSS, JavaScript\n🤖 **AI Assistant**: Get code suggestions\n🎯 **Live Preview**: See changes instantly\n\nYou can edit anything from text to animations!';
    }
    
    if (input.includes('support') || input.includes('help')) {
      return 'I\'m here to help! You can ask me about:\n\n• Building websites\n• Using AI features\n• Customizing templates\n• Exporting code\n• Hosting options\n• Technical questions\n\nJust type your question and I\'ll guide you through it!';
    }
    
    if (input.includes('hello') || input.includes('hi')) {
      return 'Hello! 👋 I\'m excited to help you build your website! What would you like to know about WebSetu AI?';
    }
    
    if (input.includes('thank')) {
      return 'You\'re welcome! �� I\'m here whenever you need help building your website. Feel free to ask more questions!';
    }
    
    // Default response
    return 'That\'s a great question! I can help you with:\n\n• Website building process\n• AI features and how to use them\n• Template selection\n• Code customization\n• Export and hosting\n\nCould you rephrase your question or ask about one of these topics?';
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const toggleChatbot = () => {
    setIsOpen(!isOpen);
    if (!isOpen) {
      setTimeout(() => inputRef.current?.focus(), 300);
    }
  };

  return (
    <>
      {/* Chatbot Toggle Button */}
      <button
        className="chatbot-toggle"
        onClick={toggleChatbot}
        style={{
          position: 'fixed',
          bottom: '20px',
          right: '20px',
          width: '60px',
          height: '60px',
          borderRadius: '50%',
          background: 'var(--primary)',
          color: 'white',
          border: 'none',
          cursor: 'pointer',
          boxShadow: '0 4px 20px rgba(58, 91, 255, 0.3)',
          zIndex: 1000,
          fontSize: '24px',
          transition: 'all 0.3s ease'
        }}
        title="AI Assistant"
      >
        {isOpen ? '✕' : '🤖'}
      </button>

      {/* Chatbot Window */}
      {isOpen && (
        <div className="chatbot-window" style={{
          position: 'fixed',
          bottom: '90px',
          right: '20px',
          width: '350px',
          height: '500px',
          background: 'var(--card)',
          border: '1px solid var(--border)',
          borderRadius: '16px',
          boxShadow: '0 10px 40px rgba(0,0,0,0.2)',
          zIndex: 1000,
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden'
        }}>
          {/* Header */}
          <div className="chatbot-header" style={{
            padding: '16px',
            background: 'var(--primary)',
            color: 'white',
            borderTopLeftRadius: '16px',
            borderTopRightRadius: '16px'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontSize: '20px' }}>🤖</span>
              <div>
                <h3 style={{ margin: 0, fontSize: '16px' }}>WebSetu AI Assistant</h3>
                <small style={{ opacity: 0.8 }}>Always here to help!</small>
              </div>
            </div>
          </div>

          {/* Messages */}
          <div className="chatbot-messages" style={{
            flex: 1,
            padding: '16px',
            overflowY: 'auto',
            background: 'var(--bg)'
          }}>
            {messages.map((message) => (
              <div
                key={message.id}
                className={`message message--${message.type}`}
                style={{
                  marginBottom: '12px',
                  display: 'flex',
                  flexDirection: message.type === 'user' ? 'row-reverse' : 'row',
                  gap: '8px'
                }}
              >
                <div className="message-avatar" style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '50%',
                  background: message.type === 'user' ? 'var(--primary)' : 'var(--muted)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '14px',
                  color: 'white'
                }}>
                  {message.type === 'user' ? '👤' : '🤖'}
                </div>
                <div className="message-content" style={{
                  maxWidth: '70%',
                  padding: '12px 16px',
                  borderRadius: '18px',
                  background: message.type === 'user' ? 'var(--primary)' : 'var(--card)',
                  color: message.type === 'user' ? 'white' : 'var(--text)',
                  fontSize: '14px',
                  lineHeight: '1.4',
                  whiteSpace: 'pre-line'
                }}>
                  {message.content}
                </div>
              </div>
            ))}
            
            {isTyping && (
              <div className="message message--bot" style={{
                marginBottom: '12px',
                display: 'flex',
                gap: '8px'
              }}>
                <div className="message-avatar" style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '50%',
                  background: 'var(--muted)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '14px',
                  color: 'white'
                }}>
                  ��
                </div>
                <div className="typing-indicator" style={{
                  padding: '12px 16px',
                  background: 'var(--card)',
                  borderRadius: '18px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px'
                }}>
                  <span className="dot" style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    background: 'var(--muted)',
                    animation: 'typing 1.4s infinite'
                  }}></span>
                  <span className="dot" style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    background: 'var(--muted)',
                    animation: 'typing 1.4s infinite 0.2s'
                  }}></span>
                  <span className="dot" style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    background: 'var(--muted)',
                    animation: 'typing 1.4s infinite 0.4s'
                  }}></span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="chatbot-input" style={{
            padding: '16px',
            borderTop: '1px solid var(--border)',
            background: 'var(--card)'
          }}>
            <div style={{ display: 'flex', gap: '8px' }}>
              <textarea
                ref={inputRef}
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask me anything about building websites..."
                style={{
                  flex: 1,
                  padding: '8px 12px',
                  border: '1px solid var(--border)',
                  borderRadius: '20px',
                  background: 'var(--bg)',
                  color: 'var(--text)',
                  fontSize: '14px',
                  resize: 'none',
                  minHeight: '40px',
                  maxHeight: '100px'
                }}
                rows={1}
              />
              <button
                onClick={handleSendMessage}
                disabled={!inputMessage.trim()}
                style={{
                  padding: '8px 16px',
                  background: 'var(--primary)',
                  color: 'white',
                  border: 'none',
                  borderRadius: '20px',
                  cursor: 'pointer',
                  fontSize: '14px',
                  opacity: inputMessage.trim() ? 1 : 0.5
                }}
              >
                Send
              </button>
            </div>
          </div>
        </div>
      )}

      {/* CSS for typing animation */}
      <style>{`
        @keyframes typing {
          0%, 60%, 100% { transform: translateY(0); }
          30% { transform: translateY(-10px); }
        }
      `}</style>
    </>
  );
}
