// Thông tin đám cưới dùng chung cho cả 2 thiệp. Sửa ở đây thì cả 2 thiệp cùng đổi.
const THONG_TIN = {
  chuRe: "Tiến Nam",
  coDau: "Minh Hường",
  nhaTrai: { ong: "Nguyễn Minh Trường", ba: "Mai Thị Nguồn" },
  nhaGai: { ong: "Đinh Văn Cơ", ba: "Trần Thị Ngoan" },
  // Tên lễ in trên từng thiệp
  tenLe: { trai: "Lễ Thành Hôn", gai: "Lễ Vu Quy" },
  thoiDiem: "2027-01-16T11:00:00+07:00",
  gio: "11h00",
  thu: "Thứ Bảy",
  ngay: "16",
  thangNam: "01 / 2027",
  amLich: "Tức ngày 09 tháng 12 năm Bính Ngọ",
  noi: "Nhà hàng Trường Nguyệt 1",
  diaChi: ["Số 513 Trần Quốc Tảng", "Phường Cửa Ông", "Thành phố Quảng Ninh"],

  // true: lấy ảnh thẳng từ thư mục Drive của bên photo (bản nháp)
  // false: lấy ảnh trong thư mục "anh" cạnh file này (bản gửi khách)
  anhTuDrive: false,
  anh: {
    "0M7A0003": "1EUHiHXnpP1Kw9TvMA_9jVkeYxPiVuVPA",
    "0M7A0022": "1ODPskUz7D-nxyRjalEgaEeGL0doIoJw8",
    "0M7A0056": "1egUycmKfkX9zU0KCk59HHzEbl-LkiC4w",
    "0M7A9581": "1muSGNjCqT_E8J5kDuHAg0KUQEU3BrAut",
    "0M7A9679": "1cCWVjVBa7J0q8yiY5Y1xx5FY_2McPTX8",
    "0M7A9689": "1v7aLBI-lGWZUDOtbJZ2MzA0MxiOW3IIi",
    "0M7A9721": "19gBh2QOthAiQhNOvLJqAaoE86RVruRZn",
    "0M7A9754": "1po1N3YfaOdn1ALbis84a2wc6CWNllogz",
    "0M7A9818": "12av-C5QNd0p9rThoUkQ7YxgqoRSFp1N_",
    "0M7A9878": "1kuXoBeBDeMxcetwKL7kP7eR-kl9xgvsY",
    "0M7A9901": "1ezCq6DHRnfo-IZTtZBKgr1SqkfBjKCX9",
    "0M7A9918": "1qkF7yaKFpzEQM_Np20BgufuSSzmV0hRL",
    // 5 ảnh dưới lấy từ thư mục file gốc; bản đã chỉnh sáng, mịn chỉ có trong thư mục "anh"
    "0M7A9607": "1xCfod2hdFaSjotMvSYBEdtzRbgPZdiDj",
    "0M7A9694": "1dOLr-rv1R6s6KWhxJPuTA_vz6_hoUoc_",
    "0M7A9781": "1cJhjv_2_G7dfQcu0mX3nNLDm4AotzEem",
    "0M7A9833": "1hPw2qeg61QstMLn219Uj-Dm5sgB6RwQy",
    "0M7A9924": "1uujSlwikaE3kZxy2V4BKRGq0RisGsLip"
  },
  anhDau: "0M7A9581",      // ảnh lớn đầu thiệp
  anhDoi: "0M7A9721",      // ảnh ngang nguyên vẹn, phía trên tên cô dâu chú rể
  // Ảnh hoa trắng xanh nằm ở đầu thiệp: ngay dưới ảnh ngang, và ngay trước lời kính mời
  anhDauThiep: [["0M7A9679"], ["0M7A9689"], ["0M7A9607"], ["0M7A9694"]],
  anhTruocMoi: [["0M7A9754"], ["0M7A9781"]],
  // Album: "ngang" hoặc "don" chiếm cả hàng, "ba" xếp 3 ảnh một hàng, còn lại 2 ảnh một hàng
  album: [
    // Phông đỏ
    ["0M7A9878", "ngang"], ["0M7A9818", "ba"], ["0M7A9901", "ba"], ["0M7A9918", "ba"],
    ["0M7A9833"], ["0M7A9924"],
    // Áo dài
    ["0M7A0003", "ngang"], ["0M7A0056"], ["0M7A0022"]
  ],

  // Thiệp nhà gái: chỉ 12 ảnh ban đầu (kể cả ảnh đầu thiệp). "giua": một ảnh đứng giữa hàng
  anhDauThiepGai: [["0M7A9721", "ngang"], ["0M7A9679"], ["0M7A9689"], ["0M7A9754", "giua"]],
  albumGai: [["0M7A9878", "ngang"], ["0M7A9818", "ba"], ["0M7A9901", "ba"], ["0M7A9918", "ba"], ["0M7A0003", "ngang"], ["0M7A0056"], ["0M7A0022"]],

  // Ảnh có tiền đô la rơi phủ lên trên (tệp ảnh giữ nguyên). Các làn rơi trong thiep.js đo riêng cho ảnh này để tránh khuôn mặt.
  anhTienRoi: "0M7A0022",

  // Nhạc: chép file bài hát vào cạnh file này, đặt tên nhac.mp3 hoặc nhac.m4a. Chưa có file thì phát bản Canon.
  // Địa chỉ nhận xác nhận tham dự và lời chúc (Google Sheet riêng). Để trống thì thiệp không hiện phần này.
  nhanTraLoi: "https://script.google.com/macros/s/AKfycbwel-tNq3FMX5B520UDJ4snpehMZvkchdb5E_V56Ub-7LqwtpHV5yX84leq4a_3iS1g/exec",

  nhac: ["nhac.mp3", "nhac.m4a"],
  // Thiệp nhà gái: bài Ngày Đầu Tiên, đã cắt bắt đầu từ giây thứ 9
  nhacGai: ["nhac-gai.mp3?v=10"]
};
