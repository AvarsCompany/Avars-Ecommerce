// ===== Loading Gate control =====
(() => {
  const body = document.body;
  const gate = document.getElementById('amz-loading');

  // فعّل حالة التحميل فورًا
  body.classList.add('is-loading');

  // عندما تجهز الصفحة/الصور، شغّل حركة الإغلاق، ثم أخفِ العنصر
  function closeGate(){
    if (!gate || body.classList.contains('ready')) return;
    body.classList.remove('is-loading');
    body.classList.add('ready');
    // فاصل أمان لإزالة العقدة نهائيًا بعد الأنيميشن
    setTimeout(() => gate.remove(), 900);
  }

  // أسرع حدث: DOM جاهز + بعدها ننتظر load أو مهلة أمان
  document.addEventListener('DOMContentLoaded', () => {
    // في حال الصور كثيرة نستخدم onload؛ وإلا أمان 1.2s
    window.addEventListener('load', closeGate, { once: true });
    setTimeout(closeGate, 1600); // fallback لو onload تأخر
  });
})();



document.addEventListener("DOMContentLoaded", () => {
  const shiptoBtn = document.getElementById("shipto-btn");
  const modal = document.getElementById("locationModal");
  const closeModal = document.getElementById("closeModal");
  const applyBtn = document.getElementById("applyLocation");
  const currentLocation = document.getElementById("current-location");

  // عناصر الجديدة
  const countrySelect = document.getElementById("countrySelect");

  // افتح المودال
  shiptoBtn.addEventListener("click", () => {
    modal.style.display = "flex";
  });

  // اغلق المودال
  closeModal.addEventListener("click", () => {
    modal.style.display = "none";
  });

  // ✅ ملء قائمة كل الدول تلقائيًا (مرة واحدة)
  // ✅ ضع هذا داخل نفس DOMContentLoaded الموجود عندك
if (countrySelect && countrySelect.options.length === 0) {
  // ضيف placeholder دائمًا أولًا
  const placeholder = document.createElement('option');
  placeholder.value = '';
  placeholder.textContent = 'Select a country';
  placeholder.disabled = true;
  placeholder.selected = true;
  countrySelect.appendChild(placeholder);

  // دالة تساعدنا نضيف مصفوفة دول {code,name}
  const addCountries = (list) => {
    list
      .filter(item => item && item.name)
      .sort((a, b) => a.name.localeCompare(b.name))
      .forEach(({ code, name }) => {
        const opt = document.createElement('option');
        opt.value = name;
        if (code) opt.dataset.code = code;
        opt.textContent = name;
        countrySelect.appendChild(opt);
      });
  };

  let countries = [];

  // المسار 1: استخدام Intl إن كان مدعومًا
  if (typeof Intl !== 'undefined' && typeof Intl.supportedValuesOf === 'function') {
    try {
      const regions = Intl.supportedValuesOf('region'); // قد ترجع []
      const dn = new Intl.DisplayNames(['en'], { type: 'region' }); // غيّر 'ar' لو أردت العربية
      countries = regions.map(code => ({ code, name: dn.of(code) })).filter(x => !!x.name);
    } catch (e) {
      // نسقط للفولباك
      countries = [];
    }
  }

  // المسار 2 (Fallback): لو Intl غير متاح / فشل
  if (!countries.length) {
    // قائمة مختصرة كـ مثال – تعمل فورًا
    const fallbackList = [
      { code: 'DZ', name: 'Algeria' },
      { code: 'US', name: 'United States' },
      { code: 'GB', name: 'United Kingdom' },
      { code: 'FR', name: 'France' },
      { code: 'DE', name: 'Germany' },
      { code: 'IT', name: 'Italy' },
      { code: 'ES', name: 'Spain' },
      { code: 'CA', name: 'Canada' },
      { code: 'MA', name: 'Morocco' },
      { code: 'TN', name: 'Tunisia' },
      { code: 'SA', name: 'Saudi Arabia' },
      { code: 'AE', name: 'United Arab Emirates' },
      { code: 'EG', name: 'Egypt' },
      { code: 'TR', name: 'Türkiye' },
      { code: 'IN', name: 'India' },
      { code: 'CN', name: 'China' },
      { code: 'JP', name: 'Japan' },
      // ... يمكنك لاحقًا استبدالها بملف JSON كامل للدول
    ];
    addCountries(fallbackList);
  } else {
    addCountries(countries);
  }
}


  // عند الضغط Apply: نحدّث النص من select
  applyBtn.addEventListener("click", () => {
    const selected = countrySelect.value;
    if (selected) {
      currentLocation.textContent = selected; // يحدث New-york
    }
    modal.style.display = "none";
  });

  // إغلاق عند الضغط خارج المودال
  window.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.style.display = "none";
    }
  });
});


// Display select dynamically
document.addEventListener("DOMContentLoaded", () => {
    const select = document.getElementById("cat");
    const selectContainer = document.querySelector(".searchbar__select");
    const searchInput = document.getElementById("search-amazon");
    if (!select || !selectContainer || !searchInput) return;

    // simple debounce
    const debounce = (fn, wait = 80) => {
      let t;
      return (...args) => {
        clearTimeout(t);
        t = setTimeout(() => fn.apply(null, args), wait);
      };
    };

    function fitSelectWidth(sel){
        const text = sel.options[sel.selectedIndex]?.text || "";
        const probe = document.createElement("span");
        const cs = getComputedStyle(sel);
        probe.style.position = "absolute";
        probe.style.visibility = "hidden";
        probe.style.whiteSpace = "pre";
        probe.style.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
        probe.textContent = text;
        document.body.appendChild(probe);

        const paddingX = (parseFloat(cs.paddingLeft) || 0) + (parseFloat(cs.paddingRight) || 0) || 24;
        const extraForArrow = 18; // inner arrow/buffer
        const w = Math.ceil(probe.getBoundingClientRect().width + paddingX + extraForArrow);

        document.body.removeChild(probe);

        // apply width to <select> and its container
        sel.style.width = w + "px";
        const containerW = Math.max(w + 8, 56); // ensure minimal visual width matches CSS (was 44)
        selectContainer.style.width = containerW + "px";

        return containerW;
    }

    function syncSelectToInput() {
      // match heights exactly
      const inputRect = searchInput.getBoundingClientRect();
      const h = Math.max(1, Math.round(inputRect.height)) || 55.4;

      selectContainer.style.height = h + "px";
      select.style.height = h + "px";
      select.style.lineHeight = h + "px";

      // re-run width calculation and use returned width to set input padding
      const containerW = fitSelectWidth(select);
      // give a small gap so text doesn't look jammed to the select
      searchInput.style.paddingLeft = (containerW + 12) + "px";
    }

    // initial sizing
    fitSelectWidth(select);
    syncSelectToInput();

    // update on value change
    select.addEventListener("change", () => fitSelectWidth(select));

    // Observe dimension changes: ResizeObserver when available, fallback to window resize
    const debouncedSync = debounce(syncSelectToInput, 80);
    if ("ResizeObserver" in window) {
      const ro = new ResizeObserver(debouncedSync);
      ro.observe(searchInput);
      ro.observe(select);
      ro.observe(selectContainer);
    } else {
      window.addEventListener("resize", debouncedSync);
    }
})

// Perform a health reload when the search button is pressed if the input is empty
document.addEventListener("DOMContentLoaded", () => {
    const searchForm = document.querySelector(".searchbar");
    const searchInput = document.getElementById("search-amazon");
    const searchButton = document.querySelector(".searchbar__submit");

    if(searchButton && searchForm && searchInput){
        searchButton.addEventListener("click", (e) => {
            if(searchInput.value.trim() === ""){
                e.preventDefault();
                window.location.reload();
            }
            searchForm.addEventListener("submit", (e) => {
  if (searchInput.value.trim() === "") {
    e.preventDefault();
    window.location.reload();
  }
});

        })
    }
})
//Specify input and transparent black screen
document.addEventListener("DOMContentLoaded", () => {
    const searchInput = document.getElementById("search-amazon");
    const overlay = document.getElementById("searchOverlay");

    if(searchInput && overlay) {
        searchInput.addEventListener("focus", () => {
            overlay.style.display = "block";
        });
        // When out of focus we hide it
        searchInput.addEventListener("blur", () => {
            overlay.style.display = "none";
        })
    }
})
document.addEventListener("DOMContentLoaded", () => {
    const searchbar = document.querySelector(".searchbar");
    const overlay = document.getElementById("searchOverlay");

    if (searchbar && overlay){
        // Appears when entering any item inside the search bar (select/enter/button)
        searchbar.addEventListener("focusin", () => {
            overlay.style.display = "block";
        });
        // Only disappears when all searchbar elements lose focus
        searchbar.addEventListener("focusout", () => {
            setTimeout(() =>{
                if (!searchbar.contains(document.activeElement)){
                    overlay.style.display = "none";
                }
            }, 0);
        });

        // Press on the background that closes the problem and raises the focus
        overlay.addEventListener("click", () => {
            overlay.style.display = "none";
            if(document.activeElement) document.activeElement.blur();
        });
    }
});







//Select language
document.addEventListener("DOMContentLoaded", () => {
  const langBtn = document.getElementById("lang");
  const langSwitcher = langBtn.parentElement;

  langBtn.addEventListener("click", () => {
    langSwitcher.classList.toggle("open");
  });


});


//Login features
document.addEventListener("DOMContentLoaded", () => {
      const accountBtn = document.getElementById("accountBtn");
  const accountDropdown = document.getElementById("accountDropdown");

  if (!accountBtn || !accountDropdown) return;

  const wrapper = accountBtn.parentElement; // <div class="account-wrapper">

  function openDropdown() { wrapper.classList.add("open"); }
  function closeDropdown() { wrapper.classList.remove("open"); }
  function isOpen() { return wrapper.classList.contains("open"); }

  // Open/close when clicking on Account
  accountBtn.addEventListener("click", (e) => {
    e.preventDefault();
    isOpen() ? closeDropdown() : openDropdown();
  });
  // Close when clicked outside the two elements
  document.addEventListener("click", (e) => {
    if (!wrapper.contains(e.target)) closeDropdown();
  });
  // Close with Escape
  document.addEventListener("keydown", (e) => {
    if(e.key  === "Escape") closeDropdown();
  });
});


/* ===== خلفية النجوم Responsive ===== */

const canvas = document.getElementById("stars");
const ctx = canvas.getContext("2d");

// دالة لحساب الكثافة حسب حجم الشاشة
function calculateCount() {
  const area = innerWidth * innerHeight;
  return Math.floor(area / 9500); // كثافة مثالية ومتناسقة
}

// إعدادات
let COUNT = calculateCount();
const BASE_LINK = 90;
const NEIGHBORS = 3;
const HOVER_R = 160;

let stars = [];

function resizeStars() {
  canvas.width = innerWidth;
  canvas.height = innerHeight;

  COUNT = calculateCount();

  stars = Array.from({ length: COUNT }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 1.6 + 0.3,
    vy: Math.random() * 0.12 + 0.04,
    vx: (Math.random() - 0.5) * 0.05,
  }));
}

resizeStars();
addEventListener("resize", resizeStars);

// تتبع الماوس
const mouse = { x: -9999, y: -9999, active: false };
window.addEventListener("mousemove", e => {
  mouse.x = e.clientX;
  mouse.y = e.clientY;
  mouse.active = true;
});
window.addEventListener("mouseout", () => {
  mouse.active = false;
});

// حلقة الرسم
function tick() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // حركة النجوم
  for (const s of stars) {
    s.x += s.vx;
    s.y += s.vy;

    if (s.y > canvas.height) {
      s.y = 0;
      s.x = Math.random() * canvas.width;
    }
    if (s.x < -5) s.x = canvas.width + 5;
    if (s.x > canvas.width + 5) s.x = -5;
  }

  // خطوط الروابط
  ctx.lineWidth = 0.5;
  for (let i = 0; i < stars.length; i++) {
    const a = stars[i];
    const near = [];

    for (let j = 0; j < stars.length; j++) {
      if (i === j) continue;
      const b = stars[j];
      const d = Math.hypot(a.x - b.x, a.y - b.y);

      if (near.length < NEIGHBORS) near.push({ b, d });
      else {
        let worst = 0;
        for (let k = 1; k < near.length; k++)
          if (near[k].d > near[worst].d) worst = k;

        if (d < near[worst].d) near[worst] = { b, d };
      }
    }

    for (const nb of near) {
      const boost =
        mouse.active &&
        Math.hypot(a.x - mouse.x, a.y - mouse.y) < HOVER_R
          ? 40
          : 0;

      const maxD = BASE_LINK + boost;

      if (nb.d < maxD) {
        const alpha = 0.14 * (1 - nb.d / maxD);
        ctx.strokeStyle = `rgba(255,255,255,${alpha})`;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(nb.b.x, nb.b.y);
        ctx.stroke();
      }
    }
  }

  // رسم النجوم
  ctx.fillStyle = "#fff";
  for (const s of stars) {
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fill();
  }

  requestAnimationFrame(tick);
}
tick();


/* ===== Overlay البحث + بوردر أصفر عند التركيز ===== */
// توحيد الاسم إلى searchBar
const searchBar = document.querySelector(".searchbar");
const overlay   = document.getElementById("overlay");

if (searchBar && overlay){
  // إنارة الخلفية عند التركيز داخل شريط البحث
  searchBar.addEventListener("focusin", ()=> overlay.classList.add("is-on"));
  searchBar.addEventListener("focusout", ()=> overlay.classList.remove("is-on"));
}




// Carousel: 3 slides — arrows + autoplay اختياري
(function(){
  const root   = document.querySelector('.promo-carousel .glass-card');
  if(!root) return;

  const track  = root.querySelector('.slides');
  const slides = [...root.querySelectorAll('.slide')];
  const prev   = root.querySelector('.c-prev');
  const next   = root.querySelector('.c-next');

  let idx = 0;

  function go(i){
    idx = (i + slides.length) % slides.length;
    track.style.transform = `translateX(-${idx*100}%)`;
  }

  prev.addEventListener('click', ()=> go(idx-1));
  next.addEventListener('click', ()=> go(idx+1));

  // Auto-play (يمكنك إزالته لو لا تريده)
  let timer = setInterval(()=> go(idx+1), 6000);
  root.addEventListener('mouseenter', ()=> clearInterval(timer));
  root.addEventListener('mouseleave', ()=> timer = setInterval(()=> go(idx+1), 6000));
})();

/* ===== Cart logic ===== */
(function(){
  const cartBtn = document.querySelector('.cart');                 // زر Cart في الهيدر
  const countEl = document.querySelector('.cart__count');
  const modal   = document.getElementById('cartModal');
  const itemsTbody = document.getElementById('cartItems');
  const totalEl = document.getElementById('cartTotal');

  if(!cartBtn || !modal || !itemsTbody || !totalEl) return;

  // نموذج العنصر في السلة
  let cart = []; // [{id,title,price,img,qty}]

  // تحديث العداد
  function updateCount(){
    const n = cart.reduce((s,i)=> s + i.qty, 0);
    countEl.textContent = n > 0 ? String(n) : '';
    countEl.dataset.cartCount = n; // يحافظ على خاصيتك الحالية
  }

  // حساب المجموع
  function format(n){ return `$${n.toFixed(2)}`; }
  function calcTotal(){ return cart.reduce((s,i)=> s + i.price*i.qty, 0); }

  // رسم الجدول
  function render(){
    itemsTbody.innerHTML = '';
    for(const item of cart){
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td><div class="cart-row"><img src="${item.img}" alt=""><div>${item.title}</div></div></td>
        <td>${format(item.price)}</td>
        <td>
          <div class="qty" data-id="${item.id}">
            <button class="dec" aria-label="Decrease">-</button>
            <input type="text" value="${item.qty}" inputmode="numeric" />
            <button class="inc" aria-label="Increase">+</button>
          </div>
        </td>
        <td>${format(item.price * item.qty)}</td>
        <td><button class="remove-btn" data-remove="${item.id}">Remove</button></td>
      `;
      itemsTbody.appendChild(tr);
    }
    totalEl.textContent = format(calcTotal());
    updateCount();
  }

  // فتح/إغلاق
  function open(){ modal.classList.add('is-open'); modal.setAttribute('aria-hidden','false'); }
  function close(){ modal.classList.remove('is-open'); modal.setAttribute('aria-hidden','true'); }

  modal.addEventListener('click', (e)=>{
    if(e.target.matches('[data-close="cart"], .cart-backdrop')) close();
  });

  // فتح عند الضغط على أيقونة Cart في الهيدر
  cartBtn.addEventListener('click', (e)=>{ e.preventDefault(); open(); });

  // إضافة من بطاقات المنتجات
  document.addEventListener('click', (e)=>{
    const btn = e.target.closest('.add-btn');
    if(!btn) return;

    const card = btn.closest('.product-card');
    if(!card) return;

    const title = card.querySelector('.product-title')?.textContent?.trim() || 'Product';
    const priceText = card.querySelector('.product-price')?.textContent?.trim() || '$0.00';
    const img = card.querySelector('.product-media img')?.src || '';

    const price = parseFloat(priceText.replace(/[^0-9.]/g,'') || '0');

    // استخدم العنوان كـ id بسيط (يمكنك تغييره لاحقًا)
    const id = title.toLowerCase().replace(/\s+/g,'-');

    const existing = cart.find(p => p.id === id);
    if(existing) existing.qty += 1;
    else cart.push({ id, title, price, img, qty: 1 });

    render();            // حدّث الجدول والعداد
    open();              // افتح المودال فور الإضافة (يمكنك إلغاء هذا السطر)
  });

  // التحكم في الكميات/الحذف داخل الجدول
  itemsTbody.addEventListener('click', (e)=>{
    // تعديل كمية
    const box = e.target.closest('.qty');
    if(box){
      const id = box.dataset.id;
      const item = cart.find(p=>p.id===id);
      if(!item) return;

      if(e.target.classList.contains('inc')) item.qty += 1;
      if(e.target.classList.contains('dec')) item.qty = Math.max(1, item.qty - 1);
      render();
    }
    // حذف
    const rm = e.target.closest('[data-remove]');
    if(rm){
      const id = rm.dataset.remove;
      cart = cart.filter(p => p.id !== id);
      render();
    }
  });

  // إدخال يدوي للكمية
  itemsTbody.addEventListener('input', (e)=>{
    const box = e.target.closest('.qty');
    if(!box) return;
    const id = box.dataset.id;
    const item = cart.find(p=>p.id===id);
    if(!item) return;

    const v = parseInt(e.target.value.replace(/\D/g,''),10);
    item.qty = isNaN(v) || v < 1 ? 1 : v;
    render();
  });

  // بداية
  render();
})();

// ===== Mobile Side Menu Toggle =====
const menuBtn = document.getElementById("openMenu");
const sideMenu = document.getElementById("sideMenu");

if (menuBtn && sideMenu) {
  menuBtn.addEventListener("click", () => {
    sideMenu.classList.toggle("open");
  });

  // close side menu when clicking outside
  document.addEventListener("click", (e) => {
    if (!sideMenu.contains(e.target) && !menuBtn.contains(e.target)) {
      sideMenu.classList.remove("open");
    }
  });
}
