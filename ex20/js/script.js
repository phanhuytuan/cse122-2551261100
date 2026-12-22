const anhHoa = document.getElementById("anh-hoa");
const thanhNut = document.getElementById("thanh-nut");
const danhSachNut = thanhNut.querySelectorAll("button");

thanhNut.addEventListener("click", (event) => {
  const nut = event.target.closest("button");
  if (!nut) return;

  danhSachNut.forEach((btn) => btn.classList.remove("active"));
  nut.classList.add("active");

  const tenHieuUng = nut.dataset.effect;
  anhHoa.className = `hieu-ung-${tenHieuUng}`;
});
