import React, { useState, useEffect } from 'react';
import { APP_ASSETS } from '../src/data/mockData';

export default function GaraTho({ onNavigate }) {
  const [isOnline, setIsOnline] = useState(true);
  const [dispatchRadius, setDispatchRadius] = useState(8);
  const [countdown, setCountdown] = useState(28);
  const [hasEmergencyJob, setHasEmergencyJob] = useState(true);
  const [acceptedEmergency, setAcceptedEmergency] = useState(false);
  const [activeJobCompleted, setActiveJobCompleted] = useState(false);
  const [showWithdrawModal, setShowWithdrawModal] = useState(false);
  const [withdrawSuccess, setWithdrawSuccess] = useState(false);
  const [walletBalance, setWalletBalance] = useState(14820000);

  useEffect(() => {
    if (!hasEmergencyJob || acceptedEmergency) return;
    const interval = setInterval(() => {
      setCountdown((prev) => (prev <= 1 ? 30 : prev - 1));
    }, 1000);
    return () => clearInterval(interval);
  }, [hasEmergencyJob, acceptedEmergency]);

  const handleAcceptJob = () => {
    setAcceptedEmergency(true);
  };

  const handleRejectJob = () => {
    setHasEmergencyJob(false);
  };

  const handleCompleteActiveJob = () => {
    setActiveJobCompleted(true);
    setWalletBalance((prev) => prev + 350000);
  };

  const handleConfirmWithdraw = () => {
    setWithdrawSuccess(true);
    setTimeout(() => {
      setWalletBalance(820000);
      setShowWithdrawModal(false);
      setWithdrawSuccess(false);
    }, 1200);
  };

  return (
    <div className="page-wrapper">
      <div className="container page-stack">
        {/* Partner Garage Header Banner */}
        <div className="card card--lg card--padded flex flex-wrap items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div style={{ position: 'relative' }}>
              <img alt="Mechanic Partner" className="garage-thumb" style={{ border: '2px solid rgba(242,107,29,0.35)' }} src={APP_ASSETS.mechanicPartner} />
              <span
                style={{
                  position: 'absolute',
                  bottom: -3,
                  right: -3,
                  width: 15,
                  height: 15,
                  borderRadius: '50%',
                  border: '2px solid #ffffff',
                  backgroundColor: isOnline ? 'var(--color-success)' : '#94a3b8',
                }}
              />
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 style={{ fontSize: 20, fontWeight: 700 }}>Gara Ô Tô Thần Tốc (Trực Ban Cơ Động)</h1>
                <span className="badge badge--soft" style={{ fontSize: 11 }}>
                  KTV: Nguyễn Văn Tuấn (PRO-8821)
                </span>
              </div>
              <p className="text-muted mt-1" style={{ fontSize: 12 }}>
                Trụ sở: 88 Khuất Duy Tiến, Thanh Xuân, Hà Nội • Đội cứu hộ: 4 xe bán tải &amp; mô tô
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <div
              className="flex items-center gap-3"
              style={{
                backgroundColor: 'var(--color-surface-soft)',
                padding: '8px 14px',
                borderRadius: 14,
                border: '1px solid var(--color-border)',
              }}
            >
              <div>
                <span className="text-muted" style={{ fontSize: 10.5, display: 'block' }}>
                  Bán kính quét đơn:
                </span>
                <span className="font-bold text-navy" style={{ fontSize: 12.5 }}>
                  {dispatchRadius} km
                </span>
              </div>
              <input type="range" min="3" max="20" value={dispatchRadius} onChange={(e) => setDispatchRadius(Number(e.target.value))} className="range-slider" style={{ width: 96 }} />
            </div>

            <button type="button" onClick={() => setIsOnline(!isOnline)} className={`btn ${isOnline ? 'btn--success' : 'btn--outline'}`} style={{ padding: '11px 18px', borderRadius: 14 }}>
              <span
                style={{
                  width: 9,
                  height: 9,
                  borderRadius: '50%',
                  backgroundColor: isOnline ? '#ffffff' : '#64748b',
                }}
                className={isOnline ? 'anim-pulse' : ''}
              />
              <span>{isOnline ? 'ĐANG BẬT TRỰC BAN (ONLINE)' : 'TẠM NGHỈ (OFFLINE)'}</span>
            </button>
          </div>
        </div>

        {/* 4 KPI Stat Cards */}
        <div className="grid-4">
          <div className="card card--padded flex-col gap-1">
            <div className="flex items-center justify-between text-muted">
              <span style={{ fontSize: 12 }}>Đã hoàn thành hôm nay</span>
              <span className="material-symbols-outlined icon-md text-success">task_alt</span>
            </div>
            <div className="font-bold text-navy" style={{ fontSize: 24 }}>
              {activeJobCompleted ? 9 : 8} ca
            </div>
            <span className="text-success font-semibold" style={{ fontSize: 11 }}>
              +2 ca so với ngày hôm qua
            </span>
          </div>

          <div className="card card--padded flex-col gap-1">
            <div className="flex items-center justify-between text-muted">
              <span style={{ fontSize: 12 }}>Doanh thu tạm tính</span>
              <span className="material-symbols-outlined icon-md text-primary">monetization_on</span>
            </div>
            <div className="font-bold text-primary" style={{ fontSize: 24 }}>
              {(activeJobCompleted ? 4000000 : 3650000).toLocaleString('vi-VN')} đ
            </div>
            <span className="text-muted" style={{ fontSize: 11 }}>
              Đã khấu trừ chiết khấu hệ thống 10%
            </span>
          </div>

          <div className="card card--padded flex-col gap-1">
            <div className="flex items-center justify-between text-muted">
              <span style={{ fontSize: 12 }}>Tỷ lệ nhận nhanh</span>
              <span className="material-symbols-outlined icon-md" style={{ color: 'var(--color-info)' }}>
                bolt
              </span>
            </div>
            <div className="font-bold text-navy" style={{ fontSize: 24 }}>
              98.4%
            </div>
            <span className="text-muted" style={{ fontSize: 11 }}>
              Thời gian phản ứng TB: 18 giây
            </span>
          </div>

          <div className="card card--padded flex-col gap-1">
            <div className="flex items-center justify-between text-muted">
              <span style={{ fontSize: 12 }}>Đánh giá dịch vụ</span>
              <span className="material-symbols-outlined icon-md text-warning">star</span>
            </div>
            <div className="font-bold text-warning" style={{ fontSize: 24 }}>
              4.95 ★
            </div>
            <span className="text-muted" style={{ fontSize: 11 }}>
              Từ 340 lượt đánh giá khách hàng
            </span>
          </div>
        </div>

        {/* SOS Incoming Emergency Job Alert Banner */}
        {hasEmergencyJob && !acceptedEmergency && (
          <div className="sos-banner">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="live-dot" style={{ width: 12, height: 12 }} />
                <span className="badge badge--orange" style={{ textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  CỨU HỘ KHẨN CẤP PHÁT TÍN HIỆU (CÁCH 1.8 KM)
                </span>
              </div>
              <div className="flex items-center gap-2 font-bold text-primary" style={{ fontSize: 12.5 }}>
                <span className="material-symbols-outlined icon-md">timer</span>
                <span>
                  Tự động chuyển thợ khác sau: <strong>{countdown}s</strong>
                </span>
              </div>
            </div>

            <div className="grid-12">
              <div className="col-span-8 flex-col gap-4">
                <div>
                  <h2 style={{ fontSize: 20, fontWeight: 700 }}>Kia Seltos 2021 Premium (1.4L Turbo) • 30F - 928.14</h2>
                  <p className="text-muted flex items-center gap-1 mt-1" style={{ fontSize: 12.5 }}>
                    <span className="material-symbols-outlined icon-sm text-primary">location_on</span>
                    <span>
                      <strong>188 Nguyễn Tuân, Nhân Chính, Thanh Xuân, Hà Nội</strong> (Cách xưởng 1.8 km)
                    </span>
                  </p>
                </div>

                <div className="card" style={{ padding: 16, fontSize: 12.5 }}>
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-2">
                    <span className="text-muted">
                      Khách hàng: <strong>Trần Hoàng Nam</strong>
                    </span>
                    <span className="text-muted">
                      SĐT: <strong>0982 *** 456 (Đã xác minh)</strong>
                    </span>
                  </div>
                  <div className="text-navy pb-2">
                    <strong>Sự cố:</strong> Bình ắc quy yếu, đề không nổ tại hầm chung cư B6A (cần mang trạm kích bình xách tay hoặc bình thay thế GS 55Ah).
                  </div>
                  <div className="flex items-center justify-between pt-2 border-top-soft">
                    <span className="font-bold text-primary">Gói niêm yết: 200.000 đ</span>
                    <span className="text-success font-semibold">Thu tiền mặt trực tiếp</span>
                  </div>
                </div>

                <div className="flex-col gap-2">
                  <span className="font-bold text-navy" style={{ fontSize: 12 }}>
                    Ảnh hiện trường do khách hàng chụp:
                  </span>
                  <div className="flex items-center gap-3">
                    <div className="photo-thumb-wrap" style={{ width: 112, height: 80 }}>
                      <img alt="Đèn táp-lô" src={APP_ASSETS.jobTaplo} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      <span
                        style={{
                          position: 'absolute',
                          bottom: 4,
                          left: 4,
                          backgroundColor: 'rgba(0,0,0,0.72)',
                          color: '#ffffff',
                          fontSize: 10,
                          padding: '1px 5px',
                          borderRadius: 4,
                        }}
                      >
                        Đèn táp-lô
                      </span>
                    </div>
                    <div className="photo-thumb-wrap" style={{ width: 112, height: 80 }}>
                      <img alt="Cọc bình" src={APP_ASSETS.jobBattery} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      <span
                        style={{
                          position: 'absolute',
                          bottom: 4,
                          left: 4,
                          backgroundColor: 'rgba(0,0,0,0.72)',
                          color: '#ffffff',
                          fontSize: 10,
                          padding: '1px 5px',
                          borderRadius: 4,
                        }}
                      >
                        Cọc bình
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="col-span-4 flex-col justify-center gap-3">
                <button type="button" onClick={handleAcceptJob} className="btn btn--primary btn--lg btn--full">
                  <span className="material-symbols-outlined icon-md">check_circle</span>
                  <span>TIẾP NHẬN CỨU HỘ NGAY</span>
                </button>
                <button type="button" onClick={handleRejectJob} className="btn btn--outline btn--full" style={{ padding: '12px 16px', textTransform: 'uppercase' }}>
                  Bỏ qua cuốc này
                </button>
                <span className="text-center text-muted" style={{ fontSize: 11 }}>
                  Nhận đơn sẽ điều hướng GPS đến xe khách hàng ngay lập tức
                </span>
              </div>
            </div>
          </div>
        )}

        {acceptedEmergency && (
          <div
            className="card card--padded flex flex-wrap items-center justify-between gap-4 anim-fade-in"
            style={{
              backgroundColor: 'var(--color-success-bg)',
              borderColor: 'var(--color-success-border)',
            }}
          >
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined icon-xl text-success">check_circle</span>
              <div>
                <h3 style={{ fontSize: 16, fontWeight: 700, color: '#064e3b' }}>Đã tiếp nhận cuốc cứu hộ #CF-1889!</h3>
                <p style={{ fontSize: 12.5, color: '#047857', marginTop: 2 }}>Đang mở điều hướng tới 188 Nguyễn Tuân (Kia Seltos 30F-928.14). Hệ thống đã gửi tọa độ GPS &amp; SĐT khách hàng cho bạn.</p>
              </div>
            </div>
            <button type="button" onClick={() => onNavigate('tracking')} className="btn btn--success">
              Xem lộ trình di chuyển
            </button>
          </div>
        )}

        {/* Main 2-Column */}
        <div className="grid-12">
          {/* Left 8 Cols */}
          <div className="col-span-8 flex-col gap-6">
            <div className="card card--padded flex-col gap-4">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="live-dot" style={{ backgroundColor: 'var(--color-info)' }} />
                  <h2 style={{ fontSize: 16, fontWeight: 700 }}>Đơn Cứu Hộ Đang Xử Lý Tại Hiện Trường</h2>
                </div>
                <span className="badge badge--info" style={{ fontSize: 11.5 }}>
                  {activeJobCompleted ? 'Đã hoàn tất' : 'Đang xử lý'}
                </span>
              </div>

              {!activeJobCompleted ? (
                <div
                  className="flex-col gap-3"
                  style={{
                    padding: 16,
                    borderRadius: 12,
                    backgroundColor: 'rgba(235, 242, 250, 0.55)',
                    border: '1px solid var(--color-border)',
                  }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h3 style={{ fontSize: 14, fontWeight: 700 }}>Toyota Camry 2.5Q • 30E - 441.92</h3>
                      <p className="text-muted mt-1" style={{ fontSize: 12 }}>
                        Vị trí: Chân cầu vượt Ngã Tư Sở, Đống Đa, Hà Nội
                      </p>
                    </div>
                    <span className="font-bold text-primary" style={{ fontSize: 16 }}>
                      350.000 đ
                    </span>
                  </div>

                  <p className="text-muted" style={{ fontSize: 12, lineHeight: 1.6 }}>
                    Sự cố: Thay bánh lốp phụ và cân lực siết ốc 5 tắc-kê. KTV đã đến nơi lúc 08:15.
                  </p>

                  <div className="pt-3 border-top-soft flex flex-wrap items-center justify-between gap-2">
                    <span className="text-muted" style={{ fontSize: 11.5 }}>
                      Khách hàng: Anh Vũ Đình Hải (0903 *** 122)
                    </span>
                    <button type="button" onClick={handleCompleteActiveJob} className="btn btn--success">
                      Báo Đã Xong &amp; Nghiệm Thu
                    </button>
                  </div>
                </div>
              ) : (
                <div
                  style={{
                    padding: 16,
                    borderRadius: 12,
                    backgroundColor: 'var(--color-success-bg)',
                    color: '#065f46',
                    fontSize: 12.5,
                  }}
                >
                  Đơn Toyota Camry 30E-441.92 đã hoàn tất nghiệm thu và cộng <strong>+350.000 đ</strong> vào ví gara.
                </div>
              )}
            </div>

            {/* Recent Completed Jobs Table */}
            <div className="card card--padded flex-col gap-4">
              <h2 style={{ fontSize: 16, fontWeight: 700 }}>Lịch Sử Cứu Hộ Gần Đây</h2>
              <div className="data-table-wrap">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Mã đơn</th>
                      <th>Khách &amp; Xe</th>
                      <th>Sự cố</th>
                      <th>Chi phí</th>
                      <th>Đánh giá</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="font-bold text-primary">#CF-8841</td>
                      <td>Honda CR-V (30A-992.12)</td>
                      <td>Kích bình ắc quy</td>
                      <td className="font-bold">200.000 đ</td>
                      <td className="text-warning font-bold">5.0 ★</td>
                    </tr>
                    <tr>
                      <td className="font-bold text-primary">#CF-8835</td>
                      <td>Hyundai SantaFe (30G-115.42)</td>
                      <td>Vá lốp nấm lưu động</td>
                      <td className="font-bold">150.000 đ</td>
                      <td className="text-warning font-bold">5.0 ★</td>
                    </tr>
                    <tr>
                      <td className="font-bold text-primary">#CF-8820</td>
                      <td>Ford Ranger (29C-554.89)</td>
                      <td>Cứu hộ chết máy két nước</td>
                      <td className="font-bold">450.000 đ</td>
                      <td className="text-warning font-bold">4.9 ★</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Right 4 Cols */}
          <div className="col-span-4 flex-col gap-6">
            <div className="wallet-card">
              <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.75)', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 700 }}>Ví Doanh Thu Gara</span>
              <div style={{ fontSize: 28, fontWeight: 800, color: 'var(--color-primary-soft)' }}>
                {walletBalance.toLocaleString('vi-VN')} <span style={{ fontSize: 14, fontWeight: 400, color: 'rgba(255,255,255,0.7)' }}>VNĐ</span>
              </div>
              <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.75)' }}>Tài khoản thụ hưởng: MB Bank - Nguyễn Văn Tuấn (STK: 0888686888)</p>
              <button type="button" onClick={() => setShowWithdrawModal(true)} className="btn btn--primary btn--full" style={{ padding: '12px 16px', textTransform: 'uppercase' }}>
                Rút Tiền Về Ngân Hàng
              </button>
            </div>

            <div className="card card--padded flex-col gap-3">
              <div className="flex items-center justify-between pb-2 border-bottom-soft">
                <h3 style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase' }}>Bảng Dịch Vụ Gara Niêm Yết</h3>
                <span className="badge badge--success" style={{ fontSize: 10, padding: '2px 8px', borderRadius: 4 }}>
                  Đã duyệt CarFix
                </span>
              </div>

              <div>
                <div className="ledger-row">
                  <span>Kích bình ắc quy 12V/24V</span>
                  <span className="font-bold text-navy">200.000 đ</span>
                </div>
                <div className="ledger-row">
                  <span>Vá lốp nấm lưu động</span>
                  <span className="font-bold text-navy">150.000 đ</span>
                </div>
                <div className="ledger-row">
                  <span>Quét mã chẩn đoán OBD-II</span>
                  <span className="font-bold text-navy">50.000 đ</span>
                </div>
                <div className="ledger-row" style={{ borderBottom: 'none' }}>
                  <span>Cẩu kéo xe sàn trượt</span>
                  <span className="font-bold text-navy">600.000 đ</span>
                </div>
              </div>

              <button type="button" onClick={() => onNavigate('pricing')} className="btn btn--soft btn--full">
                Xem quy chuẩn niêm yết toàn quốc
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Payout Withdrawal Modal */}
      {showWithdrawModal && (
        <div className="modal-backdrop">
          <div className="modal-box modal-box--sm flex-col gap-4">
            <h2 style={{ fontSize: 16, fontWeight: 700 }}>Rút Doanh Thu Về Ngân Hàng</h2>
            <div
              className="flex-col gap-2"
              style={{
                backgroundColor: 'var(--color-surface-soft)',
                padding: 14,
                borderRadius: 12,
                fontSize: 12.5,
              }}
            >
              <div className="flex justify-between">
                <span className="text-muted">Số tiền rút:</span>
                <span className="font-bold text-primary">14.000.000 VNĐ</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted">Ngân hàng:</span>
                <span className="font-bold text-navy">MB Bank</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted">Chủ tài khoản:</span>
                <span className="font-bold text-navy">NGUYEN VAN TUAN</span>
              </div>
            </div>

            {withdrawSuccess ? (
              <div
                className="text-center font-semibold"
                style={{
                  padding: 12,
                  backgroundColor: 'var(--color-success-bg)',
                  color: '#065f46',
                  fontSize: 12,
                  borderRadius: 12,
                }}
              >
                Lệnh chuyển khoản thành công qua cổng Napas 247!
              </div>
            ) : (
              <div className="flex gap-2 pt-2">
                <button type="button" onClick={() => setShowWithdrawModal(false)} className="btn btn--outline" style={{ flex: 1 }}>
                  Hủy
                </button>
                <button type="button" onClick={handleConfirmWithdraw} className="btn btn--success" style={{ flex: 1 }}>
                  Xác nhận rút
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
