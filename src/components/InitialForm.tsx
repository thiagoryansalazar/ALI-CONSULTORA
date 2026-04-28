import React, { useState } from 'react';
import { UserProfile } from '../types';
import { ChevronRight, ChevronLeft, Save } from 'lucide-react';

interface InitialFormProps {
  onSubmit: (profile: UserProfile) => void;
}

export const InitialForm: React.FC<InitialFormProps> = ({ onSubmit }) => {
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState<UserProfile>({
    origemAnimal: false,
    refrigeracao: false
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
    }));
  };

  const steps = [
    {
      title: 'Identificação',
      content: (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <label style={labelStyle}>Como podemos te chamar?</label>
            <input name="nome" value={formData.nome || ''} onChange={handleChange}
              style={inputStyle} placeholder="Ex: Maria dos Bolos" />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <div>
              <label style={labelStyle}>Cidade</label>
              <input name="cidade" value={formData.cidade || ''} onChange={handleChange} style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>Estado</label>
              <input name="estado" value={formData.estado || ''} onChange={handleChange}
                style={inputStyle} maxLength={2} placeholder="UF" />
            </div>
          </div>
        </div>
      )
    },
    {
      title: 'Seu Produto',
      content: (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <label style={labelStyle}>O que você produz ou vende?</label>
            <textarea name="produto" value={formData.produto || ''} onChange={handleChange}
              style={{ ...inputStyle, height: '100px', resize: 'vertical' }}
              placeholder="Ex: Marmitas caseiras congeladas" />
          </div>
          <label style={checkboxContainerStyle}>
            <input type="checkbox" name="origemAnimal" checked={formData.origemAnimal}
              onChange={handleChange} style={{ width: '16px', height: '16px' }} />
            <span style={{ fontSize: '14px', color: '#1e3a5f' }}>
              É um produto de origem animal? (Carne, leite, ovos...)
            </span>
          </label>
        </div>
      )
    },
    {
      title: 'Produção e Venda',
      content: (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <label style={labelStyle}>Onde é produzido?</label>
            <select name="localProducao" value={formData.localProducao || ''} onChange={handleChange} style={inputStyle}>
              <option value="">Selecione...</option>
              <option value="Em casa">Em casa</option>
              <option value="Cozinha comercial">Cozinha comercial</option>
              <option value="Pequena fábrica">Pequena fábrica</option>
            </select>
          </div>
          <div>
            <label style={labelStyle}>Como você vende?</label>
            <select name="ondeVende" value={formData.ondeVende || ''} onChange={handleChange} style={inputStyle}>
              <option value="">Selecione...</option>
              <option value="Presencial">Presencial / Local</option>
              <option value="Delivery">Delivery</option>
              <option value="Internet / Redes Sociais">Internet / Redes Sociais</option>
            </select>
          </div>
          <label style={checkboxContainerStyle}>
            <input type="checkbox" name="refrigeracao" checked={formData.refrigeracao}
              onChange={handleChange} style={{ width: '16px', height: '16px' }} />
            <span style={{ fontSize: '14px', color: '#1e3a5f' }}>Precisa de refrigeração constante?</span>
          </label>
        </div>
      )
    }
  ];

  const current = steps[step];

  return (
    <div style={{ minHeight: '100vh', background: '#f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px' }}>
      <div style={{ width: '100%', maxWidth: '560px', borderRadius: '16px', overflow: 'hidden', boxShadow: '0 20px 60px rgba(0,0,0,0.15)', border: '1px solid #e2e8f0' }}>

        {/* Header escuro */}
        <div style={{ background: '#0f172a', padding: '32px', color: 'white' }}>
          <h2 style={{ fontSize: '24px', fontWeight: '700', margin: '0 0 8px 0' }}>Diagnóstico Inicial</h2>
          <p style={{ fontSize: '14px', color: '#94a3b8', margin: '0 0 24px 0' }}>
            Responda algumas perguntas para uma consultoria personalizada.
          </p>
          <div style={{ display: 'flex', gap: '8px' }}>
            {steps.map((_, i) => (
              <div key={i} style={{
                height: '4px', flex: 1, borderRadius: '4px',
                background: i <= step ? '#3b82f6' : '#334155',
                transition: 'background 0.3s'
              }} />
            ))}
          </div>
        </div>

        {/* Body */}
        <div style={{ background: 'white', padding: '32px' }}>
          <h3 style={{ fontSize: '18px', fontWeight: '700', color: '#0f172a', margin: '0 0 24px 0' }}>
            {current.title}
          </h3>
          {current.content}

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '32px' }}>
            <button onClick={() => setStep(s => s - 1)} disabled={step === 0}
              style={{ ...navBtnStyle, opacity: step === 0 ? 0 : 1, pointerEvents: step === 0 ? 'none' : 'auto' }}>
              <ChevronLeft size={18} /> Anterior
            </button>

            {step < steps.length - 1 ? (
              <button onClick={() => setStep(s => s + 1)} style={primaryBtnStyle}>
                Próximo <ChevronRight size={18} />
              </button>
            ) : (
              <button onClick={() => onSubmit(formData)} style={{ ...primaryBtnStyle, background: '#16a34a' }}>
                Iniciar Consultoria <Save size={18} />
              </button>
            )}
          </div>

          <button onClick={() => onSubmit({})}
            style={{ width: '100%', textAlign: 'center', fontSize: '13px', color: '#94a3b8', background: 'none', border: 'none', cursor: 'pointer', marginTop: '20px', padding: '4px' }}>
            Pular por enquanto e ir direto ao chat
          </button>
        </div>
      </div>
    </div>
  );
};

const labelStyle: React.CSSProperties = {
  display: 'block', fontSize: '13px', fontWeight: '500',
  color: '#374151', marginBottom: '6px'
};

const inputStyle: React.CSSProperties = {
  width: '100%', padding: '10px 12px', border: '1px solid #d1d5db',
  borderRadius: '8px', fontSize: '14px', color: '#111827',
  background: 'white', outline: 'none', boxSizing: 'border-box'
};

const checkboxContainerStyle: React.CSSProperties = {
  display: 'flex', alignItems: 'center', gap: '10px',
  padding: '12px 14px', background: '#eff6ff',
  border: '1px solid #bfdbfe', borderRadius: '8px', cursor: 'pointer'
};

const primaryBtnStyle: React.CSSProperties = {
  display: 'flex', alignItems: 'center', gap: '8px',
  padding: '10px 24px', background: '#2563eb', color: 'white',
  border: 'none', borderRadius: '8px', fontSize: '14px',
  fontWeight: '700', cursor: 'pointer'
};

const navBtnStyle: React.CSSProperties = {
  display: 'flex', alignItems: 'center', gap: '6px',
  padding: '10px 16px', background: 'none', color: '#64748b',
  border: 'none', fontSize: '14px', fontWeight: '500', cursor: 'pointer'
};