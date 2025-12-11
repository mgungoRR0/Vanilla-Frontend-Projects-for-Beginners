// ============================================
// ÜRÜN YÖNETİM SİSTEMİ - DOM PRATİĞİ
// ============================================

// ============================================
// 1. GLOBAL DEĞİŞKENLER VE BAŞLANGIÇ AYARLARI
// ============================================

// Backend API URL'i (JSONPlaceholder kullanıyoruz - ücretsiz mock API)
const API_URL = 'https://jsonplaceholder.typicode.com/posts'; // Mock API
let products = []; // Ürünleri tutacağımız array
let editingProductId = null; // Düzenleme modunda hangi ürünü düzenlediğimizi tutar

// ============================================
// 2. DOM ELEMENTLERİNİ SEÇME (querySelector)
// ============================================

// Form elementleri
const productForm = document.querySelector('#productForm');
const productNameInput = document.querySelector('#productName');
const productPriceInput = document.querySelector('#productPrice');
const productCategoryInput = document.querySelector('#productCategory');
const productStockInput = document.querySelector('#productStock');

// Butonlar
const loadProductsBtn = document.querySelector('#loadProducts');

// Ürün listesi alanı
const productsGrid = document.querySelector('#productsGrid');
const emptyState = document.querySelector('#emptyState');
const loadingSpinner = document.querySelector('#loadingSpinner');

// İstatistik elementleri
const totalProductsEl = document.querySelector('#totalProducts');
const totalValueEl = document.querySelector('#totalValue');
const avgPriceEl = document.querySelector('#avgPrice');

// Filtreleme elementleri
const searchInput = document.querySelector('#searchInput');
const categoryFilter = document.querySelector('#categoryFilter');
const sortFilter = document.querySelector('#sortFilter');

// Toast notification
const toast = document.querySelector('#toast');

// ============================================
// 3. EVENT LISTENERS (Olay Dinleyicileri)
// ============================================

// Form submit eventi
productForm.addEventListener('submit', e => {
  e.preventDefault(); // Sayfanın yenilenmesini engelle

  if (editingProductId) {
    updateProduct(editingProductId);
  } else {
    addProduct();
  }
});

// Backend'den ürün yükleme
loadProductsBtn.addEventListener('click', loadProductsFromAPI);

// Arama input eventi (keyup - her tuşa basıldığında)
searchInput.addEventListener('keyup', filterProducts);

// Kategori filtresi değiştiğinde
categoryFilter.addEventListener('change', filterProducts);

// Sıralama değiştiğinde
sortFilter.addEventListener('change', sortProducts);

// ============================================
// 4. BACKEND ENTEGRASYONU (API İşlemleri)
// ============================================

/**
 * Backend'den ürünleri yükler (GET Request)
 * Fetch API kullanarak asenkron veri çekme
 */
async function loadProductsFromAPI() {
  try {
    // Loading spinner'ı göster
    showLoading(true);

    // API'ye GET request at
    const response = await fetch(API_URL);

    // Response başarılı mı kontrol et
    if (!response.ok) {
      throw new Error('Veri yüklenemedi!');
    }

    // JSON verisini parse et
    const data = await response.json();

    // Mock veriyi ürün formatına çevir (İlk 12 ürün)
    products = data.slice(0, 12).map((item, index) => ({
      id: item.id,
      name: `Ürün ${item.id}`,
      price: Math.floor(Math.random() * 10000) + 500,
      category: ['elektronik', 'giyim', 'kitap', 'ev'][index % 4],
      stock: Math.floor(Math.random() * 100) + 10,
    }));

    // Ürünleri ekrana bas
    renderProducts();
    updateStatistics();
    showToast('✅ Ürünler başarıyla yüklendi!', 'success');
  } catch (error) {
    console.error('Hata:', error);
    showToast('❌ Ürünler yüklenirken hata oluştu!', 'error');
  } finally {
    // Loading spinner'ı gizle
    showLoading(false);
  }
}

/**
 * Yeni ürün ekler (POST Request simülasyonu)
 */
async function addProduct() {
  // Input değerlerini al
  const newProduct = {
    id: Date.now(), // Benzersiz ID için timestamp kullan
    name: productNameInput.value,
    price: parseFloat(productPriceInput.value),
    category: productCategoryInput.value,
    stock: parseInt(productStockInput.value),
  };

  try {
    // Gerçek API'ye POST request (simülasyon)
    // const response = await fetch(API_URL, {
    //     method: 'POST',
    //     headers: { 'Content-Type': 'application/json' },
    //     body: JSON.stringify(newProduct)
    // });

    // Şimdilik lokal olarak ekleyelim
    products.push(newProduct);

    // Formu temizle
    productForm.reset();

    // Ekranı güncelle
    renderProducts();
    updateStatistics();
    showToast('✅ Ürün başarıyla eklendi!', 'success');
  } catch (error) {
    console.error('Hata:', error);
    showToast('❌ Ürün eklenirken hata oluştu!', 'error');
  }
}

/**
 * Ürünü günceller (PUT Request simülasyonu)
 */
async function updateProduct(id) {
  const updatedProduct = {
    id: id,
    name: productNameInput.value,
    price: parseFloat(productPriceInput.value),
    category: productCategoryInput.value,
    stock: parseInt(productStockInput.value),
  };

  try {
    // Gerçek API'ye PUT request (simülasyon)
    // const response = await fetch(`${API_URL}/${id}`, {
    //     method: 'PUT',
    //     headers: { 'Content-Type': 'application/json' },
    //     body: JSON.stringify(updatedProduct)
    // });

    // Lokal olarak güncelle
    const index = products.findIndex(p => p.id === id);
    if (index !== -1) {
      products[index] = updatedProduct;
    }

    // Düzenleme modundan çık
    editingProductId = null;
    productForm.reset();

    // Submit butonunu düzenle
    const submitBtn = productForm.querySelector('button[type="submit"]');
    submitBtn.textContent = 'Ürün Ekle';

    renderProducts();
    updateStatistics();
    showToast('✅ Ürün başarıyla güncellendi!', 'success');
  } catch (error) {
    console.error('Hata:', error);
    showToast('❌ Ürün güncellenirken hata oluştu!', 'error');
  }
}

/**
 * Ürünü siler (DELETE Request simülasyonu)
 */
async function deleteProduct(id) {
  if (!confirm('Bu ürünü silmek istediğinize emin misiniz?')) {
    return;
  }

  try {
    // Gerçek API'ye DELETE request (simülasyon)
    // const response = await fetch(`${API_URL}/${id}`, {
    //     method: 'DELETE'
    // });

    // Lokal olarak sil
    products = products.filter(p => p.id !== id);

    renderProducts();
    updateStatistics();
    showToast('✅ Ürün başarıyla silindi!', 'success');
  } catch (error) {
    console.error('Hata:', error);
    showToast('❌ Ürün silinirken hata oluştu!', 'error');
  }
}

// ============================================
// 5. DOM MANİPÜLASYONU İŞLEMLERİ
// ============================================

/**
 * Ürünleri ekrana basar (createElement, appendChild, innerHTML)
 */
function renderProducts() {
  // Önce mevcut içeriği temizle
  productsGrid.innerHTML = '';

  // Ürün yoksa empty state göster
  if (products.length === 0) {
    emptyState.style.display = 'block';
    return;
  }

  emptyState.style.display = 'none';

  // Her ürün için card oluştur
  products.forEach(product => {
    // 1. Yöntem: createElement kullanarak (Daha güvenli)
    const card = document.createElement('div');
    card.className = 'product-card';
    card.setAttribute('data-id', product.id); // Custom data attribute

    // Card header
    const header = document.createElement('div');
    header.className = 'product-header';

    const name = document.createElement('h3');
    name.className = 'product-name';
    name.textContent = product.name;

    const category = document.createElement('span');
    category.className = 'product-category';
    category.textContent = product.category;

    header.appendChild(name);
    header.appendChild(category);

    // Product info
    const info = document.createElement('div');
    info.className = 'product-info';

    const price = document.createElement('div');
    price.className = 'product-price';
    price.textContent = `₺${product.price.toLocaleString('tr-TR')}`;

    const stock = document.createElement('div');
    stock.className = 'product-stock';
    stock.textContent = `Stok: ${product.stock} adet`;

    info.appendChild(price);
    info.appendChild(stock);

    // Actions
    const actions = document.createElement('div');
    actions.className = 'product-actions';

    const editBtn = document.createElement('button');
    editBtn.className = 'btn btn-edit';
    editBtn.textContent = '✏️ Düzenle';
    editBtn.onclick = () => editProduct(product.id);

    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'btn btn-delete';
    deleteBtn.textContent = '🗑️ Sil';
    deleteBtn.onclick = () => deleteProduct(product.id);

    actions.appendChild(editBtn);
    actions.appendChild(deleteBtn);

    // Tüm parçaları birleştir
    card.appendChild(header);
    card.appendChild(info);
    card.appendChild(actions);

    // Grid'e ekle
    productsGrid.appendChild(card);
  });
}

/**
 * Ürün düzenleme modunu aktif eder
 */
function editProduct(id) {
  const product = products.find(p => p.id === id);
  if (!product) return;

  // Formu doldur
  productNameInput.value = product.name;
  productPriceInput.value = product.price;
  productCategoryInput.value = product.category;
  productStockInput.value = product.stock;

  // Düzenleme modunu aktif et
  editingProductId = id;

  // Submit butonunu değiştir
  const submitBtn = productForm.querySelector('button[type="submit"]');
  submitBtn.textContent = '💾 Güncelle';

  // Forma scroll et
  productForm.scrollIntoView({ behavior: 'smooth' });
}

/**
 * İstatistikleri günceller (textContent kullanımı)
 */
function updateStatistics() {
  // Toplam ürün sayısı
  totalProductsEl.textContent = products.length;

  // Toplam değer
  const totalValue = products.reduce((sum, p) => sum + p.price * p.stock, 0);
  totalValueEl.textContent = `₺${totalValue.toLocaleString('tr-TR')}`;

  // Ortalama fiyat
  const avgPrice =
    products.length > 0 ? products.reduce((sum, p) => sum + p.price, 0) / products.length : 0;
  avgPriceEl.textContent = `₺${avgPrice.toLocaleString('tr-TR', { maximumFractionDigits: 0 })}`;
}

/**
 * Ürünleri filtreler (filter, includes kullanımı)
 */
function filterProducts() {
  const searchTerm = searchInput.value.toLowerCase();
  const selectedCategory = categoryFilter.value;

  // Tüm ürün kartlarını al
  const allCards = document.querySelectorAll('.product-card');

  allCards.forEach(card => {
    const productId = parseInt(card.getAttribute('data-id'));
    const product = products.find(p => p.id === productId);

    if (!product) return;

    // Arama kriteri
    const matchesSearch = product.name.toLowerCase().includes(searchTerm);

    // Kategori kriteri
    const matchesCategory = selectedCategory === '' || product.category === selectedCategory;

    // Her iki kriter de uyuyorsa göster
    if (matchesSearch && matchesCategory) {
      card.style.display = 'block';
    } else {
      card.style.display = 'none';
    }
  });
}

/**
 * Ürünleri sıralar (sort kullanımı)
 */
function sortProducts() {
  const sortValue = sortFilter.value;

  if (!sortValue) return;

  switch (sortValue) {
    case 'name-asc':
      products.sort((a, b) => a.name.localeCompare(b.name));
      break;
    case 'name-desc':
      products.sort((a, b) => b.name.localeCompare(a.name));
      break;
    case 'price-asc':
      products.sort((a, b) => a.price - b.price);
      break;
    case 'price-desc':
      products.sort((a, b) => b.price - a.price);
      break;
  }

  renderProducts();
}

/**
 * Loading spinner göster/gizle (style.display kullanımı)
 */
function showLoading(show) {
  loadingSpinner.style.display = show ? 'block' : 'none';
}

/**
 * Toast notification göster (classList kullanımı)
 */
function showToast(message, type = 'info') {
  toast.textContent = message;
  toast.className = `toast ${type}`;

  // Animasyonla göster
  setTimeout(() => {
    toast.classList.add('show');
  }, 100);

  // 3 saniye sonra gizle
  setTimeout(() => {
    toast.classList.remove('show');
  }, 3000);
}
