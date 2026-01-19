// ================== DATA ==================
let danhSachNV = [];
const getEl = (id) => document.getElementById(id);

// ================== CONSTRUCTOR ==================
function NhanVien(
  taiKhoan,
  hoTen,
  email,
  matKhau,
  ngayLam,
  luongCoBan,
  chucVu,
  gioLam
) {
  this.taiKhoan = taiKhoan;
  this.hoTen = hoTen;
  this.email = email;
  this.matKhau = matKhau;
  this.ngayLam = ngayLam;
  this.luongCoBan = luongCoBan;
  this.chucVu = chucVu;
  this.gioLam = gioLam;

  this.tongLuong = function () {
    if (this.chucVu === "Giám đốc") return this.luongCoBan * 3;
    if (this.chucVu === "Trưởng Phòng") return this.luongCoBan * 2;
    return this.luongCoBan;
  };

  this.loaiNhanVien = function () {
    if (this.gioLam >= 192) return "Xuất sắc";
    if (this.gioLam >= 176) return "Giỏi";
    if (this.gioLam >= 160) return "Khá";
    return "Trung bình";
  };
}

// ================== RENDER ==================
function renderTable(arr = danhSachNV) {
  let html = "";

  arr.forEach((nv) => {
    html += `
      <tr>
        <td>${nv.taiKhoan}</td>
        <td>${nv.hoTen}</td>
        <td>${nv.email}</td>
        <td>${nv.chucVu}</td>
        <td>${nv.tongLuong().toLocaleString()}</td>
        <td>${nv.loaiNhanVien()}</td>
        <td>
          <button class="btn btn-warning btn-sm me-1"
            onclick="suaNV('${nv.taiKhoan}')">Sửa</button>
          <button class="btn btn-danger btn-sm"
            onclick="xoaNV('${nv.taiKhoan}')">Xoá</button>
        </td>
      </tr>
    `;
  });

  getEl("tblDanhSachNV").innerHTML = html;
}

// ================== CLEAR FORM ==================
function clearForm() {
  document.querySelectorAll("input, select").forEach(el => el.value = "");
  getEl("taiKhoan").disabled = false;
  getEl("btnThemNV").innerText = "Thêm nhân viên";
}

// ================== VALIDATION ==================
const regexSo = /^\d{4,6}$/;
const regexTen = /^[A-Za-zÀ-ỹ\s]+$/;
const regexEmail = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
const regexPass = /^(?=.*\d)(?=.*[A-Z])(?=.*\W).{6,10}$/;

function validateForm() {
  let isValid = true;

  if (!regexSo.test(getEl("taiKhoan").value)) {
    getEl("errTaiKhoan").innerText = "Tài khoản 4–6 ký số";
    isValid = false;
  } else getEl("errTaiKhoan").innerText = "";

  if (!regexTen.test(getEl("hoTen").value)) {
    getEl("errHoTen").innerText = "Tên phải là chữ";
    isValid = false;
  } else getEl("errHoTen").innerText = "";

  if (!regexEmail.test(getEl("email").value)) {
    getEl("errEmail").innerText = "Email không hợp lệ";
    isValid = false;
  } else getEl("errEmail").innerText = "";

  if (!regexPass.test(getEl("matKhau").value)) {
    getEl("errMatKhau").innerText = "Mật khẩu 6–10 ký tự (số, hoa, đặc biệt)";
    isValid = false;
  } else getEl("errMatKhau").innerText = "";

  if (!getEl("ngayLam").value) {
    getEl("errNgayLam").innerText = "Không để trống";
    isValid = false;
  } else getEl("errNgayLam").innerText = "";

  let luong = Number(getEl("luongCoBan").value);
  if (luong < 1000000 || luong > 20000000) {
    getEl("errLuong").innerText = "Lương 1–20 triệu";
    isValid = false;
  } else getEl("errLuong").innerText = "";

  if (!getEl("chucVu").value) {
    getEl("errChucVu").innerText = "Phải chọn chức vụ";
    isValid = false;
  } else getEl("errChucVu").innerText = "";

  let gioLam = Number(getEl("gioLam").value);
  if (gioLam < 80 || gioLam > 200) {
    getEl("errGioLam").innerText = "Giờ làm 80–200";
    isValid = false;
  } else getEl("errGioLam").innerText = "";

  return isValid;
}

// ================== ADD / UPDATE ==================
getEl("btnThemNV").onclick = function () {
  if (!validateForm()) return;

  let taiKhoan = getEl("taiKhoan").value;
  let index = danhSachNV.findIndex(nv => nv.taiKhoan === taiKhoan);

  let nv = new NhanVien(
    taiKhoan,
    getEl("hoTen").value,
    getEl("email").value,
    getEl("matKhau").value,
    getEl("ngayLam").value,
    Number(getEl("luongCoBan").value),
    getEl("chucVu").value,
    Number(getEl("gioLam").value)
  );

  if (index !== -1) danhSachNV[index] = nv;
  else danhSachNV.push(nv);

  renderTable();
  clearForm();
};

// ================== DELETE ==================
function xoaNV(taiKhoan) {
  danhSachNV = danhSachNV.filter(nv => nv.taiKhoan !== taiKhoan);
  renderTable();
}

// ================== EDIT ==================
function suaNV(taiKhoan) {
  let nv = danhSachNV.find(nv => nv.taiKhoan === taiKhoan);

  getEl("taiKhoan").value = nv.taiKhoan;
  getEl("taiKhoan").disabled = true;
  getEl("hoTen").value = nv.hoTen;
  getEl("email").value = nv.email;
  getEl("matKhau").value = nv.matKhau;
  getEl("ngayLam").value = nv.ngayLam;
  getEl("luongCoBan").value = nv.luongCoBan;
  getEl("chucVu").value = nv.chucVu;
  getEl("gioLam").value = nv.gioLam;

  getEl("btnThemNV").innerText = "Cập nhật nhân viên";
}

// ================== SEARCH ==================
getEl("txtSearch").oninput = function () {
  let keyword = this.value.toLowerCase();
  let result = danhSachNV.filter(nv =>
    nv.loaiNhanVien().toLowerCase().includes(keyword)
  );
  renderTable(result);
};

// ================== EXPORT TO WINDOW (FIX MODULE) ==================
window.xoaNV = xoaNV;
window.suaNV = suaNV;
