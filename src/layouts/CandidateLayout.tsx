import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../hooks';
import { logout } from '../store/authSlice';
import { mockAuthService } from '../utils';

interface LayoutProps {
  children: React.ReactNode;
}

const CandidateLayout: React.FC<LayoutProps> = ({ children }) => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.auth.user);

  const handleLogout = () => {
    mockAuthService.clearUser();
    dispatch(logout());
    navigate('/candidate/login');
  };

  return (
    <div className="flex flex-col h-screen" style={{ backgroundColor: '#f3f4f6' }}>
      {/* Header */}
      <header
        className="flex items-center justify-between"
        style={{
          height: '70px',
          backgroundColor: '#f7f7f7',
          borderBottom: '1px solid #e5e7eb',
          paddingLeft: '30px',
          paddingRight: '30px',
        }}
      >
        {/* Logo Left */}
        <div
          className="flex items-center gap-1.5"
          style={{
            fontWeight: 600,
          }}
        >
          <span style={{ color: '#3b5bcc' }}>AKIJ</span>
          <span style={{ color: '#374151' }}>RESOURCE</span>
        </div>

        {/* Center Title */}
        <div
          style={{
            fontWeight: 500,
            color: '#374151',
          }}
        >
          Dashboard
        </div>

        {/* User Right */}
        <div
          className="flex items-center gap-2.5"
          style={{
            fontSize: '13px',
            color: '#374151',
          }}
        >
          <div
            style={{
              width: '35px',
              height: '35px',
              borderRadius: '50%',
              backgroundColor: '#ddd',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '14px',
              fontWeight: 600,
              color: '#fff',
            }}
          >
            {user?.name.charAt(0).toUpperCase()}
          </div>
          <div>
            <div style={{ fontWeight: 500 }}>{user?.name}</div>
            <small style={{ fontSize: '11px', color: '#6b7280' }}>
              Ref ID: {user?.id?.substring(0, 8) || 'N/A'}
            </small>
          </div>
          <button
            onClick={handleLogout}
            style={{
              marginLeft: '15px',
              padding: '6px 12px',
              fontSize: '12px',
              color: '#6d28d9',
              background: 'none',
              border: '1px solid #6d28d9',
              borderRadius: '6px',
              cursor: 'pointer',
              fontWeight: 500,
            }}
          >
            Logout
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col" style={{ backgroundColor: '#f3f4f6' }}>
        {children}
      </main>

      {/* Footer */}
      <footer
        style={{
          backgroundColor: '#0b132b',
          color: '#fff',
          padding: '12px 30px',
          display: 'flex',
          justifyContent: 'space-between',
          fontSize: '13px',
          fontFamily: 'Inter, sans-serif',
        }}
      >
        <div>Powered by AKIJ RESOURCE</div>
        <div>Helpline: +88 01102002505 | support@akij.work</div>
      </footer>
    </div>
  );
};

export default CandidateLayout;
