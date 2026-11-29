import React from 'react';
import { APP_ASSETS } from '../src/data/mockData';

export default function Footer({ onNavigate }) {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          {/* Cột 1: Thông tin liên hệ, địa chỉ, số điện thoại */}
          <div className="footer-col">
            <div className="flex items-center gap-2">
              <img alt="CarFix Rescue Logo" className="brand-logo" style={{ height: 28 }} src= "../src/assets/favicon.png" />
              <span className="brand-name">MotoFix 24/7</span>
            </div>
            <p className="footer-desc">Hệ thống điều phối cứu hộ và sửa xe cơ động ô tô, xe máy tận nơi hàng đầu Việt Nam. Hỗ trợ tức thì trong vòng 15-30 phút.</p>
            <div className="footer-list">
              <div className="footer-list-item">
                <span>
                  <strong>Địa chỉ:</strong> Tầng 5, Tòa nhà CarFix Tower, 88 Khuất Duy Tiến, P. Thanh Xuân Trung, Q. Thanh Xuân, Hà Nội
                </span>
              </div>
              <div className="footer-list-item">
                <span>
                  <strong>Số điện thoại:</strong>{' '}
                  <a href="tel:19006868" className="text-primary font-bold">
                    1900 6868
                  </a>{' '}
                  •{' '}
                  <a href="tel:02473006868" className="text-navy font-bold">
                    024 7300 6868
                  </a>
                </span>
              </div>
            </div>
            <div>
              <span className="badge badge--navy">
                <span className="live-dot" />
                Tổng đài trực tuyến 24/7
              </span>
            </div>
          </div>

          {/* Cột 2: Khu vực phủ sóng */}
          <div className="footer-col">
            <h3 className="footer-title">Khu Vực Phủ Sóng</h3>
            <ul className="footer-list">
              <li className="footer-list-item">
                <span className="footer-dot" />
                <span>Hà Nội (Nội thành &amp; Cao tốc vành đai)</span>
              </li>
              <li className="footer-list-item">
                <span className="footer-dot" />
                <span>TP. Hồ Chí Minh (Toàn thành &amp; cửa ngõ)</span>
              </li>
              <li className="footer-list-item">
                <span className="footer-dot" />
                <span>Đà Nẵng &amp; Miền Trung</span>
              </li>
              <li className="footer-list-item">
                <span className="footer-dot" />
                <span>Cần Thơ &amp; Tây Nam Bộ</span>
              </li>
              <li className="footer-list-item">
                <span className="footer-dot" />
                <span>Hải Phòng &amp; Duyên hải Đông Bắc</span>
              </li>
            </ul>
          </div>

          {/* Cột 3: Cam kết dịch vụ */}
          <div className="footer-col">
            <h3 className="footer-title">Cam Kết Dịch Vụ</h3>
            <ul className="footer-list">
              <li className="footer-list-item">
                <span className="material-symbols-outlined icon-sm text-primary">verified</span>
                <span>Minh bạch giá niêm yết 100%</span>
              </li>
              <li className="footer-list-item">
                <span className="material-symbols-outlined icon-sm text-primary">timer</span>
                <span>Kỹ thuật viên đến nhanh 15-30 phút</span>
              </li>
              <li className="footer-list-item">
                <span className="material-symbols-outlined icon-sm text-primary">security</span>
                <span>Bảo hành linh kiện &amp; cứu hộ chính hãng</span>
              </li>
              <li className="footer-list-item">
                <span className="material-symbols-outlined icon-sm text-primary">receipt_long</span>
                <span>Xuất hóa đơn VAT tức thì</span>
              </li>
            </ul>
          </div>

          {/* Cột 4: Quy định & Hỗ trợ */}
          <div className="footer-col">
            <h3 className="footer-title">Quy Định &amp; Hỗ Trợ</h3>
            <div className="footer-list">
              <button type="button" onClick={() => onNavigate?.('pricing')} className="footer-link-btn">
                Chính sách minh bạch giá
              </button>
              <button type="button" onClick={() => onNavigate?.('booking')} className="footer-link-btn">
                Đặt cứu hộ &amp; Dự toán chi phí
              </button>
              <button type="button" onClick={() => onNavigate?.('mechanic')} className="footer-link-btn">
                Quy chế đối tác Gara &amp; KTV
              </button>
              <a href="tel:19006868" className="footer-link-btn text-primary font-bold">
                Liên hệ trợ giúp khẩn: 1900 6868
              </a>
            </div>
          </div>
        </div>

        {/* Thanh bản quyền @2026 & Số điện thoại */}
        <div className="footer-bottom">
          <p className="footer-copyright">Bản quyền @2026 CarFix Rescue Platform. Giữ toàn quyền bản quyền công nghệ cứu hộ di động Việt Nam.</p>
        </div>
      </div>
    </footer>
  );
}
