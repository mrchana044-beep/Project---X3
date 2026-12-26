/**
 * PROJECT - X3 AUTOMOTIVE
 * Shared Layout Components (Header, Footer, Cart Drawer, Quick-View, Toasts, Helpers)
 */

const X3_WHATSAPP_NUMBER = '94770000000'; // Replace with real business WhatsApp number

const X3_NAV_ITEMS = [
  { href: 'index.html', label: 'Home', key: 'home' },
  { href: 'catalog.html', label: 'Parts Catalog', key: 'catalog' },
  { href: 'availability.html', label: 'Live Stock', key: 'availability' },
  { href: 'builds.html', label: 'Builds', key: 'builds' },
  { href: 'about.html', label: 'About', key: 'about' },
  { href: 'contact.html', label: 'Contact', key: 'contact' }
];

function x3BrandLockup(size = 'md') {
  if (size === 'lg') {
    return `
      <span class="brand-lockup">
        <span class="brand-title text-2xl sm:text-3xl leading-none">
          <span>PROJECT</span><span class="brand-dash">-</span><span>X3</span>
        </span>
        <span class="brand-sub text-[10px] sm:text-[11px]">AUTOMOTIVE</span>
      </span>`;
  }
  return `
    <span class="brand-lockup">
      <span class="brand-title text-lg sm:text-[1.28rem] leading-none">
        <span>PROJECT</span><span class="brand-dash">-</span><span>X3</span>
      </span>
      <span class="brand-sub text-[8.5px] sm:text-[9px]">AUTOMOTIVE</span>
    </span>`;
}

function x3BadgeHTML(status, stock, showCount = false) {
  const meta = x3StatusMeta(status);
  let suffix = '';
  if (showCount && (status === 'in-stock' || status === 'low-stock')) {
    suffix = ` · ${stock}`;
  }
  return `
    <span class="badge-status ${meta.className}">
      <span class="badge-dot"></span>
      <span>${meta.label}${suffix}</span>
    </span>`;
}

function x3EscapeHTML(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function x3ProductCardHTML(part) {
  const meta = x3StatusMeta(part.status);
  const canReserve = part.status !== 'out-of-stock';
  return `
    <article class="x3-card x3-card-lift rounded-xl overflow-hidden flex flex-col group">
      <div class="relative img-frame-4x3">
        <a href="product.html?id=${encodeURIComponent(part.id)}" class="block w-full h-full">
          <img src="${x3EscapeHTML(part.image)}" alt="${x3EscapeHTML(part.name)}" loading="lazy"
               class="w-full h-full object-cover zoom-img">
        </a>
        <div class="absolute inset-0 bg-gradient-to-t from-[#0d0f12]/90 via-transparent to-transparent pointer-events-none"></div>
        <div class="absolute top-3 left-3 flex flex-wrap gap-1.5 items-center">
          ${x3BadgeHTML(part.status, part.stock, true)}
          ${part.isNew ? '<span class="px-2 py-0.5 rounded-full bg-[#ff3b1f] text-white font-mono-tech text-[10px] font-semibold uppercase tracking-wider">New</span>' : ''}
        </div>
        <button type="button" onclick="x3OpenQuickView('${x3EscapeHTML(part.id)}')"
                title="Quick Preview"
                class="absolute bottom-3 right-3 px-2.5 py-1.5 rounded-lg bg-black/75 border border-white/15 text-xs font-medium text-white backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity hover:border-[#ff3b1f]">
          Quick View
        </button>
      </div>

      <div class="p-4 flex flex-col flex-1">
        <div class="flex items-center justify-between gap-2 text-[11px] font-mono-tech text-gray-400 mb-1.5">
          <span class="uppercase tracking-wider text-[#ff6147] font-semibold">${x3EscapeHTML(part.brand)}</span>
          <span>${x3EscapeHTML(part.sku)}</span>
        </div>

        <a href="product.html?id=${encodeURIComponent(part.id)}" class="font-display font-semibold text-base leading-snug text-white hover:text-[#ff5438] transition-colors line-clamp-2 mb-1.5">
          ${x3EscapeHTML(part.name)}
        </a>

        <p class="text-xs text-gray-400 line-clamp-2 mb-3 flex-1">${x3EscapeHTML(part.shortDesc)}</p>

        <div class="flex items-center justify-between gap-2 text-[11px] text-gray-400 pb-3 mb-3 border-b border-white/5">
          <span class="truncate">${x3EscapeHTML((part.compatibility || [])[0] || 'Universal')}${(part.compatibility || []).length > 1 ? ` +${part.compatibility.length - 1}` : ''}</span>
          <span class="font-mono-tech shrink-0" style="color:${meta.barColor}">
            ${part.status === 'out-of-stock' ? '0 units' : part.status === 'pre-order' ? 'Pre-order' : `${part.stock} left`}
          </span>
        </div>

        <div class="flex items-center justify-between gap-2">
          <div>
            <div class="font-mono-tech font-bold text-base text-white x3-price" data-part-id="${x3EscapeHTML(part.id)}">${x3FormatPrice(part)}</div>
          </div>
          ${canReserve ? `
            <button type="button" onclick="x3AddToCart('${x3EscapeHTML(part.id)}', 1)"
                    class="px-3 py-2 rounded-lg text-xs font-display font-semibold uppercase tracking-wider bg-white/8 border border-white/15 text-white hover:bg-[#ff3b1f] hover:border-[#ff3b1f] transition-colors">
              ${part.status === 'pre-order' ? 'Reserve' : '+ Inquire'}
            </button>
          ` : `
            <button type="button" onclick="x3OpenRestockModal('${x3EscapeHTML(part.id)}')"
                    class="px-3 py-2 rounded-lg text-xs font-display font-semibold uppercase tracking-wider bg-red-500/10 border border-red-500/30 text-red-300 hover:bg-red-500/20 transition-colors">
              Notify Me
            </button>
          `}
        </div>
      </div>
    </article>`;
}

function x3BuildHeader(activeKey) {
  const cur = x3GetCurrency();
  const cartCount = x3GetCart().reduce((s, i) => s + i.qty, 0);
  const parts = x3GetParts();
  const inStockCount = parts.filter(p => p.status === 'in-stock' || p.status === 'low-stock').length;

  return `
    <!-- Top Status Bar -->
    <div class="bg-[#090a0c] border-b border-white/5 text-[11px] text-gray-400">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 h-8 flex items-center justify-between gap-4">
        <div class="flex items-center gap-2 truncate">
          <span class="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0"></span>
          <span class="font-mono-tech"><strong class="text-white" id="x3-topbar-instock">${inStockCount}</strong>/${parts.length} parts ready for dispatch</span>
          <span class="hidden md:inline text-white/20">|</span>
          <span class="hidden md:inline">Island-wide shipping &amp; pro workshop installation</span>
        </div>
        <div class="flex items-center gap-3 shrink-0">
          <div class="flex items-center rounded bg-white/5 border border-white/10 p-0.5 font-mono-tech text-[10px]">
            <button type="button" onclick="x3SetCurrency('LKR')" class="x3-cur-btn px-1.5 py-0.5 rounded ${cur === 'LKR' ? 'bg-[#ff3b1f] text-white' : 'text-gray-400 hover:text-white'}" data-cur="LKR">LKR</button>
            <button type="button" onclick="x3SetCurrency('USD')" class="x3-cur-btn px-1.5 py-0.5 rounded ${cur === 'USD' ? 'bg-[#ff3b1f] text-white' : 'text-gray-400 hover:text-white'}" data-cur="USD">USD</button>
          </div>
          <a href="availability.html#manager" class="hidden sm:inline text-gray-400 hover:text-[#ff5438] transition-colors font-mono-tech uppercase">Owner Mode</a>
        </div>
      </div>
    </div>

    <!-- Main Sticky Navbar -->
    <header class="x3-header sticky top-0 z-40">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 h-16 sm:h-[72px] flex items-center justify-between gap-4">
        <a href="index.html" class="flex items-center gap-3 group">
          <div class="w-9 h-9 rounded-lg bg-[#ff3b1f]/15 border border-[#ff3b1f]/50 flex items-center justify-center shrink-0 group-hover:bg-[#ff3b1f]/25 transition-colors">
            <svg class="w-5 h-5 text-[#ff3b1f]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="square">
              <path d="M4 18L11 6h4l-7 12H4z"/>
              <path d="M12.5 18L19.5 6H21l-7 12h-1.5z" opacity="0.6"/>
              <path d="M3 12h5" stroke="#f4f5f7"/>
            </svg>
          </div>
          ${x3BrandLockup('md')}
        </a>

        <nav class="hidden lg:flex items-center gap-7" aria-label="Main navigation">
          ${X3_NAV_ITEMS.map(item => `
            <a href="${item.href}" class="nav-link ${activeKey === item.key ? 'active' : ''}">${item.label}</a>
          `).join('')}
        </nav>

        <div class="flex items-center gap-2.5">
          <a href="catalog.html" title="Search parts"
             class="hidden sm:flex items-center justify-center w-9 h-9 rounded-lg bg-white/5 border border-white/10 text-gray-300 hover:text-white hover:border-white/25 transition-colors">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>
          </a>

          <button type="button" onclick="x3ToggleCartDrawer(true)"
                  class="relative flex items-center gap-2 px-3 py-2 rounded-lg bg-white/5 border border-white/12 text-white hover:border-[#ff3b1f]/60 hover:bg-white/10 transition-colors">
            <svg class="w-4 h-4 text-[#ff3b1f]" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 01-8 0"/>
            </svg>
            <span class="hidden sm:inline text-xs font-display font-semibold uppercase tracking-wider">Inquiry</span>
            <span id="x3-cart-badge" class="min-w-[18px] h-[18px] px-1 rounded-full bg-[#ff3b1f] text-white font-mono-tech text-[10px] font-bold flex items-center justify-center ${cartCount ? '' : 'hidden'}">${cartCount}</span>
          </button>

          <button type="button" onclick="x3ToggleMobileNav()" aria-label="Open menu"
                  class="lg:hidden flex items-center justify-center w-9 h-9 rounded-lg bg-white/5 border border-white/12 text-white">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path d="M4 6h16M4 12h16M4 18h16"/>
            </svg>
          </button>
        </div>
      </div>

      <!-- Mobile Menu -->
      <div id="x3-mobile-nav" class="hidden lg:hidden border-t border-white/10 bg-[#0d0f12]/98">
        <nav class="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1">
          ${X3_NAV_ITEMS.map(item => `
            <a href="${item.href}" class="px-3 py-2.5 rounded-lg font-display uppercase tracking-wider text-sm font-semibold ${activeKey === item.key ? 'bg-[#ff3b1f]/15 text-[#ff5438]' : 'text-gray-300 hover:bg-white/5 hover:text-white'}">
              ${item.label}
            </a>
          `).join('')}
          <a href="availability.html#manager" class="mt-2 px-3 py-2.5 rounded-lg border border-white/10 text-xs font-mono-tech uppercase text-gray-300 text-center">
            Owner Stock Manager
          </a>
        </nav>
      </div>
    </header>
  `;
}

function x3BuildFooter() {
  return `
    <footer class="bg-[#08090b] border-t border-white/8 mt-20">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <a href="index.html" class="inline-flex items-center gap-3 mb-4">
            <div class="w-9 h-9 rounded-lg bg-[#ff3b1f]/15 border border-[#ff3b1f]/50 flex items-center justify-center shrink-0">
              <svg class="w-5 h-5 text-[#ff3b1f]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="square">
                <path d="M4 18L11 6h4l-7 12H4z"/>
                <path d="M12.5 18L19.5 6H21l-7 12h-1.5z" opacity="0.6"/>
                <path d="M3 12h5" stroke="#f4f5f7"/>
              </svg>
            </div>
            ${x3BrandLockup('md')}
          </a>
          <p class="text-sm text-gray-400 leading-relaxed mb-5">
            Performance aftermarket spare parts &amp; precision motorcycle modification components. Real-time stock availability built for riders and custom builders.
          </p>
          <div class="flex items-center gap-2 text-xs font-mono-tech text-emerald-400">
            <span class="w-2 h-2 rounded-full bg-emerald-400"></span>
            Live Warehouse Inventory Active
          </div>
        </div>

        <div>
          <h4 class="font-display text-sm font-bold uppercase tracking-widest text-white mb-4">Navigation</h4>
          <ul class="space-y-2.5 text-sm text-gray-400">
            ${X3_NAV_ITEMS.map(item => `<li><a href="${item.href}" class="hover:text-[#ff5438] transition-colors">${item.label}</a></li>`).join('')}
          </ul>
        </div>

        <div>
          <h4 class="font-display text-sm font-bold uppercase tracking-widest text-white mb-4">Top Categories</h4>
          <ul class="space-y-2.5 text-sm text-gray-400">
            ${X3_CATEGORIES.slice(0, 6).map(cat => `<li><a href="catalog.html?category=${cat.id}" class="hover:text-[#ff5438] transition-colors">${cat.name}</a></li>`).join('')}
          </ul>
        </div>

        <div>
          <h4 class="font-display text-sm font-bold uppercase tracking-widest text-white mb-4">Showroom &amp; Dispatch</h4>
          <ul class="space-y-2.5 text-sm text-gray-400">
            <li>No. 48 High Level Road, Nugegoda, Colombo</li>
            <li class="font-mono-tech text-gray-300">+94 77 000 0000</li>
            <li>sales@projectx3automotive.com</li>
            <li class="text-xs text-gray-500 pt-1">Mon – Sat: 9:30 AM – 7:00 PM<br>Sunday: By Appointment</li>
          </ul>
        </div>
      </div>

      <div class="border-t border-white/6 py-5">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-500">
          <p>© <span id="x3-year"></span> <strong class="text-gray-300">PROJECT - X3 AUTOMOTIVE</strong>. All rights reserved.</p>
          <p class="font-mono-tech">Demo storefront inventory powered by live browser state · Edit stock in <a href="availability.html#manager" class="text-[#ff5438] hover:underline">Owner Mode</a></p>
        </div>
      </div>
    </footer>
  `;
}

function x3BuildGlobalOverlays() {
  return `
    <!-- Inquiry Cart Slide-Over Drawer -->
    <div id="x3-cart-drawer" class="fixed inset-0 z-50 hidden" aria-modal="true" role="dialog">
      <div class="drawer-backdrop absolute inset-0" onclick="x3ToggleCartDrawer(false)"></div>
      <aside class="absolute right-0 top-0 bottom-0 w-full max-w-md bg-[#111318] border-l border-white/10 shadow-2xl flex flex-col">
        <div class="p-5 border-b border-white/10 flex items-center justify-between">
          <div>
            <h3 class="font-display font-bold text-lg uppercase tracking-wider text-white">Inquiry List</h3>
            <p class="text-xs text-gray-400">Check availability, reserve parts, or request a quote</p>
          </div>
          <button type="button" onclick="x3ToggleCartDrawer(false)" class="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center text-gray-300">✕</button>
        </div>

        <div id="x3-cart-items" class="flex-1 overflow-y-auto p-5 space-y-3"></div>

        <div class="p-5 border-t border-white/10 bg-[#0d0f12] space-y-3">
          <div class="flex items-center justify-between text-sm">
            <span class="text-gray-400">Estimated Total</span>
            <span id="x3-cart-total" class="font-mono-tech font-bold text-lg text-white">LKR 0</span>
          </div>
          <a id="x3-whatsapp-cart-btn" href="#" target="_blank" rel="noopener"
             class="btn-primary w-full py-3 rounded-lg flex items-center justify-center gap-2 text-sm">
            Reserve via WhatsApp
          </a>
          <div class="flex gap-2">
            <a href="contact.html#inquiry" class="btn-secondary flex-1 py-2.5 rounded-lg text-center text-xs">Send Form Inquiry</a>
            <button type="button" onclick="x3ClearCart()" class="px-3 py-2.5 rounded-lg border border-white/10 text-xs text-gray-400 hover:text-red-400 hover:border-red-500/40 transition-colors">Clear</button>
          </div>
        </div>
      </aside>
    </div>

    <!-- Quick View Modal -->
    <div id="x3-quickview-modal" class="fixed inset-0 z-50 hidden items-center justify-center p-4" role="dialog" aria-modal="true">
      <div class="drawer-backdrop absolute inset-0" onclick="x3CloseQuickView()"></div>
      <div id="x3-quickview-body" class="relative z-10 w-full max-w-3xl bg-[#13161b] border border-white/12 rounded-2xl overflow-hidden shadow-2xl"></div>
    </div>

    <!-- Restock Alert Modal -->
    <div id="x3-restock-modal" class="fixed inset-0 z-50 hidden items-center justify-center p-4" role="dialog" aria-modal="true">
      <div class="drawer-backdrop absolute inset-0" onclick="x3CloseRestockModal()"></div>
      <div id="x3-restock-body" class="relative z-10 w-full max-w-md bg-[#13161b] border border-white/12 rounded-2xl p-6 shadow-2xl"></div>
    </div>

    <!-- Toast Container -->
    <div id="x3-toast-container"></div>
  `;
}

function x3RenderCartDrawer() {
  const container = document.getElementById('x3-cart-items');
  const totalEl = document.getElementById('x3-cart-total');
  const badge = document.getElementById('x3-cart-badge');
  const waBtn = document.getElementById('x3-whatsapp-cart-btn');
  if (!container) return;

  const cart = x3GetCart();
  const cur = x3GetCurrency();
  const count = cart.reduce((s, i) => s + i.qty, 0);

  if (badge) {
    badge.textContent = count;
    badge.classList.toggle('hidden', count === 0);
  }

  if (!cart.length) {
    container.innerHTML = `
      <div class="text-center py-14">
        <div class="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mx-auto mb-3 text-gray-500">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><path d="M3 6h18"/></svg>
        </div>
        <p class="font-display font-semibold text-white mb-1">Your inquiry list is empty</p>
        <p class="text-xs text-gray-400 mb-5">Browse parts and add items to check live stock or reserve together.</p>
        <a href="catalog.html" onclick="x3ToggleCartDrawer(false)" class="btn-secondary inline-block px-5 py-2 rounded-lg text-xs">Explore Catalog</a>
      </div>`;
    if (totalEl) totalEl.textContent = cur === 'USD' ? '$0' : 'LKR 0';
    if (waBtn) waBtn.href = `https://wa.me/${X3_WHATSAPP_NUMBER}?text=${encodeURIComponent('Hi PROJECT - X3 AUTOMOTIVE, I would like to inquire about motorcycle parts availability.')}`;
    return;
  }

  let total = 0;
  const waLines = ['Hi PROJECT - X3 AUTOMOTIVE! I would like to check availability / reserve:'];

  container.innerHTML = cart.map((item, idx) => {
    const unit = cur === 'USD' ? Number(item.priceUSD || Math.round(item.priceLKR / 300)) : Number(item.priceLKR || 0);
    total += unit * item.qty;
    waLines.push(`- ${item.name} (${item.sku}) [${item.variant}] x${item.qty}`);
    return `
      <div class="flex gap-3 p-3 rounded-xl bg-white/[0.03] border border-white/8">
        <img src="${x3EscapeHTML(item.image)}" alt="${x3EscapeHTML(item.name)}" class="w-16 h-16 rounded-lg object-cover shrink-0 bg-black">
        <div class="flex-1 min-w-0">
          <div class="flex items-start justify-between gap-2">
            <a href="product.html?id=${encodeURIComponent(item.partId)}" class="text-sm font-semibold text-white hover:text-[#ff5438] truncate">${x3EscapeHTML(item.name)}</a>
            <button type="button" onclick="x3RemoveFromCart(${idx})" class="text-gray-500 hover:text-red-400 text-xs px-1">✕</button>
          </div>
          <div class="text-[11px] text-gray-400 font-mono-tech mt-0.5">${x3EscapeHTML(item.sku)} · ${x3EscapeHTML(item.variant)}</div>
          <div class="flex items-center justify-between mt-2">
            <span class="font-mono-tech text-xs font-bold text-white">${cur === 'USD' ? '$' : 'LKR '}${(unit * item.qty).toLocaleString('en-US')}</span>
            <div class="flex items-center border border-white/12 rounded overflow-hidden">
              <button type="button" onclick="x3UpdateCartQty(${idx}, -1)" class="px-2 py-0.5 text-xs text-gray-300 hover:bg-white/10">−</button>
              <span class="px-2.5 py-0.5 text-xs font-mono-tech text-white">${item.qty}</span>
              <button type="button" onclick="x3UpdateCartQty(${idx}, 1)" class="px-2 py-0.5 text-xs text-gray-300 hover:bg-white/10">+</button>
            </div>
          </div>
        </div>
      </div>`;
  }).join('');

  if (totalEl) totalEl.textContent = `${cur === 'USD' ? '$' : 'LKR '}${total.toLocaleString('en-US')}`;
  waLines.push(`Estimated Total: ${cur === 'USD' ? '$' : 'LKR '}${total.toLocaleString('en-US')}`);
  if (waBtn) waBtn.href = `https://wa.me/${X3_WHATSAPP_NUMBER}?text=${encodeURIComponent(waLines.join('\n'))}`;
}

function x3ToggleCartDrawer(open) {
  const drawer = document.getElementById('x3-cart-drawer');
  if (!drawer) return;
  if (open) {
    x3RenderCartDrawer();
    drawer.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  } else {
    drawer.classList.add('hidden');
    document.body.style.overflow = '';
  }
}

function x3ToggleMobileNav() {
  const nav = document.getElementById('x3-mobile-nav');
  if (nav) nav.classList.toggle('hidden');
}

function x3OpenQuickView(partId) {
  const part = x3GetPartById(partId);
  const modal = document.getElementById('x3-quickview-modal');
  const body = document.getElementById('x3-quickview-body');
  if (!part || !modal || !body) return;

  const canReserve = part.status !== 'out-of-stock';
  body.innerHTML = `
    <button type="button" onclick="x3CloseQuickView()" class="absolute top-3 right-3 z-20 w-9 h-9 rounded-lg bg-black/70 border border-white/15 text-white hover:border-[#ff3b1f]">✕</button>
    <div class="grid grid-cols-1 md:grid-cols-2">
      <div class="bg-[#0b0d10] aspect-[4/3] md:aspect-auto flex items-center justify-center overflow-hidden">
        <img src="${x3EscapeHTML(part.image)}" alt="${x3EscapeHTML(part.name)}" class="w-full h-full object-cover">
      </div>
      <div class="p-6 flex flex-col justify-between gap-4">
        <div>
          <div class="flex flex-wrap items-center gap-2 mb-2.5">
            ${x3BadgeHTML(part.status, part.stock, true)}
            <span class="font-mono-tech text-[11px] text-gray-400">${x3EscapeHTML(part.sku)}</span>
          </div>
          <div class="text-xs font-mono-tech uppercase tracking-wider text-[#ff5438] mb-1">${x3EscapeHTML(part.brand)} · ${x3EscapeHTML(x3GetCategoryName(part.category))}</div>
          <h3 class="font-display font-bold text-xl text-white leading-tight mb-2">${x3EscapeHTML(part.name)}</h3>
          <div class="font-mono-tech font-bold text-2xl text-white mb-3">${x3FormatPrice(part)}</div>
          <p class="text-sm text-gray-300 leading-relaxed mb-4">${x3EscapeHTML(part.shortDesc)}</p>
          <div class="text-xs text-gray-400 space-y-1.5 border-t border-white/8 pt-3">
            <div><strong class="text-gray-200">Status / ETA:</strong> ${x3EscapeHTML(part.restockEta || 'In Warehouse')}</div>
            <div><strong class="text-gray-200">Fitment:</strong> ${x3EscapeHTML((part.compatibility || []).slice(0, 3).join(', '))}</div>
            <div><strong class="text-gray-200">Warranty:</strong> ${x3EscapeHTML(part.warranty || '12 Months')}</div>
          </div>
        </div>
        <div class="flex flex-wrap gap-2.5 pt-2">
          ${canReserve ? `
            <button type="button" onclick="x3AddToCart('${x3EscapeHTML(part.id)}', 1); x3CloseQuickView(); x3ToggleCartDrawer(true);"
                    class="btn-primary flex-1 py-2.5 px-4 rounded-lg text-xs">
              ${part.status === 'pre-order' ? 'Pre-Order / Reserve' : 'Add to Inquiry'}
            </button>` : `
            <button type="button" onclick="x3CloseQuickView(); x3OpenRestockModal('${x3EscapeHTML(part.id)}')"
                    class="btn-secondary flex-1 py-2.5 px-4 rounded-lg text-xs text-red-300 border-red-500/30">
              Notify on Restock
            </button>`}
          <a href="product.html?id=${encodeURIComponent(part.id)}" class="btn-secondary py-2.5 px-4 rounded-lg text-xs">Full Specs</a>
        </div>
      </div>
    </div>`;
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function x3CloseQuickView() {
  const modal = document.getElementById('x3-quickview-modal');
  if (!modal) return;
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

function x3OpenRestockModal(partId) {
  const part = x3GetPartById(partId);
  const modal = document.getElementById('x3-restock-modal');
  const body = document.getElementById('x3-restock-body');
  if (!part || !modal || !body) return;

  body.innerHTML = `
    <div class="flex items-start justify-between gap-3 mb-4">
      <div>
        <span class="badge-status badge-out-of-stock mb-2"><span class="badge-dot"></span>Out of Stock</span>
        <h3 class="font-display font-bold text-lg text-white">Restock Alert</h3>
      </div>
      <button type="button" onclick="x3CloseRestockModal()" class="text-gray-400 hover:text-white">✕</button>
    </div>
    <p class="text-sm text-gray-300 mb-1">${x3EscapeHTML(part.name)}</p>
    <p class="text-xs font-mono-tech text-gray-400 mb-4">SKU: ${x3EscapeHTML(part.sku)} · ${x3EscapeHTML(part.restockEta || 'TBA')}</p>
    <form onsubmit="x3SubmitRestockAlert(event, '${x3EscapeHTML(part.id)}')" class="space-y-3">
      <div>
        <label class="block text-xs text-gray-400 mb-1">WhatsApp Number or Email</label>
        <input required type="text" id="x3-restock-input" placeholder="+94 77 123 4567 or you@email.com"
               class="x3-input w-full px-3.5 py-2.5 rounded-lg text-sm">
      </div>
      <button type="submit" class="btn-primary w-full py-2.5 rounded-lg text-xs">Alert Me When Available</button>
    </form>`;
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function x3CloseRestockModal() {
  const modal = document.getElementById('x3-restock-modal');
  if (!modal) return;
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

function x3SubmitRestockAlert(e, partId) {
  e.preventDefault();
  const input = document.getElementById('x3-restock-input');
  if (!input || !input.value.trim()) return;
  x3SaveRestockAlert(partId, input.value.trim());
  x3CloseRestockModal();
  x3ShowToast('Restock alert saved! We will notify you as soon as this part arrives.', 'success');
}

function x3ShowToast(message, type = 'info') {
  const container = document.getElementById('x3-toast-container');
  if (!container) return;
  const toast = document.createElement('div');
  toast.className = 'x3-toast text-xs sm:text-sm font-medium flex items-center gap-2.5';
  toast.style.borderLeftColor = type === 'success' ? '#10b981' : type === 'warn' ? '#f59e0b' : '#ff3b1f';
  toast.innerHTML = `<span class="flex-1">${x3EscapeHTML(message)}</span>`;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(8px)';
    toast.style.transition = 'all 0.25s ease';
    setTimeout(() => toast.remove(), 260);
  }, 3200);
}

function x3RefreshGlobalUI() {
  // Update currency buttons
  const cur = x3GetCurrency();
  document.querySelectorAll('.x3-cur-btn').forEach(btn => {
    const active = btn.dataset.cur === cur;
    btn.className = `x3-cur-btn px-1.5 py-0.5 rounded ${active ? 'bg-[#ff3b1f] text-white' : 'text-gray-400 hover:text-white'}`;
  });
  // Update prices on page
  const parts = x3GetParts();
  document.querySelectorAll('.x3-price[data-part-id]').forEach(el => {
    const part = parts.find(p => p.id === el.dataset.partId);
    if (part) el.textContent = x3FormatPrice(part, cur);
  });
  // Update topbar count
  const topCount = document.getElementById('x3-topbar-instock');
  if (topCount) {
    topCount.textContent = parts.filter(p => p.status === 'in-stock' || p.status === 'low-stock').length;
  }
  x3RenderCartDrawer();
}

function x3InitReveals() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

function x3InitLayout(activeKey) {
  const headerMount = document.getElementById('x3-header');
  const footerMount = document.getElementById('x3-footer');
  const overlaysMount = document.getElementById('x3-overlays');

  if (headerMount) headerMount.innerHTML = x3BuildHeader(activeKey);
  if (footerMount) footerMount.innerHTML = x3BuildFooter();
  if (overlaysMount) overlaysMount.innerHTML = x3BuildGlobalOverlays();

  const yearEl = document.getElementById('x3-year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  window.addEventListener('x3:cart-updated', x3RenderCartDrawer);
  window.addEventListener('x3:currency-updated', x3RefreshGlobalUI);
  window.addEventListener('x3:inventory-updated', x3RefreshGlobalUI);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      x3ToggleCartDrawer(false);
      x3CloseQuickView();
      x3CloseRestockModal();
    }
  });

  x3RenderCartDrawer();
  x3InitReveals();
}
