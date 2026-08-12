import React from 'react';
import { useApp } from '../../context/AppContext';
import { Heart, ShoppingBag, UserPlus, Eye } from 'lucide-react';

export const SellerNotificationsView: React.FC = () => {
  const { notifications, markNotificationRead } = useApp();

  return (
    <div className="container" style={{ padding: '2.5rem 1.25rem 4rem 1.25rem', maxWidth: '720px' }}>
      
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem', marginBottom: '0.2rem' }}>Notificações da Loja</h1>
        <p style={{ color: 'var(--text-secondary)' }}>Fique por dentro das curtidas, vendas e novos seguidores do Brechó Aurora.</p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
        {notifications.map(notif => {
          return (
            <div 
              key={notif.id}
              onClick={() => markNotificationRead(notif.id)}
              style={{
                background: notif.read ? 'var(--bg-card)' : 'var(--brand-emerald-light)',
                border: '1px solid var(--border-color)',
                borderRadius: '16px',
                padding: '1.1rem',
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
            >
              <div 
                style={{
                  width: '42px',
                  height: '42px',
                  borderRadius: '50%',
                  background: notif.type === 'like' ? 'rgba(244,63,94,0.15)' : notif.type === 'sale' ? 'var(--brand-emerald-light)' : 'var(--brand-violet-light)',
                  color: notif.type === 'like' ? 'var(--brand-rose)' : notif.type === 'sale' ? 'var(--brand-emerald)' : 'var(--brand-violet)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}
              >
                {notif.type === 'like' && <Heart size={20} fill="currentColor" />}
                {notif.type === 'sale' && <ShoppingBag size={20} />}
                {notif.type === 'follow' && <UserPlus size={20} />}
                {notif.type === 'views' && <Eye size={20} />}
              </div>

              <div style={{ flex: 1 }}>
                <p style={{ fontSize: '0.92rem', fontWeight: notif.read ? 500 : 700, color: 'var(--text-primary)', marginBottom: '0.2rem' }}>
                  {notif.message}
                </p>
                <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{notif.time}</span>
              </div>

              {!notif.read && (
                <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: 'var(--brand-emerald)' }} />
              )}
            </div>
          );
        })}
      </div>

    </div>
  );
};
