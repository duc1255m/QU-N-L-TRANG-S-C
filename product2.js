const products = [
  { id: 1, name: "Vòng charm trái tim vàng 24K", price: 0, category: "vang24k", img: "images/vangcharm.jpg" },
  { id: 2, name: "Vòng charm kim mão vàng 24K", price: 0, category: "vang24k", img: "images/vangcharm.jpg" },
  { id: 3, name: "Dây chuyền kim cương 14K", price: 9660000, category: "kimcuong", img: "images/dc.jpg" },
  { id: 4, name: "Lắc tay bạc gắn đá", price: 7720000, category: "cz", img: "images/lactay.jpg" },
  { id: 5, name: "Vòng charm cung hoàng đạo vàng 24K", price: 0, category: "vang24k", img: "images/vongcharm.jpg" },
    { id: 6, name: "Dây chuyền vàng 24K", price: 0, category: "vang24k", img: "images/dcvangdinhkc.jpg" },
  { id: 7, name: "Lắc tay đính ngọc lục", price: 0, category: "vang24k", img: "images/lactay.jpg" },
  { id: 8, name: "Nhẫn kim cương 14K", price: 9660000, category: "kimcuong", img: "images/nhankc.jpg" },
  { id: 9, name: "Lắc tay bạc gắn đá", price: 7720000, category: "cz", img: "images/lckc.jpg" },
  { id: 10, name: "Nhẫn cưới đính kim cương ", price: 0, category: "vang24k", img: "images/N2.jpg" },
    { id: 11, name: "Nhẫn kim cương gắn đá", price: 0, category: "vang24k", img: "images/N1.jpg" },
  { id: 12, name: "Dây chuyền vàng 24k", price: 0, category: "vang24k", img: "images/N3.jpg" },
  { id: 13, name: "Tượng vàng tài lộc 24k", price: 9660000, category: "kimcuong", img: "images/bgtk3.jpg" },
  { id: 14, name: "Lắc tay bạc gắn đá", price: 7720000, category: "cz", img: "images/bgtk.jpg" },
  { id: 15, name: "Tượng rồng vàng 24k", price: 0, category: "vang24k", img: "images/qtvang.jpg" },
];

const productList = document.getElementById("product-list");

function renderProducts(list) {
  productList.innerHTML = "";
  list.forEach(p => {
    productList.innerHTML += `
      <div class="product-card" onclick="goToDetail(${p.id})">
        <img src="${p.img}" alt="${p.name}">
        <div class="product-name">${p.name}</div>
        ${
          p.price > 0
            ? `<div class="product-price">${p.price.toLocaleString()}đ</div>`
            : `<div class="contact">Liên hệ</div>`
        }
      </div>
    `;
  });
}

function goToDetail(id) {
  // Khi click vào sản phẩm, chuyển sang trang chi tiết
  window.location.href = `manager/${id}.html`;
}

renderProducts(products);

// Bộ lọc danh mục
document.querySelectorAll(".category").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".category").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    const cate = btn.dataset.category;
    const filtered = cate === "trend" ? products : products.filter(p => p.category === cate);
    renderProducts(filtered);
  });
});

// Sắp xếp
document.getElementById("sort").addEventListener("change", e => {
  const val = e.target.value;
  let sorted = [...products];
  if (val === "asc") sorted.sort((a, b) => a.price - b.price);
  if (val === "desc") sorted.sort((a, b) => b.price - a.price);
  renderProducts(sorted);
});
const logo=document.getElementById("logo");
logo.addEventListener("click",()=>{
  window.location.href="login.html"
});