import { APP_ASSETS } from '../src/data/mockData';

export default function Nav({ currentScreen, onNavigate, activeOrderCount = 1, isCollapsed = false, onToggleCollapse, isMobileOpen = false, onCloseMobile }) {
  const navItems = [
    {
      id: 'home',
      label: 'Tìm cứu hộ',
    },
    {
      id: 'booking',
      label: 'Đặt dịch vụ',
    },
    {
      id: 'tracking',
      label: 'Đơn của tôi',
      hasLiveDot: activeOrderCount > 0,
    },
    {
      id: 'mechanic',
      label: 'Gara/thợ',
    },
  ];

  const handleItemClick = (screenId) => {
    onNavigate(screenId);
    if (onCloseMobile) {
      onCloseMobile();
    }
  };

  return (
    <>

      <aside className={`side-nav ${isCollapsed ? 'side-nav--collapsed' : ''}`} aria-label="Thanh điều hướng bên trái">
        {/* Top Section: Toggle + Navigation Links */}
          <nav className="side-nav-menu">
            {!isCollapsed &&
              navItems.map((item) => {
                const isActive = currentScreen === item.id;
                return (
                  <button key={item.id} type="button" onClick={() => handleItemClick(item.id)} title={isCollapsed ? item.label : undefined} className={`side-nav-item ${isActive ? 'side-nav-item--active' : ''}`}>
                    <span className="material-symbols-outlined icon-md side-nav-icon">{item.icon}</span>

                    {!isCollapsed && <span className="side-nav-label">{item.label}</span>}

                    {item.hasLiveDot && <span className={`live-dot side-nav-dot ${isActive ? 'live-dot--white' : ''}`} />}
                  </button>
                );
              })}
          </nav>
        
        {/* Bottom Section: Profile */}
        {!isCollapsed && (
          <div className="side-nav-bottom">
            <button type="button" onClick={() => handleItemClick(currentScreen === 'mechanic' ? 'home' : 'mechanic')} className="side-nav-profile" title="Profile - Nhấn để đổi vai trò Tài xế / Gara">
              <div className="side-nav-avatar-wrap">
                <img alt="Ảnh đại diện Profile" className="side-nav-avatar" src={APP_ASSETS.userAvatar} />
                <span className="side-nav-status-dot" />
              </div>

              <div className="side-nav-profile-info">
                <span className="side-nav-profile-name">Nguyễn Văn Tuấn</span>
                <span className="side-nav-profile-role">{currentScreen === 'mechanic' ? 'Kỹ thuật viên KTV' : 'Tài xế / Thành viên'}</span>
              </div>
            </button>
          </div>
        )}
      </aside>
    </>
  );
}
