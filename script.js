const SPICE_PROFILES = {
  green: {
    themeClass: "theme-green",
    badge: "25,000 SHU • רמה 1/3",
    title: "FLAM ASS — פלפל ירוק (Green Venom)",
    desc: "תזקיק חלק בהשריה קרה עם פלפלי חלפיניו וסראנו טריים שנקטפו בשיא הירוק שלהם. מעניק מכת רעננות עשבונית ובועטת בלי לכבות את הערב מוקדם מדי. מושלם כצ'ייסר קפוא או עם טוניק וליים.",
    notes: "חלפיניו פריך, ליים כתוש, נענע קרה, מלח ים",
    formats: "בקבוק 700 מ״ל (38% ABV) • פחית 330 מ״ל (6.2% ABV)",
    meters: { heat: 45, sweet: 30, fresh: 92, smoke: 25 },
  },
  red: {
    themeClass: "theme-red",
    badge: "120,000 SHU • רמה 2/3",
    title: "FLAM ASS — פלפל אדום (Crimson Burn)",
    desc: "השריה ארוכה של הבנרו אדום לוהט ופלפל קאיין מעושן בעץ אלון. פרופיל אש קלאסי, עמוק ועגול שמתחיל בחמימות קטיפתית וננעל בבעיטת חום עוצמתית.",
    notes: "הבנרו אדום, קאיין מעושן, אשכולית אדומה, קרמל כהה",
    formats: "בקבוק 700 מ״ל (40% ABV) • פחית 330 מ״ל (7.0% ABV)",
    meters: { heat: 82, sweet: 38, fresh: 50, smoke: 86 },
  },
  blue: {
    themeClass: "theme-blue",
    badge: "280,000 SHU • מהדורת דגל",
    title: "FLAM ASS — פלפל כחול מיוחד + גויאבה ורודה",
    desc: "השילוב המוכר ביותר שלנו: זן פלפל כחול נדיר בעל עקצוץ חד ונקי, מאוזן במדויק עם מחית גויאבה ורודה טרופית. מתיקות חושנית ברגע הראשון, וגל חום כחול שמפתיע בשנייה שאחריה.",
    notes: "פלפל כחול אקזוטי, גויאבה ורודה בשלה, פסיפלורה, רמז מינרלי",
    formats: "בקבוק 700 מ״ל (42% ABV) • פחית 330 מ״ל (6.8% ABV)",
    meters: { heat: 96, sweet: 88, fresh: 84, smoke: 40 },
  },
};

const PRODUCTS = [
  {
    id: "green-bottle",
    name: "Green Venom — בקבוק 700 מ״ל",
    subtitle: "ספיריט פלפל ירוק וליים",
    desc: "תזקיק בוטיק חלק עם חלפיניו, סראנו וגרידת ליים. נקי, פריך ומרענן.",
    format: "bottle",
    formatLabel: "בקבוק 700 מ״ל",
    flavor: "green",
    heatLabel: "🌶️🌶️ 25K SHU",
    abv: "38% ABV",
    price: 149,
    img: "assets/green-pepper.svg",
  },
  {
    id: "green-can",
    name: "Green Spritz — רביעיית פחיות 330 מ״ל",
    subtitle: "קוקטייל פלפל ירוק מוגז",
    desc: "פחית מוכנה לשתייה עם פלפל ירוק פריך, נענע וליים מוגז.",
    format: "can",
    formatLabel: "4 × פחית 330 מ״ל",
    flavor: "green",
    heatLabel: "🌶️🌶️ רענן",
    abv: "6.2% ABV",
    price: 64,
    img: "assets/green-pepper.svg",
  },
  {
    id: "red-bottle",
    name: "Crimson Burn — בקבוק 700 מ״ל",
    subtitle: "ספיריט פלפל אדום מעושן",
    desc: "הבנרו אדום וקאיין עם נגיעות עישון עץ. חום מתמשך למי שמחפש עומק.",
    format: "bottle",
    formatLabel: "בקבוק 700 מ״ל",
    flavor: "red",
    heatLabel: "🌶️🌶️🌶️🌶️ 120K SHU",
    abv: "40% ABV",
    price: 169,
    img: "assets/red-pepper.svg",
  },
  {
    id: "red-can",
    name: "Red Ember — רביעיית פחיות 330 מ״ל",
    subtitle: "קוקטייל פלפל אדום ואשכולית",
    desc: "וודקה קראפט מוגזת עם פלפל אדום לוהט ומיץ אשכולית אדומה.",
    format: "can",
    formatLabel: "4 × פחית 330 מ״ל",
    flavor: "red",
    heatLabel: "🌶️🌶️🌶️🌶️ לוהט",
    abv: "7.0% ABV",
    price: 68,
    img: "assets/red-pepper.svg",
  },
  {
    id: "blue-guava-bottle",
    name: "Blue Mystic Guava — בקבוק 700 מ״ל",
    subtitle: "פלפל כחול מיוחד + גויאבה ורודה",
    desc: "מהדורת הדגל הנדירה: שילוב ממכר של פלפל כחול מחשמל וגויאבה טרופית עסיסית.",
    format: "bottle",
    formatLabel: "בקבוק 700 מ״ל",
    flavor: "blue",
    heatLabel: "🌶️🌶️🌶️🌶️🌶️ 280K SHU",
    abv: "42% ABV",
    price: 199,
    img: "assets/blue-guava.svg",
  },
  {
    id: "blue-guava-can",
    name: "Blue Guava Fizz — רביעיית פחיות 330 מ״ל",
    subtitle: "ספארקלינג פלפל כחול וגויאבה",
    desc: "הפחית הכי מבוקשת שלנו: מתפוצצת מטעם גויאבה ורודה ועקיצה כחולה קרה.",
    format: "can",
    formatLabel: "4 × פחית 330 מ״ל",
    flavor: "blue",
    heatLabel: "🌶️🌶️🌶️🌶️🌶️ כחול+גויאבה",
    abv: "6.8% ABV",
    price: 74,
    img: "assets/blue-guava.svg",
  },
  {
    id: "pack-trio-bottles",
    name: "מארז שלוש הלהבות — 3 בקבוקים",
    subtitle: "ירוק + אדום + כחול-גויאבה",
    desc: "הטריו המלא לבר הביתי במארז מתנה קשיח: כל שלוש דרגות האש של FLAM ASS.",
    format: "pack",
    formatLabel: "מארז 3 בקבוקים",
    flavor: "blue",
    heatLabel: "🔥 כל 3 הרמות",
    abv: "38%–42% ABV",
    price: 469,
    oldPrice: 517,
    img: "assets/pack-bottles.svg",
  },
  {
    id: "pack-party-cans",
    name: "מארז מסיבה — 12 פחיות מיקס",
    subtitle: "4 ירוק • 4 אדום • 4 כחול-גויאבה",
    desc: "תריסר פחיות 330 מ״ל צוננות למסיבה, ליציאה או לוויקנד עם החברים.",
    format: "pack",
    formatLabel: "מארז 12 פחיות",
    flavor: "red",
    heatLabel: "⚡ מיקס טעמים",
    abv: "6.2%–7.0% ABV",
    price: 189,
    oldPrice: 206,
    img: "assets/pack-cans.svg",
  },
];

// State
let activeFormat = "all";
let activeFlavor = "all";
let currentDetailSpice = "green";
let cart = JSON.parse(localStorage.getItem("flamass_cart") || "[]");

// Elements
const ageGate = document.getElementById("ageGate");
const confirmAgeBtn = document.getElementById("confirmAgeBtn");
const denyAgeBtn = document.getElementById("denyAgeBtn");
const ageDeniedMsg = document.getElementById("ageDeniedMsg");

const productGrid = document.getElementById("productGrid");
const cartCountEl = document.getElementById("cartCount");
const drawerCountEl = document.getElementById("drawerCount");
const cartItemsEl = document.getElementById("cartItems");
const cartSubtotalEl = document.getElementById("cartSubtotal");
const shippingTextEl = document.getElementById("shippingText");
const shippingFillEl = document.getElementById("shippingFill");
const cartDrawer = document.getElementById("cartDrawer");
const cartOverlay = document.getElementById("cartOverlay");
const checkoutNote = document.getElementById("checkoutNote");
const toastEl = document.getElementById("toast");

// Age Gate
if (sessionStorage.getItem("flamass_age_ok") === "1") {
  ageGate.hidden = true;
}

confirmAgeBtn.addEventListener("click", () => {
  sessionStorage.setItem("flamass_age_ok", "1");
  ageGate.hidden = true;
});

denyAgeBtn.addEventListener("click", () => {
  ageDeniedMsg.hidden = false;
});

// Mobile Nav
const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const mobileNav = document.getElementById("mobileNav");
mobileMenuBtn.addEventListener("click", () => {
  mobileNav.hidden = !mobileNav.hidden;
});
mobileNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mobileNav.hidden = true;
  });
});

// Spice Scale Explorer
function updateSpiceDetail(spiceKey) {
  const data = SPICE_PROFILES[spiceKey];
  if (!data) return;
  currentDetailSpice = spiceKey;

  document.querySelectorAll(".spice-tab").forEach((tab) => {
    tab.classList.toggle("is-active", tab.dataset.spice === spiceKey);
  });

  const panel = document.getElementById("spiceDetailPanel");
  panel.classList.remove("theme-green", "theme-red", "theme-blue");
  panel.classList.add(data.themeClass);

  document.getElementById("detailBadge").textContent = data.badge;
  document.getElementById("detailTitle").textContent = data.title;
  document.getElementById("detailDesc").textContent = data.desc;
  document.getElementById("detailNotes").textContent = data.notes;
  document.getElementById("detailFormats").textContent = data.formats;

  document.getElementById("meterHeatVal").textContent = `${data.meters.heat}%`;
  document.getElementById("meterHeatBar").style.width = `${data.meters.heat}%`;

  document.getElementById("meterSweetVal").textContent = `${data.meters.sweet}%`;
  document.getElementById("meterSweetBar").style.width = `${data.meters.sweet}%`;

  document.getElementById("meterFreshVal").textContent = `${data.meters.fresh}%`;
  document.getElementById("meterFreshBar").style.width = `${data.meters.fresh}%`;

  document.getElementById("meterSmokeVal").textContent = `${data.meters.smoke}%`;
  document.getElementById("meterSmokeBar").style.width = `${data.meters.smoke}%`;
}

document.querySelectorAll(".spice-tab").forEach((tab) => {
  tab.addEventListener("click", () => updateSpiceDetail(tab.dataset.spice));
});

document.querySelectorAll("[data-jump-spice]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const key = btn.dataset.jumpSpice;
    updateSpiceDetail(key);
    document.getElementById("spice-scale").scrollIntoView({ behavior: "smooth" });
  });
});

document.getElementById("filterByDetailBtn").addEventListener("click", () => {
  setFlavorFilter(currentDetailSpice);
  document.getElementById("catalog").scrollIntoView({ behavior: "smooth" });
});

// Catalog Filtering & Rendering
function setFlavorFilter(flavor) {
  activeFlavor = flavor;
  document.querySelectorAll("[data-flavor]").forEach((btn) => {
    if (btn.classList.contains("filter-pill")) {
      btn.classList.toggle("is-active", btn.dataset.flavor === flavor);
    }
  });
  renderProducts();
}

document.querySelectorAll(".filter-pill[data-format]").forEach((btn) => {
  btn.addEventListener("click", () => {
    activeFormat = btn.dataset.format;
    document.querySelectorAll(".filter-pill[data-format]").forEach((b) => b.classList.remove("is-active"));
    btn.classList.add("is-active");
    renderProducts();
  });
});

document.querySelectorAll(".filter-pill[data-flavor]").forEach((btn) => {
  btn.addEventListener("click", () => setFlavorFilter(btn.dataset.flavor));
});

function renderProducts() {
  const filtered = PRODUCTS.filter((p) => {
    const formatOk = activeFormat === "all" || p.format === activeFormat;
    const flavorOk = activeFlavor === "all" || p.flavor === activeFlavor;
    return formatOk && flavorOk;
  });

  if (filtered.length === 0) {
    productGrid.innerHTML = `<p style="grid-column:1/-1;color:var(--text-muted);text-align:center;padding:30px;">לא נמצאו מוצרים בסינון הנוכחי — נסו לבחור "הכל".</p>`;
    return;
  }

  productGrid.innerHTML = filtered
    .map(
      (p) => `
      <article class="product-card" data-flavor="${p.flavor}">
        <div class="product-card__media">
          <img src="${p.img}" alt="${p.name}" loading="lazy" />
          <span class="product-format-tag">${p.formatLabel}</span>
          <span class="product-heat-tag">${p.heatLabel}</span>
        </div>
        <div class="product-card__body">
          <span class="product-card__sub">${p.subtitle}</span>
          <h3 class="product-card__title">${p.name}</h3>
          <p class="product-card__desc">${p.desc}</p>
          <div class="product-card__specs">
            <span>אלכוהול: <strong>${p.abv}</strong></span>
            <span>משלוח מצונן</span>
          </div>
          <div class="product-card__footer">
            <div class="price-wrap">
              <span class="price">₪${p.price}</span>
              ${p.oldPrice ? `<span class="old-price">₪${p.oldPrice}</span>` : ""}
            </div>
            <button type="button" class="add-btn" data-add-id="${p.id}">הוסף לסל +</button>
          </div>
        </div>
      </article>
    `
    )
    .join("");

  productGrid.querySelectorAll("[data-add-id]").forEach((btn) => {
    btn.addEventListener("click", () => addToCart(btn.dataset.addId));
  });
}

// Cart Logic
function saveCart() {
  localStorage.setItem("flamass_cart", JSON.stringify(cart));
}

function addToCart(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  const existing = cart.find((item) => item.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id: productId, qty: 1 });
  }
  saveCart();
  renderCart();
  showToast(`נוסף לסל: ${product.name}`);
}

function updateQty(productId, delta) {
  const item = cart.find((i) => i.id === productId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter((i) => i.id !== productId);
  }
  saveCart();
  renderCart();
}

function removeFromCart(productId) {
  cart = cart.filter((i) => i.id !== productId);
  saveCart();
  renderCart();
}

function renderCart() {
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  cartCountEl.textContent = totalQty;
  drawerCountEl.textContent = `(${totalQty})`;

  let subtotal = 0;

  if (cart.length === 0) {
    cartItemsEl.innerHTML = `<div class="cart-empty">הסל שלכם עדיין ריק.<br />בחרו פחית קרה או בקבוק אש מהקטלוג כדי להתחיל.</div>`;
  } else {
    cartItemsEl.innerHTML = cart
      .map((item) => {
        const p = PRODUCTS.find((prod) => prod.id === item.id);
        if (!p) return "";
        subtotal += p.price * item.qty;
        return `
          <div class="cart-item">
            <img src="${p.img}" alt="${p.name}" />
            <div>
              <div class="cart-item__title">${p.name}</div>
              <div class="cart-item__meta">${p.formatLabel} • ₪${p.price} ליח׳</div>
              <div class="cart-item__row">
                <div class="qty-controls">
                  <button type="button" class="qty-btn" data-qty-minus="${p.id}" aria-label="הפחת כמות">−</button>
                  <span>${item.qty}</span>
                  <button type="button" class="qty-btn" data-qty-plus="${p.id}" aria-label="הוסף כמות">+</button>
                </div>
                <button type="button" class="remove-item-btn" data-remove="${p.id}">הסר</button>
              </div>
            </div>
          </div>
        `;
      })
      .join("");

    cartItemsEl.querySelectorAll("[data-qty-minus]").forEach((b) => {
      b.addEventListener("click", () => updateQty(b.dataset.qtyMinus, -1));
    });
    cartItemsEl.querySelectorAll("[data-qty-plus]").forEach((b) => {
      b.addEventListener("click", () => updateQty(b.dataset.qtyPlus, 1));
    });
    cartItemsEl.querySelectorAll("[data-remove]").forEach((b) => {
      b.addEventListener("click", () => removeFromCart(b.dataset.remove));
    });
  }

  cartSubtotalEl.textContent = `₪${subtotal}`;

  const freeThreshold = 250;
  const pct = Math.min(100, Math.round((subtotal / freeThreshold) * 100));
  shippingFillEl.style.width = `${pct}%`;

  if (subtotal >= freeThreshold) {
    shippingTextEl.innerHTML = `🎉 <strong>זכיתם במשלוח מצונן חינם!</strong>`;
  } else {
    const remaining = freeThreshold - subtotal;
    shippingTextEl.textContent = `חסרים עוד ₪${remaining} למשלוח מצונן חינם`;
  }
}

function openCart() {
  cartDrawer.classList.add("is-open");
  cartDrawer.setAttribute("aria-hidden", "false");
  cartOverlay.hidden = false;
  checkoutNote.hidden = true;
}

function closeCart() {
  cartDrawer.classList.remove("is-open");
  cartDrawer.setAttribute("aria-hidden", "true");
  cartOverlay.hidden = true;
}

document.getElementById("openCartBtn").addEventListener("click", openCart);
document.getElementById("closeCartBtn").addEventListener("click", closeCart);
cartOverlay.addEventListener("click", closeCart);

document.getElementById("quickAddBlueBottle").addEventListener("click", () => {
  addToCart("blue-guava-bottle");
  openCart();
});
document.getElementById("quickAddBlueCan").addEventListener("click", () => {
  addToCart("blue-guava-can");
  openCart();
});

document.getElementById("checkoutBtn").addEventListener("click", () => {
  if (cart.length === 0) {
    showToast("הוסיפו לפחות מוצר אחד לסל לפני ההזמנה");
    return;
  }
  checkoutNote.hidden = false;
  checkoutNote.textContent = "🔥 ההזמנה נקלטה בהצלחה (תצוגת הדמיה)! תודה שבחרתם FLAM ASS.";
  cart = [];
  saveCart();
  renderCart();
});

// VIP Club Form
document.getElementById("clubForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const emailInput = document.getElementById("clubEmail");
  const msg = document.getElementById("clubMsg");
  const val = emailInput.value.trim();

  if (!val || !val.includes("@")) {
    msg.style.color = "#ff7070";
    msg.textContent = "אנא הזינו כתובת אימייל תקינה.";
    return;
  }

  msg.style.color = "#22e584";
  msg.textContent = "🔥 נרשמתם בהצלחה למועדון האש! קוד ההטבה שלכם (FLAM10) בדרך למייל.";
  emailInput.value = "";
});

// Toast helper
let toastTimer;
function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.remove("is-visible");
  }, 2400);
}

// Init
renderProducts();
renderCart();
