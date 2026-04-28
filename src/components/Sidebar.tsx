import React from 'react';
import { SIDEBAR_ITEMS } from '../constants';
import { ModuleType } from '../types';

interface SidebarProps {
  activeModule: ModuleType;
  onSelect: (module: ModuleType) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeModule, onSelect }) => {
  return (
   <aside style={{
  width: '210px', background: '#0f172a', color: 'white',
  height: '100vh', flexShrink: 0,
  display: 'flex', flexDirection: 'column', zIndex: 50
}}>

      {/* Logo */}
      <div style={{ padding: '24px 20px', borderBottom: '1px solid #1e293b' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
          <div style={{
            width: '28px', height: '28px', background: '#2563eb', borderRadius: '6px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '11px', fontWeight: '800', color: 'white'
          }}>ALI</div>
          <span style={{ fontSize: '16px', fontWeight: '700', color: 'white' }}>ALI Consultora</span>
        </div>
        <p style={{ fontSize: '10px', color: '#475569', margin: 0, textTransform: 'uppercase', letterSpacing: '1px' }}>
          IA PARA ALIMENTOS
        </p>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: '12px 8px', overflowY: 'auto' }}>
        {SIDEBAR_ITEMS.map((item: any, idx: number) => {
          if ('divider' in item) {
            return <div key={`div-${idx}`} style={{ height: '1px', background: '#1e293b', margin: '8px 0' }} />;
          }

          const isActive = activeModule === item.id;

          return (
            <button key={item.id} onClick={() => onSelect(item.id as ModuleType)}
              style={{
                width: '100%', display: 'flex', alignItems: 'center', gap: '10px',
                padding: '9px 12px', borderRadius: '8px', border: 'none',
                background: isActive ? '#2563eb' : 'transparent',
                color: isActive ? 'white' : '#94a3b8',
                fontSize: '13px', fontWeight: '500', cursor: 'pointer',
                marginBottom: '2px', textAlign: 'left',
                transition: 'all 0.15s'
              }}
              onMouseEnter={e => { if (!isActive) (e.currentTarget.style.background = '#1e293b'); (e.currentTarget.style.color = 'white'); }}
              onMouseLeave={e => { if (!isActive) (e.currentTarget.style.background = 'transparent'); (e.currentTarget.style.color = '#94a3b8'); }}
            >
              {item.icon}
              {item.label}
            </button>
          );
        })}
      </nav>

      {/* Footer dica */}
      <div style={{ padding: '16px', borderTop: '1px solid #1e293b' }}>
        <div style={{ background: '#0f2a4a', borderRadius: '8px', padding: '12px', border: '1px solid #1e3a5f' }}>
          <p style={{ fontSize: '9px', color: '#3b82f6', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '1px', margin: '0 0 4px 0' }}>
            DICA RÁPIDA
          </p>
          <p style={{ fontSize: '11px', color: '#94a3b8', margin: 0, lineHeight: '1.5' }}>
            Antes de pensar em ISO, certifique-se que suas BPF estão em dia.
          </p>
        </div>
      </div>

    </aside>
  );
};