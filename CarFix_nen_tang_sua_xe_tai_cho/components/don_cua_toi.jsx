import React, { useState, useEffect } from 'react';
import { APP_ASSETS, INITIAL_CHAT } from '../src/data/mockData';

export default function DonCuaToi({ order, onNavigate, onCancelOrder }) {
  const [messages, setMessages] = useState(INITIAL_CHAT);
  const [inputMsg, setInputMsg] = useState('');
  const [eta] = useState(7);
  const [speed, setSpeed] = useState(34);
  const [showPhoneModal, setShowPhoneModal] = useState(false);
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [truckOffset, setTruckOffset] = useState(48);

  useEffect(() => {
    const timer = setInterval(() => {
      setTruckOffset((prev) => (prev >= 85 ? 45 : prev + 3));
      setSpeed((prev) => Math.min(42, Math.max(28, prev + (Math.random() > 0.5 ? 2 : -2))));
    }, 3500);

    return () => clearInterval(timer);
  }, []);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!inputMsg.trim()) return;

    const newMsg = {
      id: `m_${Date.now()}`,
      sender: 'customer',
      senderName: 'Tôi',
      text: inputMsg.trim(),
      time: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, newMsg]);
    setInputMsg('');

    setTimeout(() => {
      const replyMsg = {
        id: `m_${Date.now() + 1}`,
        sender: 'mechanic',
        senderName: order.mechanic.name,
        text: 'Dạ vâng anh, em nhìn thấy cây xăng Petrolimex rồi ạ, em đang xi nhan tấp vào lề đường ngay đây!',
        time: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, replyMsg]);
    }, 2000);
  };

  const steps = [
    { num: 1, title: 'Đã đặt đơn', time: '08:35' },
    { num: 2, title: 'Gara xác nhận', time: '08:37' },
    { num: 3, title: 'Thợ đang di chuyển', time: '08:40 (Hiện tại)' },
    { num: 4, title: 'Sửa tại chỗ', time: 'Dự kiến' },
    { num: 5, title: 'Nghiệm thu', time: 'Hoàn tất' },
  ];

  return (
    <div className="page-wrapper">
      <div className="container page-stack page-stack--compact">
        {/* Top Command Status Bar */}
        <div className="card card--padded flex flex-wrap items-center justify-between gap-4">
          <div className="flex-col gap-1">
            <div className="flex flex-wrap items-center gap-3">
              <span className="badge badge--orange" style={{ textTransform: 'uppercase' }}>
                MÃ CỨU HỘ: #{order.orderId}
              </span>
              <span className="flex items-center gap-2 font-bold text-primary" style={{ fontSize: 12 }}>
                <span className="live-dot" />
                THỢ ĐANG DI CHUYỂN TỚI BẠN
              </span>
            </div>
            <h1 style={{ fontSize: 20, fontWeight: 700, marginTop: 4 }}>
              {order.carModel} • {order.faultType}
            </h1>
            <p className="text-muted flex items-center gap-1" style={{ fontSize: 12 }}>
              <span className="material-symbols-outlined icon-sm text-primary">fmd_good</span>
              <span>{order.incidentLocation}</span>
            </p>
          </div>

          <div
            className="flex items-center gap-4"
            style={{
              backgroundColor: 'var(--color-surface-soft)',
              padding: '12px 16px',
              borderRadius: 12,
              border: '1px solid var(--color-border)',
            }}
          >
            <div className="text-right">
              <span className="text-muted" style={{ fontSize: 11, display: 'block' }}>
                Thời gian dự kiến có mặt
              </span>
              <span className="text-primary font-extrabold" style={{ fontSize: 22 }}>
                ~{eta} phút
              </span>
            </div>
            <div style={{ width: 1, height: 34, backgroundColor: 'var(--color-border)' }} />
            <div className="text-right">
              <span className="text-muted" style={{ fontSize: 11, display: 'block' }}>
                Khoảng cách còn lại
              </span>
              <span className="text-navy font-bold" style={{ fontSize: 18 }}>
                1.1 km
              </span>
            </div>
          </div>
        </div>

        {/* 5-Step Visual Stepper */}
        <div className="card card--padded stepper-wrap">
          <div className="stepper-track">
            <div className="stepper-line-bg">
              <div className="stepper-line-fill" />
            </div>

            {steps.map((st) => {
              const isDone = st.num < 3;
              const isActive = st.num === 3;
              return (
                <div key={st.num} className="stepper-item">
                  <div className={`stepper-circle ${isDone ? 'stepper-circle--done' : isActive ? 'stepper-circle--active anim-pulse' : 'stepper-circle--pending'}`}>{isDone ? <span className="material-symbols-outlined icon-sm">✔</span> : st.num}</div>
                  <span className={`font-bold mt-2 ${isActive ? 'text-primary' : isDone ? 'text-navy' : 'text-muted'}`} style={{ fontSize: 12 }}>
                    {st.title}
                  </span>
                  <span className="text-muted mt-1" style={{ fontSize: 11 }}>
                    {st.time}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid-12">
          {/* Left Column: Map & Mechanic Profile */}
          <div className="col-span-8 flex-col gap-6">
            <div className="card" style={{ overflow: 'hidden' }}>
              <div className="map-header">
                <div className="flex items-center gap-2">
                  <span className="live-dot live-dot--success" />
                  <span className="font-bold text-navy" style={{ fontSize: 12, textTransform: 'uppercase' }}>
                    Định Vị Vệ Tinh Thời Gian Thực (GPS Telemetry)
                  </span>
                </div>
                <div className="flex items-center gap-2 text-muted" style={{ fontSize: 12 }}>
                  <span>
                    Vận tốc: <strong className="text-navy">{speed} km/h</strong>
                  </span>
                  <span>•</span>
                  <span>
                    Tín hiệu: <strong className="text-success">Mạnh (4G)</strong>
                  </span>
                </div>
              </div>

              <div className="map-canvas map-canvas--wide">
                <img alt="Live Route Map" className="map-img" src={APP_ASSETS.mapRoute} />

                {/* Moving Truck Pin */}
                <div className="map-pin" style={{ top: '48%', left: `${truckOffset}%`, transition: 'left 1s ease' }}>
                  <div className="pin-circle pin-circle--lg" style={{ backgroundColor: 'var(--color-primary)' }}>
                    <span className="material-symbols-outlined icon-md">local_shipping</span>
                  </div>
                  <span className="pin-label pin-label--top">
                    {order.mechanic.vehiclePlate} ({speed} km/h)
                  </span>
                </div>

                {/* Destination Pin */}
                <div className="map-pin" style={{ top: '52%', left: '88%' }}>
                  <div className="pin-circle anim-bounce" style={{ backgroundColor: 'var(--color-success)' }}>
                    <span className="material-symbols-outlined icon-md">fmd_good</span>
                  </div>
                  <span className="pin-label pin-label--bottom">Điểm dừng của bạn</span>
                </div>

                <div className="map-hud-float">
                  <div className="flex items-center gap-2 font-bold" style={{ color: '#34d399', fontSize: 11 }}>
                    <span className="live-dot live-dot--success" style={{ width: 6, height: 6 }} />
                    Lưu thông thuận lợi (Nguyễn Trãi thông thoáng)
                  </div>
                  <div style={{ color: 'rgba(255,255,255,0.82)', fontSize: 11, marginTop: 2 }}>Tọa độ: 20.9984° N, 105.8012° E • Cập nhật mỗi 3s</div>
                </div>
              </div>
            </div>

            {/* Mechanic Dossier Card */}
            <div className="card card--padded flex-col gap-4">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <img alt={order.mechanic.name} className="garage-thumb" style={{ borderColor: 'rgba(242,107,29,0.25)', borderWidth: 2 }} src={order.mechanic.avatarUrl} />
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 style={{ fontSize: 18, fontWeight: 700 }}>{order.mechanic.name}</h2>
                      <span className="badge badge--soft" style={{ fontSize: 11, borderRadius: 6 }}>
                        {order.mechanic.level}
                      </span>
                    </div>
                    <p className="text-muted mt-1" style={{ fontSize: 12 }}>
                      Đơn vị: <strong>{order.garage.name}</strong>
                    </p>
                    <div className="flex items-center gap-3 mt-1" style={{ fontSize: 12 }}>
                      <span className="flex items-center gap-1 text-warning font-bold">
                        <span className="material-symbols-outlined icon-sm">star</span>
                        {order.mechanic.rating}
                      </span>
                      <span className="text-muted">•</span>
                      <span className="text-muted">{order.mechanic.completedRescues} lượt cứu hộ thành công</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button type="button" onClick={() => setShowPhoneModal(true)} className="btn btn--success">
                    <span className="material-symbols-outlined icon-md">call</span>
                    <span>Gọi trực tiếp</span>
                  </button>
                  <a href="#chat-section" className="btn btn--soft">
                    <span className="material-symbols-outlined icon-md">chat</span>
                    <span>Nhắn tin</span>
                  </a>
                </div>
              </div>

              <div className="grid-2 pt-3 border-top-soft">
                <div
                  className="flex items-center gap-3"
                  style={{
                    padding: 12,
                    borderRadius: 12,
                    backgroundColor: 'var(--color-surface-soft)',
                    border: '1px solid var(--color-border)',
                  }}
                >
                  <div>
                    <span className="text-muted" style={{ fontSize: 10.5, display: 'block' }}>
                      Phương tiện di chuyển:
                    </span>
                    <span className="font-bold text-navy" style={{ fontSize: 12 }}>
                      {order.mechanic.vehicleName} ({order.mechanic.vehiclePlate})
                    </span>
                  </div>
                </div>
                <div
                  className="flex items-center gap-3"
                  style={{
                    padding: 12,
                    borderRadius: 12,
                    backgroundColor: 'var(--color-surface-soft)',
                    border: '1px solid var(--color-border)',
                  }}
                >
                  <span className="material-symbols-outlined icon-md text-primary">home_repair_service</span>
                  <div>
                    <span className="text-muted" style={{ fontSize: 10.5, display: 'block' }}>
                      Trang thiết bị chuyên dụng:
                    </span>
                    <span className="font-bold text-navy" style={{ fontSize: 12 }}>
                      {order.mechanic.equipment}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Live Chat & Cost Ledger */}
          <div className="col-span-4 flex-col gap-6" id="chat-section">
            <div className="card chat-card">
              <div className="map-header">
                <div className="flex items-center gap-2">
                  <span className="live-dot live-dot--success" style={{ width: 8, height: 8 }} />
                  <span className="font-bold text-navy" style={{ fontSize: 12 }}>
                    Kênh Liên Lạc Trực Tiếp (Mã Hóa 256-bit)
                  </span>
                </div>
                <span className="text-muted" style={{ fontSize: 10.5 }}>
                  KTV online
                </span>
              </div>

              <div className="chat-messages">
                {messages.map((m) => {
                  const isMe = m.sender === 'customer';
                  return (
                    <div key={m.id} className={`chat-bubble-row ${isMe ? 'chat-bubble-row--me' : 'chat-bubble-row--other'}`}>
                      <span className="text-muted" style={{ fontSize: 10, marginBottom: 3 }}>
                        {m.senderName} • {m.time}
                      </span>
                      <div className={`chat-bubble ${isMe ? 'chat-bubble--me' : 'chat-bubble--other'}`}>{m.text}</div>
                    </div>
                  );
                })}
              </div>

              <form onSubmit={handleSendMessage} className="chat-form">
                <input type="text" value={inputMsg} onChange={(e) => setInputMsg(e.target.value)} placeholder="Gửi tin nhắn cho KTV..." className="input-field" style={{ flex: 1, padding: '9px 12px' }} />
                <button type="submit" className="btn btn--primary" style={{ padding: '9px 14px' }}>
                  <span className="material-symbols-outlined icon-md">send</span>
                </button>
              </form>
            </div>

            {/* Cost Ledger Summary */}
            <div className="card card--padded flex-col gap-3">
              <h3 className="text-muted font-bold" style={{ fontSize: 12, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Bảng Kê Chi Phí Dịch Vụ
              </h3>

              <div>
                <div className="ledger-row">
                  <span className="text-muted">{order.faultType}</span>
                  <span className="font-bold text-navy">{order.selectedFaultPrice.toLocaleString('vi-VN')} đ</span>
                </div>
                <div className="ledger-row">
                  <span className="text-muted">Phí di chuyển (1.8 km)</span>
                  <span className="font-bold text-success">0 đ (Miễn phí &lt;3km)</span>
                </div>
                {order.addonsPrice > 0 && (
                  <div className="ledger-row">
                    <span className="text-muted">Dịch vụ bổ trợ</span>
                    <span className="font-bold text-navy">{order.addonsPrice.toLocaleString('vi-VN')} đ</span>
                  </div>
                )}
              </div>

              <div className="pt-2 flex items-center justify-between">
                <div>
                  <span className="text-muted" style={{ fontSize: 11 }}>
                    Tổng thanh toán
                  </span>
                  <div className="text-primary font-bold" style={{ fontSize: 20 }}>
                    {order.totalCost.toLocaleString('vi-VN')} VNĐ
                  </div>
                </div>
                <span className="badge badge--soft" style={{ fontSize: 11, borderRadius: 6 }}>
                  {order.paymentMethod === 'cash' ? 'Tiền mặt khi xong' : 'VietQR'}
                </span>
              </div>

              <div className="pt-3 border-top-soft flex items-center justify-between">
                <span className="text-muted" style={{ fontSize: 11 }}>
                  Xe đã tự nổ được?
                </span>
                <button type="button" onClick={() => setShowCancelModal(true)} className="footer-link-btn text-danger font-bold">
                  Hủy yêu cầu cứu hộ
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Simulated Phone Call Modal */}
      {showPhoneModal && (
        <div className="modal-backdrop">
          <div className="modal-box modal-box--sm text-center flex-col gap-4">
            <div
              className="flex items-center justify-center"
              style={{
                width: 64,
                height: 64,
                borderRadius: '50%',
                backgroundColor: 'var(--color-success-bg)',
                color: 'var(--color-success-dark)',
                margin: '0 auto',
                boxShadow: '0 0 0 8px #f0fdf4',
              }}
            >
              <span className="material-symbols-outlined icon-xl anim-bounce">phone_in_talk</span>
            </div>
            <div>
              <span className="text-muted" style={{ fontSize: 12 }}>
                Đang gọi Kỹ thuật viên...
              </span>
              <h2 style={{ fontSize: 18, fontWeight: 700, marginTop: 4 }}>{order.mechanic.name}</h2>
              <p className="text-primary font-bold mt-1" style={{ fontSize: 15 }}>
                {order.mechanic.phone}
              </p>
            </div>
            <p className="text-muted" style={{ fontSize: 12, lineHeight: 1.55 }}>
              Cuộc gọi được bảo mật qua tổng đài CarFix Masking để đảm bảo an toàn thông tin cá nhân.
            </p>
            <div className="flex-col gap-2 pt-2">
              <a href={`tel:${order.mechanic.phone}`} className="btn btn--success btn--full" style={{ padding: '12px 16px' }}>
                Mở ứng dụng gọi điện
              </a>
              <button type="button" onClick={() => setShowPhoneModal(false)} className="btn btn--outline btn--full">
                Đóng
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Cancel Confirmation Modal */}
      {showCancelModal && (
        <div className="modal-backdrop">
          <div className="modal-box modal-box--md flex-col gap-4">
            <div className="flex items-center gap-3">
              <div
                className="flex items-center justify-center shrink-0"
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 12,
                  backgroundColor: 'var(--color-danger-bg)',
                  color: 'var(--color-danger)',
                }}
              >
                <span className="material-symbols-outlined icon-lg">warning</span>
              </div>
              <div>
                <h2 style={{ fontSize: 16, fontWeight: 700 }}>Xác Nhận Hủy Đơn Cứu Hộ #{order.orderId}?</h2>
                <p className="text-muted mt-1" style={{ fontSize: 12 }}>
                  KTV {order.mechanic.name} hiện chỉ còn cách bạn khoảng 1.1 km.
                </p>
              </div>
            </div>

            <p
              className="text-muted"
              style={{
                fontSize: 12,
                backgroundColor: 'var(--color-surface-soft)',
                padding: 12,
                borderRadius: 12,
                lineHeight: 1.6,
              }}
            >
              Theo chính sách CarFix Shield, hủy đơn miễn phí trong vòng 5 phút sau khi đặt. Hiện tại bạn có thể hủy hoàn toàn miễn phí.
            </p>

            <div className="flex gap-3 pt-2">
              <button type="button" onClick={() => setShowCancelModal(false)} className="btn btn--outline" style={{ flex: 1, padding: '12px 16px' }}>
                Tiếp tục chờ thợ
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowCancelModal(false);
                  if (onCancelOrder) onCancelOrder();
                  onNavigate('home');
                }}
                className="btn btn--danger"
                style={{ flex: 1, padding: '12px 16px' }}
              >
                Đồng ý hủy đơn
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
