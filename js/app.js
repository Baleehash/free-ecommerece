/* ============================================
   LUXE Fashion - Main Application Logic
   ============================================ */

// Data Produk
const products = [
    {
        id: 1,
        nama: "Kaos Polos Premium",
        harga: 149000,
        kategori: "baju",
        deskripsi: "Kaos polos berbahan cotton combed 30s yang nyaman dipakai sehari-hari. Tersedia dalam berbagai ukuran.",
        ukuran: ["S", "M", "L", "XL"],
        gambar: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop"
    },
    {
        id: 2,
        nama: "Kemeja Flannel",
        harga: 259000,
        kategori: "baju",
        deskripsi: "Kemeja flannel dengan motif kotak-kotak klasik. Cocok untuk gaya casual maupun semi-formal.",
        ukuran: ["S", "M", "L", "XL"],
        gambar: "https://images.unsplash.com/photo-1589310243389-96a5483213a8?w=400&h=400&fit=crop"
    },
    {
        id: 3,
        nama: "Hoodie Street Style",
        harga: 329000,
        kategori: "jaket",
        deskripsi: "Hoodie tebal dengan desain street style. Bahan fleece premium yang hangat dan nyaman.",
        ukuran: ["M", "L", "XL"],
        gambar: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&h=400&fit=crop"
    },
    {
        id: 4,
        nama: "Celana Jeans Slim Fit",
        harga: 349000,
        kategori: "celana",
        deskripsi: "Celana jeans slim fit dengan bahan denim stretch berkualitas tinggi. Nyaman untuk aktivitas sehari-hari.",
        ukuran: ["28", "30", "32", "34"],
        gambar: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=400&fit=crop"
    },
    {
        id: 5,
        nama: "Jaket Bomber",
        harga: 459000,
        kategori: "jaket",
        deskripsi: "Jaket bomber dengan desain modern. Bahan parasut premium yang tahan air dan angin.",
        ukuran: ["M", "L", "XL"],
        gambar: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&h=400&fit=crop"
    },
    {
        id: 6,
        nama: "Topi Baseball Cap",
        harga: 89000,
        kategori: "aksesoris",
        deskripsi: "Topi baseball cap dengan bahan premium. Dilengkapi strap adjustable untuk kenyamanan pemakaian.",
        ukuran: ["All Size"],
        gambar: "https://images.unsplash.com/photo-1556306535-0f09a537f0a3?w=400&h=400&fit=crop"
    },
    {
        id: 7,
        nama: "Celana Chino",
        harga: 289000,
        kategori: "celana",
        deskripsi: "Celana chino dengan potongan regular fit. Bahan katun yang lembut dan breathable.",
        ukuran: ["28", "30", "32", "34"],
        gambar: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=400&h=400&fit=crop"
    },
    {
        id: 8,
        nama: "Kemeja Oxford",
        harga: 279000,
        kategori: "baju",
        deskripsi: "Kemeja oxford classic dengan bahan premium. Cocok untuk acara formal maupun casual.",
        ukuran: ["S", "M", "L", "XL"],
        gambar: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=400&h=400&fit=crop"
    },
    {
        id: 9,
        nama: "Tas Sling Bag",
        harga: 179000,
        kategori: "aksesoris",
        deskripsi: "Tas sling bag minimalis dengan bahan canvas premium. Cocok untuk daily use.",
        ukuran: ["All Size"],
        gambar: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop"
    },
    {
        id: 10,
        nama: "Jaket Denim",
        harga: 399000,
        kategori: "jaket",
        deskripsi: "Jaket denim klasik yang tidak pernah ketinggalan zaman. Bahan denim tebal dan berkualitas.",
        ukuran: ["S", "M", "L", "XL"],
        gambar: "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=400&h=400&fit=crop"
    },
    {
        id: 11,
        nama: "Celana Jogger",
        harga: 229000,
        kategori: "celana",
        deskripsi: "Celana jogger dengan bahan terry cotton yang nyaman. Cocok untuk olahraga maupun santai.",
        ukuran: ["S", "M", "L", "XL"],
        gambar: "https://images.unsplash.com/photo-1552902865-b72c031ac5ea?w=400&h=400&fit=crop"
    },
    {
        id: 12,
        nama: "Kacamata Sunglasses",
        harga: 159000,
        kategori: "aksesoris",
        deskripsi: "Kacamata hitam dengan lensa UV protection. Desain trendy yang cocok untuk berbagai bentuk wajah.",
        ukuran: ["All Size"],
        gambar: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=400&fit=crop"
    }
];

// Format harga ke Rupiah
function formatRupiah(angka) {
    return 'Rp ' + angka.toLocaleString('id-ID');
}

// Render product card HTML
function renderProductCard(product) {
    return `
        <div class="product-card">
            <img src="${product.gambar}" alt="${product.nama}" class="product-image" loading="lazy">
            <div class="product-info">
                <span class="product-category">${product.kategori}</span>
                <h3 class="product-name">${product.nama}</h3>
                <p class="product-price">${formatRupiah(product.harga)}</p>
                <div class="product-actions">
                    <a href="product-detail.html?id=${product.id}" class="btn btn-outline btn-sm">Detail</a>
                    <button class="btn btn-primary btn-sm" onclick="addToCart(${product.id})">+ Keranjang</button>
                </div>
            </div>
        </div>
    `;
}

// Render produk unggulan di homepage
function renderFeaturedProducts() {
    const container = document.getElementById('featuredProducts');
    if (!container) return;

    const featured = products.slice(0, 8);
    container.innerHTML = featured.map(renderProductCard).join('');
}

// Render semua produk di halaman produk
function renderAllProducts(kategori = 'semua') {
    const container = document.getElementById('allProducts');
    if (!container) return;

    let filtered = products;
    if (kategori !== 'semua') {
        filtered = products.filter(p => p.kategori === kategori);
    }

    if (filtered.length === 0) {
        container.innerHTML = '<p style="text-align:center;color:#888;grid-column:1/-1;">Tidak ada produk dalam kategori ini.</p>';
    } else {
        container.innerHTML = filtered.map(renderProductCard).join('');
    }
}

// Filter buttons
function initFilterButtons() {
    const buttons = document.querySelectorAll('.filter-btn');
    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            buttons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderAllProducts(btn.dataset.kategori);
        });
    });

    // Check URL params for initial filter
    const params = new URLSearchParams(window.location.search);
    const kategori = params.get('kategori');
    if (kategori) {
        buttons.forEach(b => {
            b.classList.remove('active');
            if (b.dataset.kategori === kategori) {
                b.classList.add('active');
            }
        });
        renderAllProducts(kategori);
    } else {
        renderAllProducts();
    }
}

// Render detail produk
function renderProductDetail() {
    const container = document.getElementById('productDetail');
    if (!container) return;

    const params = new URLSearchParams(window.location.search);
    const id = parseInt(params.get('id'));
    const product = products.find(p => p.id === id);

    if (!product) {
        container.innerHTML = '<p style="text-align:center;color:#888;padding:60px 0;">Produk tidak ditemukan.</p>';
        return;
    }

    document.title = `${product.nama} - LUXE Fashion`;

    container.innerHTML = `
        <div class="product-detail-grid">
            <img src="${product.gambar}" alt="${product.nama}" class="detail-image" loading="lazy">
            <div class="detail-info">
                <span class="detail-category">${product.kategori}</span>
                <h1>${product.nama}</h1>
                <p class="detail-price">${formatRupiah(product.harga)}</p>
                <p class="detail-description">${product.deskripsi}</p>
                <div class="detail-options">
                    <label>Pilih Ukuran:</label>
                    <div class="size-options">
                        ${product.ukuran.map((s, i) => `<button class="size-btn ${i === 0 ? 'active' : ''}" onclick="selectSize(this)">${s}</button>`).join('')}
                    </div>
                </div>
                <div class="quantity-selector">
                    <label>Jumlah:</label>
                    <div class="qty-controls">
                        <button class="qty-btn" onclick="changeQty(-1)">-</button>
                        <input type="number" class="qty-input" id="qtyInput" value="1" min="1" max="10" readonly>
                        <button class="qty-btn" onclick="changeQty(1)">+</button>
                    </div>
                </div>
                <div class="detail-actions">
                    <button class="btn btn-primary" onclick="addToCartDetail(${product.id})">Tambah ke Keranjang</button>
                    <a href="products.html" class="btn btn-outline">Kembali</a>
                </div>
            </div>
        </div>
    `;
}

// Select size
function selectSize(btn) {
    document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
}

// Change quantity
function changeQty(delta) {
    const input = document.getElementById('qtyInput');
    let val = parseInt(input.value) + delta;
    if (val < 1) val = 1;
    if (val > 10) val = 10;
    input.value = val;
}

// ============================================
// Cart Logic (localStorage)
// ============================================

function getCart() {
    return JSON.parse(localStorage.getItem('luxe_cart') || '[]');
}

function saveCart(cart) {
    localStorage.setItem('luxe_cart', JSON.stringify(cart));
    updateCartCount();
}

function updateCartCount() {
    const cart = getCart();
    const total = cart.reduce((sum, item) => sum + item.qty, 0);
    const countElements = document.querySelectorAll('#cartCount');
    countElements.forEach(el => {
        el.textContent = total;
    });
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const cart = getCart();
    const size = product.ukuran[0];
    const existing = cart.find(item => item.id === productId && item.size === size);

    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({
            id: product.id,
            nama: product.nama,
            harga: product.harga,
            gambar: product.gambar,
            size: size,
            qty: 1
        });
    }

    saveCart(cart);
    showNotification(`${product.nama} ditambahkan ke keranjang!`);
}

function addToCartDetail(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const activeSize = document.querySelector('.size-btn.active');
    const size = activeSize ? activeSize.textContent : product.ukuran[0];
    const qty = parseInt(document.getElementById('qtyInput').value) || 1;

    const cart = getCart();
    const existing = cart.find(item => item.id === productId && item.size === size);

    if (existing) {
        existing.qty += qty;
    } else {
        cart.push({
            id: product.id,
            nama: product.nama,
            harga: product.harga,
            gambar: product.gambar,
            size: size,
            qty: qty
        });
    }

    saveCart(cart);
    showNotification(`${product.nama} (${size}) x${qty} ditambahkan ke keranjang!`);
}

function removeFromCart(index) {
    const cart = getCart();
    cart.splice(index, 1);
    saveCart(cart);
    renderCart();
}

function updateCartQty(index, delta) {
    const cart = getCart();
    cart[index].qty += delta;
    if (cart[index].qty < 1) cart[index].qty = 1;
    if (cart[index].qty > 10) cart[index].qty = 10;
    saveCart(cart);
    renderCart();
}

function renderCart() {
    const container = document.getElementById('cartContent');
    if (!container) return;

    const cart = getCart();

    if (cart.length === 0) {
        container.innerHTML = `
            <div class="cart-empty">
                <p>Keranjang belanja kamu masih kosong</p>
                <a href="products.html" class="btn btn-primary">Mulai Belanja</a>
            </div>
        `;
        return;
    }

    const subtotal = cart.reduce((sum, item) => sum + (item.harga * item.qty), 0);
    const ongkir = 15000;
    const total = subtotal + ongkir;

    container.innerHTML = `
        <table class="cart-table">
            <thead>
                <tr>
                    <th>Produk</th>
                    <th>Harga</th>
                    <th>Jumlah</th>
                    <th>Subtotal</th>
                    <th></th>
                </tr>
            </thead>
            <tbody>
                ${cart.map((item, i) => `
                    <tr>
                        <td data-label="Produk">
                            <div class="cart-product">
                                <img src="${item.gambar}" alt="${item.nama}" class="cart-product-img">
                                <div>
                                    <div class="cart-product-name">${item.nama}</div>
                                    <div class="cart-product-size">Ukuran: ${item.size}</div>
                                </div>
                            </div>
                        </td>
                        <td data-label="Harga" class="cart-price">${formatRupiah(item.harga)}</td>
                        <td data-label="Jumlah">
                            <div class="cart-qty">
                                <button class="cart-qty-btn" onclick="updateCartQty(${i}, -1)">-</button>
                                <span>${item.qty}</span>
                                <button class="cart-qty-btn" onclick="updateCartQty(${i}, 1)">+</button>
                            </div>
                        </td>
                        <td data-label="Subtotal" class="cart-price">${formatRupiah(item.harga * item.qty)}</td>
                        <td>
                            <button class="cart-remove" onclick="removeFromCart(${i})" title="Hapus">&times;</button>
                        </td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
        <div class="cart-summary">
            <h3>Ringkasan Belanja</h3>
            <div class="cart-summary-row">
                <span>Subtotal</span>
                <span>${formatRupiah(subtotal)}</span>
            </div>
            <div class="cart-summary-row">
                <span>Ongkos Kirim</span>
                <span>${formatRupiah(ongkir)}</span>
            </div>
            <div class="cart-summary-row total">
                <span>Total</span>
                <span>${formatRupiah(total)}</span>
            </div>
            <button class="btn btn-primary" onclick="checkout()">Checkout</button>
        </div>
    `;
}

function checkout() {
    const cart = getCart();
    if (cart.length === 0) return;

    const subtotal = cart.reduce((sum, item) => sum + (item.harga * item.qty), 0);
    const total = subtotal + 15000;

    alert(`Terima kasih telah berbelanja di LUXE Fashion!\n\nTotal pembayaran: ${formatRupiah(total)}\n\nPesanan Anda sedang diproses. Silakan lakukan pembayaran melalui transfer bank.`);
    localStorage.removeItem('luxe_cart');
    updateCartCount();
    renderCart();
}

// Notification toast
function showNotification(message) {
    const existing = document.querySelector('.notification-toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = 'notification-toast';
    toast.textContent = message;
    toast.style.cssText = `
        position: fixed;
        top: 80px;
        right: 20px;
        background: #222;
        color: #fff;
        padding: 12px 24px;
        border-radius: 8px;
        font-family: 'Poppins', sans-serif;
        font-size: 13px;
        z-index: 10000;
        animation: fadeIn 0.3s ease;
        box-shadow: 0 4px 15px rgba(0,0,0,0.2);
    `;
    document.body.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transition = 'opacity 0.3s';
        setTimeout(() => toast.remove(), 300);
    }, 2500);
}

// Mobile nav sidebar toggle
function initNavToggle() {
    const toggle = document.getElementById('navToggle');
    const menu = document.getElementById('navMenu');
    const closeBtn = document.getElementById('navClose');
    if (!toggle || !menu) return;

    function openSidebar() {
        menu.classList.add('open');
        document.body.classList.add('sidebar-open');
    }

    function closeSidebar() {
        menu.classList.remove('open');
        document.body.classList.remove('sidebar-open');
    }

    toggle.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        if (menu.classList.contains('open')) {
            closeSidebar();
        } else {
            openSidebar();
        }
    });

    if (closeBtn) {
        closeBtn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            closeSidebar();
        });
    }

    // Click on overlay (body::before) closes sidebar
    document.addEventListener('click', function(e) {
        if (menu.classList.contains('open') && !menu.contains(e.target) && e.target !== toggle) {
            closeSidebar();
        }
    });
}

// Navbar scroll effect
function initNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

// ============================================
// Init
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();
    initNavToggle();
    initNavbarScroll();
    renderFeaturedProducts();
    renderAllProducts();
    initFilterButtons();
    renderProductDetail();
    renderCart();
});
