// Khi trang đã tải xong
document.addEventListener("DOMContentLoaded", () => {
  // --- Xử lý khi bấm logo ---
  const logo = document.getElementById("logo");
  if (logo) {
    logo.addEventListener("click", () => {
      // 👉 Thay "login.html" bằng "index.html" nếu trang chủ của bạn là index
      window.location.href = "login.html";
    });
  }

  // --- (Tùy chọn) Xử lý gửi form liên hệ ---
  const contactForm = document.querySelector(".form");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault(); // chặn reload trang
      alert("🎉 Cảm ơn bạn đã liên hệ với LUXURY! Chúng tôi sẽ phản hồi sớm nhất.");
      contactForm.reset(); // xoá nội dung form sau khi gửi
    });
  }
});
