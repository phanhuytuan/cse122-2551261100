const formDangKy = document.getElementById("form-dang-ky");
const oHoTen = document.getElementById("ho-ten");
const oEmail = document.getElementById("email");
const oMatKhau = document.getElementById("mat-khau");
const oXacNhan = document.getElementById("xac-nhan");

const tbHoTen = document.getElementById("tb-ho-ten");
const tbEmail = document.getElementById("tb-email");
const tbMatKhau = document.getElementById("tb-mat-khau");
const tbXacNhan = document.getElementById("tb-xac-nhan");
const divKetQua = document.getElementById("ket-qua");

const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function datTrangThai(inputEl, tbEl, hopLe, thongBao) {
  inputEl.classList.remove("ok", "loi");
  tbEl.classList.remove("ok", "loi");

  if (hopLe) {
    inputEl.classList.add("ok");
    tbEl.classList.add("ok");
    tbEl.textContent = "✓ Hợp lệ";
  } else {
    inputEl.classList.add("loi");
    tbEl.classList.add("loi");
    tbEl.textContent = `✗ ${thongBao}`;
  }

  return hopLe;
}

function kiemTraHoTen() {
  const giaTri = oHoTen.value.trim();
  if (giaTri.length === 0) {
    return datTrangThai(oHoTen, tbHoTen, false, "Họ và tên không được để trống");
  }
  if (giaTri.length < 2) {
    return datTrangThai(oHoTen, tbHoTen, false, "Họ và tên phải có tối thiểu 2 ký tự");
  }
  return datTrangThai(oHoTen, tbHoTen, true, "");
}

function kiemTraEmail() {
  const giaTri = oEmail.value.trim();
  if (giaTri.length === 0) {
    return datTrangThai(oEmail, tbEmail, false, "Email không được để trống");
  }
  if (!regexEmail.test(giaTri)) {
    return datTrangThai(oEmail, tbEmail, false, "Email không hợp lệ (thiếu @ hoặc tên miền)");
  }
  return datTrangThai(oEmail, tbEmail, true, "");
}

function kiemTraMatKhau() {
  const giaTri = oMatKhau.value;
  if (giaTri.length < 6) {
    return datTrangThai(oMatKhau, tbMatKhau, false, "Mật khẩu phải có ít nhất 6 ký tự");
  }
  return datTrangThai(oMatKhau, tbMatKhau, true, "");
}

function kiemTraXacNhan() {
  const mk = oMatKhau.value;
  const xn = oXacNhan.value;
  if (xn.length === 0) {
    return datTrangThai(oXacNhan, tbXacNhan, false, "Vui lòng xác nhận lại mật khẩu");
  }
  if (xn !== mk) {
    return datTrangThai(oXacNhan, tbXacNhan, false, "Mật khẩu xác nhận không khớp");
  }
  return datTrangThai(oXacNhan, tbXacNhan, true, "");
}

oHoTen.addEventListener("input", kiemTraHoTen);
oEmail.addEventListener("input", kiemTraEmail);
oMatKhau.addEventListener("input", () => {
  kiemTraMatKhau();
  if (oXacNhan.value.length > 0) {
    kiemTraXacNhan();
  }
});
oXacNhan.addEventListener("input", kiemTraXacNhan);

formDangKy.addEventListener("submit", (event) => {
  event.preventDefault();
  divKetQua.textContent = "";

  const hopLe1 = kiemTraHoTen();
  const hopLe2 = kiemTraEmail();
  const hopLe3 = kiemTraMatKhau();
  const hopLe4 = kiemTraXacNhan();

  if (hopLe1 && hopLe2 && hopLe3 && hopLe4) {
    divKetQua.textContent = "✓ Đăng ký tài khoản thành công!";
  }
});
