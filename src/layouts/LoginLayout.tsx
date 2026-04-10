import React from 'react';

interface LoginLayoutProps {
  children: React.ReactNode;
}

export const LoginLayout: React.FC<LoginLayoutProps> = ({ children }) => {
  return (
    <div className="flex flex-col h-screen" style={{ backgroundColor: '#f1f2f4' }}>
      {/* Header */}
      <header
        className="flex items-center justify-center relative px-8"
        style={{
          height: '70px',
          backgroundColor: '#f7f7f7',
          borderBottom: '1px solid #e2e8f0',
        }}
      >
        <div
          className="absolute left-8 flex items-center gap-1.5"
          style={{}}
        >
          <span style={{ fontWeight: 700, color: '#3b5bcc' }}>AKIJ</span>
          <span style={{ fontSize: '12px', fontWeight: 600, color: '#555' }}>RESOURCE</span>
        </div>
        <div style={{ fontWeight: 600, color: '#374151' }}>Akij Resource</div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex justify-center items-center px-4">
        {children}
      </main>

      {/* Footer */}
      <footer
        className="text-white flex justify-between items-center px-8"
        style={{
          height: '55px',
          backgroundColor: '#0b132b',
          fontSize: '13px',
        }}
      >
        <div className="flex items-center gap-1.5">
          <span>Powered by</span>
          <strong style={{ fontWeight: 700 }}>AKIJ RESOURCE</strong>
        </div>
        <div className="flex gap-5 items-center">
          <span>Helpline 📞 +88 01102002505</span>
          <span>✉ support@akij.work</span>
        </div>
      </footer>
    </div>
  );
};
