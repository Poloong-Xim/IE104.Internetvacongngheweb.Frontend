import React from 'react';
import { APP_ASSETS } from '../src/data/mockData';

export default function Header({ currentScreen, onNavigate, activeOrderCount = 1, onToggleCollapse }) {
  return (
    <header className="site-header">
      {/* Navigation Menu xuất hiện xuyên suốt các trang */}
      <nav className="nav" aria-label="Menu điều hướng chính">
        <button type="button" onClick={onToggleCollapse} className="side-nav-toggle">
          ☰
        </button>

        <button type="button" onClick={() => onNavigate('home')} className="brand-btn">
          <img alt="CarFix Rescue Logo" className="brand-logo" src="../src/assets/favicon.png" />
          <span className="brand-name">
            MotoFix <span className="live-dot" />
          </span>
        </button>

        {/* <button type="button" onClick={() => onNavigate('home')} className={`nav-btn ${currentScreen === 'home' ? 'nav-btn--active' : ''}`}>
          Tìm cứu hộ
        </button>
        <button type="button" onClick={() => onNavigate('booking')} className={`nav-btn ${currentScreen === 'booking' ? 'nav-btn--active' : ''}`}>
          Đặt dịch vụ
        </button>
        <button type="button" onClick={() => onNavigate('pricing')} className={`nav-btn ${currentScreen === 'pricing' ? 'nav-btn--active' : ''}`}>
          Bảng giá tiêu chuẩn
        </button>
        <button type="button" onClick={() => onNavigate('tracking')} className={`nav-btn ${currentScreen === 'tracking' ? 'nav-btn--active' : ''}`}>
          <span>Đơn của tôi</span>
          {activeOrderCount > 0 && <span className={`live-dot ${currentScreen === 'tracking' ? 'live-dot--white' : ''}`} />}
        </button>
        <button type="button" onClick={() => onNavigate('mechanic')} className={`nav-btn ${currentScreen === 'mechanic' ? 'nav-btn--active' : ''}`}>
          Dành cho Gara / Thợ
        </button> */}

        <aside className="nav" aria-label="Menu điều hướng chính">
          <a className="hotline-btn" href="tel:19006868">
            <span>Cứu hộ khẩn cấp: 1900 - 6868</span>
          </a>

          <button type="button" aria-label="Thông báo" onClick={() => onNavigate('tracking')} className="notif-btn">
            <img src="../src/assets/notification_bell.png" style={{ width: 25, height: 25 }} />
            {activeOrderCount > 0 && <span className="notif-badge" />}
          </button>

          <div onClick={() => onNavigate(currentScreen === 'mechanic' ? 'home' : 'mechanic')} className="profile-switch" title="Nhấn để đổi vai trò Tài xế / Thợ">
            <img alt="Ảnh đại diện tài khoản" className="profile-avatar" src={APP_ASSETS.userAvatar} />
            <div className="profile-meta">
              <span className="profile-name">Username</span>
              <span className="profile-role">{currentScreen === 'mechanic' ? 'Kỹ thuật viên KTV' : 'Tài xế / Thành viên'}</span>
            </div>
          </div>
        </aside>
      </nav>

      {/* Right CTA & Profile */}
    </header>
  );
}
