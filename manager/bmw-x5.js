// Xử lý chuyển tab
const tabs = document.querySelectorAll(".tab");
const tabContents = document.querySelectorAll(".tab-content");

tabs.forEach(tab => {
  tab.addEventListener("click", () => {
    tabs.forEach(t => t.classList.remove("active"));
    tab.classList.add("active");

    const target = tab.dataset.tab;
    tabContents.forEach(content => {
      content.classList.remove("active");
      if (content.id === target) content.classList.add("active");
    });
  });
});

// Xử lý nút MUA NGAY
const buyBtn = document.getElementById("buyBtn");
const popup = document.getElementById("successPopup");
const closePopup = document.getElementById("closePopup");

buyBtn.addEventListener("click", () => {
  popup.style.display = "flex";
});

closePopup.addEventListener("click", () => {
  popup.style.display = "none";
});
document.addEventListener("DOMContentLoaded", () => {
  // ===== Nút mở trang tài khoản =====
  const openBtn = document.getElementById("openLoginBtn");
  if (openBtn) {
    openBtn.addEventListener("click", () => {
      window.location.href = "../account/account.html";
    });
  }

  // ===== Logo quay về trang chủ =====
  const logo = document.getElementById("logo");
  if (logo) {
    logo.addEventListener("click", () => {
      window.location.href = "../login.html"; // hoặc "index.html" nếu bạn có trang chủ riêng
    });
  }
});