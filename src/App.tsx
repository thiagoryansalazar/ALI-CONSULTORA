import React, { useState, useCallback, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { ChatBox } from './components/ChatBox';
import { InitialForm } from './components/InitialForm';
import { ReportView } from './components/ReportView';
import { ModuleType, UserProfile, ChatMessage } from './types';
import { gemini } from './services/deep';
import { storage } from './services/storage';
import { reportGenerator } from './services/reportGenerator';
import { ClipboardList, LayoutDashboard, HelpCircle, LogOut } from 'lucide-react';
import { getModuleMessage } from './services/moduleMessages';

interface ReportData {
  produto: string;
  processo: string;
  contexto: string;
  diagnostico: string;
}

const App: React.FC = () => {
  const [showOnboarding, setShowOnboarding] = useState(!storage.isOnboardingDone());
  const [currentModule, setCurrentModule] = useState<ModuleType>(ModuleType.HOME);
  const [profile, setProfile] = useState<UserProfile>(storage.loadProfile() || {});
  const [history, setHistory] = useState<ChatMessage[]>(storage.loadHistory());
  const [isLoading, setIsLoading] = useState(false);
  const [showReport, setShowReport] = useState(false);
  const [report, setReport] = useState<ReportData | null>(null);

  // Salva histórico no storage quando muda
  useEffect(() => {
    if (history.length > 0) storage.saveHistory(history);
  }, [history]);

  // Salva perfil no storage quando muda
  useEffect(() => {
    if (Object.keys(profile).length > 0) storage.saveProfile(profile);
  }, [profile]);

  const handleSendMessage = useCallback(async (text: string) => {
    if (!text.trim()) return;
    setIsLoading(true);

    const userMsg: ChatMessage = { 
      role: 'user', 
      text, 
      timestamp: new Date().toISOString() 
    };
    const updatedHistory = [...history, userMsg];
    setHistory(updatedHistory);

    try {
      const response = await gemini.generateResponse(profile, text, updatedHistory, currentModule);
      setHistory(prev => [...prev, {
        role: 'model',
        text: response || 'Desculpe, não consegui processar sua pergunta.',
        timestamp: new Date().toISOString()
      }]);
    } catch (_err) {
      setHistory(prev => [...prev, {
        role: 'model',
        text: 'Ocorreu um erro. Por favor, tente novamente.',
        timestamp: new Date().toISOString()
      }]);
    } finally {
      setIsLoading(false);
    }
  }, [profile, history, currentModule]);

  const handleOnboardingSubmit = useCallback((submittedProfile: UserProfile) => {
    setProfile(submittedProfile);
    storage.saveProfile(submittedProfile);
    storage.setOnboardingDone();
    setHistory([{
      role: 'model',
      text: `Olá ${submittedProfile.nome || 'Empreendedor(a)'}! Sou a ALI Consultora. Recebi suas informações sobre: "${submittedProfile.produto || 'seu produto'}". Como posso te ajudar com a regulamentação?`,
      timestamp: new Date().toISOString()
    }]);
    setShowOnboarding(false);
  }, []);

 const handleModuleSelect = useCallback((module: ModuleType) => {
  setCurrentModule(module);
  const msg = getModuleMessage(module, profile);
  setHistory(prev => [...prev, {
    role: 'model',
    text: msg,
    timestamp: new Date().toISOString()
  }]);
}, [profile]);

  const handleGenerateReport = useCallback(() => {
    try {
      const reportData = reportGenerator.generateReport(profile, history);
      
      // Converte para o formato que ReportView espera
      setReport({
        produto: reportData.produto,
        processo: reportData.processo,
        contexto: reportData.contexto,
        diagnostico: reportData.diagnostico
      });
      setShowReport(true);
    } catch (_err) {
      console.error('Erro ao gerar relatório:', _err);
      alert('Não foi possível gerar o relatório. Tente novamente.');
    }
  }, [profile, history]);

  const handleReset = useCallback(() => {
    if (confirm('Isso vai apagar todo o histórico e perfil. Confirmar?')) {
      storage.clearAll();
      setProfile({});
      setHistory([]);
      setShowOnboarding(true);
    }
  }, []);

  if (showOnboarding) {
    return (
      <div style={{ minHeight: '100vh', background: '#f1f5f9' }}>
        <InitialForm onSubmit={handleOnboardingSubmit} />
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', height: '100vh', background: '#f8fafc', overflow: 'hidden' }}>
      <Sidebar activeModule={currentModule} onSelect={handleModuleSelect} />

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', height: '100vh', overflow: 'hidden', minWidth: 0 }}>

        {/* Header */}
        <header style={{ height: '56px', background: 'white', borderBottom: '1px solid #e2e8f0', padding: '0 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexShrink: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span style={{ fontSize: '11px', fontWeight: '700', color: '#2563eb', background: '#eff6ff', padding: '3px 8px', borderRadius: '4px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
              MÓDULO ATIVO
            </span>
            <h2 style={{ fontSize: '16px', fontWeight: '700', color: '#0f172a', margin: 0 }}>
              {currentModule}
            </h2>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <button 
              onClick={handleGenerateReport} 
              disabled={isLoading}
              style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '8px', 
                padding: '8px 16px', 
                background: '#0f172a', 
                color: 'white', 
                border: 'none', 
                borderRadius: '8px', 
                fontSize: '13px', 
                fontWeight: '700', 
                cursor: 'pointer', 
                opacity: isLoading ? 0.6 : 1 
              }}
            >
              <ClipboardList size={16} />
              {isLoading ? 'Processando...' : 'Gerar Relatório Final'}
            </button>
            <button 
              style={{ 
                width: '36px', 
                height: '36px', 
                background: '#f1f5f9', 
                border: 'none', 
                borderRadius: '8px', 
                cursor: 'pointer', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center' 
              }}
            >
              <HelpCircle size={18} color="#64748b" />
            </button>
            <button 
              onClick={handleReset} 
              title="Reiniciar sessão"
              style={{ 
                width: '36px', 
                height: '36px', 
                background: '#fef2f2', 
                border: 'none', 
                borderRadius: '8px', 
                cursor: 'pointer', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center' 
              }}
            >
              <LogOut size={16} color="#ef4444" />
            </button>
          </div>
        </header>

        {/* Content Area */}
        <div style={{ flex: 1, display: 'flex', overflow: 'hidden', padding: '24px', gap: '20px' }}>

          {/* Dashboard */}
          <div style={{ width: '280px', flexShrink: 0, display: 'flex', flexDirection: 'column', gap: '16px', overflowY: 'auto' }}>
            <div style={{ background: 'white', borderRadius: '12px', border: '1px solid #e2e8f0', padding: '20px', boxShadow: '0 1px 4px rgba(0,0,0,0.05)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
                <LayoutDashboard size={14} color="#64748b" />
                <span style={{ fontSize: '11px', fontWeight: '700', color: '#64748b', textTransform: 'uppercase', letterSpacing: '1px' }}>
                  DASHBOARD DE RISCOS
                </span>
              </div>
              {[
                { label: 'Perfil do Negócio', status: profile.produto ? 'COMPLETO' : 'INCOMPLETO', color: profile.produto ? '#22c55e' : '#94a3b8' },
                { label: 'Vigilância MAPA', status: profile.origemAnimal ? 'ATENÇÃO' : 'REGULÁVEL', color: profile.origemAnimal ? '#f59e0b' : '#22c55e' },
                { label: 'Cadeia de Frio', status: profile.refrigeracao ? 'CRÍTICO' : 'OK', color: profile.refrigeracao ? '#ef4444' : '#22c55e' },
              ].map(item => (
                <div key={item.label} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 12px', background: '#f8fafc', borderRadius: '8px', border: '1px solid #f1f5f9', marginBottom: '8px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: item.color }} />
                    <span style={{ fontSize: '13px', color: '#475569', fontWeight: '500' }}>{item.label}</span>
                  </div>
                  <span style={{ fontSize: '10px', fontWeight: '700', color: '#94a3b8' }}>{item.status}</span>
                </div>
              ))}
            </div>

            <div style={{ background: 'linear-gradient(135deg, #2563eb, #4f46e5)', borderRadius: '12px', padding: '20px', color: 'white', boxShadow: '0 4px 20px rgba(37,99,235,0.3)' }}>
              <h3 style={{ fontSize: '15px', fontWeight: '700', margin: '0 0 8px 0' }}>Orientações de Base</h3>
              <p style={{ fontSize: '12px', color: '#bfdbfe', margin: '0 0 12px 0', lineHeight: '1.5' }}>
                Toda resposta segue os padrões da <strong>ANVISA</strong> (RDC 216 e RDC 429).
              </p>
              <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {[
                  'Higiene pessoal é o pilar das BPF.',
                  'Rótulos devem seguir a nova tabela nutricional.',
                  'BPF sempre antes de pensar em ISO.'
                ].map(tip => (
                  <li key={tip} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontSize: '12px', color: '#e0e7ff' }}>
                    <div style={{ width: '5px', height: '5px', borderRadius: '50%', background: 'white', marginTop: '5px', flexShrink: 0 }} />
                    {tip}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Chat */}
          <div style={{ flex: 1, minWidth: 0 }}>
            <ChatBox 
              messages={history} 
              onSendMessage={handleSendMessage} 
              isLoading={isLoading} 
            />
          </div>

        </div>
      </div>

      {showReport && report && (
        <ReportView data={report} onClose={() => setShowReport(false)} />
      )}
    </div>
  );
};

export default App;