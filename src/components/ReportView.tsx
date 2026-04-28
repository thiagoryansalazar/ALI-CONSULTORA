import React, { useRef } from 'react';
import { Download, X, Copy, Check } from 'lucide-react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

interface ReportViewProps {
  data: {
    produto: string;
    processo: string;
    contexto: string;
    diagnostico: string;
  };
  onClose: () => void;
}

export const ReportView: React.FC<ReportViewProps> = ({ data, onClose }) => {
  const reportRef = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = React.useState(false);
  const [downloading, setDownloading] = React.useState(false);

  const handleDownloadPDF = async () => {
    if (!reportRef.current) return;
    setDownloading(true);

    const canvas = await html2canvas(reportRef.current, {
      scale: 2,
      useCORS: true,
      backgroundColor: '#ffffff',
      logging: false
    });

    const imgData = canvas.toDataURL('image/png');
    const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
    const pageW = doc.internal.pageSize.getWidth();
    const pageH = doc.internal.pageSize.getHeight();
    const imgH = (canvas.height * pageW) / canvas.width;

    let heightLeft = imgH;
    let position = 0;

    doc.addImage(imgData, 'PNG', 0, position, pageW, imgH);
    heightLeft -= pageH;

    while (heightLeft > 0) {
      position -= pageH;
      doc.addPage();
      doc.addImage(imgData, 'PNG', 0, position, pageW, imgH);
      heightLeft -= pageH;
    }

    doc.save(`ALI_Relatorio_${data.produto?.replace(/\s+/g, '_') || 'Consultoria'}.pdf`);
    setDownloading(false);
  };

  const handleCopy = () => {
    const text = `RELATÓRIO CONSULTIVO — ALI Consultora\n\nPRODUTO: ${data.produto}\nPROCESSO: ${data.processo}\nCONTEXTO: ${data.contexto}\n\nDIAGNÓSTICO:\n${data.diagnostico}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const renderDiagnostico = (content: string) => {
    return content.split('\n').map((line, i) => {
      const text = line.trim();
      if (!text) return <div key={i} style={{ height: '6px' }} />;

      if (text.includes('🛑')) return (
        <div key={i} style={{ padding: '10px 14px', background: '#fef2f2', borderLeft: '4px solid #ef4444', borderRadius: '0 6px 6px 0', marginBottom: '8px', fontSize: '13px', color: '#991b1b', fontWeight: '600' }}>
          {text}
        </div>
      );
      if (text.includes('⚠️')) return (
        <div key={i} style={{ padding: '10px 14px', background: '#fffbeb', borderLeft: '4px solid #f59e0b', borderRadius: '0 6px 6px 0', marginBottom: '8px', fontSize: '13px', color: '#92400e' }}>
          {text}
        </div>
      );
      if (text.includes('✅')) return (
        <div key={i} style={{ padding: '10px 14px', background: '#f0fdf4', borderLeft: '4px solid #22c55e', borderRadius: '0 6px 6px 0', marginBottom: '8px', fontSize: '13px', color: '#14532d' }}>
          {text}
        </div>
      );
      if (text.startsWith('###') || text.startsWith('##')) return (
        <h4 key={i} style={{ fontSize: '13px', fontWeight: '700', color: '#0f172a', textTransform: 'uppercase', letterSpacing: '0.5px', margin: '20px 0 8px 0', paddingBottom: '6px', borderBottom: '1px solid #e2e8f0' }}>
          {text.replace(/^#+\s*/, '')}
        </h4>
      );
      if (text.startsWith('-') || text.startsWith('*')) return (
        <div key={i} style={{ display: 'flex', gap: '8px', marginBottom: '6px', fontSize: '13px', color: '#475569' }}>
          <span style={{ color: '#2563eb', fontWeight: 'bold', flexShrink: 0 }}>•</span>
          <span>{text.replace(/^[-*]\s*/, '')}</span>
        </div>
      );
      if (text.match(/^\d+\./)) return (
        <div key={i} style={{ marginBottom: '8px', fontSize: '13px', color: '#1e293b', fontWeight: '600' }}>
          {text}
        </div>
      );
      return (
        <p key={i} style={{ fontSize: '13px', color: '#334155', lineHeight: '1.6', marginBottom: '6px' }}>{text}</p>
      );
    });
  };

  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px', background: 'rgba(15,23,42,0.85)', backdropFilter: 'blur(4px)' }}>
      <div style={{ background: 'white', width: '100%', maxWidth: '760px', maxHeight: '90vh', borderRadius: '16px', boxShadow: '0 25px 60px rgba(0,0,0,0.4)', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>

        {/* Header modal — fora do ref */}
        <div style={{ background: '#0f172a', padding: '16px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexShrink: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{ width: '28px', height: '28px', background: '#2563eb', borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '10px', fontWeight: '800', color: 'white' }}>ALI</div>
            <div>
              <h2 style={{ fontSize: '14px', fontWeight: '700', color: 'white', margin: 0 }}>Relatório Consultivo</h2>
              <p style={{ fontSize: '9px', color: '#64748b', margin: 0, textTransform: 'uppercase', letterSpacing: '1px' }}>PADRÃO ANVISA/MAPA</p>
            </div>
          </div>
          <button onClick={onClose} style={{ width: '32px', height: '32px', background: '#1e293b', border: 'none', borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <X size={16} color="#94a3b8" />
          </button>
        </div>

        {/* Área scrollável */}
        <div style={{ flex: 1, overflowY: 'auto' }}>

          {/* Área capturada pelo html2canvas */}
          <div ref={reportRef} style={{ background: 'white' }}>

            {/* Header do PDF */}
            <div style={{ background: 'linear-gradient(135deg, #0f172a 0%, #1e3a5f 100%)', padding: '28px 24px', position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', top: '-20px', right: '-20px', width: '120px', height: '120px', borderRadius: '50%', background: 'rgba(37,99,235,0.2)' }} />
              <div style={{ position: 'absolute', bottom: '-30px', right: '80px', width: '80px', height: '80px', borderRadius: '50%', background: 'rgba(37,99,235,0.1)' }} />
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'relative' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
                    <div style={{ width: '32px', height: '32px', background: '#2563eb', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '10px', fontWeight: '800', color: 'white' }}>ALI</div>
                    <span style={{ fontSize: '18px', fontWeight: '800', color: 'white' }}>Consultora</span>
                  </div>
                  <p style={{ fontSize: '10px', color: '#94a3b8', margin: 0, textTransform: 'uppercase', letterSpacing: '2px' }}>Relatório Consultivo · ANVISA/MAPA</p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: '9px', color: '#64748b', marginBottom: '4px' }}>Gerado em</div>
                  <div style={{ fontSize: '12px', color: '#cbd5e1', fontWeight: '600' }}>
                    {new Date().toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' })}
                  </div>
                </div>
              </div>
            </div>

            {/* Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', background: '#1e293b' }}>
              {[
                { label: 'PRODUTO', value: data.produto, color: '#3b82f6' },
                { label: 'PROCESSO', value: data.processo, color: '#8b5cf6' },
                { label: 'CONTEXTO', value: data.contexto, color: '#06b6d4' },
              ].map((item, i) => (
                <div key={item.label} style={{ padding: '14px 20px', borderRight: i < 2 ? '1px solid #334155' : 'none' }}>
                  <div style={{ fontSize: '9px', fontWeight: '700', color: item.color, textTransform: 'uppercase', letterSpacing: '1.5px', marginBottom: '5px' }}>{item.label}</div>
                  <div style={{ fontSize: '12px', fontWeight: '600', color: '#f1f5f9' }}>{item.value || 'Não informado'}</div>
                </div>
              ))}
            </div>

            {/* Título diagnóstico */}
            <div style={{ padding: '20px 24px 12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{ width: '4px', height: '18px', background: '#2563eb', borderRadius: '4px' }} />
                <h3 style={{ fontSize: '13px', fontWeight: '800', color: '#0f172a', textTransform: 'uppercase', letterSpacing: '1px', margin: 0 }}>
                  Diagnóstico Consultivo
                </h3>
              </div>
            </div>

            {/* Conteúdo */}
            <div style={{ padding: '0 24px 20px' }}>
              {renderDiagnostico(data.diagnostico)}
            </div>

            {/* Disclaimer */}
            <div style={{ margin: '0 24px 24px', padding: '12px 16px', background: '#f8fafc', borderRadius: '8px', border: '1px solid #e2e8f0', display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
              <span style={{ fontSize: '14px', flexShrink: 0 }}>⚠️</span>
              <p style={{ fontSize: '10px', color: '#64748b', margin: 0, lineHeight: '1.5' }}>
                Este relatório foi gerado por IA consultiva e <strong style={{ color: '#475569' }}>NÃO substitui</strong> laudos oficiais, análises laboratoriais ou consultorias presenciais.
              </p>
            </div>
          </div>
        </div>

        {/* Botões — fora do ref */}
        <div style={{ padding: '14px 24px', borderTop: '1px solid #e2e8f0', background: 'white', display: 'flex', justifyContent: 'center', gap: '10px', flexShrink: 0 }}>
          <button onClick={handleDownloadPDF} disabled={downloading}
            style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 20px', background: '#2563eb', color: 'white', border: 'none', borderRadius: '8px', fontSize: '13px', fontWeight: '700', cursor: 'pointer', opacity: downloading ? 0.7 : 1 }}>
            <Download size={15} />
            {downloading ? 'Gerando...' : 'Baixar PDF'}
          </button>
          <button onClick={handleCopy}
            style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 20px', background: copied ? '#f0fdf4' : '#f1f5f9', color: copied ? '#16a34a' : '#475569', border: 'none', borderRadius: '8px', fontSize: '13px', fontWeight: '700', cursor: 'pointer' }}>
            {copied ? <Check size={15} /> : <Copy size={15} />}
            {copied ? 'Copiado!' : 'Copiar texto'}
          </button>
          <button onClick={onClose}
            style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 20px', background: '#f1f5f9', color: '#475569', border: 'none', borderRadius: '8px', fontSize: '13px', fontWeight: '700', cursor: 'pointer' }}>
            Fechar
          </button>
        </div>
      </div>
    </div>
  );
};