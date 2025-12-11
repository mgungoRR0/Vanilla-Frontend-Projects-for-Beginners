/*
===========================================
PROJE 7: ENVANTER YÖNETİM SİSTEMİ
===========================================

KAPSANAN KONULAR:
- Kompleks Objects (İç içe nesneler)
- Arrays (Diziler)
- Functions (Fonksiyonlar)
- Loops (İç içe döngüler)
- Date işlemleri
- Veri ilişkileri ve referanslar

AÇIKLAMA:
Gelişmiş envanter yönetim sistemi. Ürün takibi, tedarikçi yönetimi,
stok hareketi, uyarı sistemi, sipariş yönetimi ve detaylı raporlama.
*/

// Global veri yapıları
const inventory = {
  products: [],
  suppliers: [],
  warehouses: [],
  stockMovements: [],
  purchaseOrders: [],
  alerts: [],
  productIdCounter: 1,
  supplierIdCounter: 1,
  warehouseIdCounter: 1,
  movementIdCounter: 1,
  orderIdCounter: 1
};

// 1. Depo ekleme
function addWarehouse(name, location, capacity) {
  const warehouse = {
    id: inventory.warehouseIdCounter++,
    name: name,
    location: location,
    capacity: capacity,
    currentStock: 0,
    products: {} // productId: quantity
  };
  
  inventory.warehouses.push(warehouse);
  console.log(`✅ Depo eklendi: ${name} (Kapasite: ${capacity} birim)`);
  return warehouse;
}

// 2. Tedarikçi ekleme
function addSupplier(name, contact, email, rating = 5) {
  const supplier = {
    id: inventory.supplierIdCounter++,
    name: name,
    contact: contact,
    email: email,
    rating: rating,
    totalOrders: 0,
    reliabilityScore: 100,
    products: [] // Bu tedarikçiden alınan ürünler
  };
  
  inventory.suppliers.push(supplier);
  console.log(`✅ Tedarikçi eklendi: ${name}`);
  return supplier;
}

// 3. Ürün ekleme (gelişmiş)
function addProduct(data) {
  const product = {
    id: inventory.productIdCounter++,
    sku: data.sku,
    name: data.name,
    category: data.category,
    supplierId: data.supplierId,
    costPrice: data.costPrice,
    sellingPrice: data.sellingPrice,
    minStockLevel: data.minStockLevel || 10,
    maxStockLevel: data.maxStockLevel || 100,
    reorderPoint: data.reorderPoint || 20,
    totalStock: 0,
    warehouseStock: {}, // warehouseId: quantity
    lastRestockDate: null,
    totalSold: 0,
    totalPurchased: 0
  };
  
  inventory.products.push(product);
  
  // Tedarikçinin ürün listesine ekle
  for (let i = 0; i < inventory.suppliers.length; i++) {
    if (inventory.suppliers[i].id === data.supplierId) {
      inventory.suppliers[i].products.push(product.id);
      break;
    }
  }
  
  console.log(`✅ Ürün eklendi: ${product.name} (SKU: ${product.sku})`);
  return product;
}

// 4. Stok hareketi (giriş/çıkış)
function recordStockMovement(productId, warehouseId, quantity, type, notes = "") {
  // Ürünü bul
  let product = null;
  for (let i = 0; i < inventory.products.length; i++) {
    if (inventory.products[i].id === productId) {
      product = inventory.products[i];
      break;
    }
  }
  
  if (!product) {
    console.log(`❌ Ürün bulunamadı (ID: ${productId})`);
    return null;
  }
  
  // Depoyu bul
  let warehouse = null;
  for (let i = 0; i < inventory.warehouses.length; i++) {
    if (inventory.warehouses[i].id === warehouseId) {
      warehouse = inventory.warehouses[i];
      break;
    }
  }
  
  if (!warehouse) {
    console.log(`❌ Depo bulunamadı (ID: ${warehouseId})`);
    return null;
  }
  
  // Stok çıkışı kontrolü
  if (type === "out") {
    const currentStock = warehouse.products[productId] || 0;
    if (currentStock < quantity) {
      console.log(`❌ Yetersiz stok! Mevcut: ${currentStock}, İstenen: ${quantity}`);
      return null;
    }
  }
  
  // Depo kapasitesi kontrolü (giriş için)
  if (type === "in") {
    if (warehouse.currentStock + quantity > warehouse.capacity) {
      console.log(`❌ Depo kapasitesi aşıldı! Mevcut: ${warehouse.currentStock}/${warehouse.capacity}`);
      return null;
    }
  }
  
  // Hareketi kaydet
  const movement = {
    id: inventory.movementIdCounter++,
    productId: productId,
    productName: product.name,
    warehouseId: warehouseId,
    warehouseName: warehouse.name,
    quantity: quantity,
    type: type, // "in" veya "out"
    date: new Date().toLocaleString('tr-TR'),
    notes: notes
  };
  
  inventory.stockMovements.push(movement);
  
  // Stokları güncelle
  if (!warehouse.products[productId]) {
    warehouse.products[productId] = 0;
  }
  
  if (type === "in") {
    warehouse.products[productId] += quantity;
    warehouse.currentStock += quantity;
    product.totalStock += quantity;
    product.totalPurchased += quantity;
    product.lastRestockDate = new Date().toLocaleDateString('tr-TR');
  } else {
    warehouse.products[productId] -= quantity;
    warehouse.currentStock -= quantity;
    product.totalStock -= quantity;
    product.totalSold += quantity;
  }
  
  if (!product.warehouseStock[warehouseId]) {
    product.warehouseStock[warehouseId] = 0;
  }
  product.warehouseStock[warehouseId] = warehouse.products[productId];
  
  console.log(`✅ Stok hareketi: ${product.name} - ${quantity} birim ${type === "in" ? "giriş" : "çıkış"}`);
  
  // Stok seviyesi kontrolü ve uyarı
  checkStockLevels(productId);
  
  return movement;
}

// 5. Stok seviyesi kontrolü ve uyarı oluşturma
function checkStockLevels(productId) {
  let product = null;
  for (let i = 0; i < inventory.products.length; i++) {
    if (inventory.products[i].id === productId) {
      product = inventory.products[i];
      break;
    }
  }
  
  if (!product) return;
  
  // Kritik seviye kontrolü
  if (product.totalStock <= product.reorderPoint) {
    const alert = {
      type: "low_stock",
      severity: product.totalStock === 0 ? "critical" : "warning",
      productId: productId,
      productName: product.name,
      currentStock: product.totalStock,
      reorderPoint: product.reorderPoint,
      message: product.totalStock === 0 
        ? `🔴 STOK BİTTİ: ${product.name}` 
        : `⚠️ DÜŞÜK STOK: ${product.name} (${product.totalStock} birim)`,
      timestamp: new Date().toLocaleString('tr-TR')
    };
    
    inventory.alerts.push(alert);
    console.log(alert.message);
  }
  
  // Aşırı stok kontrolü
  if (product.totalStock > product.maxStockLevel) {
    const alert = {
      type: "overstock",
      severity: "info",
      productId: productId,
      productName: product.name,
      currentStock: product.totalStock,
      maxStock: product.maxStockLevel,
      message: `📦 FAZLA STOK: ${product.name} (${product.totalStock} birim, Max: ${product.maxStockLevel})`,
      timestamp: new Date().toLocaleString('tr-TR')
    };
    
    inventory.alerts.push(alert);
    console.log(alert.message);
  }
}

// 6. Satın alma siparişi oluşturma
function createPurchaseOrder(productId, quantity, supplierId, expectedDate) {
  let product = null;
  for (let i = 0; i < inventory.products.length; i++) {
    if (inventory.products[i].id === productId) {
      product = inventory.products[i];
      break;
    }
  }
  
  if (!product) {
    console.log(`❌ Ürün bulunamadı (ID: ${productId})`);
    return null;
  }
  
  let supplier = null;
  for (let i = 0; i < inventory.suppliers.length; i++) {
    if (inventory.suppliers[i].id === supplierId) {
      supplier = inventory.suppliers[i];
      break;
    }
  }
  
  if (!supplier) {
    console.log(`❌ Tedarikçi bulunamadı (ID: ${supplierId})`);
    return null;
  }
  
  const order = {
    id: inventory.orderIdCounter++,
    productId: productId,
    productName: product.name,
    supplierId: supplierId,
    supplierName: supplier.name,
    quantity: quantity,
    unitCost: product.costPrice,
    totalCost: product.costPrice * quantity,
    status: "pending", // pending, shipped, received, cancelled
    orderDate: new Date().toLocaleDateString('tr-TR'),
    expectedDate: expectedDate,
    receivedDate: null
  };
  
  inventory.purchaseOrders.push(order);
  supplier.totalOrders++;
  
  console.log(`✅ Sipariş oluşturuldu: ${product.name} x${quantity} - ${supplier.name}`);
  console.log(`   Toplam Tutar: ${order.totalCost.toFixed(2)}₺`);
  
  return order;
}

// 7. Siparişi tamamlama (mal kabul)
function receiveOrder(orderId, warehouseId, receivedQuantity = null) {
  let order = null;
  for (let i = 0; i < inventory.purchaseOrders.length; i++) {
    if (inventory.purchaseOrders[i].id === orderId) {
      order = inventory.purchaseOrders[i];
      break;
    }
  }
  
  if (!order) {
    console.log(`❌ Sipariş bulunamadı (ID: ${orderId})`);
    return false;
  }
  
  if (order.status === "received") {
    console.log(`❌ Bu sipariş zaten teslim alınmış!`);
    return false;
  }
  
  const quantity = receivedQuantity || order.quantity;
  
  // Stok girişi yap
  const movement = recordStockMovement(
    order.productId,
    warehouseId,
    quantity,
    "in",
    `Sipariş #${orderId} teslim alındı`
  );
  
  if (!movement) return false;
  
  order.status = "received";
  order.receivedDate = new Date().toLocaleDateString('tr-TR');
  
  // Tedarikçi güvenilirlik skoru güncelle
  const today = new Date();
  const expectedParts = order.expectedDate.split('.');
  const expectedDate = new Date(expectedParts[2], expectedParts[1] - 1, expectedParts[0]);
  
  for (let i = 0; i < inventory.suppliers.length; i++) {
    if (inventory.suppliers[i].id === order.supplierId) {
      const supplier = inventory.suppliers[i];
      
      if (today <= expectedDate) {
        supplier.reliabilityScore = Math.min(100, supplier.reliabilityScore + 2);
      } else {
        const daysLate = Math.floor((today - expectedDate) / (1000 * 60 * 60 * 24));
        supplier.reliabilityScore = Math.max(0, supplier.reliabilityScore - daysLate * 5);
      }
      
      break;
    }
  }
  
  console.log(`✅ Sipariş teslim alındı: #${orderId}`);
  return true;
}

// 8. Depo transfer
function transferStock(productId, fromWarehouseId, toWarehouseId, quantity) {
  // Çıkış hareketi
  const outMovement = recordStockMovement(
    productId,
    fromWarehouseId,
    quantity,
    "out",
    `${toWarehouseId} numaralı depoya transfer`
  );
  
  if (!outMovement) return false;
  
  // Giriş hareketi
  const inMovement = recordStockMovement(
    productId,
    toWarehouseId,
    quantity,
    "in",
    `${fromWarehouseId} numaralı depodan transfer`
  );
  
  if (!inMovement) {
    // Geri al
    recordStockMovement(productId, fromWarehouseId, quantity, "in", "Transfer geri alındı");
    return false;
  }
  
  console.log(`✅ Transfer tamamlandı: ${quantity} birim`);
  return true;
}

// 9. Kar/Zarar analizi
function analyzeProfitLoss() {
  console.log("\n" + "=".repeat(70));
  console.log("💰 KAR/ZARAR ANALİZİ");
  console.log("=".repeat(70));
  
  let totalRevenue = 0;
  let totalCost = 0;
  let totalProfit = 0;
  
  console.log("\n📊 Ürün Bazlı Analiz:");
  console.log("-".repeat(70));
  
  for (let i = 0; i < inventory.products.length; i++) {
    const product = inventory.products[i];
    
    if (product.totalSold > 0) {
      const revenue = product.totalSold * product.sellingPrice;
      const cost = product.totalSold * product.costPrice;
      const profit = revenue - cost;
      const margin = (profit / revenue * 100).toFixed(2);
      
      totalRevenue += revenue;
      totalCost += cost;
      totalProfit += profit;
      
      console.log(`\n${product.name} (SKU: ${product.sku})`);
      console.log(`  Satılan: ${product.totalSold} birim`);
      console.log(`  Gelir: ${revenue.toFixed(2)}₺`);
      console.log(`  Maliyet: ${cost.toFixed(2)}₺`);
      console.log(`  Kar: ${profit.toFixed(2)}₺ (Marj: %${margin})`);
    }
  }
  
  console.log("\n" + "=".repeat(70));
  console.log(`TOPLAM GELİR: ${totalRevenue.toFixed(2)}₺`);
  console.log(`TOPLAM MALİYET: ${totalCost.toFixed(2)}₺`);
  console.log(`NET KAR: ${totalProfit.toFixed(2)}₺`);
  
  if (totalRevenue > 0) {
    const overallMargin = (totalProfit / totalRevenue * 100).toFixed(2);
    console.log(`GENEL KAR MARJI: %${overallMargin}`);
  }
}

// 10. Envanter değeri hesaplama
function calculateInventoryValue() {
  let costValue = 0;
  let sellingValue = 0;
  
  for (let i = 0; i < inventory.products.length; i++) {
    const product = inventory.products[i];
    costValue += product.totalStock * product.costPrice;
    sellingValue += product.totalStock * product.sellingPrice;
  }
  
  return {
    costValue: costValue,
    sellingValue: sellingValue,
    potentialProfit: sellingValue - costValue
  };
}

// 11. Detaylı stok raporu
function generateStockReport() {
  console.log("\n" + "=".repeat(70));
  console.log("📦 DETAYLI STOK RAPORU");
  console.log("=".repeat(70));
  
  const inventoryValue = calculateInventoryValue();
  
  console.log("\n💰 Envanter Değeri:");
  console.log(`  Maliyet Değeri: ${inventoryValue.costValue.toFixed(2)}₺`);
  console.log(`  Satış Değeri: ${inventoryValue.sellingValue.toFixed(2)}₺`);
  console.log(`  Potansiyel Kar: ${inventoryValue.potentialProfit.toFixed(2)}₺`);
  
  console.log("\n📊 Ürün Stok Durumu:");
  console.log("-".repeat(70));
  
  for (let i = 0; i < inventory.products.length; i++) {
    const product = inventory.products[i];
    
    let status = "✅ Normal";
    if (product.totalStock === 0) {
      status = "🔴 Yok";
    } else if (product.totalStock <= product.reorderPoint) {
      status = "⚠️ Düşük";
    } else if (product.totalStock > product.maxStockLevel) {
      status = "📦 Fazla";
    }
    
    console.log(`\n${product.name} (SKU: ${product.sku})`);
    console.log(`  Toplam Stok: ${product.totalStock} birim ${status}`);
    console.log(`  Sipariş Noktası: ${product.reorderPoint}`);
    console.log(`  Min/Max: ${product.minStockLevel}/${product.maxStockLevel}`);
    console.log(`  Değer: ${(product.totalStock * product.costPrice).toFixed(2)}₺`);
    
    // Depo bazlı dağılım
    if (Object.keys(product.warehouseStock).length > 0) {
      console.log(`  Depo Dağılımı:`);
      for (let whId in product.warehouseStock) {
        if (product.warehouseStock[whId] > 0) {
          // Depo adını bul
          for (let j = 0; j < inventory.warehouses.length; j++) {
            if (inventory.warehouses[j].id === parseInt(whId)) {
              console.log(`    - ${inventory.warehouses[j].name}: ${product.warehouseStock[whId]} birim`);
              break;
            }
          }
        }
      }
    }
  }
}

// 12. Uyarıları göster
function showAlerts() {
  console.log("\n" + "=".repeat(70));
  console.log("🚨 AKTİF UYARILAR");
  console.log("=".repeat(70));
  
  if (inventory.alerts.length === 0) {
    console.log("✅ Aktif uyarı yok!");
    return;
  }
  
  const criticalAlerts = [];
  const warningAlerts = [];
  const infoAlerts = [];
  
  for (let i = 0; i < inventory.alerts.length; i++) {
    const alert = inventory.alerts[i];
    if (alert.severity === "critical") {
      criticalAlerts.push(alert);
    } else if (alert.severity === "warning") {
      warningAlerts.push(alert);
    } else {
      infoAlerts.push(alert);
    }
  }
  
  if (criticalAlerts.length > 0) {
    console.log("\n🔴 KRİTİK:");
    for (let i = 0; i < criticalAlerts.length; i++) {
      console.log(`  ${criticalAlerts[i].message}`);
      console.log(`     ${criticalAlerts[i].timestamp}`);
    }
  }
  
  if (warningAlerts.length > 0) {
    console.log("\n⚠️ UYARI:");
    for (let i = 0; i < warningAlerts.length; i++) {
      console.log(`  ${warningAlerts[i].message}`);
      console.log(`     ${warningAlerts[i].timestamp}`);
    }
  }
  
  if (infoAlerts.length > 0) {
    console.log("\nℹ️ BİLGİ:");
    for (let i = 0; i < infoAlerts.length; i++) {
      console.log(`  ${infoAlerts[i].message}`);
      console.log(`     ${infoAlerts[i].timestamp}`);
    }
  }
  
  console.log(`\nToplam ${inventory.alerts.length} uyarı var.`);
}

// 13. Tedarikçi performans raporu
function generateSupplierReport() {
  console.log("\n" + "=".repeat(70));
  console.log("🏭 TEDARİKÇİ PERFORMANS RAPORU");
  console.log("=".repeat(70));
  
  for (let i = 0; i < inventory.suppliers.length; i++) {
    const supplier = inventory.suppliers[i];
    
    console.log(`\n${supplier.name}`);
    console.log(`  İletişim: ${supplier.contact}`);
    console.log(`  Email: ${supplier.email}`);
    console.log(`  Güvenilirlik: ${supplier.reliabilityScore}/100`);
    console.log(`  Toplam Sipariş: ${supplier.totalOrders}`);
    console.log(`  Ürün Sayısı: ${supplier.products.length}`);
  }
}

// ============================================
// TEST KODLARI
// ============================================

console.log("📦 ENVANTER YÖNETİM SİSTEMİ");
console.log("============================\n");

// Depolar ekle
const warehouse1 = addWarehouse("Ana Depo", "İstanbul", 1000);
const warehouse2 = addWarehouse("Bölge Depo", "Ankara", 500);

// Tedarikçiler ekle
const supplier1 = addSupplier("Tech Supplies Ltd.", "555-1000", "tech@supplies.com");
const supplier2 = addSupplier("Office World", "555-2000", "info@officeworld.com");

// Ürünler ekle
const laptop = addProduct({
  sku: "LAP-001",
  name: "Laptop Dell XPS 15",
  category: "Elektronik",
  supplierId: supplier1.id,
  costPrice: 25000,
  sellingPrice: 32000,
  minStockLevel: 5,
  maxStockLevel: 50,
  reorderPoint: 10
});

const mouse = addProduct({
  sku: "ACC-001",
  name: "Logitech MX Master 3",
  category: "Aksesuar",
  supplierId: supplier1.id,
  costPrice: 1500,
  sellingPrice: 2500,
  minStockLevel: 10,
  maxStockLevel: 100,
  reorderPoint: 20
});

const desk = addProduct({
  sku: "FUR-001",
  name: "Çalışma Masası",
  category: "Mobilya",
  supplierId: supplier2.id,
  costPrice: 3000,
  sellingPrice: 4500,
  minStockLevel: 3,
  maxStockLevel: 30,
  reorderPoint: 5
});

console.log("\n📝 Sipariş oluşturuluyor...\n");

// Satın alma siparişleri
const order1 = createPurchaseOrder(laptop.id, 30, supplier1.id, "10.12.2024");
const order2 = createPurchaseOrder(mouse.id, 50, supplier1.id, "12.12.2024");
const order3 = createPurchaseOrder(desk.id, 20, supplier2.id, "15.12.2024");

console.log("\n📦 Siparişler teslim alınıyor...\n");

// Siparişleri teslim al
receiveOrder(order1.id, warehouse1.id);
receiveOrder(order2.id, warehouse1.id);
receiveOrder(order3.id, warehouse2.id);

console.log("\n🛒 Satışlar yapılıyor...\n");

// Satışlar (stok çıkışı)
recordStockMovement(laptop.id, warehouse1.id, 15, "out", "Satış");
recordStockMovement(mouse.id, warehouse1.id, 25, "out", "Satış");
recordStockMovement(desk.id, warehouse2.id, 8, "out", "Satış");

// Transfer yap
console.log("\n📤 Transfer yapılıyor...\n");
transferStock(mouse.id, warehouse1.id, warehouse2.id, 10);

// Raporları göster
generateStockReport();
showAlerts();
analyzeProfitLoss();
generateSupplierReport();

console.log("\n💡 İPUCU: Sistemi geliştirebilirsiniz:");
console.log("- Barkod sistemi");
console.log("- Lot/Seri numarası takibi");
console.log("- Son kullanma tarihi takibi");
console.log("- Otomatik sipariş oluşturma");
console.log("- Depo optimizasyonu");
console.log("- ABC analizi");
