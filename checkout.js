
const cart = JSON.parse(
  localStorage.getItem("kedaiCheckoutCart") || "[]"
);

const rupiah = angka =>
  "Rp" + angka.toLocaleString("id-ID");

const orderItems = document.getElementById("orderItems");
const orderTotal = document.getElementById("orderTotal");

const checkoutForm = document.getElementById("checkoutForm");
const checkoutPage = document.getElementById("checkoutPage");
const successPage = document.getElementById("successPage");

const total = cart.reduce(
  (sum, item) => sum + item.price * item.qty,
  0
);

// Tampilkan ringkasan pesanan
function renderOrder() {
  if (cart.length === 0) {
    alert("Keranjang kamu masih kosong!");
    window.location.href = "index.html";
    return;
  }

  orderItems.innerHTML = cart.map(item => `
    <div class="order-item">
      <div>
        <strong>${item.name}</strong><br>
        <small>${item.qty} × ${rupiah(item.price)}</small>
      </div>
      <strong>${rupiah(item.price * item.qty)}</strong>
    </div>
  `).join("");

  orderTotal.textContent = rupiah(total);
}

// Buat nomor antrian berdasarkan tanggal
function createQueueNumber() {
  const today = new Date();
  const dateKey = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0")
  ].join("");

  const storageKey = "kedaiQueue-" + dateKey;

  let lastNumber = Number(
    localStorage.getItem(storageKey) || 0
  );

  lastNumber++;

  localStorage.setItem(storageKey, lastNumber);

  return "A-" + String(lastNumber).padStart(3, "0");
}

// Proses checkout demo
checkoutForm.addEventListener("submit", function(event) {
  event.preventDefault();

  const name = document.getElementById("customerName").value.trim();

  const payment = document.querySelector(
    'input[name="payment"]:checked'
  );

  if (!name || !payment) {
    alert("Lengkapi nama dan metode pembayaran!");
    return;
  }

  if (cart.length === 0) {
    alert("Keranjang kamu kosong!");
    return;
  }

  // Simulasi pembayaran berhasil
  const queueNumber = createQueueNumber();

  document.getElementById("queueNumber").textContent = queueNumber;
  document.getElementById("successName").textContent = name;
  document.getElementById("successPayment").textContent = payment.value;

  // Hapus keranjang setelah pesanan selesai
  localStorage.removeItem("kedaiCheckoutCart");

  checkoutPage.hidden = true;
  successPage.hidden = false;

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});

renderOrder();
