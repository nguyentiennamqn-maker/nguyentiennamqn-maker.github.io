(() => {
  const T = THONG_TIN, laTrai = document.body.dataset.ben === "trai";
  const hy = `<svg class="hy" viewBox="0 0 100 100" aria-hidden="true"><path d="M5 13H95M27 3V26M73 3V26M12 26H42M58 26H88M14 35H40V48H14ZM60 35H86V48H60ZM20 52L23 61M34 52L31 61M66 52L69 61M80 52L77 61M3 64H97M12 75H42V94H12ZM58 75H88V94H58Z"/></svg>`;
  const goc = ["a", "b", "c", "d"].map(k => `<svg class="goc ${k}" viewBox="0 0 46 46" aria-hidden="true"><path stroke="none" d="M0 0H46V46H0Z"/><path fill="none" d="M46 1H1V46M46 9H9V46M9 37H37V9M17 29H29V17H17V23"/></svg>`).join("");
  const re = { ten: T.chuRe, ho: "Nhà trai", cm: T.nhaTrai }, dau = { ten: T.coDau, ho: "Nhà gái", cm: T.nhaGai };
  const [mot, hai] = laTrai ? [re, dau] : [dau, re];
  const tenLe = laTrai ? T.tenLe.trai : T.tenLe.gai;
  const ten = `<span>${mot.ten}</span><span class="va">&amp;</span><span>${hai.ten}</span>`;
  const anh = (k, w) => T.anhTuDrive ? `https://drive.google.com/thumbnail?id=${T.anh[k]}&sz=w${w}` : `anh/${k}.jpg`;
  const nguoi = h => `<div><p class="ten">${h.ten}</p><p><small>Ông</small>${h.cm.ong}</p><p><small>Bà</small>${h.cm.ba}</p></div>`;
  const diaDiem = encodeURIComponent([T.noi, ...T.diaChi].join(", "));

  const NHAC = laTrai ? T.nhac : T.nhacGai;

  // Lịch quanh ngày cưới: hai ngày trước, hai ngày sau
  const NG = new Date(T.thoiDiem), quanh = d => new Date(+NG + d * 864e5).toLocaleDateString("en-GB", { day: "numeric", timeZone: "Asia/Ho_Chi_Minh" });
  const thang = parseInt(T.thangNam), nam = T.thangNam.slice(-4), [chuLe, tenChinh] = [tenLe.split(" ")[0], tenLe.split(" ").slice(1).join(" ")];
  const noiChu = `<p class="noi-chu"><span>${chuLe}</span>${tenChinh}</p>`;
  const nhaAi = h => `<div><p class="nhan">${h.ho}</p><p>Ông ${h.cm.ong}</p><p>Bà ${h.cm.ba}</p><hr><p class="nhan">${h === re ? "Chú rể" : "Cô dâu"}</p><p class="ten">${h.ten}</p></div>`;
  const traLoi = T.nhanTraLoi ? `<section class="phan tra-loi"><h2>Xác nhận tham dự</h2>
        <p class="hoi"><strong></strong> Kính mong Quý khách vui lòng xác nhận tham dự để gia đình chúng tôi được đón tiếp chu đáo.</p>
        <div class="chon"><button data-den="Tham dự">Tham dự</button><button data-den="Không tham dự">Không tham dự</button></div>
        <p class="bao" role="status"></p><div class="cung" hidden><label for="tl-cung">Quý khách vui lòng cho biết số người đi cùng ạ.</label><div class="o-cung"><input id="tl-cung" type="number" inputmode="numeric" min="0" max="20" step="1" aria-describedby="cung-chu"><button class="nut">Xác nhận</button></div><p id="cung-chu" class="rieng">Quý khách đi một mình thì ghi số 0.</p><p class="bao-cung" role="status"></p></div><button class="doi-y" hidden>Đổi câu trả lời</button>
        <div class="tiep"><a class="lich" target="_blank" rel="noopener">Thêm vào lịch</a>
          <div class="thu"><label for="tl-chuc">Gửi lời chúc tới cô dâu chú rể</label>
            <textarea id="tl-chuc" rows="4" maxlength="1000" aria-describedby="tl-rieng"></textarea>
            <p id="tl-rieng" class="rieng">Lời chúc chỉ cô dâu và chú rể đọc được.</p>
            <button class="nut">Gửi lời chúc</button><p class="bao-chuc" role="status"></p></div>
          <div class="phong-bi" hidden><div class="bi"><i></i>${hy}</div><p>Lời chúc đã tới tay cô dâu chú rể</p><button class="sua">Sửa lời chúc</button></div></div></section>` : "";
  const thanGai = `
      <header class="dau"><i class="cum hoa-e"></i><i class="cum hoa-f"></i>${noiChu}<p class="ten"><span>${mot.ten}</span><b>&amp;</b><span>${hai.ten}</span></p>
        <img src="${anh(T.anhDau, 1200)}" alt="${T.chuRe} và ${T.coDau}"><i class="cum hoa-g"></i></header>
      <section class="giay moi"><i class="mep tren"></i><p class="nhan">Trân trọng kính mời</p><strong>Quý khách</strong>
        <p>tới dự bữa tiệc chung vui mừng</p><p class="le">${tenLe}</p><p>${mot.ten} và ${hai.ten}</p>
        <div class="nguoi">${nhaAi(mot)}${nhaAi(hai)}</div></section>
      <section class="giay ngay-cuoi"><p class="nhan">Ngày cưới</p><h2>Ngày chung đôi</h2>
        <div class="tim-lich"><span>${quanh(-2)}</span><span>${quanh(-1)}</span><strong><svg viewBox="0 0 148 136" aria-hidden="true"><defs><radialGradient id="tim" cx=".34" cy=".24" r=".9"><stop offset="0" stop-color="#d92a36"/><stop offset=".5" stop-color="#ae1321"/><stop offset="1" stop-color="#720a15"/></radialGradient></defs><path fill="url(#tim)" d="M74 134C52 112 3 84 3 42C3 17 21 2 41 2C56 2 68 11 74 24C80 11 92 2 107 2C127 2 145 17 145 42C145 84 96 112 74 134Z"/><text x="74" y="81" text-anchor="middle">${T.ngay}</text></svg><i class="an">${T.ngay}</i></strong><span>${quanh(1)}</span><span>${quanh(2)}</span></div>
        <p class="thang">Tháng ${thang}</p><p class="nam">${nam}</p><p class="am-lich">${T.thu}, ${T.amLich[0].toLowerCase() + T.amLich.slice(1)}</p></section>
      <section class="giay noi-cuoi"><div class="khung-hoa"><p class="nhan">Địa điểm tổ chức</p><h2>Nơi chung vui</h2>
        <p class="nhan">${tenLe}</p><p class="gio">${T.gio}</p><p class="nhan">${T.thu} · ${T.ngay}.${T.thangNam.replace(" / ", ".")}</p>
        <p class="noi">${T.noi}</p><p>${T.diaChi.join("<br>")}</p>
        <a class="nut" href="https://www.google.com/maps/search/?api=1&query=${diaDiem}" target="_blank" rel="noopener">Xem đường đi</a></div>
        <iframe class="ban-do" title="Bản đồ ${T.noi}" loading="lazy" src="https://www.google.com/maps?q=${diaDiem}&hl=vi&z=15&output=embed"></iframe></section>
      <section class="do-tham dem-nguoc"><i class="mep duoi lat"></i><div class="ren"><h2 id="dem-tua">Cùng đếm ngược tới ngày vui</h2><div class="dem">
        ${["Ngày", "Giờ", "Phút", "Giây"].map(x => `<div><b>0</b>${x}</div>`).join("")}</div></div></section>
      <section class="giay doi"><i class="mep tren"></i><p class="nhan">Đôi mình</p><h2 class="ten-doi">${T.chuRe} &amp; ${T.coDau}</h2><div class="album dau-thiep"></div><i class="cum hoa-h"></i></section>
      <section class="giay anh-cuoi"><p class="nhan">Album ảnh</p><h2>Khoảnh khắc</h2><p>Chạm vào ảnh để xem lớn</p><div class="album chinh"></div></section>
      ${traLoi}
      <footer class="ket do-tham"><i class="mep duoi lat"></i><i class="cum hoa-k"></i><p>Sự hiện diện của Quý khách<br>là niềm vinh hạnh cho gia đình chúng tôi</p><p class="ten">Trân trọng cảm ơn!</p></footer>`;

  document.body.classList.add("dong");
  // Nhà gái: tờ giấy xé mép giữa hoa (kiểu dáng ở nha-gai.css). Nhà trai: tấm biển trên hai cánh cửa.
  document.body.insertAdjacentHTML("afterbegin", (laTrai ? "" : `
    <div class="bia to-thiep"><i class="mo-xa a"></i><i class="mo-xa b"></i>
      <div class="giay-bia"><i class="mep tren"></i><i class="mep duoi"></i><p class="nhan">Thư mời</p>${noiChu}<p class="ten">${ten}</p>
        <p class="ngay-bia">${T.ngay} · ${T.thangNam.replace(" / ", " · ")}</p><p class="loi-moi">Trân trọng kính mời <strong>Quý khách</strong></p>
        <i class="cum hoa-a"></i><i class="cum hoa-b"></i><i class="cum hoa-c"></i><i class="cum hoa-d"></i></div>
      <button class="nut" id="mo">Chạm để mở thiệp</button></div>`) + (!laTrai ? "" : `
    <div class="bia"><div class="canh trai"></div><div class="canh phai"></div>
      <div class="bien"><svg class="nen" viewBox="0 0 320 540" preserveAspectRatio="none" aria-hidden="true">
        <path fill="#7d1015" d="M36 0H284A36 36 0 0 0 320 36V504A36 36 0 0 0 284 540H36A36 36 0 0 0 0 504V36A36 36 0 0 0 36 0Z"/>
        <path fill="none" stroke="#ecc987" d="M46 12H274A40 40 0 0 0 308 46V494A40 40 0 0 0 274 528H46A40 40 0 0 0 12 494V46A40 40 0 0 0 46 12Z"/></svg>
      ${hy}<p class="loi-moi">Trân trọng kính mời <strong>Quý khách</strong> tới dự tiệc cưới</p><p class="ten">${ten}</p>
      <button class="nut" id="mo">Mở thiệp</button></div></div>`) + `
    <main class="thiep" inert>${laTrai ? `
      <header class="dau"><img src="${anh(T.anhDau, 1200)}" alt="${T.chuRe} và ${T.coDau}">
        <div><h1>${tenLe}</h1><p class="ten">${mot.ten}<br>&amp; ${hai.ten}</p></div></header>
      <section class="doi"><div class="tua-doi"><p>Đôi mình</p><h2 class="ten-doi">${T.chuRe} &amp; ${T.coDau}</h2></div><img src="${anh(T.anhDoi, 1600)}" alt="${T.chuRe} và ${T.coDau}"><div class="album dau-thiep"></div><div class="nguoi">${nguoi(mot)}${nguoi(hai)}</div><div class="album truoc-moi"></div></section>
      <section class="moi"><p>Trân trọng kính mời</p><strong>Quý khách</strong></section>
      <section class="tiec"><div class="khung">${goc}</div>${hy}
        <p>tới dự bữa tiệc chung vui mừng</p><h2>${tenLe}</h2><p class="hai-ten">${mot.ten} và ${hai.ten}</p>
        <div class="ngay"><div>${T.thu}</div><strong>${T.ngay}</strong><div>${T.thangNam}</div></div>
        <p class="gio">Vào hồi ${T.gio}</p><p class="am-lich">(${T.amLich})</p>
        <p class="noi">${T.noi}</p><p>${T.diaChi.join("<br>")}</p></section>
      <section class="phan"><h2>Đường tới nhà hàng</h2>
        <iframe class="ban-do" title="Bản đồ ${T.noi}" loading="lazy" src="https://www.google.com/maps?q=${diaDiem}&hl=vi&z=15&output=embed"></iframe>
        <a class="nut" href="https://www.google.com/maps/search/?api=1&query=${diaDiem}" target="_blank" rel="noopener">Xem đường đi</a></section>
      <section class="phan dem-nguoc"><h2 id="dem-tua">Cùng đếm ngược tới ngày vui</h2><div class="dem">
        ${["Ngày", "Giờ", "Phút", "Giây"].map(x => `<div><b>0</b>${x}</div>`).join("")}</div></section>
      <section class="anh-cuoi phan"><h2>Khoảnh khắc</h2><div class="album chinh"></div></section>
      ${traLoi}
      <footer class="ket"><p>Sự hiện diện của Quý khách<br>là niềm vinh hạnh cho gia đình chúng tôi</p><p class="ten">Trân trọng cảm ơn</p></footer>` : thanGai}
    </main>
    <canvas class="bui" aria-hidden="true"></canvas>
    <button class="am" aria-label="Nhạc nền" aria-pressed="false" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z"/><path class="bat" d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/><path class="tat" d="M17 9.5l5 5M22 9.5l-5 5"/></svg></button>
    <dialog class="xem"><div class="o-xem"><img alt="Ảnh cưới"></div><button class="nut">Đóng</button></dialog>`);
  const $ = s => document.querySelector(s);

  // Link ngắn: /tien-nam-minh-huong/#Co-Lan-c1a2b3c4d = tên không dấu, rồi dấu của từng chữ, rồi 8 ký tự chữ ký.
  // Mỗi chữ a, e, i, o, u, y, d có một ký tự ghi dấu (hệ 36): kiểu chữ × 6 + thanh. Trang tạo link dùng cùng bảng này.
  const KIEU = { a: ["", "\u0306", "\u0302"], e: ["", "\u0302"], i: [""], o: ["", "\u0302", "\u031b"], u: ["", "\u031b"], y: [""] }, THANH = ["", "\u0300", "\u0301", "\u0309", "\u0303", "\u0323"];
  const giaiTen = (chu, dau) => {
    let i = 0;
    return chu.replace(/-/g, " ").replace(/[aeiouyd]/gi, c => {
      const n = parseInt(dau[i++] || "0", 36), k = c.toLowerCase();
      if (k === "d") return n ? (c === "d" ? "đ" : "Đ") : c;
      return c + (KIEU[k][Math.floor(n / 6)] || "") + THANH[n % 6];
    }).normalize("NFC");
  };
  // Link dài đời đầu: nha-trai.html#khach=Cô%20Lan&ma=chữ-ký, vẫn đọc được.
  // Chỉ link có chữ ký (do trang tạo link làm ra) mới hiện phần xác nhận và lời chúc. Không có thì ghi "Quý khách".
  // Thu chữ cho tên vừa một dòng; nhỏ tới mức min mà vẫn không vừa thì mới ngắt dòng.
  const vuaDong = (n, min) => {
    n.style.fontSize = n.style.whiteSpace = "";
    let co = parseFloat(getComputedStyle(n).fontSize);
    while (n.scrollWidth > n.clientWidth && co > min) n.style.fontSize = --co + "px";
    if (n.scrollWidth > n.clientWidth) n.style.whiteSpace = "normal";
  };
  let khach = "", maKhach = "", khiDoiTen = () => {};
  const datKhach = () => {
    const phan = location.hash.match(/^#khach=([^&]*)(?:&ma=([0-9a-f]{16}))?/) || [];
    const ngan = location.hash.match(/^#([A-Za-z0-9]+(?:-[A-Za-z0-9]+)*)-([0-9a-h]*)([0-9a-f]{8})$/), m = ngan ? ngan[3] : phan[2] || "";
    let k = "";
    try { k = ngan ? giaiTen(ngan[1], ngan[2]) : decodeURIComponent(phan[1] || ""); } catch (e) {}
    k = k.replace(/\s+/g, " ").trim().slice(0, 60);
    const bia = $(".loi-moi"), than = $(".moi strong");
    if (bia) { bia.classList.toggle("co-ten", !!k); bia.querySelector("strong").textContent = k || "Quý khách"; }
    than.textContent = k || "Quý khách";
    if (k !== khach || m !== maKhach) { khach = k; maKhach = m; khiDoiTen(); }
    const hoi = $(".hoi strong"); if (hoi) vuaDong(hoi, 22);
    vuaDong(than, 22); if (bia && k) vuaDong(bia.querySelector("strong"), 15);
  };
  datKhach(); document.fonts.ready.then(datKhach);
  addEventListener("hashchange", datKhach); addEventListener("resize", datKhach);

  // Đếm ngược
  const o = document.querySelectorAll(".dem b"), dich = new Date(T.thoiDiem).getTime();
  const dem = () => {
    const s = Math.floor((dich - Date.now()) / 1000);
    if (s <= 0) {
      $(".dem").hidden = true; $(".dem").style.display = "none";
      $("#dem-tua").textContent = `Cảm ơn Quý khách đã chung vui cùng gia đình`;
      return clearInterval(hen);
    }
    [Math.floor(s / 86400), Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60]
      .forEach((n, i) => { o[i].textContent = i ? String(n).padStart(2, "0") : n; });
  };
  const hen = setInterval(dem, 1000); dem();

  // Trả lời một chạm và lời chúc: gửi thẳng vào kho riêng, chỉ trang Hộp thư cưới đọc được.
  // Máy khách nhớ câu trả lời, nên mở lại thì thấy lựa chọn cũ. Nơi nhận kiểm tra chữ ký rồi mới ghi.
  const tl = $(".tra-loi");
  if (tl) {
    const q = s => tl.querySelector(s), ben = laTrai ? "Nhà trai" : "Nhà gái", chuc = $("#tl-chuc");
    const nutChon = tl.querySelectorAll(".chon button"), bao = q(".bao"), baoChuc = q(".bao-chuc");
    let nho, dang = false, dangDoi = false, choChuc = false;
    // Mã riêng của máy này: máy trả lời đầu tiên giữ quyền sửa, link chuyển tiếp sang máy khác chỉ xem được thiệp
    let may = "";
    try { may = localStorage.getItem("thiep149-may") || ""; } catch (e) {}
    if (!may) {
      may = [...crypto.getRandomValues(new Uint8Array(12))].map(b => b.toString(16).padStart(2, "0")).join("");
      try { localStorage.setItem("thiep149-may", may); } catch (e) {}
    }
    const HOI = q(".hoi").lastChild.textContent, cung = q(".cung"), oCung = $("#tl-cung"), baoCung = q(".bao-cung");
    const LOI = { link: "Link này chưa đúng. Quý khách mở lại link được gửi riêng cho mình giúp ạ.", may: `Link này đã được trả lời trên máy khác. Muốn đổi, Quý khách mở lại đúng máy đó hoặc nhắn cô dâu chú rể giúp ạ.` };
    const ve = () => {
      nutChon.forEach(n => n.setAttribute("aria-pressed", n.dataset.den === nho.den));
      // Trả lời rồi thì thu hai nút lại, muốn đổi mới mở ra
      const xong = !!nho.den && !dangDoi;
      q(".chon").hidden = xong; q(".doi-y").hidden = !xong; q(".hoi").lastChild.textContent = xong ? "" : HOI;
      q(".lich").hidden = nho.den !== "Tham dự";
      // Chỉ hỏi số người đi cùng khi khách tới dự và nơi nhận đã có cột để lưu
      cung.hidden = !(xong && nho.den === "Tham dự" && nho.luuCung);
      oCung.value = nho.cung || "";
      baoCung.textContent = !nho.cung ? "" : nho.cung === "0" ? `Đã ghi nhận Quý khách đi một mình.` : `Đã ghi nhận ${nho.cung} người đi cùng Quý khách.`;
      q(".thu").hidden = !!nho.chuc; q(".phong-bi").hidden = !nho.chuc;
      bao.textContent = !nho.den ? "" : nho.den === "Tham dự" ? `Đã xác nhận tham dự.\nHẹn gặp Quý khách trong ngày vui!` : `Đã báo không tham dự.\nCảm ơn Quý khách đã báo tin.`;
    };
    q(".doi-y").onclick = () => { dangDoi = true; ve(); bao.textContent = ""; nutChon[0].focus(); };
    const khoaNho = () => "thiep149-tl-" + ben + "-" + khach;
    const nap = () => {
      nho = {}; dangDoi = choChuc = false; baoChuc.textContent = "";
      try { nho = JSON.parse(localStorage.getItem(khoaNho())) || {}; } catch (e) {}
      tl.hidden = !khach || !maKhach;
      q(".hoi strong").textContent = khach; chuc.value = nho.chuc || ""; ve();
    };
    const gui = async (them, cho) => {
      if (dang) return;
      const d = { ...nho, ...them, ten: khach, ma: maKhach, ben, may, ...((them.den || nho.den) !== "Tham dự" ? { cung: "" } : {}) }, huy = new AbortController(), hetGio = setTimeout(() => huy.abort(), 25000);
      dang = true; tl.setAttribute("aria-busy", true); cho.textContent = "Đang gửi…";
      try {
        const r = await fetch(T.nhanTraLoi, { method: "POST", body: JSON.stringify(d), signal: huy.signal });
        const kq = await r.json();
        if (!kq.ok) throw kq.loi;
        d.luuCung = "cung" in kq;
        nho = d; dangDoi = false; if (d.chuc) { choChuc = false; baoChuc.textContent = ""; } cho.textContent = "";
        try { localStorage.setItem(khoaNho(), JSON.stringify(d)); } catch (e) {}
        ve();
      } catch (e) { ve(); cho.textContent = LOI[e] || "Chưa gửi được. Quý khách kiểm tra mạng rồi bấm lại giúp ạ."; }
      clearTimeout(hetGio); dang = false; tl.removeAttribute("aria-busy");
    };
    nutChon.forEach(n => n.onclick = () => gui({ den: n.dataset.den, ...(choChuc && chuc.value.trim() ? { chuc: chuc.value.trim() } : {}) }, bao));
    q(".cung .nut").onclick = () => {
      const n = oCung.value.trim();
      if (!/^\d+$/.test(n) || +n > 20) { baoCung.textContent = `Kính mong Quý khách ghi số người từ 0 đến 20 ạ.`; return oCung.focus(); }
      gui({ cung: String(+n) }, baoCung);
    };
    oCung.onkeydown = e => { if (e.key === "Enter") q(".cung .nut").click(); };
    q(".thu .nut").onclick = async () => {
      if (!chuc.value.trim()) { baoChuc.textContent = "Quý khách viết giúp một lời chúc ạ."; return chuc.focus(); }
      // Chưa chọn tham dự hay không thì giữ lời chúc lại, chọn xong gửi cùng một lần
      if (!nho.den) { choChuc = true; baoChuc.textContent = "Quý khách chọn Tham dự hoặc Không tham dự ở trên, lời chúc sẽ gửi đi cùng ạ."; return q(".hoi").scrollIntoView({ block: "start", behavior: "smooth" }); }
      await gui({ chuc: chuc.value.trim() }, baoChuc);
      if (nho.chuc) q(".phong-bi").scrollIntoView({ block: "center" });
    };
    q(".sua").onclick = () => { q(".thu").hidden = false; q(".phong-bi").hidden = true; chuc.focus(); };
    // iPhone mở thẳng file lịch; máy khác dùng Google Lịch
    const gioLich = t => new Date(t).toISOString().replace(/[-:]|\.\d+/g, ""), bd = new Date(T.thoiDiem).getTime();
    q(".lich").href = /iPhone|iPad|Macintosh/.test(navigator.userAgent) ? "ngay-cuoi.ics" :
      "https://calendar.google.com/calendar/render?action=TEMPLATE&text=" + encodeURIComponent(`Đám cưới ${mot.ten} và ${hai.ten}`) +
      `&dates=${gioLich(bd)}/${gioLich(bd + 72e5)}&location=${diaDiem}`;
    khiDoiTen = nap; nap();
  }

  // Album
  const xem = $(".xem"), oXem = $(".o-xem"); let soAnh = 0;
  // Tiền đô la rơi: [mép trái %, bề rộng %, số giây rơi, giây lệch, rơi sau lưng]. Làn rơi sau lưng mờ hết trước khi tới tóc.
  const LAN = [[0, 12, 7, 0], [1, 10, 8.5, 4.6], [34, 13, 7.5, 2.1], [35, 10, 9, 6.4], [43, 14, 6.5, 4.2], [45, 10, 8, .9], [51, 13, 7.2, 5.6], [53, 10, 9.4, 2.8], [88, 11, 7.8, 1.5], [89, 10, 8.8, 5.9], [2, 9, 9.2, 7.1], [38, 11, 8.2, 7.6], [48, 12, 7.7, 6.8], [88, 10, 9.6, 8.4],
    [15, 11, 3.4, .4, 1], [22, 10, 4, 2.3, 1], [66, 10, 3.8, 1.2, 1], [76, 11, 3.5, 2.9, 1]];
  const tienRoi = () => {
    const t = document.createElement("span"); t.className = "tien"; t.setAttribute("aria-hidden", "true");
    t.innerHTML = LAN.map(([x, w, s, l, sau], i) => `<i${sau ? ' class="sau"' : ""} style="left:${x}%;width:${w}%;animation-duration:${s}s;animation-delay:-${l}s"><b style="animation-duration:${1.5 + i % 5 * .22}s;animation-delay:-${i * .37}s"></b></i>`).join("");
    return t;
  };
  const xepAnh = (cho, ds) => { let hang, conCho = 0; ds.forEach(([k, kieu]) => {
    const b = document.createElement("button"), a = new Image();
    if (kieu) b.className = kieu;
    a.alt = "Ảnh cưới " + ++soAnh; a.loading = "lazy"; a.src = anh(k, 1000);
    b.onclick = () => {
      oXem.firstElementChild.src = anh(k, 1600); oXem.querySelector(".tien")?.remove();
      if (k === T.anhTienRoi) oXem.append(tienRoi());
      xem.showModal();
    };
    // Ảnh khác khổ 2:3 rõ rệt thì ô co theo đúng khổ ảnh để không bị xén
    a.onload = () => { const r = a.naturalWidth / a.naturalHeight; if (!kieu && Math.abs(r - 2 / 3) > .03) { b.style.flexGrow = r; b.style.aspectRatio = r; } };
    if (!conCho) { hang = document.createElement("div"); hang.className = "hang"; $(cho).append(hang); conCho = ["ngang", "don", "giua"].includes(kieu) ? 1 : kieu === "ba" ? 3 : 2; }
    b.append(a); if (k === T.anhTienRoi) b.append(tienRoi()); hang.append(b); conCho--;
  }); };
  if (laTrai) { xepAnh(".dau-thiep", T.anhDauThiep); xepAnh(".truoc-moi", T.anhTruocMoi); xepAnh(".chinh", T.album); }
  else { xepAnh(".dau-thiep", T.anhDauThiepGai); xepAnh(".chinh", T.albumGai); }
  xem.onclick = e => { if (e.target.tagName !== "IMG") xem.close(); };

  // Nhạc: Canon cung Rê trưởng (Pachelbel) do trình duyệt tự đàn, hoặc file mp3
  const am = $(".am"); let ctx, loa, hopAm = 0, luc = 0, lich, mp3, thuFile = 0;
  const HOP_AM = [[38, 45, 54], [45, 52, 61], [47, 54, 62], [42, 49, 57], [43, 50, 59], [38, 45, 54], [43, 50, 59], [45, 52, 61]];
  const GIAI_DIEU = [
    [[78], [76], [74], [73], [71], [69], [71], [73]],
    [[74], [73], [71], [69], [67], [66], [67], [64]],
    [[74, 78], [81, 79], [78, 74], [78, 76], [74, 71], [74, 81], [79, 83], [81, 79]]
  ];
  const not = (m, t, dai, to) => {
    const g = ctx.createGain(), w = ctx.createOscillator();
    w.type = "triangle"; w.frequency.value = 440 * 2 ** ((m - 69) / 12);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(to, t + .015);
    g.gain.exponentialRampToValueAtTime(.0005, t + dai);
    w.connect(g).connect(loa); w.start(t); w.stop(t + dai);
  };
  const xep = () => {
    while (luc < ctx.currentTime + 2.5) {
      const h = HOP_AM[hopAm % 8], d = GIAI_DIEU[Math.floor(hopAm / 8) % 3][hopAm % 8];
      [h[0], h[1], h[2], h[1]].forEach((m, i) => not(m + 12, luc + i * .5, 1.8, .10));
      d.forEach((m, i) => not(m, luc + i * 2 / d.length, 2.4, .16));
      luc += 2; hopAm++;
    }
  };
  // Tải nhạc ngay từ lúc còn ở bìa để bấm Mở thiệp là có tiếng
  const taiNhac = () => {
        mp3 = new Audio(NHAC[0]); mp3.loop = true; mp3.preload = "auto";
        // Không có file này thì thử file kế tiếp; hết file thì tắt, bấm nút loa để thử lại
        mp3.onerror = () => {
          const dangBat = am.getAttribute("aria-pressed") === "true";
          if (++thuFile < NHAC.length) { mp3.src = NHAC[thuFile]; if (dangBat) batNhac(true); }
          else { mp3 = null; thuFile = 0; am.setAttribute("aria-pressed", false); }
        };
  };
  if (NHAC.length) taiNhac();
  const batNhac = bat => {
    am.setAttribute("aria-pressed", bat);
    if (NHAC.length) {
      if (!mp3) taiNhac();
      return bat ? mp3.play().catch(e => { if (e.name === "NotAllowedError") am.setAttribute("aria-pressed", false); }) : mp3.pause();
    }
    clearInterval(lich);
    if (!bat) return ctx && ctx.suspend();
    if (!ctx) {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      loa = ctx.createGain(); loa.gain.value = .55; loa.connect(ctx.destination); luc = ctx.currentTime + .15;
    }
    ctx.resume(); xep(); lich = setInterval(xep, 700);
  };
  let nhoBat = false;
  am.onclick = () => batNhac(am.getAttribute("aria-pressed") !== "true");
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) { nhoBat = am.getAttribute("aria-pressed") === "true"; if (nhoBat) batNhac(false); }
    else if (nhoBat) batNhac(true);
  });

  // Hạt vàng rơi nhẹ
  const roi = () => {
    const c = $(".bui"), g = c.getContext("2d");
    const hat = Array.from({ length: 26 }, () => ({ x: Math.random(), y: Math.random(), r: 1.2 + Math.random() * 2.6, v: .03 + Math.random() * .04, p: Math.random() * 6 }));
    let truoc = performance.now();
    const ve = t => {
      const dt = Math.min(.1, (t - truoc) / 1000), w = innerWidth, h = innerHeight; truoc = t;
      if (c.width !== w || c.height !== h) { c.width = w; c.height = h; }
      g.clearRect(0, 0, w, h); g.fillStyle = "rgba(236,190,100,.75)";
      for (const q of hat) {
        q.y += q.v * dt; if (q.y > 1.02) { q.y = -.02; q.x = Math.random(); }
        g.beginPath(); g.arc(q.x * w + Math.sin(t / 1400 + q.p) * 12, q.y * h, q.r, 0, 7); g.fill();
      }
      requestAnimationFrame(ve);
    };
    requestAnimationFrame(ve);
  };

  // Nhà gái: cánh lan trắng và cánh calla đỏ (cắt từ ảnh chụp) rơi thưa và chậm
  const roiHoa = () => {
    const c = $(".bui"), g = c.getContext("2d"), R = Math.random, hinh = new Image();
    hinh.src = "anh/canh-do.webp";
    const canh = Array.from({ length: innerWidth > 700 ? 14 : 7 }, (_, i) => ({ o: i % 3, x: R(), y: R() * 1.1, co: 20 + R() * 16, v: .035 + R() * .035, p: R() * 6, q: .35 + R() * .5 }));
    let truoc = performance.now();
    const ve = t => {
      const dt = Math.min(.1, (t - truoc) / 1000), w = innerWidth, h = innerHeight, d = Math.min(2, devicePixelRatio || 1), s = t / 1000; truoc = t;
      if (c.width !== Math.round(w * d) || c.height !== Math.round(h * d)) { c.width = Math.round(w * d); c.height = Math.round(h * d); }
      g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, w, h);
      if (hinh.naturalWidth) for (const q of canh) {
        q.y += q.v * dt; if (q.y > 1.05) { q.y = -.06; q.x = R(); }
        g.save(); g.translate(q.x * w + Math.sin(s * q.q + q.p) * 30, q.y * h); g.rotate(Math.sin(s * q.q + q.p) * .9 + q.p);
        g.scale(1, .4 + .6 * Math.abs(Math.cos(s * q.q * 1.3 + q.p)));
        g.drawImage(hinh, q.o * 160, 0, 160, 160, -q.co / 2, -q.co / 2, q.co, q.co); g.restore();
      }
      requestAnimationFrame(ve);
    };
    requestAnimationFrame(ve);
  };
  if (!laTrai) roiHoa();

  // Lời cảm ơn cuối thiệp hiện cùng lúc với phần Gửi lời chúc (.tiep), không chờ cuộn tới.
  // Chữ và ảnh hiện dần khi cuộn tới. Hiệu ứng luôn bật trên mọi máy theo ý cô dâu chú rể.
  const hienDan = () => {
    const mat = new IntersectionObserver(ds => ds.forEach(e => { if (e.isIntersecting) { e.target.classList.add("ro"); mat.unobserve(e.target); if (e.target.matches(".tiep")) document.querySelectorAll(".ket > .hien").forEach(k => k.classList.add("ro")); } }), { rootMargin: "0px 0px -8% 0px" });
    document.querySelectorAll(".thiep section > :not(.album):not(.khung):not(i), .album button, .ket > :not(i)").forEach(n => { n.classList.add("hien"); mat.observe(n); });
  };

  // Thiệp tự cuộn chậm; khách chạm, lăn chuột hoặc bấm phím thì dừng hẳn
  const tuCuon = () => {
    let chay = true, y, truoc;
    const su = ["wheel", "touchstart", "pointerdown", "keydown"];
    const dung = () => { chay = false; su.forEach(e => removeEventListener(e, dung)); };
    su.forEach(e => addEventListener(e, dung, { passive: true }));
    const di = t => {
      if (!chay) return;
      y += Math.min(.1, (t - truoc) / 1000) * 48; truoc = t; scrollTo(0, y);
      // Dừng khi thấy trọn lời cảm ơn cuối thiệp cùng phần lời chúc; màn hình ngắn thì dừng sớm hơn để không trôi mất nút trả lời
      if (tl && !tl.hidden && (tl.querySelector(".chon:not([hidden]), .doi-y:not([hidden])").getBoundingClientRect().top <= 50 || $(".ket .ten").getBoundingClientRect().bottom <= innerHeight - 20)) return dung();
      if (y >= document.documentElement.scrollHeight - innerHeight) return dung();
      requestAnimationFrame(di);
    };
    // Chờ mở bìa xong mới cuộn; khách chạm trước lúc đó thì thôi
    setTimeout(() => { y = scrollY; truoc = performance.now(); requestAnimationFrame(di); }, laTrai ? 3500 : 4000);
  };

  $("#mo").onclick = () => {
    $(".bia").classList.add("mo"); document.body.classList.remove("dong");
    $(".thiep").inert = false; am.hidden = false; batNhac(true);
    $("#mo").disabled = true;
    setTimeout(() => $(".bia").remove(), laTrai ? 1800 : 2000);
    hienDan(); if (laTrai) roi(); tuCuon();
  };
})();