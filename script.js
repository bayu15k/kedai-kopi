
const products = [
  {id:1,name:"Ice Americano",category:"Coffee",price:15000,desc:"Espresso bold dengan sensasi dingin.",tag:"Best Seller",image:"images/americano.webp"},
  {id:2,name:"Ice Cafe Latte",category:"Coffee",price:18000,desc:"Espresso lembut dengan susu creamy.",tag:"Favorit",image:"images/cafe-latte.webp"},
  {id:3,name:"Caramel Macchiato",category:"Signature",price:20000,desc:"Perpaduan kopi, susu, dan caramel.",tag:"Signature",image:"images/caramel-macchiato.webp"},
  {id:4,name:"Ice Chocolate",category:"Non Coffee",price:17000,desc:"Cokelat rich yang manis dan menyegarkan.",tag:"",image:"images/ice-chocolate.webp"},
  {id:5,name:"Kopi Susu Gula Aren",category:"Signature",price:19000,desc:"Kopi susu dengan manis gula aren.",tag:"Favorit",image:"images/kopi-susu-aren.webp"},
  {id:6,name:"Matcha Latte",category:"Non Coffee",price:19000,desc:"Matcha pilihan dengan susu segar.",tag:"",image:"images/matcha-latte.webp"},
  {id:7,name:"Cappuccino",category:"Coffee",price:18000,desc:"Espresso dengan foam susu yang lembut.",tag:"",image:"images/cappuccino.webp"},
  {id:8,name:"Vanilla Latte",category:"Signature",price:20000,desc:"Latte lembut dengan aroma vanilla.",tag:"",image:"images/vanilla-latte.webp"}
];

const cart = {};
let activeCategory = "Semua";

const rupiah = n => "Rp" + n.toLocaleString("id-ID");

// TAMPILKAN PRODUK
function renderProducts() {
  const query = document.getElementById("search").value.toLowerCase().trim();

  const filtered = products.filter(p =>
    (activeCategory === "Semua" || p.category === activeCategory) &&
    (p.name.toLowerCase().includes(query) ||
     p.desc.toLowerCase().includes(query))
  );

  const grid = document.getElementById("productGrid");

  if (!filtered.length) {
    grid.innerHTML = '<div class="empty">Menu tidak ditemukan.</div>';
    return;
  }

  grid.innerHTML = filtered.map(p => `
    <article class="product">
      <div class="product-image">
        ${p.tag ? `<span class="tag">${p.tag}</span>` : ""}
        <img src="${p.image}" alt="${p.name}" loading="lazy">
      </div>
      <h3>${p.name}</h3>
      <p class="description">${p.desc}</p>
      <div class="product-bottom">
        <span class="price">${rupiah(p.price)}</span>
        <button class="add" onclick="addToCart(${p.id})">
          + Tambah
        </button>
      </div>
    </article>
  `).join("");
}

// SIMPAN KERANJANG
function saveCart() {
  const cartData = Object.entries(cart).map(([id, qty]) => {
    const p = products.find(item => item.id === Number(id));

    return {
      id: p.id,
      name: p.name,
      price: p.price,
      image: p.image,
      qty: qty
    };
  });

  localStorage.setItem(
    "kedaiCheckoutCart",
    JSON.stringify(cartData)
  );
}

// TAMBAH PRODUK
function addToCart(id) {
  cart[id] = (cart[id] || 0) + 1;

  saveCart();
  renderCart();
}

// UBAH JUMLAH PRODUK
function changeQty(id, amount) {
  cart[id] = (cart[id] || 0) + amount;

  if (cart[id] <= 0) {
    delete cart[id];
  }

  saveCart();
  renderCart();
}

// TAMPILKAN KERANJANG
function renderCart() {
  const entries = Object.entries(cart);

  const count = entries.reduce(
    (sum, [, qty]) => sum + qty, 0
  );

  const total = entries.reduce((sum, [id, qty]) => {
    const product = products.find(p => p.id === Number(id));
    return sum + product.price * qty;
  }, 0);

  document.getElementById("cartCount").textContent = count;
  document.getElementById("cartTotal").textContent = rupiah(total);

  document.getElementById("cartItems").innerHTML =
    entries.length ? entries.map(([id, qty]) => {
      const p = products.find(item => item.id === Number(id));

      return `
        <div class="cart-item">
          <img class="cart-thumb" src="${p.image}" alt="${p.name}">

          <div>
            <strong>${p.name}</strong>
            <small>${rupiah(p.price)}</small>

            <div class="qty">
              <button onclick="changeQty(${p.id}, -1)">−</button>
              <span>${qty}</span>
              <button onclick="changeQty(${p.id}, 1)">+</button>
            </div>
          </div>

          <strong>${rupiah(p.price * qty)}</strong>
        </div>
      `;
    }).join("") :
    '<div class="cart-empty">Keranjang masih kosong.<br>Yuk pilih kopi favoritmu ☕</div>';
}

// BUKA DAN TUTUP KERANJANG
function toggleCart(show) {
  document.getElementById("cartPanel").classList.toggle("show", show);
  document.getElementById("overlay").classList.toggle("show", show);
}

document.getElementById("openCart").addEventListener("click", () => {
  toggleCart(true);
});

document.getElementById("closeCart").addEventListener("click", () => {
  toggleCart(false);
});

document.getElementById("overlay").addEventListener("click", () => {
  toggleCart(false);
});

// PENCARIAN
document.getElementById("search").addEventListener("input", renderProducts);

// FILTER KATEGORI
document.querySelectorAll(".filter").forEach(btn => {
  btn.addEventListener("click", () => {
    activeCategory = btn.dataset.category;

    document.querySelectorAll(".filter").forEach(b => {
      b.classList.toggle("active", b === btn);
    });

    renderProducts();
  });
});

// MENUJU CHECKOUT
document.getElementById("checkout").addEventListener("click", () => {
  const count = Object.values(cart).reduce(
    (sum, qty) => sum + qty, 0
  );

  if (count === 0) {
    alert("Keranjang kamu masih kosong!");
    return;
  }

  saveCart();

  window.location.href = "checkout.html";
});

// TAMPILKAN DATA AWAL
renderProducts();
renderCart();
