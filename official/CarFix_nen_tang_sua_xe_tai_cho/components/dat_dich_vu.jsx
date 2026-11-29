import React, { useState } from 'react';
import { APP_ASSETS, FAULT_OPTIONS } from '../src/data/mockData';

const SUGGESTED_CUSTOM_ISSUES = [
  {
    title: 'Quên chìa khóa trong xe / Kẹt khóa cửa',
    desc: 'Mở khóa cửa ô tô không trầy xước ron kính, dụng cụ bơm khí chuyên dụng',
    price: 200000,
    icon: 'key',
  },
  {
    title: 'Bó kẹt phanh / Rò rỉ dầu phanh',
    desc: 'Kiểm tra kẹp phanh piston, xả air dầu phanh hoặc mở má phanh bó cứng',
    price: 200000,
    icon: 'car_repair',
  },
  {
    title: 'Cháy cầu chì / Chập mất điện táp-lô',
    desc: 'Đo thông mạch, tìm điểm ngắn mạch và thay thế cầu chì tổng an toàn',
    price: 150000,
    icon: 'electrical_services',
  },
  {
    title: 'Rách ống nước / Rò rỉ két làm mát',
    desc: 'Bọc vá khẩn cấp đường ống mềm giải nhiệt, bổ sung nước mát hạ nhiệt',
    price: 250000,
    icon: 'water_drop',
  },
  {
    title: 'Kẹt cần số tự động / Đứt dây số',
    desc: 'Mở lẫy Shift Lock khẩn cấp, kiểm tra cơ cấu cáp chuyển số',
    price: 250000,
    icon: 'tune',
  },
  {
    title: 'Gãy gạt mưa / Kẹt mô-tơ khi mưa to',
    desc: 'Xử lý mô-tơ gạt nước mưa hoặc thay tạm thanh gạt để tiếp tục lộ trình',
    price: 120000,
    icon: 'thunderstorm',
  },
];

const AVAILABLE_ICONS = [
  { id: 'build_circle', label: 'Cơ khí' },
  { id: 'key', label: 'Khóa xe' },
  { id: 'car_repair', label: 'Sửa xe' },
  { id: 'electrical_services', label: 'Điện xe' },
  { id: 'water_drop', label: 'Dung dịch' },
  { id: 'tune', label: 'Hộp số' },
  { id: 'thunderstorm', label: 'Gạt mưa' },
  { id: 'warning', label: 'Cảnh báo' },
  { id: 'oil_barrel', label: 'Dầu nhớt' },
  { id: 'emergency', label: 'Khẩn cấp' },
];

export default function DatDichVu({ selectedGarage, onConfirmOrder, onNavigate, onBackToHome }) {
  const [faultList, setFaultList] = useState(FAULT_OPTIONS);
  const [selectedFaultId, setSelectedFaultId] = useState('battery');

  const [showAddCustomModal, setShowAddCustomModal] = useState(false);
  const [editingFaultId, setEditingFaultId] = useState(null);
  const [customTitle, setCustomTitle] = useState('');
  const [customDesc, setCustomDesc] = useState('');
  const [customPrice, setCustomPrice] = useState(150000);
  const [customIcon, setCustomIcon] = useState('build_circle');
  const [customError, setCustomError] = useState('');

  const [addonEcu, setAddonEcu] = useState(false);
  const [addonTireAir, setAddonTireAir] = useState(true);
  const [carModel, setCarModel] = useState('Mazda CX-5 2022 (2.0L SkyActiv)');
  const [carPlate, setCarPlate] = useState('30H - 869.24');
  const [locationAddress, setLocationAddress] = useState('234 Nguyễn Trãi, Phường Thanh Xuân Trung, Thanh Xuân, Hà Nội');
  const [locationNote, setLocationNote] = useState('Cạnh cây xăng Petrolimex số 34, xe đỗ làn khẩn cấp bật đèn hazard');
  const [symptomText, setSymptomText] = useState('Xe đỗ qua đêm sáng nay bấm đề kêu tạch tạch không nổ, đèn táp-lô nhấp nháy yếu, còi xe kêu rất bé, nghi ngờ hết điện bình ắc quy hoàn toàn.');
  const [paymentMethod, setPaymentMethod] = useState('cash');
  const [attachedPhotos, setAttachedPhotos] = useState([APP_ASSETS.dashboardFault, APP_ASSETS.engineBay]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [generatedOrder, setGeneratedOrder] = useState(null);

  const currentFault = faultList.find((f) => f.id === selectedFaultId) || faultList[0];
  const faultPrice = currentFault.basePrice;
  const addonsTotal = addonEcu ? 50000 : 0;
  const travelFee = 0;
  const grandTotal = faultPrice + addonsTotal + travelFee;

  const handleOpenAddCustomModal = (faultToEdit) => {
    setCustomError('');
    if (faultToEdit && faultToEdit.isCustom) {
      setEditingFaultId(faultToEdit.id);
      setCustomTitle(faultToEdit.title);
      setCustomDesc(faultToEdit.description);
      setCustomPrice(faultToEdit.basePrice);
      setCustomIcon(faultToEdit.icon);
    } else {
      setEditingFaultId(null);
      setCustomTitle('');
      setCustomDesc('');
      setCustomPrice(150000);
      setCustomIcon('build_circle');
    }
    setShowAddCustomModal(true);
  };

  const handleSelectSuggestion = (sug) => {
    setCustomTitle(sug.title);
    setCustomDesc(sug.desc);
    setCustomPrice(sug.price);
    setCustomIcon(sug.icon);
    setCustomError('');
  };

  const handleSaveCustomFault = (e) => {
    if (e) e.preventDefault();
    if (!customTitle.trim()) {
      setCustomError('Vui lòng nhập tên vấn đề / sự cố xe bạn gặp phải.');
      return;
    }

    if (editingFaultId) {
      setFaultList((prev) =>
        prev.map((item) =>
          item.id === editingFaultId
            ? {
                ...item,
                title: customTitle.trim(),
                description: customDesc.trim() || 'Sự cố đặc thù theo yêu cầu trực tiếp của chủ phương tiện',
                priceText: `Dự toán: ${customPrice.toLocaleString('vi-VN')} đ`,
                basePrice: customPrice > 0 ? customPrice : 150000,
                icon: customIcon || 'build_circle',
              }
            : item
        )
      );
      setSelectedFaultId(editingFaultId);
    } else {
      const newId = `custom-issue-${Date.now()}`;
      const newFault = {
        id: newId,
        title: customTitle.trim(),
        description: customDesc.trim() || 'Sự cố đặc thù theo yêu cầu trực tiếp của chủ phương tiện',
        priceText: `Dự toán: ${customPrice.toLocaleString('vi-VN')} đ`,
        basePrice: customPrice > 0 ? customPrice : 150000,
        icon: customIcon || 'build_circle',
        category: 'custom',
        isCustom: true,
      };

      setFaultList((prev) => [...prev, newFault]);
      setSelectedFaultId(newId);

      if (symptomText.includes('hết điện bình ắc quy hoàn toàn') || symptomText.trim() === '') {
        setSymptomText(`Sự cố xe: ${customTitle.trim()}. ${customDesc.trim() ? customDesc.trim() : 'Yêu cầu thợ mang đồ nghề kiểm tra trực tiếp.'}`);
      }
    }

    setShowAddCustomModal(false);
  };

  const handleDeleteCustomFault = (id, e) => {
    e.stopPropagation();
    setFaultList((prev) => prev.filter((item) => item.id !== id));
    if (selectedFaultId === id) {
      setSelectedFaultId(FAULT_OPTIONS[0].id);
    }
  };

  const handleAddPhoto = () => {
    setAttachedPhotos([...attachedPhotos, APP_ASSETS.jobBattery]);
  };

  const handleRemovePhoto = (index) => {
    setAttachedPhotos(attachedPhotos.filter((_, i) => i !== index));
  };

  const handleSubmitBooking = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const orderData = {
      orderId: `CF-${Math.floor(10000 + Math.random() * 90000)}`,
      createdAt: 'Vừa xong',
      statusStep: 3,
      garage: selectedGarage,
      mechanic: {
        name: 'Trần Tuấn Anh',
        level: 'Kỹ thuật viên Bậc 4/7',
        rating: 4.9,
        completedRescues: 410,
        phone: '0988 123 456',
        vehicleName: 'Bán tải Ford Ranger cứu hộ',
        vehiclePlate: '29C-889.12',
        equipment: 'Trạm kích bình 12V/24V & Bộ nén vá lốp',
        avatarUrl: APP_ASSETS.userAvatar,
      },
      carModel,
      carPlate,
      incidentLocation: locationAddress,
      locationNote,
      faultDesc: symptomText,
      faultType: currentFault.title,
      selectedFaultPrice: faultPrice,
      addonsPrice: addonsTotal,
      travelDistanceKm: selectedGarage.distanceKm,
      travelFee,
      totalCost: grandTotal,
      paymentMethod,
      etaMinutes: selectedGarage.estimatedMinutes,
    };

    setTimeout(() => {
      setIsSubmitting(false);
      setGeneratedOrder(orderData);
      setShowSuccessModal(true);
    }, 800);
  };

  const handleProceedToTracking = () => {
    if (generatedOrder) {
      onConfirmOrder(generatedOrder);
    }
  };

  return (
    <div className="page-wrapper">
      <div className="container page-stack page-stack--compact">
        {/* Breadcrumb & Header */}
        <div className="flex-col gap-2">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <button type="button" onClick={onBackToHome} className="breadcrumb-btn">
              Trang chủ
            </button>
            <span className="material-symbols-outlined icon-sm">chevron_right</span>
            <button type="button" onClick={onBackToHome} className="breadcrumb-btn">
              Chọn gara cứu hộ
            </button>
            <span className="material-symbols-outlined icon-sm">chevron_right</span>
            <span className="font-bold text-navy">Đặt dịch vụ &amp; Dự toán chi phí</span>
          </nav>

          <div className="section-header" style={{ alignItems: 'center' }}>
            <h1 style={{ fontSize: 26, fontWeight: 800 }}>Yêu Cầu Cứu Hộ &amp; Khảo Sát Minh Bạch Chi Phí</h1>
            <span className="badge badge--navy">
              <span className="material-symbols-outlined icon-sm text-primary">verified_user</span>
              BẢO VỆ CARFIX SHIELD
            </span>
          </div>
        </div>

        <form onSubmit={handleSubmitBooking}>
          <div className="grid-12">
            {/* Left Column */}
            <div className="col-span-7 flex-col gap-6">
              {/* Selected Garage */}
              <div className="card card--padded flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <img alt={selectedGarage.name} className="garage-thumb" style={{ width: 56, height: 56 }} src={selectedGarage.imageUrl} />
                  <div>
                    <span className="text-primary font-bold" style={{ fontSize: 11, textTransform: 'uppercase' }}>
                      Trạm tiếp nhận trực tiếp
                    </span>
                    <h2 style={{ fontSize: 16, fontWeight: 700 }}>{selectedGarage.name}</h2>
                    <div className="flex flex-wrap items-center gap-2 mt-1" style={{ fontSize: 12 }}>
                      <span className="flex items-center gap-1 text-warning font-bold">
                        <span className="material-symbols-outlined icon-sm">star</span>
                        {selectedGarage.rating}
                      </span>
                      <span className="text-muted">•</span>
                      <span className="text-primary font-bold">{selectedGarage.distanceKm} km</span>
                      <span className="text-muted">•</span>
                      <span className="text-success font-semibold">Dự kiến có mặt sau ~{selectedGarage.estimatedMinutes} phút</span>
                    </div>
                  </div>
                </div>

                <button type="button" onClick={onBackToHome} className="btn btn--outline">
                  Đổi gara khác
                </button>
              </div>

              {/* Step 1: Vấn đề / Sự cố cần cứu hộ */}
              <div className="card card--padded flex-col gap-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="step-badge">1</span>
                    <div>
                      <div className="flex items-center gap-2">
                        <h2 style={{ fontSize: 16, fontWeight: 700 }}>Vấn Đề / Sự Cố Cần Cứu Hộ</h2>
                        <span className="badge badge--soft" style={{ fontSize: 11, padding: '2px 8px', borderRadius: 6 }}>
                          Bắt buộc
                        </span>
                      </div>
                      <p className="text-muted mt-1" style={{ fontSize: 12 }}>
                        Chọn sự cố có sẵn hoặc thêm vấn đề riêng của xe bạn
                      </p>
                    </div>
                  </div>

                  <button type="button" onClick={() => handleOpenAddCustomModal()} className="btn btn--soft text-primary">
                    <span className="material-symbols-outlined icon-md">add_circle</span>
                    <span>+ Thêm vấn đề khác</span>
                  </button>
                </div>

                <div className="grid-2">
                  {faultList.map((f) => {
                    const isSelected = selectedFaultId === f.id;
                    return (
                      <div key={f.id} onClick={() => setSelectedFaultId(f.id)} className={`fault-card ${isSelected ? 'fault-card--selected' : ''}`}>
                        <div>
                          {f.isCustom && (
                            <div className="flex items-center justify-between mb-2">
                              <span className="badge badge--warning" style={{ fontSize: 10, padding: '2px 8px', borderRadius: 6 }}>
                                <span className="material-symbols-outlined icon-sm">edit_note</span>
                                Vấn đề tùy chỉnh
                              </span>
                              <div className="flex items-center gap-1">
                                <button
                                  type="button"
                                  title="Chỉnh sửa vấn đề này"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleOpenAddCustomModal(f);
                                  }}
                                  className="btn btn--outline"
                                  style={{ padding: 4 }}
                                >
                                  <span className="material-symbols-outlined icon-sm">edit</span>
                                </button>
                                <button type="button" title="Xóa vấn đề này" onClick={(e) => handleDeleteCustomFault(f.id, e)} className="btn btn--outline text-primary" style={{ padding: 4 }}>
                                  <span className="material-symbols-outlined icon-sm">delete</span>
                                </button>
                              </div>
                            </div>
                          )}

                          <div className="flex items-start gap-3">
                            <div className={`fault-icon-box ${isSelected ? 'fault-icon-box--selected' : ''}`} style={{ width: 36, height: 36 }}>
                              <span className="material-symbols-outlined icon-md">{f.icon}</span>
                            </div>
                            <div style={{ flex: 1 }}>
                              <h3 style={{ fontSize: 13.5, fontWeight: 700 }}>{f.title}</h3>
                              <p className="text-muted mt-1" style={{ fontSize: 12, lineHeight: 1.45 }}>
                                {f.description}
                              </p>
                            </div>
                          </div>
                        </div>

                        <div className="fault-card-footer">
                          <div>
                            <span className="text-primary font-bold" style={{ fontSize: 12.5 }}>
                              {f.basePrice.toLocaleString('vi-VN')} đ
                            </span>
                            {f.isCustom && (
                              <span className="text-muted" style={{ fontSize: 10, display: 'block' }}>
                                (Dự toán tạm tính)
                              </span>
                            )}
                          </div>
                          <span className="material-symbols-outlined icon-md text-primary">{isSelected ? 'radio_button_checked' : 'radio_button_unchecked'}</span>
                        </div>
                      </div>
                    );
                  })}

                  {/* Dedicated Card: + Thêm Vấn Đề Khác */}
                  <div onClick={() => handleOpenAddCustomModal()} className="custom-fault-card">
                    <div className="flex items-start gap-3">
                      <div className="fault-icon-box fault-icon-box--selected" style={{ width: 36, height: 36 }}>
                        <span className="material-symbols-outlined icon-md">add_circle</span>
                      </div>
                      <div>
                        <h3 className="flex items-center gap-2" style={{ fontSize: 13.5, fontWeight: 700 }}>
                          <span>+ Thêm Vấn Đề Khác</span>
                          <span className="badge badge--orange" style={{ fontSize: 10, padding: '1px 6px' }}>
                            Mới
                          </span>
                        </h3>
                        <p className="text-muted mt-1" style={{ fontSize: 12, lineHeight: 1.45 }}>
                          Không có lỗi trong danh mục? Nhấn để tự nhập sự cố cụ thể của xe bạn
                        </p>
                      </div>
                    </div>

                    <div className="fault-card-footer">
                      <span className="text-muted" style={{ fontSize: 11.5 }}>
                        Tự nhập mô tả &amp; dự toán
                      </span>
                      <span className="text-primary font-bold flex items-center gap-1" style={{ fontSize: 12 }}>
                        <span>Nhập sự cố</span>
                        <span className="material-symbols-outlined icon-sm">arrow_forward</span>
                      </span>
                    </div>
                  </div>
                </div>

                {/* Custom Selection Callout */}
                {currentFault.isCustom && (
                  <div className="callout-warning anim-fade-in">
                    <span className="material-symbols-outlined icon-md text-warning shrink-0">info</span>
                    <div style={{ flex: 1 }}>
                      <div className="font-bold" style={{ color: '#78350f' }}>
                        Đang chọn sự cố tùy chỉnh: "{currentFault.title}"
                      </div>
                      <p className="mt-1" style={{ color: '#92400e', lineHeight: 1.5 }}>
                        Kỹ thuật viên của <strong>{selectedGarage.name}</strong> sẽ gọi điện trực tiếp sau 30 giây để xác nhận tình trạng và chuẩn bị đúng linh kiện / dụng cụ thay thế.
                      </p>
                    </div>
                    <button type="button" onClick={() => handleOpenAddCustomModal(currentFault)} className="btn btn--outline" style={{ backgroundColor: '#fde68a', color: '#451a03', borderColor: '#fcd34d', fontSize: 11, padding: '6px 10px' }}>
                      Sửa sự cố
                    </button>
                  </div>
                )}

                {/* Dịch vụ bổ trợ */}
                <div className="pt-3 border-top-soft flex-col gap-2">
                  <span className="font-bold text-navy" style={{ fontSize: 11.5, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                    Dịch vụ bổ trợ đi kèm:
                  </span>
                  <div className="flex-col gap-2">
                    <label className="addon-row">
                      <div className="flex items-center gap-2">
                        <input type="checkbox" checked={addonTireAir} onChange={(e) => setAddonTireAir(e.target.checked)} style={{ accentColor: 'var(--color-primary)', width: 16, height: 16 }} />
                        <span style={{ fontSize: 12.5, fontWeight: 500 }}>Bơm lốp điện tử &amp; cân áp suất 4 bánh bằng khí nén</span>
                      </div>
                      <span className="text-success font-bold" style={{ fontSize: 12 }}>
                        Miễn phí đi kèm
                      </span>
                    </label>

                    <label className="addon-row">
                      <div className="flex items-center gap-2">
                        <input type="checkbox" checked={addonEcu} onChange={(e) => setAddonEcu(e.target.checked)} style={{ accentColor: 'var(--color-primary)', width: 16, height: 16 }} />
                        <span style={{ fontSize: 12.5, fontWeight: 500 }}>Quét mã lỗi chẩn đoán hộp điều khiển ECU qua cổng OBD-II</span>
                      </div>
                      <span className="text-primary font-bold" style={{ fontSize: 12 }}>
                        +50.000 đ
                      </span>
                    </label>
                  </div>
                </div>
              </div>

              {/* Step 2: Thông tin phương tiện & vị trí */}
              <div className="card card--padded flex-col gap-4">
                <div className="flex items-center gap-3">
                  <span className="step-badge">2</span>
                  <h2 style={{ fontSize: 16, fontWeight: 700 }}>Thông Tin Phương Tiện &amp; Vị Trí Hiện Tại</h2>
                </div>

                <div className="grid-2">
                  <div>
                    <label className="input-label">Hãng xe &amp; Dòng xe</label>
                    <input type="text" value={carModel} onChange={(e) => setCarModel(e.target.value)} required placeholder="VD: Mazda CX-5 2022..." className="input-field" />
                  </div>
                  <div>
                    <label className="input-label">Biển kiểm soát</label>
                    <input type="text" value={carPlate} onChange={(e) => setCarPlate(e.target.value)} required placeholder="VD: 30H - 869.24" className="input-field font-bold text-primary" style={{ textTransform: 'uppercase' }} />
                  </div>
                </div>

                <div>
                  <label className="input-label">Địa chỉ xảy ra sự cố (Tự động lấy qua định vị)</label>
                  <div style={{ position: 'relative' }}>
                    <input type="text" value={locationAddress} onChange={(e) => setLocationAddress(e.target.value)} required className="input-field" style={{ paddingRight: 38 }} />
                    <span className="material-symbols-outlined icon-md text-primary" style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)' }}>
                      pin_drop
                    </span>
                  </div>
                </div>

                <div>
                  <label className="input-label">Ghi chú chi tiết điểm đỗ (Cột mốc, làn đường)</label>
                  <input type="text" value={locationNote} onChange={(e) => setLocationNote(e.target.value)} placeholder="VD: Cạnh cây xăng Petrolimex số 34, đỗ sát lề đường..." className="input-field" />
                </div>
              </div>

              {/* Step 3: Mô tả tình trạng & hình ảnh */}
              <div className="card card--padded flex-col gap-4">
                <div className="flex items-center gap-3">
                  <span className="step-badge">3</span>
                  <h2 style={{ fontSize: 16, fontWeight: 700 }}>Mô Tả Tình Trạng &amp; Hình Ảnh Hiện Trường</h2>
                </div>

                <div>
                  <label className="input-label">Mô tả triệu chứng cụ thể</label>
                  <textarea rows={3} value={symptomText} onChange={(e) => setSymptomText(e.target.value)} placeholder="Mô tả hiện tượng xe (tiếng kêu, mùi khét, đèn cảnh báo táp-lô)..." className="textarea-field" />
                </div>

                <div className="flex-col gap-2">
                  <div className="flex items-center justify-between" style={{ fontSize: 12 }}>
                    <span className="font-bold text-navy">Ảnh hiện trường đính kèm ({attachedPhotos.length}/4)</span>
                    <span className="text-muted">Giúp KTV chuẩn bị đúng dụng cụ</span>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    {attachedPhotos.map((photo, idx) => (
                      <div key={idx} className="photo-thumb-wrap">
                        <img alt={`Ảnh hiện trường ${idx + 1}`} src={photo} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        <button type="button" onClick={() => handleRemovePhoto(idx)} className="photo-remove-btn" title="Xóa ảnh">
                          <span className="material-symbols-outlined" style={{ fontSize: 13 }}>
                            close
                          </span>
                        </button>
                      </div>
                    ))}

                    {attachedPhotos.length < 4 && (
                      <button type="button" onClick={handleAddPhoto} className="photo-add-btn">
                        <span className="material-symbols-outlined icon-lg">add_a_photo</span>
                        <span className="font-bold" style={{ fontSize: 10.5 }}>
                          Thêm ảnh
                        </span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Sticky Cost Ledger */}
            <div className="col-span-5 sticky-col flex-col gap-6">
              {/* Route Map Preview */}
              <div className="card" style={{ overflow: 'hidden' }}>
                <div className="map-header">
                  <div className="flex items-center gap-2">
                    <span className="live-dot live-dot--success" />
                    <span className="font-bold text-navy" style={{ fontSize: 12.5 }}>
                      Lộ Trình Tiếp Cận Dự Kiến
                    </span>
                  </div>
                  <span className="text-primary font-bold" style={{ fontSize: 12 }}>
                    ~{selectedGarage.estimatedMinutes} phút
                  </span>
                </div>
                <div className="map-canvas map-canvas--wide">
                  <img alt="Map route preview" className="map-img" src={APP_ASSETS.mapRoute} />
                  <div className="map-hud-float" style={{ top: 12, bottom: 'auto', left: 12, padding: '6px 12px' }}>
                    <span style={{ color: 'var(--color-primary-soft)', fontWeight: 700 }}>Xe cứu hộ #04</span> đang ở cách 1.8km
                  </div>
                </div>
              </div>

              {/* Price Calculation Ledger */}
              <div className="card card--padded flex-col gap-4">
                <div className="flex items-center justify-between pb-3 border-bottom-soft">
                  <h2 style={{ fontSize: 16, fontWeight: 700 }}>Dự Toán Chi Phí Minh Bạch</h2>
                  <span className="badge badge--success" style={{ fontSize: 11, borderRadius: 6 }}>
                    Chuẩn niêm yết
                  </span>
                </div>

                <div>
                  <div className="ledger-row">
                    <span className="text-muted">{currentFault.title}</span>
                    <span className="font-bold text-navy">{faultPrice.toLocaleString('vi-VN')} đ</span>
                  </div>
                  <div className="ledger-row">
                    <div className="flex items-center gap-2">
                      <span className="text-muted">Phí di chuyển cơ động (1.8 km)</span>
                      <span className="badge badge--success" style={{ fontSize: 10, padding: '2px 6px', borderRadius: 4 }}>
                        Free &lt;3km
                      </span>
                    </div>
                    <span className="font-bold text-navy">0 đ</span>
                  </div>
                  {addonEcu && (
                    <div className="ledger-row">
                      <span className="text-muted">Quét mã lỗi OBD-II ECU</span>
                      <span className="font-bold text-navy">50.000 đ</span>
                    </div>
                  )}
                  <div className="ledger-row">
                    <span className="text-muted">Phụ phí trực ban đêm / mưa gió</span>
                    <span className="font-bold text-success">0 đ (Ban ngày)</span>
                  </div>
                </div>

                <div className="pt-3 border-top-soft flex items-end justify-between">
                  <div>
                    <span className="text-muted" style={{ fontSize: 12 }}>
                      Tổng thanh toán trọn gói
                    </span>
                    <div className="text-primary font-extrabold" style={{ fontSize: 28 }}>
                      {grandTotal.toLocaleString('vi-VN')}{' '}
                      <span className="text-muted" style={{ fontSize: 14, fontWeight: 400 }}>
                        VNĐ
                      </span>
                    </div>
                  </div>
                  <span className="text-muted" style={{ fontSize: 11 }}>
                    Đã gồm VAT
                  </span>
                </div>

                {/* Payment Methods */}
                <div className="flex-col gap-2 pt-2">
                  <span className="font-bold text-navy" style={{ fontSize: 12 }}>
                    Phương thức thanh toán:
                  </span>
                  <div className="grid-2" style={{ gap: 8 }}>
                    <button type="button" onClick={() => setPaymentMethod('cash')} className={`pay-btn ${paymentMethod === 'cash' ? 'pay-btn--active' : ''}`}>
                      <span className="material-symbols-outlined icon-md">payments</span>
                      Tiền mặt khi xong
                    </button>
                    <button type="button" onClick={() => setPaymentMethod('vietqr')} className={`pay-btn ${paymentMethod === 'vietqr' ? 'pay-btn--active' : ''}`}>
                      <span className="material-symbols-outlined icon-md">qr_code_scanner</span>
                      Quét VietQR 24/7
                    </button>
                  </div>
                </div>

                <button type="submit" disabled={isSubmitting} className="btn btn--primary btn--lg btn--full">
                  {isSubmitting ? (
                    <>
                      <span className="material-symbols-outlined icon-md anim-spin">progress_activity</span>
                      <span>ĐANG ĐIỀU PHỐI XE...</span>
                    </>
                  ) : (
                    <>
                      <span className="material-symbols-outlined icon-md">emergency_share</span>
                      <span>XÁC NHẬN GỬI YÊU CẦU CỨU HỘ</span>
                    </>
                  )}
                </button>

                <p className="text-muted text-center" style={{ fontSize: 11, lineHeight: 1.55 }}>
                  Cam kết không tự ý thu thêm phụ phí ngoài bảng kê. Kỹ thuật viên lập phiếu nghiệm thu có chữ ký trước khi thanh toán.
                </p>
              </div>

              {/* Emergency Hotline Widget */}
              <div className="card flex items-center justify-between" style={{ padding: 16, backgroundColor: 'var(--color-surface-soft)' }}>
                <div className="flex items-center gap-3">
                  <div
                    className="flex items-center justify-center"
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: 12,
                      backgroundColor: 'var(--color-primary)',
                      color: '#ffffff',
                    }}
                  >
                    <span className="material-symbols-outlined icon-lg">phone_in_talk</span>
                  </div>
                  <div>
                    <h3 style={{ fontSize: 12.5, fontWeight: 700 }}>Cần tư vấn kỹ thuật ngay?</h3>
                    <p className="text-primary font-bold" style={{ fontSize: 12.5 }}>
                      Hotline cứu hộ: 1900 6868
                    </p>
                  </div>
                </div>
                <a href="tel:19006868" className="btn btn--outline" style={{ fontSize: 12, padding: '7px 12px' }}>
                  Gọi ngay
                </a>
              </div>
            </div>
          </div>
        </form>
      </div>

      {/* Modal: Thêm / Chỉnh sửa vấn đề khác */}
      {showAddCustomModal && (
        <div className="modal-backdrop anim-fade-in">
          <div className="modal-box flex-col gap-5">
            <div className="flex items-center justify-between pb-3 border-bottom-soft">
              <div className="flex items-center gap-3">
                <div className="fault-icon-box fault-icon-box--selected">
                  <span className="material-symbols-outlined icon-lg">{editingFaultId ? 'edit_note' : 'add_circle'}</span>
                </div>
                <div>
                  <h2 style={{ fontSize: 17, fontWeight: 700 }}>{editingFaultId ? 'Chỉnh Sửa Vấn Đề Tùy Chỉnh' : 'Thêm Vấn Đề / Sự Cố Cứu Hộ Khác'}</h2>
                  <p className="text-muted mt-1" style={{ fontSize: 12 }}>
                    Nhập sự cố hoặc chọn nhanh gợi ý thường gặp bên dưới
                  </p>
                </div>
              </div>
              <button type="button" onClick={() => setShowAddCustomModal(false)} className="btn btn--outline" style={{ borderRadius: '50%', width: 32, height: 32, padding: 0 }}>
                <span className="material-symbols-outlined icon-md">🗙</span>
              </button>
            </div>

            {/* Quick Suggestion Chips */}
            <div className="flex-col gap-2">
              <span className="font-bold text-navy" style={{ fontSize: 11.5, textTransform: 'uppercase' }}>
                Gợi ý nhanh các sự cố thường gặp:
              </span>
              <div className="flex flex-wrap gap-2">
                {SUGGESTED_CUSTOM_ISSUES.map((sug) => (
                  <button key={sug.title} type="button" onClick={() => handleSelectSuggestion(sug)} className={`vehicle-chip ${customTitle === sug.title ? 'vehicle-chip--active' : ''}`} style={{ padding: '6px 10px', fontSize: 11.5 }}>
                    <span className="material-symbols-outlined icon-sm">{sug.icon}</span>
                    <span>{sug.title}</span>
                  </button>
                ))}
              </div>
            </div>

            <form onSubmit={handleSaveCustomFault} className="flex-col gap-4">
              {customError && (
                <div
                  className="flex items-center gap-2"
                  style={{
                    padding: 12,
                    borderRadius: 12,
                    backgroundColor: 'var(--color-danger-bg)',
                    border: '1px solid var(--color-danger-border)',
                    color: 'var(--color-danger)',
                    fontSize: 12,
                  }}
                >
                  <span className="material-symbols-outlined icon-sm">error</span>
                  <span>{customError}</span>
                </div>
              )}

              <div>
                <label className="input-label">
                  Tên vấn đề / sự cố <span className="text-primary">*</span>
                </label>
                <input
                  type="text"
                  value={customTitle}
                  onChange={(e) => {
                    setCustomTitle(e.target.value);
                    if (customError) setCustomError('');
                  }}
                  placeholder="VD: Quên chìa khóa trong xe, kẹt khóa cửa..."
                  className="input-field"
                  required
                />
              </div>

              <div>
                <label className="input-label">Mô tả ngắn hiện trạng &amp; dụng cụ cần chuẩn bị</label>
                <textarea rows={2} value={customDesc} onChange={(e) => setCustomDesc(e.target.value)} placeholder="VD: Xe bị quên chìa khóa trong khoang lái, cần dụng cụ bơm khí..." className="textarea-field" />
              </div>

              <div className="grid-2">
                <div>
                  <label className="input-label">Dự toán chi phí tạm tính (VNĐ)</label>
                  <input type="number" step="10000" min="50000" value={customPrice} onChange={(e) => setCustomPrice(Number(e.target.value))} className="input-field font-bold text-primary" />
                  <span className="text-muted mt-1" style={{ fontSize: 10.5, display: 'block' }}>
                    Đã gồm công thợ đến kiểm tra tận nơi
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3 pt-3 border-top-soft">
                <button type="button" onClick={() => setShowAddCustomModal(false)} className="btn btn--outline" style={{ flex: 1, padding: '12px 16px' }}>
                  Hủy bỏ
                </button>
                <button type="submit" className="btn btn--primary" style={{ flex: 1, padding: '12px 16px'}}>
                  <span className="material-symbols-outlined">Chấp nhận</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Success / Dispatch Confirmation Modal */}
      {showSuccessModal && generatedOrder && (
        <div className="modal-backdrop anim-fade-in">
          <div className="modal-box modal-box--md text-center flex-col gap-5">
            <div
              className="flex items-center justify-center"
              style={{
                width: 64,
                height: 64,
                borderRadius: 16,
                backgroundColor: 'var(--color-success-bg)',
                color: 'var(--color-success-dark)',
                margin: '0 auto',
                boxShadow: '0 0 0 8px #f0fdf4',
              }}
            >
              <span className="material-symbols-outlined icon-xl">check_circle</span>
            </div>

            <div className="flex-col gap-2">
              <span className="text-primary font-bold" style={{ fontSize: 12, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                MÃ ĐƠN CỨU HỘ: #{generatedOrder.orderId}
              </span>
              <h2 style={{ fontSize: 20, fontWeight: 700 }}>Đã Tiếp Nhận &amp; Điều Đội Cứu Hộ!</h2>
              <p className="text-muted" style={{ fontSize: 12.5, lineHeight: 1.6 }}>
                Kỹ thuật viên <strong>{generatedOrder.mechanic.name}</strong> ({generatedOrder.mechanic.vehiclePlate}) từ <strong>{selectedGarage.name}</strong> đã xuất phát và dự kiến đến sau <strong>~{selectedGarage.estimatedMinutes} phút</strong>.
              </p>
            </div>

            <div
              className="flex-col gap-2"
              style={{
                backgroundColor: 'var(--color-surface-soft)',
                padding: 16,
                borderRadius: 16,
                textAlign: 'left',
                fontSize: 12.5,
              }}
            >
              <div className="flex justify-between">
                <span className="text-muted">Phương tiện:</span>
                <span className="font-bold text-navy">{generatedOrder.carModel}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted">Biển số:</span>
                <span className="font-bold text-primary">{generatedOrder.carPlate}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted">Chi phí tạm tính:</span>
                <span className="font-bold text-primary">{grandTotal.toLocaleString('vi-VN')} đ</span>
              </div>
            </div>

            <div className="flex-col gap-2">
              <button type="button" onClick={handleProceedToTracking} className="btn btn--primary btn--lg btn--full">
                <span>Theo dõi lộ trình di chuyển ngay</span>
                <span className="material-symbols-outlined icon-sm">➔</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowSuccessModal(false);
                  onNavigate('home');
                }}
                className="btn btn--outline btn--full"
              >
                Về trang chủ
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
