/*
===========================================
PROJE 1: GÖREV LİSTESİ YÖNETİCİSİ (TODO LIST)
===========================================

KAPSANAN KONULAR:
- Arrays (Diziler)
- Objects (Nesneler)
- Functions (Fonksiyonlar)
- Loops (Döngüler)
- String metodları

AÇIKLAMA:
Basit bir görev listesi yönetim sistemi.
Görev ekleme, listeleme, tamamlama ve silme işlemleri yapabilirsiniz.
*/

// Görev listesi (global değişken)
let todoList = [];
let todoIdCounter = 1;

// 1. Yeni görev ekleme fonksiyonu
function addTodo(task, priority = "normal") {
  const newTodo = {
    id: todoIdCounter++,
    task: task,
    completed: false,
    priority: priority, // "düşük", "normal", "yüksek"
    createdAt: new Date().toLocaleString('tr-TR')
  };
  
  todoList.push(newTodo);
  console.log(`✅ Görev eklendi: "${task}"`);
  return newTodo;
}

// 2. Tüm görevleri listeleme
function listAllTodos() {
  console.log("\n📋 TÜM GÖREVLER:");
  console.log("==================");
  
  if (todoList.length === 0) {
    console.log("Henüz görev yok!");
    return;
  }
  
  for (let i = 0; i < todoList.length; i++) {
    const todo = todoList[i];
    const status = todo.completed ? "✓" : "○";
    const priorityIcon = todo.priority === "yüksek" ? "🔴" : 
                        todo.priority === "normal" ? "🟡" : "🟢";
    
    console.log(`${status} [${todo.id}] ${priorityIcon} ${todo.task} (${todo.createdAt})`);
  }
}

// 3. Tamamlanmamış görevleri listeleme
function listPendingTodos() {
  console.log("\n⏳ TAMAMLANMAMIŞ GÖREVLER:");
  console.log("===========================");
  
  const pending = [];
  
  for (let i = 0; i < todoList.length; i++) {
    if (!todoList[i].completed) {
      pending.push(todoList[i]);
    }
  }
  
  if (pending.length === 0) {
    console.log("Tüm görevler tamamlanmış! 🎉");
    return;
  }
  
  for (let i = 0; i < pending.length; i++) {
    console.log(`○ [${pending[i].id}] ${pending[i].task}`);
  }
}

// 4. Görevi tamamlama
function completeTodo(id) {
  for (let i = 0; i < todoList.length; i++) {
    if (todoList[i].id === id) {
      todoList[i].completed = true;
      console.log(`✅ Görev tamamlandı: "${todoList[i].task}"`);
      return true;
    }
  }
  
  console.log(`❌ ${id} numaralı görev bulunamadı!`);
  return false;
}

// 5. Görev silme
function deleteTodo(id) {
  for (let i = 0; i < todoList.length; i++) {
    if (todoList[i].id === id) {
      const deletedTask = todoList[i].task;
      todoList.splice(i, 1);
      console.log(`🗑️ Görev silindi: "${deletedTask}"`);
      return true;
    }
  }
  
  console.log(`❌ ${id} numaralı görev bulunamadı!`);
  return false;
}

// 6. Önceliğe göre sıralama
function sortByPriority() {
  const priorityOrder = { "yüksek": 1, "normal": 2, "düşük": 3 };
  
  // Manuel sıralama (bubble sort benzeri)
  for (let i = 0; i < todoList.length - 1; i++) {
    for (let j = 0; j < todoList.length - 1 - i; j++) {
      if (priorityOrder[todoList[j].priority] > priorityOrder[todoList[j + 1].priority]) {
        // Swap
        const temp = todoList[j];
        todoList[j] = todoList[j + 1];
        todoList[j + 1] = temp;
      }
    }
  }
  
  console.log("📊 Görevler önceliğe göre sıralandı!");
}

// 7. İstatistikleri gösterme
function showStats() {
  console.log("\n📊 İSTATİSTİKLER:");
  console.log("==================");
  
  let completed = 0;
  let pending = 0;
  let high = 0, normal = 0, low = 0;
  
  for (let i = 0; i < todoList.length; i++) {
    if (todoList[i].completed) {
      completed++;
    } else {
      pending++;
    }
    
    if (todoList[i].priority === "yüksek") high++;
    else if (todoList[i].priority === "normal") normal++;
    else low++;
  }
  
  console.log(`Toplam görev: ${todoList.length}`);
  console.log(`Tamamlanan: ${completed}`);
  console.log(`Bekleyen: ${pending}`);
  console.log(`Yüksek öncelikli: ${high}`);
  console.log(`Normal öncelikli: ${normal}`);
  console.log(`Düşük öncelikli: ${low}`);
  
  if (todoList.length > 0) {
    const completionRate = (completed / todoList.length * 100).toFixed(1);
    console.log(`Tamamlanma oranı: %${completionRate}`);
  }
}

// 8. Görev arama
function searchTodo(keyword) {
  console.log(`\n🔍 "${keyword}" araması sonuçları:`);
  console.log("================================");
  
  const results = [];
  const lowerKeyword = keyword.toLowerCase();
  
  for (let i = 0; i < todoList.length; i++) {
    if (todoList[i].task.toLowerCase().includes(lowerKeyword)) {
      results.push(todoList[i]);
    }
  }
  
  if (results.length === 0) {
    console.log("Hiçbir sonuç bulunamadı.");
    return;
  }
  
  for (let i = 0; i < results.length; i++) {
    const status = results[i].completed ? "✓" : "○";
    console.log(`${status} [${results[i].id}] ${results[i].task}`);
  }
  
  console.log(`\nToplam ${results.length} sonuç bulundu.`);
}

// 9. Tüm listeyi temizleme
function clearAllTodos() {
  todoList = [];
  console.log("🗑️ Tüm görevler silindi!");
}

// 10. Tamamlanan görevleri silme
function clearCompletedTodos() {
  let deletedCount = 0;
  
  for (let i = todoList.length - 1; i >= 0; i--) {
    if (todoList[i].completed) {
      todoList.splice(i, 1);
      deletedCount++;
    }
  }
  
  console.log(`🗑️ ${deletedCount} tamamlanmış görev silindi!`);
}

// ============================================
// TEST KODLARI - Fonksiyonları test edelim
// ============================================

console.log("🎯 GÖREV LİSTESİ YÖNETİCİSİ BAŞLADI");
console.log("===================================\n");

// Görevler ekleyelim
addTodo("JavaScript öğren", "yüksek");
addTodo("Kahvaltı yap", "normal");
addTodo("Spor yap", "düşük");
addTodo("Proje tamamla", "yüksek");
addTodo("Kitap oku", "normal");

// Tüm görevleri listeleyelim
listAllTodos();

// Bir görevi tamamlayalım
completeTodo(2);

// Bekleyen görevleri görelim
listPendingTodos();

// Görev aratalım
searchTodo("proje");

// Önceliğe göre sıralayalım
sortByPriority();
listAllTodos();

// İstatistikleri görelim
showStats();

// Bir görev silelim
deleteTodo(3);

// Bir görevi daha tamamlayalım
completeTodo(1);

// Son durumu görelim
listAllTodos();
showStats();

console.log("\n🎉 Test tamamlandı!");
console.log("\n💡 İPUCU: Kendi fonksiyonlarınızı ekleyerek projeyi geliştirebilirsiniz:");
console.log("- Görev düzenleme (editTodo)");
console.log("- Tarihe göre filtreleme");
console.log("- Görev kategorileri ekleme");
console.log("- Görev notları ekleme");
