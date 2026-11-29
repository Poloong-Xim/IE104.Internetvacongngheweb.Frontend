import React, { useState } from 'react';
import { APP_ASSETS, NEARBY_GARAGES } from '../src/data/mockData';

export default function TimCuuHo({ onSelectGarage, onNavigate }) {
  const [currentAddress, setCurrentAddress] = useState('234 Nguyễn Trãi, Thanh Xuân, Hà Nội');
  const [vehicleType, setVehicleType] = useState('car');
  const [selectedFault, setSelectedFault] = useState('battery');
  const [estimateDistance, setEstimateDistance] = useState(5);
  const [filterType, setFilterType] = useState('all');
  const [isLocating, setIsLocating] = useState(false);

  const faultCategories = [
    {
      id: 'tire',
      title: 'Thủng / Nổ Lốp',
      desc: 'Vá nấm, thay bánh dự phòng',
      price: 150000,
      icon: 'tire_repair',
      badge: 'Từ 150k',
    },
    {
      id: 'battery',
      title: 'Kích Bình Ắc Quy',
      desc: 'Xe sập nguồn, không đề được',
      price: 200000,
      icon: 'battery_alert',
      badge: 'Từ 200k',
    },
    {
      id: 'engine',
      title: 'Chết Máy / Động Cơ',
      desc: 'Sôi nước két tản nhiệt, báo check',
      price: 250000,
      icon: 'warning',
      badge: 'Từ 250k',
    },
    {
      id: 'fuel',
      title: 'Hết Xăng Khẩn Cấp',
      desc: 'Tiếp 5L xăng A95 tận nơi',
      price: 120000,
      icon: 'local_gas_station',
      badge: 'Từ 120k',
    },
    {
      id: 'tow',
      title: 'Kéo Xe Cứu Hộ',
      desc: 'Xe kẹt số, tai nạn giao thông',
      price: 600000,
      icon: 'rv_hookup',
      badge: 'Từ 600k',
    },
  ];

  const selectedCat = faultCategories.find((c) => c.id === selectedFault) || faultCategories[1];
  const travelFee = estimateDistance <= 3 ? 0 : (estimateDistance - 3) * 10000;
  const simulatedTotal = selectedCat.price + travelFee;

  const handleGetCurrentLocation = () => {
    setIsLocating(true);
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setIsLocating(false);
          setCurrentAddress(`Tọa độ GPS: ${position.coords.latitude.toFixed(4)}, ${position.coords.longitude.toFixed(4)} (Gần Ngã Tư Sở, Hà Nội)`);
        },
        () => {
          setIsLocating(false);
          setCurrentAddress('234 Nguyễn Trãi, Thanh Xuân, Hà Nội (Đã định vị)');
        }
      );
    } else {
      setTimeout(() => {
        setIsLocating(false);
        setCurrentAddress('234 Nguyễn Trãi, Thanh Xuân, Hà Nội (Đã định vị)');
      }, 600);
    }
  };

  const handleStartBookingWithGarage = (garage) => {
    onSelectGarage(garage);
    onNavigate('booking');
  };

  const filteredGarages = NEARBY_GARAGES.filter((g) => {
    if (filterType === 'nearest') return g.distanceKm < 2.0;
    if (filterType === 'topRated') return g.rating >= 4.9;
    return true;
  });

  return (
    <div className="page-wrapper">
      <div className="container page-stack">
        {/* Hero Section */}
        <section className="hero-box">
          <div className="hero-content">
            <div>
              <span className="badge badge--orange">
                ĐIỀU PHỐI CỨU HỘ TOÀN QUỐC
              </span>
            </div>

            <h1 className="hero-title">
              Cứu Hộ &amp; Sửa Xe Lưu Động <span className="text-primary">24/7 Tại Chỗ</span>
            </h1>

            <p className="hero-subtitle">Mạng lưới đội xe phản ứng nhanh và trạm cơ động có mặt trong 15-30 phút. Báo giá tự động, minh bạch, chuẩn niêm yết theo km và dịch vụ đảm bảo chất lượng.</p>

            {/* Vehicle Chips */}

            {/* Location Input Box */}
            <div>
              <div className="search-bar">
                <div className="search-input-wrap">
                  <img src = "../src/assets/address.png" style={{width: 40, height: 40}}/>
                  <input type="text" onChange={(e) => setCurrentAddress(e.target.value)} placeholder="Nhập địa chỉ hoặc vị trí xe gặp sự cố..." className="search-input" />
                </div>
                <div className="search-actions">
                  <button type="button" onClick={() => handleStartBookingWithGarage(NEARBY_GARAGES[0])} className="btn btn--primary" style={{ textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                    <span className="material-symbols-outlined icon-md">↪</span>
                    <span>Tìm cứu hộ ngay</span>
                  </button>
                </div>
              </div>

              {/* Hotspots */}
              <div className="hotspot-row">
                <span className="font-semibold text-navy">Điểm nóng thường trực:</span>
                {['Ngã Tư Sở', 'Cầu Vĩnh Tuy', 'Đại Lộ Thăng Long', 'Hầm Kim Liên', 'Cầu Nhật Tân'].map((spot) => (
                  <button key={spot} type="button" onClick={() => setCurrentAddress(`${spot}, Hà Nội`)} className="hotspot-btn">
                    {spot}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 5 Quick Fault Categories */}
        <section className="flex-col gap-4">
          <div className="section-header">
            <div>
              <h2 className="section-title">Danh Mục Sự Cố Cứu Hộ Phổ Biến</h2>
              <p className="section-subtitle">Chọn đúng tình trạng để hệ thống điều xe chuyên dụng và thiết bị phù hợp nhất</p>
            </div>
            <button type="button" onClick={() => onNavigate('pricing')} className="footer-link-btn text-primary font-bold flex items-center gap-1">
              <span>Xem bảng giá chi tiết</span>
              <span className="">➔</span>
            </button>
          </div>

          <div className="grid-5">
            {faultCategories.map((item) => {
              const isSelected = selectedFault === item.id;
              return (
                <div key={item.id} onClick={() => setSelectedFault(item.id)} className={`fault-card ${isSelected ? 'fault-card--selected' : ''}`}>
                  <div className="flex-col gap-3">
                    <div className="flex items-center justify-between">
                      <div className={`fault-icon-box ${isSelected ? 'fault-icon-box--selected' : ''}`}>
                        <span className="material-symbols-outlined icon-lg">{item.icon}</span>
                      </div>
                      <span className="badge badge--soft" style={{ fontSize: 11, padding: '3px 9px' }}>
                        {item.badge}
                      </span>
                    </div>
                    <div>
                      <h3 style={{ fontSize: 14, fontWeight: 700 }}>{item.title}</h3>
                      <p className="text-muted mt-1" style={{ fontSize: 12, lineHeight: 1.45 }}>
                        {item.desc}
                      </p>
                    </div>
                  </div>
                  <div className="fault-card-footer">
                    <span className="text-primary font-bold" style={{ fontSize: 12.5 }}>
                      {item.price.toLocaleString('vi-VN')} đ
                    </span>
                    <span className="material-symbols-outlined icon-md text-primary">{isSelected ? 'check_circle' : 'add_circle'}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Transparent Pricing Calculator Simulator */}
        <section className="simulator-box">
          <div className="grid-12" style={{ alignItems: 'center' }}>
            <div className="col-span-7 flex-col gap-4">
              <div>
                <span className="badge badge--navy">
                  Công thức tính giá
                </span>
              </div>
              <h2 className="section-title">Ước Tính Chi Phí Trước Khi Gọi Thợ</h2>
              <p className="text-muted" style={{ fontSize: 13.5, lineHeight: 1.65 }}>
                Chi phí bao gồm <strong className="text-navy">[Giá gói lỗi chuẩn niêm yết]</strong> cộng <strong className="text-navy">[Phí km di chuyển]</strong>. Miễn phí 3 km đầu tiên cho tất cả gara đối tác liên kết.
              </p>

              <div className="flex-col gap-2 pt-2">
                <div className="flex justify-between items-center font-bold text-navy" style={{ fontSize: 12.5 }}>
                  <span>Khoảng cách từ trạm gần nhất:</span>
                  <span className="text-primary" style={{ fontSize: 16 }}>
                    {estimateDistance} km
                  </span>
                </div>
                <input type="range" min="1" max="25" value={estimateDistance} onChange={(e) => setEstimateDistance(Number(e.target.value))} className="range-slider" />
                <div className="flex justify-between text-muted" style={{ fontSize: 11 }}>
                  <span>1 km (Gần nhất)</span>
                  <span>Miễn phí 3km đầu</span>
                  <span>25 km (Ngoại thành)</span>
                </div>
              </div>
            </div>

            {/* Ledger Breakdown Card */}
            <div className="col-span-5 card card--padded flex-col gap-3">
              <h3 className="text-muted font-bold" style={{ fontSize: 12, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Bảng phân tích chi phí dự kiến
              </h3>

              <div>
                <div className="ledger-row">
                  <span className="text-muted">{selectedCat.title}</span>
                  <span className="font-bold text-navy">{selectedCat.price.toLocaleString('vi-VN')} đ</span>
                </div>
                <div className="ledger-row">
                  <span className="text-muted">Phí di chuyển ({estimateDistance} km, miễn phí 3km đầu)</span>
                  <span className="font-bold text-navy">{travelFee === 0 ? '0 đ (Miễn phí)' : `${travelFee.toLocaleString('vi-VN')} đ`}</span>
                </div>
                <div className="ledger-row">
                  <span className="text-muted">Phí trực đêm / Giờ cao điểm</span>
                  <span className="font-bold text-success">0 đ (Áp dụng ban ngày)</span>
                </div>
              </div>

              <div className="pt-2 flex items-center justify-between gap-3">
                <div>
                  <span className="text-muted" style={{ fontSize: 11, display: 'block' }}>
                    Tổng ước tính trọn gói
                  </span>
                  <div className="text-primary font-extrabold" style={{ fontSize: 24 }}>
                    {simulatedTotal.toLocaleString('vi-VN')} đ
                  </div>
                </div>
                <button type="button" onClick={() => handleStartBookingWithGarage(NEARBY_GARAGES[0])} className="btn btn--primary" style={{ textTransform: 'uppercase', padding: '11px 16px' }}>
                  Đặt gói này ngay
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Nearby Garages & Radar Map Section */}
        <section className="flex-col gap-5">
          <div className="section-header">
            <div>
              <h2 className="section-title">Các Trạm Cứu Hộ Đang Trực Chiến Quanh Bạn</h2>
              <p className="section-subtitle">Bán kính 5km - Đội xe trang bị đầy đủ kích bình, máy nén khí, xe sàn trượt</p>
            </div>

            <div className="filter-tabs">
              <button type="button" onClick={() => setFilterType('all')} className={`filter-tab ${filterType === 'all' ? 'filter-tab--active' : ''}`}>
                Tất cả (3)
              </button>
              <button type="button" onClick={() => setFilterType('nearest')} className={`filter-tab ${filterType === 'nearest' ? 'filter-tab--active' : ''}`}>
                Khoảng cách gần nhất
              </button>
              <button type="button" onClick={() => setFilterType('topRated')} className={`filter-tab ${filterType === 'topRated' ? 'filter-tab--active' : ''}`}>
                Đánh giá cao
              </button>
            </div>
          </div>

          <div className="grid-12">
            {/* Providers List (Left) */}
            <div className="col-span-7 flex-col gap-4">
              {filteredGarages.map((garage) => (
                <div key={garage.id} className="garage-card">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-3" style={{ flex: 1, minWidth: 240 }}>
                      <img alt={garage.name} className="garage-thumb" src={garage.imageUrl} />
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 style={{ fontSize: 15.5, fontWeight: 700 }}>{garage.name}</h3>
                          {garage.verified && (
                            <span className="material-symbols-outlined icon-sm text-primary" title="Đối tác xác minh chuẩn CarFix">
                              verified
                            </span>
                          )}
                        </div>
                        <p className="text-muted mt-1" style={{ fontSize: 12 }}>
                          {garage.address}
                        </p>
                        <div className="flex flex-wrap items-center gap-2 mt-1" style={{ fontSize: 12 }}>
                          <span className="flex items-center gap-1 text-warning font-bold">
                            <span className="material-symbols-outlined icon-sm">star</span>
                            {garage.rating}
                          </span>
                          <span className="text-muted">({garage.reviewCount} đánh giá)</span>
                          <span className="text-muted">•</span>
                          <span className="text-primary font-bold">{garage.distanceKm} km</span>
                          <span className="text-muted">•</span>
                          <span className="text-success font-semibold">~{garage.estimatedMinutes} phút tới nơi</span>
                        </div>
                      </div>
                    </div>

                    <button type="button" onClick={() => handleStartBookingWithGarage(garage)} className="btn btn--primary" style={{ textTransform: 'uppercase' }}>
                      Xem chi tiết &amp; Đặt thợ
                    </button>
                  </div>

                  <div className="pt-3 border-top-soft flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap gap-2">
                      {garage.features.map((f, idx) => (
                        <span key={idx} className="feature-tag">
                          {f}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center gap-2 text-success font-bold" style={{ fontSize: 12 }}>
                      <span className="live-dot live-dot--success" style={{ width: 8, height: 8 }} />
                      <span>{garage.mechanicsAvailable} thợ đang sẵn sàng</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Live Radar Map HUD (Right) */}
            <div className="col-span-5 card sticky-col" style={{ overflow: 'hidden' }}>
              <div className="map-header">
                <div className="flex items-center gap-2">
                  <span className="live-dot" />
                  <span className="font-bold text-navy" style={{ fontSize: 12, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                    Radar Trực Ban SOS (Bán Kính 5KM)
                  </span>
                </div>
                <span className="text-muted" style={{ fontSize: 11 }}>
                  Tần số: 104.5 MHz
                </span>
              </div>

              <div className="map-canvas">
                <img alt="Radar Map" className="map-img" src={APP_ASSETS.mapRadar} />

                {/* Pin Xe bạn */}
                <div className="map-pin" style={{ top: '38%', left: '45%' }}>
                  <div className="pin-circle anim-bounce" style={{ backgroundColor: 'var(--color-primary)' }}>
                    <span className="material-symbols-outlined icon-sm">Tim cuu ho</span>
                  </div>
                  <span className="pin-label pin-label--top">Xe bạn (234 Nguyễn Trãi)</span>
                </div>

                {/* Pin Gara Thần Tốc */}
                <div className="map-pin" style={{ top: '28%', left: '65%' }}>
                  <div className="pin-circle" style={{ width: 28, height: 28, backgroundColor: 'var(--color-success)' }}>
                    <span className="material-symbols-outlined" style={{ fontSize: 13 }}>
                      local_shipping
                    </span>
                  </div>
                  <span className="pin-label pin-label--bottom">Gara Thần Tốc (1.8km)</span>
                </div>

                {/* Pin Anh Tuấn */}
                <div className="map-pin" style={{ bottom: '20%', left: '30%' }}>
                  <div className="pin-circle" style={{ width: 28, height: 28, backgroundColor: 'var(--color-info)' }}>
                    <span className="material-symbols-outlined" style={{ fontSize: 13 }}>
                      two_wheeler
                    </span>
                  </div>
                  <span className="pin-label pin-label--bottom">Anh Tuấn 24/7 (2.4km)</span>
                </div>
              </div>

              <div className="flex items-center justify-between" style={{ padding: '14px 16px', fontSize: 12 }}>
                <div className="flex items-center gap-2 text-muted">
                  <span className="material-symbols-outlined icon-sm text-primary">shield</span>
                  <span>100% thợ có lý lịch xác minh</span>
                </div>
                <button type="button" onClick={() => onNavigate('booking')} className="footer-link-btn font-bold text-primary">
                  Điều xe ngay &rarr;
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 3 Golden Commitments Banner */}
        <section className="commitments-banner">
          <div className="flex-col gap-5" style={{ maxWidth: 920 }}>
            <div>
              <span className="badge" style={{ backgroundColor: 'var(--color-primary)', color: '#ffffff' }}>
                CHỨNG NHẬN CARFIX SHIELD
              </span>
            </div>
            <h2 style={{ fontSize: 26, fontWeight: 800 }}>3 Cam Kết Vàng Giúp Bạn An Tâm Tuyệt Đối Khi Gặp Sự Cố</h2>
            <div className="grid-3 pt-2">
              <div className="flex-col gap-2">
                <div className="commitment-icon">
                  <span className="material-symbols-outlined icon-lg">speed</span>
                </div>
                <h3 style={{ fontSize: 15.5, fontWeight: 700 }}>15-30 Phút Có Mặt</h3>
                <p style={{ fontSize: 12.5, color: 'rgba(255,255,255,0.82)', lineHeight: 1.6 }}>Hệ thống phân bổ tự động đến thợ cơ động đang ở gần bạn nhất, di chuyển bằng bán tải và xe máy linh hoạt.</p>
              </div>
              <div className="flex-col gap-2">
                <div className="commitment-icon">
                  <span className="material-symbols-outlined icon-lg">receipt_long</span>
                </div>
                <h3 style={{ fontSize: 15.5, fontWeight: 700 }}>Minh Bạch Giá 100%</h3>
                <p style={{ fontSize: 12.5, color: 'rgba(255,255,255,0.82)', lineHeight: 1.6 }}>Bảng giá công khai toàn hệ thống, không tự ý nâng giá trong đêm tối hay ngày lễ tết mưa gió.</p>
              </div>
              <div className="flex-col gap-2">
                <div className="commitment-icon">
                  <span className="material-symbols-outlined icon-lg">verified</span>
                </div>
                <h3 style={{ fontSize: 15.5, fontWeight: 700 }}>Bảo Hành 30 Ngày</h3>
                <p style={{ fontSize: 12.5, color: 'rgba(255,255,255,0.82)', lineHeight: 1.6 }}>Linh kiện ắc quy, vá lốp bảo hành toàn quốc tại bất kỳ gara đối tác thuộc hệ thống CarFix.</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
