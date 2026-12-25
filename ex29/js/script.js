const ul = document.getElementById("phanTrang");
const pageLinks = Array.from(ul.querySelectorAll("a[data-page]"));
const btnTruoc = document.getElementById("btnTruoc");
const btnSau = document.getElementById("btnSau");
const linkTruoc = btnTruoc.querySelector("a");
const linkSau = btnSau.querySelector("a");
let currentPage = 1;

function setNavDisabled(item, link, isDisabled) {
  item.classList.toggle("disabled", isDisabled);
  link.setAttribute("aria-disabled", String(isDisabled));
  if (isDisabled) {
    link.setAttribute("tabindex", "-1");
  } else {
    link.removeAttribute("tabindex");
  }
}

function setActive(page) {
  currentPage = Math.max(1, Math.min(pageLinks.length, page));

  pageLinks.forEach((link) => {
    const li = link.parentElement;
    const isCur = Number(link.dataset.page) === currentPage;
    li.classList.toggle("active", isCur);
    if (isCur) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });

  setNavDisabled(btnTruoc, linkTruoc, currentPage === 1);
  setNavDisabled(btnSau, linkSau, currentPage === pageLinks.length);
}

ul.addEventListener("click", (event) => {
  const link = event.target.closest("a.page-link");
  if (!link) return;
  event.preventDefault();

  if (link.dataset.page) {
    setActive(Number(link.dataset.page));
  } else if (link.parentElement === btnTruoc && currentPage > 1) {
    setActive(currentPage - 1);
  } else if (link.parentElement === btnSau && currentPage < pageLinks.length) {
    setActive(currentPage + 1);
  }
});
