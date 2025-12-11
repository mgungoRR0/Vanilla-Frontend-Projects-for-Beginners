/*
===========================================
PROJE 5: ALIŞVERİŞ SEPETİ SİSTEMİ
===========================================

KAPSANAN KONULAR:
- Objects (Nesneler)
- Arrays (Diziler)
- Functions (Fonksiyonlar)
- Loops (Döngüler)
- Number işlemleri
- Kompleks hesaplamalar

AÇIKLAMA:
E-ticaret sitesi için alışveriş sepeti sistemi.
Ürün ekleme/çıkarma, indirim uygulama, kargo hesaplama,
sipariş özeti ve ödeme işlemleri.
*/

// Global veri yapıları
const store = {
  products: [],
  cart: {
    items: [],
    couponCode: null,
    discountPercentage: 0
  },
  orders: [],
  productIdCounter: 1,
  orderIdCounter: 1
};

// 1. Ürün ekleme (stoka)
function addProduct(name, price, category, stock, description = "") {
  const product = {
    id: store.productIdCounter++,
    name: name,
    price: price,
    category: category,
    stock: stock,
    description: description,
    salesCount: 0
  };
  
  store.products.push(product);
  console.log(`✅ Ürün eklendi: ${name} - ${price}₺`);
  return product;
}

// 2. Sepete ürün ekleme
function addToCart(productId, quantity = 1) {
  // Ürünü bul
  let product = null;
  for (let i = 0; i < store.products.length; i++) {
    if (store.products[i].id === productId) {
      product = store.products[i];
      break;
    }
  }
  
  if (!product) {
    console.log(`❌ Ürün bulunamadı (ID: ${productId})`);
    return false;
  }
  
  // Stok kontrolü
  if (product.stock < quantity) {
    console.log(`❌ Yetersiz stok! Mevcut: ${product.stock}`);
    return false;
  }
  
  // Sepette zaten var mı kontrol et
  let existingItem = null;
  for (let i = 0; i < store.cart.items.length; i++) {
    if (store.cart.items[i].productId === productId) {
      existingItem = store.cart.items[i];
      break;
    }
  }
  
  if (existingItem) {
    // Mevcut miktarı artır
    const newQuantity = existingItem.quantity + quantity;
    if (newQuantity > product.stock) {
      console.log(`❌ Stok aşıldı! Mevcut: ${product.stock}`);
      return false;
    }
    existingItem.quantity = newQuantity;
    console.log(`✅ "${product.name}" miktarı güncellendi: ${existingItem.quantity}`);
  } else {
    // Yeni ürün ekle
    const cartItem = {
      productId: productId,
      productName: product.name,
      price: product.price,
      quantity: quantity
    };
    store.cart.items.push(cartItem);
    console.log(`✅ Sepete eklendi: ${product.name} x${quantity}`);
  }
  
  return true;
}

// 3. Sepetten ürün çıkarma
function removeFromCart(productId, quantity = null) {
  for (let i = 0; i < store.cart.items.length; i++) {
    if (store.cart.items[i].productId === productId) {
      const item = store.cart.items[i];
      
      if (quantity === null || quantity >= item.quantity) {
        // Tamamen kaldır
        console.log(`🗑️ Sepetten çıkarıldı: ${item.productName}`);
        store.cart.items.splice(i, 1);
      } else {
        // Miktarı azalt
        item.quantity -= quantity;
        console.log(`✅ Miktar güncellendi: ${item.productName} x${item.quantity}`);
      }
      return true;
    }
  }
  
  console.log(`❌ Ürün sepette bulunamadı (ID: ${productId})`);
  return false;
}

// 4. Sepeti temizle
function clearCart() {
  store.cart.items = [];
  store.cart.couponCode = null;
  store.cart.discountPercentage = 0;
  console.log("🗑️ Sepet temizlendi!");
}

// 5. Sepeti göster
function viewCart() {
  console.log("\n" + "=".repeat(60));
  console.log("🛒 ALIŞVERİŞ SEPETİ");
  console.log("=".repeat(60));
  
  if (store.cart.items.length === 0) {
    console.log("Sepetiniz boş!");
    return;
  }
  
  console.log("\nÜrünler:");
  console.log("-".repeat(60));
  
  for (let i = 0; i < store.cart.items.length; i++) {
    const item = store.cart.items[i];
    const subtotal = item.price * item.quantity;
    console.log(`${i + 1}. ${item.productName}`);
    console.log(`   ${item.price}₺ x ${item.quantity} = ${subtotal.toFixed(2)}₺`);
  }
  
  // Toplam hesapla ve göster
  const summary = calculateCartSummary();
  
  console.log("\n" + "-".repeat(60));
  console.log(`Ara Toplam: ${summary.subtotal.toFixed(2)}₺`);
  
  if (summary.discount > 0) {
    console.log(`İndirim (${store.cart.discountPercentage}%): -${summary.discount.toFixed(2)}₺`);
  }
  
  console.log(`KDV (%${(summary.taxRate * 100).toFixed(0)}): ${summary.tax.toFixed(2)}₺`);
  console.log(`Kargo: ${summary.shipping.toFixed(2)}₺`);
  console.log("=".repeat(60));
  console.log(`TOPLAM: ${summary.total.toFixed(2)}₺`);
}

// 6. Sepet özeti hesaplama
function calculateCartSummary() {
  let subtotal = 0;
  
  // Ara toplam hesapla
  for (let i = 0; i < store.cart.items.length; i++) {
    const item = store.cart.items[i];
    subtotal += item.price * item.quantity;
  }
  
  // İndirim hesapla
  const discount = (subtotal * store.cart.discountPercentage) / 100;
  const afterDiscount = subtotal - discount;
  
  // KDV hesapla (%20)
  const taxRate = 0.20;
  const tax = afterDiscount * taxRate;
  
  // Kargo hesapla
  let shipping = 0;
  if (afterDiscount < 150) {
    shipping = 29.90;
  } else if (afterDiscount < 300) {
    shipping = 19.90;
  } // 300₺ üzeri ücretsiz
  
  // Toplam
  const total = afterDiscount + tax + shipping;
  
  return {
    subtotal: subtotal,
    discount: discount,
    afterDiscount: afterDiscount,
    taxRate: taxRate,
    tax: tax,
    shipping: shipping,
    total: total
  };
}

// 7. Kupon kodu uygulama
function applyCoupon(couponCode) {
  const coupons = {
    "ILKKAMPANYA": 10,
    "YAZ2024": 15,
    "SUPER20": 20,
    "VIP30": 30
  };
  
  const upperCode = couponCode.toUpperCase();
  
  if (coupons[upperCode]) {
    store.cart.couponCode = upperCode;
    store.cart.discountPercentage = coupons[upperCode];
    console.log(`✅ Kupon uygulandı: ${upperCode} (%${coupons[upperCode]} indirim)`);
    return true;
  } else {
    console.log(`❌ Geçersiz kupon kodu: ${couponCode}`);
    return false;
  }
}

// 8. Kuponu kaldır
function removeCoupon() {
  if (store.cart.couponCode) {
    console.log(`🗑️ Kupon kaldırıldı: ${store.cart.couponCode}`);
    store.cart.couponCode = null;
    store.cart.discountPercentage = 0;
  } else {
    console.log("❌ Aktif kupon yok!");
  }
}

// 9. Sipariş oluşturma
function createOrder(customerInfo) {
  if (store.cart.items.length === 0) {
    console.log("❌ Sepet boş! Sipariş oluşturulamıyor.");
    return null;
  }
  
  // Stok kontrolü ve güncelleme
  for (let i = 0; i < store.cart.items.length; i++) {
    const cartItem = store.cart.items[i];
    
    // Ürünü bul
    for (let j = 0; j < store.products.length; j++) {
      if (store.products[j].id === cartItem.productId) {
        const product = store.products[j];
        
        if (product.stock < cartItem.quantity) {
          console.log(`❌ "${product.name}" için yetersiz stok!`);
          return null;
        }
        
        // Stoku düş
        product.stock -= cartItem.quantity;
        product.salesCount += cartItem.quantity;
        break;
      }
    }
  }
  
  const summary = calculateCartSummary();
  const orderDate = new Date();
  
  const order = {
    id: store.orderIdCounter++,
    customer: customerInfo,
    items: JSON.parse(JSON.stringify(store.cart.items)), // Deep copy
    couponUsed: store.cart.couponCode,
    discount: summary.discount,
    subtotal: summary.subtotal,
    tax: summary.tax,
    shipping: summary.shipping,
    total: summary.total,
    orderDate: orderDate.toLocaleDateString('tr-TR'),
    status: "Hazırlanıyor"
  };
  
  store.orders.push(order);
  
  console.log("\n✅ SİPARİŞ OLUŞTURULDU!");
  console.log(`Sipariş No: #${order.id}`);
  console.log(`Toplam: ${order.total.toFixed(2)}₺`);
  console.log(`Durum: ${order.status}`);
  
  // Sepeti temizle
  clearCart();
  
  return order;
}

// 10. Sipariş detaylarını görüntüleme
function viewOrderDetails(orderId) {
  let order = null;
  for (let i = 0; i < store.orders.length; i++) {
    if (store.orders[i].id === orderId) {
      order = store.orders[i];
      break;
    }
  }
  
  if (!order) {
    console.log(`❌ Sipariş bulunamadı (ID: ${orderId})`);
    return;
  }
  
  console.log("\n" + "=".repeat(60));
  console.log(`📦 SİPARİŞ DETAYI #${order.id}`);
  console.log("=".repeat(60));
  
  console.log(`\n👤 Müşteri Bilgileri:`);
  console.log(`   Ad: ${order.customer.name}`);
  console.log(`   Email: ${order.customer.email}`);
  console.log(`   Telefon: ${order.customer.phone}`);
  console.log(`   Adres: ${order.customer.address}`);
  
  console.log(`\n📅 Sipariş Bilgileri:`);
  console.log(`   Tarih: ${order.orderDate}`);
  console.log(`   Durum: ${order.status}`);
  
  console.log(`\n📦 Ürünler:`);
  for (let i = 0; i < order.items.length; i++) {
    const item = order.items[i];
    const subtotal = item.price * item.quantity;
    console.log(`   ${i + 1}. ${item.productName}`);
    console.log(`      ${item.price}₺ x ${item.quantity} = ${subtotal.toFixed(2)}₺`);
  }
  
  console.log(`\n💰 Ödeme Özeti:`);
  console.log(`   Ara Toplam: ${order.subtotal.toFixed(2)}₺`);
  if (order.discount > 0) {
    console.log(`   İndirim: -${order.discount.toFixed(2)}₺ (${order.couponUsed})`);
  }
  console.log(`   KDV: ${order.tax.toFixed(2)}₺`);
  console.log(`   Kargo: ${order.shipping.toFixed(2)}₺`);
  console.log(`   TOPLAM: ${order.total.toFixed(2)}₺`);
}

// 11. Kategoriye göre ürün listeleme
function listProductsByCategory(category) {
  console.log(`\n🏷️ ${category.toUpperCase()} KATEGORİSİ:`);
  console.log("=".repeat(60));
  
  let found = false;
  for (let i = 0; i < store.products.length; i++) {
    const product = store.products[i];
    if (product.category.toLowerCase() === category.toLowerCase()) {
      const availability = product.stock > 0 ? `✅ ${product.stock} adet` : "❌ Tükendi";
      console.log(`[${product.id}] ${product.name} - ${product.price}₺`);
      console.log(`    ${availability}`);
      found = true;
    }
  }
  
  if (!found) {
    console.log("Bu kategoride ürün bulunamadı.");
  }
}

// 12. En çok satılan ürünler
function showBestSellers(count = 5) {
  console.log("\n🏆 EN ÇOK SATAN ÜRÜNLER:");
  console.log("=".repeat(60));
  
  // Satış sayısına göre sırala
  const sortedProducts = [];
  for (let i = 0; i < store.products.length; i++) {
    sortedProducts.push(store.products[i]);
  }
  
  for (let i = 0; i < sortedProducts.length - 1; i++) {
    for (let j = 0; j < sortedProducts.length - 1 - i; j++) {
      if (sortedProducts[j].salesCount < sortedProducts[j + 1].salesCount) {
        const temp = sortedProducts[j];
        sortedProducts[j] = sortedProducts[j + 1];
        sortedProducts[j + 1] = temp;
      }
    }
  }
  
  for (let i = 0; i < Math.min(count, sortedProducts.length); i++) {
    const product = sortedProducts[i];
    if (product.salesCount > 0) {
      console.log(`${i + 1}. ${product.name} - ${product.salesCount} adet satıldı`);
    }
  }
}

// 13. Satış istatistikleri
function showSalesStats() {
  console.log("\n📊 SATIŞ İSTATİSTİKLERİ:");
  console.log("=".repeat(60));
  
  let totalRevenue = 0;
  let totalOrders = store.orders.length;
  let totalItemsSold = 0;
  
  for (let i = 0; i < store.orders.length; i++) {
    totalRevenue += store.orders[i].total;
    for (let j = 0; j < store.orders[i].items.length; j++) {
      totalItemsSold += store.orders[i].items[j].quantity;
    }
  }
  
  console.log(`Toplam Sipariş: ${totalOrders}`);
  console.log(`Toplam Gelir: ${totalRevenue.toFixed(2)}₺`);
  console.log(`Satılan Ürün: ${totalItemsSold} adet`);
  
  if (totalOrders > 0) {
    const avgOrderValue = totalRevenue / totalOrders;
    console.log(`Ortalama Sipariş Değeri: ${avgOrderValue.toFixed(2)}₺`);
  }
}

// ============================================
// TEST KODLARI
// ============================================

console.log("🛒 ALIŞVERİŞ SEPETİ SİSTEMİ");
console.log("============================\n");

// Ürün ekle
addProduct("iPhone 15 Pro", 45999, "Elektronik", 10, "128GB Mavi");
addProduct("Samsung Galaxy S24", 38999, "Elektronik", 15, "256GB Siyah");
addProduct("MacBook Air M3", 52999, "Bilgisayar", 5, "13 inç, 16GB RAM");
addProduct("AirPods Pro", 8999, "Aksesuar", 20, "2. Nesil");
addProduct("Logitech MX Master 3", 2499, "Aksesuar", 30, "Kablosuz Mouse");
addProduct("Mekanik Klavye", 3999, "Aksesuar", 25, "RGB Aydınlatmalı");

// Kategoriye göre listele
listProductsByCategory("Elektronik");

// Sepete ürün ekle
addToCart(1, 1); // iPhone
addToCart(4, 2); // AirPods x2
addToCart(5, 1); // Mouse

// Sepeti göster
viewCart();

// Kupon uygula
applyCoupon("SUPER20");

// Güncel sepeti göster
viewCart();

// Bir ürünü çıkar
removeFromCart(4, 1); // AirPods'tan 1 tane çıkar

// Güncel sepet
viewCart();

// Sipariş oluştur
const customer = {
  name: "Ahmet Yılmaz",
  email: "ahmet@email.com",
  phone: "555-0001",
  address: "İstanbul, Türkiye"
};

const order1 = createOrder(customer);

// Yeni bir sepet oluştur ve sipariş ver
addToCart(2, 1); // Samsung
addToCart(3, 1); // MacBook
applyCoupon("VIP30");
viewCart();

const customer2 = {
  name: "Ayşe Demir",
  email: "ayse@email.com",
  phone: "555-0002",
  address: "Ankara, Türkiye"
};

const order2 = createOrder(customer2);

// Sipariş detaylarını göster
if (order1) viewOrderDetails(order1.id);
if (order2) viewOrderDetails(order2.id);

// İstatistikler
showBestSellers();
showSalesStats();

console.log("\n💡 İPUCU: Sistemi geliştirebilirsiniz:");
console.log("- Favori ürünler listesi");
console.log("- Ürün karşılaştırma");
console.log("- Kullanıcı yorumları ve puanlama");
console.log("- Ödeme yöntemleri");
console.log("- Sipariş takibi");
