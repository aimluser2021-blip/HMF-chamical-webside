const STORAGE_KEY = "hmf-chemical-app";

const defaultImage =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 420">
      <defs>
        <linearGradient id="g" x1="0%" x2="100%" y1="0%" y2="100%">
          <stop offset="0%" stop-color="#f0d7b6" />
          <stop offset="100%" stop-color="#dcece5" />
        </linearGradient>
      </defs>
      <rect width="600" height="420" fill="url(#g)" />
      <text x="50%" y="48%" font-family="Arial" font-size="36" text-anchor="middle" fill="#6b6255">HMF Product</text>
      <text x="50%" y="58%" font-family="Arial" font-size="18" text-anchor="middle" fill="#8f4315">Upload your item image</text>
    </svg>
  `);

const defaultLogo =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 820 420">
      <defs>
        <linearGradient id="hmfBlue" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#2ab7ff"/>
          <stop offset="100%" stop-color="#0b4ea2"/>
        </linearGradient>
        <linearGradient id="hmfGreen" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#53d600"/>
          <stop offset="100%" stop-color="#087d1f"/>
        </linearGradient>
      </defs>
      <rect width="820" height="420" rx="36" fill="#ffffff"/>
      <path d="M85 220c80-120 265-180 465-140 70 14 120 42 165 85-34-13-68-20-108-20-109 0-174 16-266 41-83 22-164 42-256 42z" fill="url(#hmfBlue)"/>
      <path d="M90 275c118 22 225-4 330-28 95-22 186-44 302-31-43 39-90 67-164 91-138 45-323 34-468-32z" fill="url(#hmfGreen)"/>
      <text x="112" y="238" font-family="Arial Black, Arial, sans-serif" font-size="154" font-weight="900" fill="#ffffff" stroke="#0f4fa8" stroke-width="16">HMF</text>
      <text x="154" y="318" font-family="Arial, sans-serif" font-size="58" font-style="italic" font-weight="700" fill="#ffffff">Chemical Enterprises</text>
      <circle cx="96" cy="286" r="23" fill="#7fdcff" stroke="#2f8bcd" stroke-width="5"/>
      <circle cx="138" cy="310" r="30" fill="#7fdcff" stroke="#2f8bcd" stroke-width="6"/>
      <circle cx="154" cy="268" r="12" fill="#7fdcff" stroke="#2f8bcd" stroke-width="4"/>
    </svg>
  `);

const state = loadState();

const els = {
  todayDate: document.getElementById("todayDate"),
  heroStats: document.getElementById("heroStats"),
  settingsForm: document.getElementById("settingsForm"),
  businessName: document.getElementById("businessName"),
  businessPhone: document.getElementById("businessPhone"),
  businessAddress: document.getElementById("businessAddress"),
  upiId: document.getElementById("upiId"),
  qrImage: document.getElementById("qrImage"),
  logoImage: document.getElementById("logoImage"),
  logoPreview: document.getElementById("logoPreview"),
  qrPreview: document.getElementById("qrPreview"),
  qrFallback: document.getElementById("qrFallback"),
  brandMark: document.getElementById("brandMark"),
  brandLogoImage: document.getElementById("brandLogoImage"),
  invoiceBrandMark: document.getElementById("invoiceBrandMark"),
  invoiceLogoImage: document.getElementById("invoiceLogoImage"),
  productForm: document.getElementById("productForm"),
  productName: document.getElementById("productName"),
  productCategory: document.getElementById("productCategory"),
  productPrice: document.getElementById("productPrice"),
  productStock: document.getElementById("productStock"),
  productDescription: document.getElementById("productDescription"),
  productImage: document.getElementById("productImage"),
  productList: document.getElementById("productList"),
  searchProducts: document.getElementById("searchProducts"),
  categoryFilter: document.getElementById("categoryFilter"),
  billingProductList: document.getElementById("billingProductList"),
  cartItems: document.getElementById("cartItems"),
  subtotalValue: document.getElementById("subtotalValue"),
  discount: document.getElementById("discount"),
  discountValue: document.getElementById("discountValue"),
  taxPercent: document.getElementById("taxPercent"),
  taxValue: document.getElementById("taxValue"),
  totalValue: document.getElementById("totalValue"),
  customerForm: document.getElementById("customerForm"),
  customerName: document.getElementById("customerName"),
  customerPhone: document.getElementById("customerPhone"),
  completeSaleBtn: document.getElementById("completeSaleBtn"),
  clearCartBtn: document.getElementById("clearCartBtn"),
  invoiceBusinessName: document.getElementById("invoiceBusinessName"),
  invoiceBusinessMeta: document.getElementById("invoiceBusinessMeta"),
  invoiceNumber: document.getElementById("invoiceNumber"),
  invoiceCustomer: document.getElementById("invoiceCustomer"),
  invoicePhone: document.getElementById("invoicePhone"),
  invoiceDate: document.getElementById("invoiceDate"),
  invoiceLines: document.getElementById("invoiceLines"),
  invoiceTotal: document.getElementById("invoiceTotal"),
  invoicePaymentNote: document.getElementById("invoicePaymentNote"),
  invoiceQr: document.getElementById("invoiceQr"),
  printInvoiceBtn: document.getElementById("printInvoiceBtn"),
  smsInvoiceBtn: document.getElementById("smsInvoiceBtn"),
  whatsappInvoiceBtn: document.getElementById("whatsappInvoiceBtn"),
  copyInvoiceBtn: document.getElementById("copyInvoiceBtn"),
  invoiceHistory: document.getElementById("invoiceHistory"),
  productCardTemplate: document.getElementById("productCardTemplate"),
};

init();

function init() {
  seedDefaults();
  bindEvents();
  updateDate();
  fillSettingsForm();
  renderAll();
}

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return saved || baseState();
  } catch {
    return baseState();
  }
}

function baseState() {
  return {
    settings: {
      businessName: "HMF Chemical Enterprises",
      businessPhone: "",
      businessAddress: "",
      upiId: "9994709134@superyes",
      logoImage: defaultLogo,
      qrImage: "",
    },
    products: [],
    cart: [],
    invoices: [],
    selectedInvoiceId: null,
    nextInvoiceNumber: 1,
  };
}

function seedDefaults() {
  if (state.products.length > 0) return;
  state.products = [
    {
      id: crypto.randomUUID(),
      name: "Floor Cleaner",
      category: "Cleaning Chemicals",
      price: 180,
      stock: 20,
      description: "Fresh fragrance cleaner for regular use.",
      image: defaultImage,
    },
    {
      id: crypto.randomUUID(),
      name: "Toilet Cleaner",
      category: "Cleaning Chemicals",
      price: 95,
      stock: 32,
      description: "Strong stain-removal liquid.",
      image: defaultImage,
    },
    {
      id: crypto.randomUUID(),
      name: "Glass Shine",
      category: "Surface Care",
      price: 140,
      stock: 18,
      description: "Fast-dry solution for mirrors and glass.",
      image: defaultImage,
    },
  ];
  saveState();
}

function bindEvents() {
  els.settingsForm.addEventListener("submit", handleSettingsSave);
  els.productForm.addEventListener("submit", handleProductAdd);
  els.searchProducts.addEventListener("input", renderBillingProducts);
  els.categoryFilter.addEventListener("change", renderBillingProducts);
  els.discount.addEventListener("input", updateTotalsAndInvoice);
  els.taxPercent.addEventListener("input", updateTotalsAndInvoice);
  els.customerName.addEventListener("input", updateInvoicePreview);
  els.customerPhone.addEventListener("input", updateInvoicePreview);
  els.completeSaleBtn.addEventListener("click", completeSale);
  els.clearCartBtn.addEventListener("click", () => {
    state.cart = [];
    saveState();
    renderCart();
  });
  els.printInvoiceBtn.addEventListener("click", () => window.print());
  els.smsInvoiceBtn.addEventListener("click", sendSmsInvoice);
  els.whatsappInvoiceBtn.addEventListener("click", sendWhatsappInvoice);
  els.copyInvoiceBtn.addEventListener("click", copyInvoiceText);
}

function updateDate() {
  const now = new Date();
  els.todayDate.textContent = now.toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function fillSettingsForm() {
  els.businessName.value = state.settings.businessName;
  els.businessPhone.value = state.settings.businessPhone;
  els.businessAddress.value = state.settings.businessAddress;
  els.upiId.value = state.settings.upiId;
}

async function handleSettingsSave(event) {
  event.preventDefault();
  const qrImage = await fileToDataUrl(els.qrImage.files[0]);
  const logoImage = await fileToDataUrl(els.logoImage.files[0]);
  state.settings = {
    businessName: els.businessName.value.trim() || "HMF Chemical Enterprises",
    businessPhone: els.businessPhone.value.trim(),
    businessAddress: els.businessAddress.value.trim(),
    upiId: els.upiId.value.trim(),
    logoImage: logoImage || state.settings.logoImage,
    qrImage: qrImage || state.settings.qrImage,
  };
  saveState();
  renderSettings();
  updateInvoicePreview();
}

async function handleProductAdd(event) {
  event.preventDefault();
  const image = await fileToDataUrl(els.productImage.files[0]);
  state.products.unshift({
    id: crypto.randomUUID(),
    name: els.productName.value.trim(),
    category: els.productCategory.value.trim(),
    price: Number(els.productPrice.value),
    stock: Number(els.productStock.value),
    description: els.productDescription.value.trim(),
    image: image || defaultImage,
  });
  saveState();
  els.productForm.reset();
  renderProducts();
  renderBillingProducts();
  updateStats();
}

function renderAll() {
  renderSettings();
  renderProducts();
  renderBillingProducts();
  renderCart();
  renderHistory();
  updateStats();
}

function renderSettings() {
  const { businessName, businessPhone, businessAddress, upiId, qrImage, logoImage } = state.settings;
  els.logoPreview.src = logoImage || defaultImage;
  els.qrPreview.src = qrImage || defaultImage;
  els.invoiceQr.src = qrImage || defaultImage;
  els.qrFallback.style.display = qrImage ? "none" : "block";
  els.invoiceBusinessName.textContent = businessName || "HMF Chemical Enterprises";
  els.invoiceBusinessMeta.textContent = [businessPhone, businessAddress].filter(Boolean).join(" • ");
  els.invoicePaymentNote.textContent = upiId
    ? `Pay using QR or UPI: ${upiId}`
    : "Add your UPI or payment details in settings.";
  if (!qrImage) {
    els.qrFallback.textContent = "Upload your QR code image to show payment details on invoice. Default UPI: 9994709134@superyes";
  }

  if (logoImage) {
    els.brandLogoImage.src = logoImage;
    els.invoiceLogoImage.src = logoImage;
    els.brandLogoImage.classList.remove("hidden");
    els.invoiceLogoImage.classList.remove("hidden");
    els.brandMark.classList.add("hidden");
    els.invoiceBrandMark.classList.add("hidden");
  } else {
    els.brandLogoImage.classList.add("hidden");
    els.invoiceLogoImage.classList.add("hidden");
    els.brandMark.classList.remove("hidden");
    els.invoiceBrandMark.classList.remove("hidden");
  }
}

function renderProducts() {
  els.productList.innerHTML = "";
  if (!state.products.length) {
    els.productList.innerHTML = `<div class="empty-state">No products added yet.</div>`;
    return;
  }

  for (const product of state.products) {
    const card = buildProductCard(product, false);
    const actions = card.querySelector(".card-actions");
    const deleteBtn = document.createElement("button");
    deleteBtn.className = "small-btn";
    deleteBtn.textContent = "Delete";
    deleteBtn.addEventListener("click", () => deleteProduct(product.id));
    actions.append(deleteBtn);
    els.productList.append(card);
  }
}

function renderBillingProducts() {
  els.billingProductList.innerHTML = "";
  const categories = [...new Set(state.products.map((product) => product.category))].sort();
  const selectedCategory = els.categoryFilter.value || "all";
  els.categoryFilter.innerHTML =
    `<option value="all">All categories</option>` +
    categories.map((category) => `<option value="${escapeHtml(category)}">${escapeHtml(category)}</option>`).join("");
  els.categoryFilter.value = categories.includes(selectedCategory) ? selectedCategory : "all";

  const query = els.searchProducts.value.trim().toLowerCase();
  const activeCategory = els.categoryFilter.value;

  const filtered = state.products.filter((product) => {
    const matchesQuery =
      !query ||
      product.name.toLowerCase().includes(query) ||
      product.category.toLowerCase().includes(query);
    const matchesCategory = activeCategory === "all" || product.category === activeCategory;
    return matchesQuery && matchesCategory;
  });

  if (!filtered.length) {
    els.billingProductList.innerHTML = `<div class="empty-state">No products match your search.</div>`;
    return;
  }

  for (const product of filtered) {
    const card = buildProductCard(product, true);
    const actions = card.querySelector(".card-actions");
    const addBtn = document.createElement("button");
    addBtn.className = "primary-btn";
    addBtn.textContent = "Add to Bill";
    addBtn.disabled = product.stock <= 0;
    addBtn.addEventListener("click", () => addToCart(product.id));
    actions.append(addBtn);
    els.billingProductList.append(card);
  }
}

function buildProductCard(product, compact) {
  const card = els.productCardTemplate.content.firstElementChild.cloneNode(true);
  card.querySelector(".product-image").src = product.image || defaultImage;
  card.querySelector(".category-pill").textContent = product.category;
  card.querySelector(".product-price").textContent = formatCurrency(product.price);
  card.querySelector(".product-title").textContent = product.name;
  card.querySelector(".product-description").textContent = product.description || "No description added.";
  card.querySelector(".stock-text").textContent = `Stock: ${product.stock}`;
  if (compact) {
    card.querySelector(".product-image").style.height = "120px";
  }
  return card;
}

function addToCart(productId) {
  const product = state.products.find((item) => item.id === productId);
  if (!product || product.stock <= 0) return;

  const existing = state.cart.find((item) => item.productId === productId);
  if (existing) {
    if (existing.quantity < product.stock) existing.quantity += 1;
  } else {
    state.cart.push({
      productId,
      quantity: 1,
      price: product.price,
    });
  }
  saveState();
  renderCart();
}

function renderCart() {
  els.cartItems.innerHTML = "";
  if (!state.cart.length) {
    els.cartItems.innerHTML = `<div class="empty-state">Add products to create a bill.</div>`;
    updateTotalsAndInvoice();
    return;
  }

  for (const item of state.cart) {
    const product = state.products.find((entry) => entry.id === item.productId);
    if (!product) continue;

    const line = document.createElement("div");
    line.className = "cart-line";
    line.innerHTML = `
      <div>
        <strong>${escapeHtml(product.name)}</strong>
        <div class="muted">${escapeHtml(product.category)}</div>
      </div>
      <input class="qty-input" type="number" min="1" max="${product.stock}" value="${item.quantity}">
      <strong>${formatCurrency(item.price * item.quantity)}</strong>
      <button class="small-btn" type="button">Remove</button>
    `;

    line.querySelector(".qty-input").addEventListener("input", (event) => {
      const next = clamp(Number(event.target.value) || 1, 1, product.stock);
      item.quantity = next;
      saveState();
      renderCart();
    });

    line.querySelector(".small-btn").addEventListener("click", () => {
      state.cart = state.cart.filter((entry) => entry.productId !== item.productId);
      saveState();
      renderCart();
    });

    els.cartItems.append(line);
  }

  updateTotalsAndInvoice();
}

function updateTotalsAndInvoice() {
  const subtotal = state.cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discount = Number(els.discount.value) || 0;
  const taxableAmount = Math.max(subtotal - discount, 0);
  const tax = taxableAmount * ((Number(els.taxPercent.value) || 0) / 100);
  const total = taxableAmount + tax;

  els.subtotalValue.textContent = formatCurrency(subtotal);
  els.discountValue.textContent = formatCurrency(discount);
  els.taxValue.textContent = formatCurrency(tax);
  els.totalValue.textContent = formatCurrency(total);

  updateInvoicePreview(total);
}

function updateInvoicePreview(total = 0) {
  const invoiceNumber = `INV-${String(state.nextInvoiceNumber).padStart(3, "0")}`;
  const customerName = els.customerName.value.trim() || "Walk-in Customer";
  const customerPhone = els.customerPhone.value.trim() || "-";

  els.invoiceNumber.textContent = invoiceNumber;
  els.invoiceCustomer.textContent = customerName;
  els.invoicePhone.textContent = customerPhone;
  els.invoiceDate.textContent = new Date().toLocaleString("en-IN");
  els.invoiceTotal.textContent = formatCurrency(total);

  els.invoiceLines.innerHTML = "";
  if (!state.cart.length) {
    els.invoiceLines.innerHTML = `<div class="empty-state">Invoice preview will appear here.</div>`;
    return;
  }

  state.cart.forEach((item) => {
    const product = state.products.find((entry) => entry.id === item.productId);
    if (!product) return;
    const line = document.createElement("div");
    line.className = "invoice-line";
    line.innerHTML = `
      <div class="invoice-info">
        <div>
          <span>${escapeHtml(product.name)}</span>
          <strong>${item.quantity} x ${formatCurrency(item.price)}</strong>
        </div>
        <strong>${formatCurrency(item.quantity * item.price)}</strong>
      </div>
    `;
    els.invoiceLines.append(line);
  });
}

function completeSale() {
  if (!state.cart.length) {
    alert("Add products before billing.");
    return;
  }

  const subtotal = state.cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discount = Number(els.discount.value) || 0;
  const taxableAmount = Math.max(subtotal - discount, 0);
  const tax = taxableAmount * ((Number(els.taxPercent.value) || 0) / 100);
  const total = taxableAmount + tax;

  const invoice = {
    id: crypto.randomUUID(),
    invoiceNumber: `INV-${String(state.nextInvoiceNumber).padStart(3, "0")}`,
    customerName: els.customerName.value.trim() || "Walk-in Customer",
    customerPhone: els.customerPhone.value.trim(),
    discount,
    taxPercent: Number(els.taxPercent.value) || 0,
    total,
    date: new Date().toISOString(),
    items: state.cart.map((item) => {
      const product = state.products.find((entry) => entry.id === item.productId);
      if (product) product.stock = Math.max(product.stock - item.quantity, 0);
      return {
        productId: item.productId,
        name: product?.name || "Product",
        quantity: item.quantity,
        price: item.price,
      };
    }),
  };

  state.invoices.unshift(invoice);
  state.selectedInvoiceId = invoice.id;
  state.nextInvoiceNumber += 1;
  state.cart = [];
  saveState();

  els.customerForm.reset();
  els.discount.value = 0;
  els.taxPercent.value = 0;
  renderAll();
  selectInvoice(invoice.id);
  alert(`Billing completed: ${invoice.invoiceNumber}`);
}

function renderHistory() {
  els.invoiceHistory.innerHTML = "";
  if (!state.invoices.length) {
    els.invoiceHistory.innerHTML = `<div class="empty-state">Completed invoices will show here.</div>`;
    return;
  }

  for (const invoice of state.invoices) {
    const card = document.createElement("div");
    card.className = "history-card";
    card.innerHTML = `
      <div class="history-top">
        <div>
          <strong>${invoice.invoiceNumber}</strong>
          <div class="muted">${escapeHtml(invoice.customerName)} • ${new Date(invoice.date).toLocaleString("en-IN")}</div>
        </div>
        <strong>${formatCurrency(invoice.total)}</strong>
      </div>
      <div class="history-actions">
        <button class="small-btn" type="button">View</button>
      </div>
    `;

    card.querySelector(".small-btn").addEventListener("click", () => selectInvoice(invoice.id));
    els.invoiceHistory.append(card);
  }
}

function selectInvoice(invoiceId) {
  const invoice = state.invoices.find((entry) => entry.id === invoiceId);
  if (!invoice) return;

  state.selectedInvoiceId = invoice.id;
  saveState();
  els.invoiceNumber.textContent = invoice.invoiceNumber;
  els.invoiceCustomer.textContent = invoice.customerName || "Walk-in Customer";
  els.invoicePhone.textContent = invoice.customerPhone || "-";
  els.invoiceDate.textContent = new Date(invoice.date).toLocaleString("en-IN");
  els.invoiceTotal.textContent = formatCurrency(invoice.total);
  els.invoiceLines.innerHTML = "";

  for (const item of invoice.items) {
    const line = document.createElement("div");
    line.className = "invoice-line";
    line.innerHTML = `
      <div class="invoice-info">
        <div>
          <span>${escapeHtml(item.name)}</span>
          <strong>${item.quantity} x ${formatCurrency(item.price)}</strong>
        </div>
        <strong>${formatCurrency(item.quantity * item.price)}</strong>
      </div>
    `;
    els.invoiceLines.append(line);
  }
}

function deleteProduct(productId) {
  state.products = state.products.filter((product) => product.id !== productId);
  state.cart = state.cart.filter((item) => item.productId !== productId);
  saveState();
  renderProducts();
  renderBillingProducts();
  renderCart();
  updateStats();
}

function sendSmsInvoice() {
  const invoice = getActiveInvoice();
  const phone = invoice?.customerPhone || els.customerPhone.value.trim();
  if (!phone) {
    alert("Enter customer mobile number first.");
    return;
  }
  const url = `sms:${encodeURIComponent(phone)}?body=${encodeURIComponent(buildInvoiceMessage(invoice))}`;
  window.location.href = url;
}

function sendWhatsappInvoice() {
  const invoice = getActiveInvoice();
  const phone = invoice?.customerPhone || els.customerPhone.value.trim();
  if (!phone) {
    alert("Enter customer mobile number first.");
    return;
  }
  const cleanedPhone = phone.replace(/\D/g, "");
  const url = `https://wa.me/${cleanedPhone}?text=${encodeURIComponent(buildInvoiceMessage(invoice))}`;
  window.open(url, "_blank");
}

async function copyInvoiceText() {
  const invoice = getActiveInvoice();
  try {
    await navigator.clipboard.writeText(buildInvoiceMessage(invoice));
    alert("Invoice text copied.");
  } catch {
    alert("Copy failed in this browser.");
  }
}

function getActiveInvoice() {
  return (
    state.invoices.find((invoice) => invoice.id === state.selectedInvoiceId) || {
      invoiceNumber: els.invoiceNumber.textContent,
      customerName: els.customerName.value.trim() || "Walk-in Customer",
      customerPhone: els.customerPhone.value.trim(),
      total: parseCurrency(els.invoiceTotal.textContent),
      items: state.cart.map((item) => {
        const product = state.products.find((entry) => entry.id === item.productId);
        return {
          name: product?.name || "Product",
          quantity: item.quantity,
          price: item.price,
        };
      }),
    }
  );
}

function buildInvoiceMessage(invoice) {
  const lines = invoice.items
    .map((item) => `${item.name} (${item.quantity} x ${formatCurrency(item.price)})`)
    .join(", ");
  return [
    `${state.settings.businessName}`,
    `Invoice: ${invoice.invoiceNumber}`,
    `Customer: ${invoice.customerName}`,
    `Items: ${lines}`,
    `Total: ${formatCurrency(invoice.total)}`,
    state.settings.upiId ? `Payment: ${state.settings.upiId}` : "",
    "Thank you for your purchase.",
  ]
    .filter(Boolean)
    .join("\n");
}

function updateStats() {
  els.heroStats.textContent = `${state.products.length} products • ${state.invoices.length} invoices`;
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function formatCurrency(value) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  })
    .format(value || 0)
    .replace("₹", "Rs ");
}

function parseCurrency(text) {
  return Number(String(text).replace(/[^\d.]/g, "")) || 0;
}

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function fileToDataUrl(file) {
  if (!file) return Promise.resolve("");
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}
