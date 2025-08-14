import React, { useState, useRef, useEffect } from 'react';
import '../styles/ChatBotPanel.css';
import botIcon from '../media/ico/chatbot.png';
import userIcon from '../media/ico/usuario.png';
import sendIcon from '../media/ico/enviar.png';
import { sendChatMessage } from '../services/api'; // <-- IMPORTANTE

const ChatBotPanel = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Función para animar el texto del bot
  const typeBotMessage = (fullText) => {
    let i = 0;
    setMessages(prev => [...prev, { role: 'bot', content: '' }]);
    const interval = setInterval(() => {
      setMessages(prev => {
        const msgs = [...prev];
        msgs[msgs.length - 1].content = fullText.slice(0, i + 1);
        return msgs;
      });
      i++;
      if (i === fullText.length) clearInterval(interval);
    }, 18); // velocidad de escritura (ms)
  };

  const handleSend = async () => {
    if (!input.trim() || loading) return;
    setMessages(prev => [...prev, { role: 'user', content: input }]);
    setInput('');
    setLoading(true);
    try {
      const response = await sendChatMessage(input);
      typeBotMessage(response.answer);
    } catch (error) {
      typeBotMessage('Error al obtener respuesta.');
    }
    setLoading(false);
  };

  const handleInputKeyDown = (e) => {
    if (e.key === 'Enter') handleSend();
  };

  return (
    <div className="chatbot-panel">
      <div className="chatbot-header">
        <img src={botIcon} alt="Bot" className="chatbot-header-icon" />
        <h2>Asistente Virtual</h2>
      </div>
      <div className="chatbot-messages-area">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`chatbot-row ${msg.role === 'user' ? 'chatbot-row-user' : 'chatbot-row-bot'}`}
          >
            {msg.role === 'bot' && (
              <img src={botIcon} alt="Bot" className="chatbot-avatar" />
            )}
            <div className={`chatbot-bubble ${msg.role === 'user' ? 'chatbot-bubble-user' : 'chatbot-bubble-bot'}`}>
              {msg.content}
            </div>
            {msg.role === 'user' && (
              <img src={userIcon} alt="Usuario" className="chatbot-avatar" />
            )}
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>
      <div className="chatbot-input-bar">
        <input
          className="chatbot-input-box"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={handleInputKeyDown}
          placeholder="Escribe tu mensaje..."
          disabled={loading}
        />
        <button
          className="chatbot-send-btn"
          onClick={handleSend}
          disabled={loading || !input.trim()}
        >
          <img src={sendIcon} alt="Enviar" />
        </button>
      </div>
    </div>
  );
};

export default ChatBotPanel;


