export default function BangGia({ onNavigate }) {
  return (
    <div className="page-wrapper">
      <div className="container page-stack">
        {/* Header */}
        <div className="text-center flex-col items-center gap-3" style={{ maxWidth: 760, margin: '0 auto' }}>
          <span className="badge badge--orange">
            MINH BẠCH GIÁ 100% • CHUẨN NIÊM YẾT TOÀN QUỐC
          </span>
          <h1 style={{ fontSize: 32, fontWeight: 800 }}>
            Bảng Giá Dịch Vụ Cứu Hộ &amp; Sửa Xe Lưu Động 24/7
          </h1>
          <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.6 }}>
            Áp dụng thống nhất cho tất cả Gara đối tác và Kỹ thuật viên liên kết trên toàn quốc. Hoàn tiền 200% nếu phát hiện thợ thu chênh lệch giá niêm yết.
          </p>
        </div>

        {/* Pricing Formula Card */}
        <div className="simulator-box flex flex-wrap items-center justify-between gap-6">
          <div className="flex-col gap-2" style={{ flex: 1, minWidth: 280 }}>
            <span className="text-primary font-bold" style={{ fontSize: 12, textTransform: 'uppercase' }}>
              Công thức thanh toán tiêu chuẩn:
            </span>
            <div className="font-bold text-navy" style={{ fontSize: 22 }}>
              Tổng Chi Phí = [Gói Xử Lý Sự Cố] + [Phí Km Di Chuyển] + [Phụ Phí Ca Đêm]
            </div>
            <p className="text-muted" style={{ fontSize: 12.5 }}>
              * Miễn phí 3 km di chuyển đầu tiên cho mọi cuốc cứu hộ trong bán kính trạm trực ban.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('booking')}
            className="btn btn--primary btn--lg shrink-0"
          >
            Đặt Cứu Hộ Ngay
          </button>
        </div>

        {/* 1. Bảng giá gói sự cố tại chỗ */}
        <div className="card card--lg card--padded-lg flex-col gap-5">
          <div className="flex items-center gap-3">
            <div className="fault-icon-box fault-icon-box--selected font-bold" style={{ fontSize: 16 }}>
              1
            </div>
            <div>
              <h2 style={{ fontSize: 18, fontWeight: 700 }}>
                Gói Dịch Vụ Cứu Hộ Tại Chỗ (Xe Con, SUV, Bán Tải)
              </h2>
              <p className="text-muted mt-1" style={{ fontSize: 12 }}>
                Bao gồm kiểm tra tình trạng ban đầu, công cụ chuyên dụng và biên bản nghiệm thu
              </p>
            </div>
          </div>

          <div className="data-table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th style={{ width: '32%' }}>Dịch Vụ Cứu Hộ</th>
                  <th style={{ width: '36%' }}>Mô Tả Quy Chuẩn Kỹ Thuật</th>
                  <th className="text-right">Đơn Giá Niêm Yết</th>
                  <th className="text-center">Bảo Hành</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <strong className="text-navy" style={{ fontSize: 14, display: 'block' }}>
                      Kích Bình Ắc Quy 12V
                    </strong>
                    <span className="text-muted" style={{ fontSize: 11 }}>Xe 4-7 chỗ, Sedan, CUV, SUV</span>
                  </td>
                  <td className="text-muted">
                    Kích nổ bằng bộ nguồn Booster cao cấp, đo kiểm tra điện áp sạc máy phát Dynamo.
                  </td>
                  <td className="text-right font-bold text-primary" style={{ fontSize: 14 }}>
                    200.000 đ
                  </td>
                  <td className="text-center text-success font-semibold">Tận nơi</td>
                </tr>

                <tr>
                  <td>
                    <strong className="text-navy" style={{ fontSize: 14, display: 'block' }}>
                      Kích Bình Ắc Quy 24V
                    </strong>
                    <span className="text-muted" style={{ fontSize: 11 }}>Xe tải nhẹ, xe thương mại 16 chỗ</span>
                  </td>
                  <td className="text-muted">
                    Trạm cấp nguồn kép 24V chuyên dụng an toàn cho hệ thống điện tử.
                  </td>
                  <td className="text-right font-bold text-primary" style={{ fontSize: 14 }}>
                    300.000 đ
                  </td>
                  <td className="text-center text-success font-semibold">Tận nơi</td>
                </tr>

                <tr>
                  <td>
                    <strong className="text-navy" style={{ fontSize: 14, display: 'block' }}>
                      Vá Lốp Lưu Động (Vá Dùi / Nấm)
                    </strong>
                    <span className="text-muted" style={{ fontSize: 11 }}>Bơm lốp điện tử &amp; kiểm tra van</span>
                  </td>
                  <td className="text-muted">
                    Vá kín lỗ thủng đinh vít, bơm khí nén cân áp suất 4 bánh chuẩn theo thông số xe.
                  </td>
                  <td className="text-right font-bold text-primary" style={{ fontSize: 14 }}>
                    150.000 đ / lỗ
                  </td>
                  <td className="text-center text-success font-semibold">30 ngày</td>
                </tr>

                <tr>
                  <td>
                    <strong className="text-navy" style={{ fontSize: 14, display: 'block' }}>
                      Thay Bánh Lốp Dự Phòng
                    </strong>
                    <span className="text-muted" style={{ fontSize: 11 }}>Siết ốc bằng cần cân lực chuẩn Nm</span>
                  </td>
                  <td className="text-muted">
                    Kích gầm thủy lực nâng xe, tháo lốp hỏng, lắp bánh phụ và siết đúng lực an toàn.
                  </td>
                  <td className="text-right font-bold text-primary" style={{ fontSize: 14 }}>
                    150.000 đ
                  </td>
                  <td className="text-center text-success font-semibold">An toàn 100%</td>
                </tr>

                <tr>
                  <td>
                    <strong className="text-navy" style={{ fontSize: 14, display: 'block' }}>
                      Chẩn Đoán Động Cơ OBD-II
                    </strong>
                    <span className="text-muted" style={{ fontSize: 11 }}>Xe báo đèn Check Engine, chết máy</span>
                  </td>
                  <td className="text-muted">
                    Dùng máy quét chuyên hãng đọc mã lỗi ECU, kiểm tra rò két nước, dầu nhớt máy.
                  </td>
                  <td className="text-right font-bold text-primary" style={{ fontSize: 14 }}>
                    250.000 đ
                  </td>
                  <td className="text-center text-success font-semibold">Xuất báo cáo</td>
                </tr>

                <tr>
                  <td>
                    <strong className="text-navy" style={{ fontSize: 14, display: 'block' }}>
                      Tiếp Xăng / Dầu Khẩn Cấp
                    </strong>
                    <span className="text-muted" style={{ fontSize: 11 }}>Can 5 lít xăng Ron 95-V hoặc DO 0.05S</span>
                  </td>
                  <td className="text-muted">
                    Tiếp nhiên liệu tận nơi bằng can tiêu chuẩn chống cháy nổ để xe di chuyển tới trạm.
                  </td>
                  <td className="text-right font-bold text-primary" style={{ fontSize: 14 }}>
                    120.000 đ + tiền nhiên liệu
                  </td>
                  <td className="text-center text-success font-semibold">Cây xăng PVOil</td>
                </tr>

                <tr>
                  <td>
                    <strong className="text-navy" style={{ fontSize: 14, display: 'block' }}>
                      Cẩu Kéo Xe Sàn Trượt (Mở Sàn)
                    </strong>
                    <span className="text-muted" style={{ fontSize: 11 }}>Xe tai nạn, kẹt số tự động, bó phanh</span>
                  </td>
                  <td className="text-muted">
                    Xe cứu hộ cẩu sàn phẳng hạ chạm đất, tời cáp an toàn không làm trầy xước gầm.
                  </td>
                  <td className="text-right font-bold text-primary" style={{ fontSize: 14 }}>
                    600.000 đ (Đã gồm 5km đầu)
                  </td>
                  <td className="text-center text-success font-semibold">BH vận chuyển</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* 2. Phụ phí & Quy tắc tính km */}
        <div className="grid-2" style={{ gap: 24 }}>
          <div className="card card--lg card--padded flex-col gap-3">
            <h3 className="flex items-center gap-2" style={{ fontSize: 16, fontWeight: 700 }}>
              <span className="material-symbols-outlined icon-md text-primary">route</span>
              Biểu Phí Di Chuyển Theo Km
            </h3>
            <div>
              <div className="ledger-row">
                <span className="text-muted">Từ 0 đến 3 km đầu tiên:</span>
                <strong className="text-success">MIỄN PHÍ</strong>
              </div>
              <div className="ledger-row">
                <span className="text-muted">Từ km thứ 4 trở đi (xe máy phản ứng nhanh):</span>
                <strong className="text-navy">8.000 đ / km</strong>
              </div>
              <div className="ledger-row">
                <span className="text-muted">Từ km thứ 4 trở đi (bán tải cứu hộ chuyên dụng):</span>
                <strong className="text-navy">10.000 đ / km</strong>
              </div>
              <div className="ledger-row" style={{ borderBottom: 'none' }}>
                <span className="text-muted">Xe kéo sàn trượt từ km thứ 6:</span>
                <strong className="text-navy">20.000 đ / km</strong>
              </div>
            </div>
          </div>

          <div className="card card--lg card--padded flex-col gap-3">
            <h3 className="flex items-center gap-2" style={{ fontSize: 16, fontWeight: 700 }}>
              <span className="material-symbols-outlined icon-md text-primary">bedtime</span>
              Phụ Phí Ca Đêm &amp; Điều Kiện Đặc Thù
            </h3>
            <div>
              <div className="ledger-row">
                <span className="text-muted">Ban ngày (06:00 - 22:00):</span>
                <strong className="text-success">0 đ (Giá chuẩn)</strong>
              </div>
              <div className="ledger-row">
                <span className="text-muted">Ca đêm trực chiến (22:00 - 06:00 sáng hôm sau):</span>
                <strong className="text-primary">+50.000 đ / ca</strong>
              </div>
              <div className="ledger-row">
                <span className="text-muted">Cứu hộ dưới hầm chung cư B2/B3 (trần thấp):</span>
                <strong className="text-navy">+50.000 đ</strong>
              </div>
              <div className="ledger-row" style={{ borderBottom: 'none' }}>
                <span className="text-muted">Ngày Lễ Tết theo quy định nhà nước:</span>
                <strong className="text-navy">+100.000 đ</strong>
              </div>
            </div>
          </div>
        </div>

        {/* 3. Ắc quy thay mới */}
        <div className="card card--lg card--padded-lg flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 style={{ fontSize: 18, fontWeight: 700 }}>
                Bảng Giá Ắc Quy Chính Hãng Thay Mới Tận Nơi
              </h2>
              <p className="text-muted mt-1" style={{ fontSize: 12 }}>
                Bảo hành 9-12 tháng chính hãng • Thu mua lại bình cũ hỏng từ 150.000 - 300.000 đ
              </p>
            </div>
            <span className="badge badge--navy">GS, Varta, AtlasBX, Đồng Nai</span>
          </div>

          <div className="grid-4 pt-2">
            <div className="card" style={{ padding: 16, backgroundColor: 'rgba(235,242,250,0.6)' }}>
              <span className="text-primary font-bold" style={{ fontSize: 11.5 }}>Xe hạng A-B (Morning, Vios, City)</span>
              <h3 className="mt-1" style={{ fontSize: 14, fontWeight: 700 }}>GS MF 40B19L (35Ah)</h3>
              <div className="text-primary font-bold mt-2" style={{ fontSize: 18 }}>1.150.000 đ</div>
              <p className="text-muted mt-1" style={{ fontSize: 11 }}>Miễn phí công thay &amp; đo sạc</p>
            </div>

            <div className="card" style={{ padding: 16, backgroundColor: 'rgba(235,242,250,0.6)' }}>
              <span className="text-primary font-bold" style={{ fontSize: 11.5 }}>Xe hạng C-SUV (CX-5, Tucson, Altis)</span>
              <h3 className="mt-1" style={{ fontSize: 14, fontWeight: 700 }}>GS Q85 / 65D23L (65Ah)</h3>
              <div className="text-primary font-bold mt-2" style={{ fontSize: 18 }}>1.750.000 đ</div>
              <p className="text-muted mt-1" style={{ fontSize: 11 }}>Tương thích hệ thống i-Stop</p>
            </div>

            <div className="card" style={{ padding: 16, backgroundColor: 'rgba(235,242,250,0.6)' }}>
              <span className="text-primary font-bold" style={{ fontSize: 11.5 }}>Xe bán tải / SUV 7 chỗ (Ranger, Everest)</span>
              <h3 className="mt-1" style={{ fontSize: 14, fontWeight: 700 }}>Varta Silver Dynamic (75Ah)</h3>
              <div className="text-primary font-bold mt-2" style={{ fontSize: 18 }}>2.350.000 đ</div>
              <p className="text-muted mt-1" style={{ fontSize: 11 }}>Dòng khởi động cực khỏe (CCA 680)</p>
            </div>

            <div className="card" style={{ padding: 16, backgroundColor: 'rgba(235,242,250,0.6)' }}>
              <span className="text-primary font-bold" style={{ fontSize: 11.5 }}>Xe Đức cao cấp (Mercedes, BMW, Audi)</span>
              <h3 className="mt-1" style={{ fontSize: 14, fontWeight: 700 }}>Varta AGM Start-Stop (80Ah)</h3>
              <div className="text-primary font-bold mt-2" style={{ fontSize: 18 }}>4.200.000 đ</div>
              <p className="text-muted mt-1" style={{ fontSize: 11 }}>Cài đặt reset bình bằng máy chẩn đoán</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
