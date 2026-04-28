import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage } from '../types';
import { Send, Loader2, MessageCircle, Sparkles } from 'lucide-react';

interface ChatBoxProps {
  messages: ChatMessage[];
  onSendMessage: (text: string) => void;
  isLoading: boolean;
  placeholder?: string;
}

export const ChatBox: React.FC<ChatBoxProps> = ({ messages, onSendMessage, isLoading, placeholder }) => {
  const [input, setInput] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;
    onSendMessage(input.trim());
    setInput('');
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e as any);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: 'white', borderRadius: '12px', border: '1px solid #e2e8f0', overflow: 'hidden', boxShadow: '0 1px 4px rgba(0,0,0,0.06)' }}>

      {/* Mensagens */}
      <div ref={scrollRef} style={{ flex: 1, overflowY: 'auto', padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>

        {messages.length === 0 && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', opacity: 0.4, textAlign: 'center', padding: '32px' }}>
            <div style={{ width: '56px', height: '56px', background: '#f1f5f9', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}>
              <MessageCircle size={24} color="#94a3b8" />
            </div>
            <h3 style={{ fontSize: '15px', fontWeight: '600', color: '#374151', margin: '0 0 8px 0' }}>Como posso ajudar?</h3>
            <p style={{ fontSize: '13px', color: '#94a3b8', margin: 0, maxWidth: '280px', lineHeight: '1.5' }}>
              Tire dúvidas sobre rotulagem, validade ou boas práticas seguindo as regras da ANVISA e MAPA.
            </p>
          </div>
        )}

        {messages.map((msg, i) => (
          <div key={i} style={{ display: 'flex', justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start' }}>
            <div style={{
              maxWidth: '78%', padding: '12px 16px', borderRadius: '12px',
              fontSize: '14px', lineHeight: '1.6',
              background: msg.role === 'user' ? '#2563eb' : '#f8fafc',
              color: msg.role === 'user' ? 'white' : '#1e293b',
              borderBottomRightRadius: msg.role === 'user' ? '4px' : '12px',
              borderBottomLeftRadius: msg.role === 'user' ? '12px' : '4px',
              border: msg.role === 'user' ? 'none' : '1px solid #e2e8f0',
              boxShadow: '0 1px 3px rgba(0,0,0,0.06)'
            }}>
              <div style={{ whiteSpace: 'pre-wrap' }}>{msg.text}</div>
              {msg.timestamp && (
                <div style={{ fontSize: '10px', marginTop: '6px', opacity: 0.6 }}>
                  {new Date(msg.timestamp).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
                </div>
              )}
            </div>
          </div>
        ))}

        {isLoading && (
          <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
            <div style={{ padding: '12px 16px', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', borderBottomLeftRadius: '4px', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Loader2 size={16} color="#2563eb" style={{ animation: 'spin 1s linear infinite' }} />
              <span style={{ fontSize: '13px', color: '#64748b', fontWeight: '500' }}>ALI analisando...</span>
            </div>
          </div>
        )}
      </div>

      {/* Input */}
      <div style={{ padding: '16px', borderTop: '1px solid #f1f5f9', background: '#fafafa' }}>
        <form onSubmit={handleSubmit} style={{ position: 'relative' }}>
          <textarea
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={isLoading}
            rows={1}
            placeholder={placeholder || 'Sua mensagem para a consultoria...'}
            style={{
              width: '100%', padding: '12px 52px 12px 16px',
              border: '1px solid #e2e8f0', borderRadius: '10px',
              fontSize: '14px', color: '#1e293b', background: 'white',
              outline: 'none', resize: 'none', boxSizing: 'border-box',
              fontFamily: 'inherit', lineHeight: '1.5'
            }}
          />
          <button type="submit" disabled={!input.trim() || isLoading}
            style={{
              position: 'absolute', right: '8px', top: '50%', transform: 'translateY(-50%)',
              width: '36px', height: '36px', background: '#2563eb', color: 'white',
              border: 'none', borderRadius: '8px', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              opacity: !input.trim() || isLoading ? 0.4 : 1
            }}>
            <Send size={16} />
          </button>
        </form>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', marginTop: '8px' }}>
          <Sparkles size={11} color="#3b82f6" />
          <span style={{ fontSize: '10px', color: '#94a3b8', fontWeight: '500', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
            ALI CONSULTORA V1.0 • PADRÃO ANVISA/MAPA
          </span>
        </div>
      </div>

      <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
    </div>
  );
};