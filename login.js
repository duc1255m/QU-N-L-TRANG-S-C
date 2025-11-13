// Đánh dấu mục được chọn (active)
const links = document.querySelectorAll(".menu a");

links.forEach(link => {
  link.addEventListener("click", () => {
    links.forEach(l => l.classList.remove("active"));
    link.classList.add("active");
  });
});
const slides = document.querySelectorAll('.slide');
const slidesContainer = document.querySelector('.slides');
const nextBtn = document.querySelector('.next');
const prevBtn = document.querySelector('.prev');
const dotsContainer = document.querySelector('.dots');

let current = 0;

// Tạo chấm tròn tương ứng slide
slides.forEach((_, i) => {
  const dot = document.createElement('div');
  dot.classList.add('dot');
  if (i === 0) dot.classList.add('active');
  dotsContainer.appendChild(dot);
});

const dots = document.querySelectorAll('.dot');

// Hàm hiển thị slide
function showSlide(index) {
  // Di chuyển toàn bộ container thay vì từng slide
  slidesContainer.style.transform = `translateX(-${index * 100}%)`;

  dots.forEach(dot => dot.classList.remove('active'));
  dots[index].classList.add('active');
}

// Nút Next
nextBtn.addEventListener('click', () => {
  current = (current + 1) % slides.length;
  showSlide(current);
});

// Nút Prev
prevBtn.addEventListener('click', () => {
  current = (current - 1 + slides.length) % slides.length;
  showSlide(current);
});

// Bấm vào chấm tròn
dots.forEach((dot, i) => {
  dot.addEventListener('click', () => {
    current = i;
    showSlide(current);
  });
});

// Hiển thị ban đầu
showSlide(current);

// Tự động chạy 5s
setInterval(() => {
  current = (current + 1) % slides.length;
  showSlide(current);
}, 5000);
const seeMoreBtn = document.getElementById('seeMoreBtn');

seeMoreBtn.addEventListener('click', () => {
  alert('Chức năng "Xem thêm" sẽ được cập nhật sau!');
});
// 💡 Hiệu ứng nhỏ khi rê vào icon mạng xã hội
document.addEventListener("DOMContentLoaded", () => {
  const icons = document.querySelectorAll(".social-icons a");
  icons.forEach(icon => {
    icon.addEventListener("mouseenter", () => {
      icon.style.transform = "scale(1.2)";
    });
    icon.addEventListener("mouseleave", () => {
      icon.style.transform = "scale(1)";
    });
  });
});
// Lấy phần tử
const openBtn = document.getElementById("openLoginBtn");
const popupLogin = document.getElementById("loginPopup");
const popupForgot = document.getElementById("forgotPopup");
const overlay = document.getElementById("overlay");
const closeLogin = document.getElementById("closePopup");
const closeForgot = document.getElementById("closeForgot");
const forgotLink = document.getElementById("forgotLink");
const backToLogin = document.getElementById("backToLogin");

// Mở đăng nhập
openBtn.addEventListener("click", () => {
  popupLogin.style.display = "block";
  overlay.style.display = "block";
});

// Đóng đăng nhập
closeLogin.addEventListener("click", () => {
  popupLogin.style.display = "none";
  overlay.style.display = "none";
});

// Overlay click ẩn popup
overlay.addEventListener("click", () => {
  popupLogin.style.display = "none";
  popupForgot.style.display = "none";
  overlay.style.display = "none";
});

// Mở popup quên mật khẩu
forgotLink.addEventListener("click", (e) => {
  e.preventDefault();
  popupLogin.style.display = "none";
  popupForgot.style.display = "block";
});

// Đóng popup quên mật khẩu
closeForgot.addEventListener("click", () => {
  popupForgot.style.display = "none";
  overlay.style.display = "none";
});

// Quay lại đăng nhập
backToLogin.addEventListener("click", (e) => {
  e.preventDefault();
  popupForgot.style.display = "none";
  popupLogin.style.display = "block";
});

// Xử lý form đăng nhập
document.getElementById("loginForm").addEventListener("submit", function(e) {
  e.preventDefault();
  alert("Đăng nhập thành công! (Demo)");
  const url = `login.html`;
  window.location.href = url;
  popupLogin.style.display = "none";
  overlay.style.display = "none";
});

// Xử lý form quên mật khẩu
document.getElementById("forgotForm").addEventListener("submit", function(e) {
  e.preventDefault();
  alert("Liên kết đặt lại mật khẩu đã được gửi tới email của bạn! (Demo)");
  popupForgot.style.display = "none";
  overlay.style.display = "none";
});
const logo=document.getElementById("logo");
logo.addEventListener("click",()=>{
  window.location.href="login.html"
});
