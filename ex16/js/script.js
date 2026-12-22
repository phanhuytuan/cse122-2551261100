const danhSachCongViec = [
  { id: 1, ten: "Đọc chương HTML5 cơ bản", done: true },
  { id: 2, ten: "Làm bài tập CSS Grid", done: false },
  { id: 3, ten: "Quay video OBS nộp bài", done: false }
];

let idTiepTheo = 4;

const formThem = document.getElementById("form-them");
const oNhapViec = document.getElementById("o-nhap-viec");
const ulDanhSach = document.getElementById("danh-sach-viec");
const divThongKe = document.getElementById("thong-ke");

function capNhatThongKe() {
  const soChuaXong = danhSachCongViec.filter((viec) => !viec.done).length;
  divThongKe.textContent = `Còn ${soChuaXong} việc chưa hoàn thành`;
}

function hienThiDanhSach() {
  ulDanhSach.innerHTML = "";

  danhSachCongViec.forEach((viec) => {
    const li = document.createElement("li");
    if (viec.done) {
      li.classList.add("done");
    }

    const vungBam = document.createElement("div");
    vungBam.className = "muc-bam";

    const oKiem = document.createElement("span");
    oKiem.className = "o-kiem";

    const tenViec = document.createElement("span");
    tenViec.className = "ten-viec";
    tenViec.textContent = viec.ten;

    vungBam.appendChild(oKiem);
    vungBam.appendChild(tenViec);

    vungBam.addEventListener("click", () => {
      viec.done = !viec.done;
      hienThiDanhSach();
    });

    const nutXoa = document.createElement("button");
    nutXoa.type = "button";
    nutXoa.className = "nut-xoa";
    nutXoa.textContent = "Xoá";
    nutXoa.addEventListener("click", () => {
      const viTri = danhSachCongViec.findIndex((item) => item.id === viec.id);
      if (viTri !== -1) {
        danhSachCongViec.splice(viTri, 1);
        hienThiDanhSach();
      }
    });

    li.appendChild(vungBam);
    li.appendChild(nutXoa);
    ulDanhSach.appendChild(li);
  });

  capNhatThongKe();
}

formThem.addEventListener("submit", (event) => {
  event.preventDefault();
  const noiDung = oNhapViec.value.trim();
  if (!noiDung) {
    oNhapViec.focus();
    return;
  }

  danhSachCongViec.push({
    id: idTiepTheo++,
    ten: noiDung,
    done: false
  });

  oNhapViec.value = "";
  oNhapViec.focus();
  hienThiDanhSach();
});

hienThiDanhSach();
