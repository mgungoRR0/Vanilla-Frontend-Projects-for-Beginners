/*
===========================================
PROJE 4: KÜTÜPHANE YÖNETİM SİSTEMİ
===========================================

KAPSANAN KONULAR:
- Objects (Nesneler)
- Arrays (Diziler)
- Functions (Fonksiyonlar)
- Loops (Döngüler)
- Date objesi kullanımı
- Kompleks veri yapıları

AÇIKLAMA:
Bir kütüphane yönetim sistemi. Kitap ekleme, ödünç verme,
iade alma, üye yönetimi ve raporlama özellikleri içerir.
*/

// Global veri yapıları
const library = {
  books: [],
  members: [],
  borrowedBooks: [],
  bookIdCounter: 1,
  memberIdCounter: 1,
  borrowIdCounter: 1
};

// 1. Kitap ekleme
function addBook(title, author, isbn, category, copies = 1) {
  const book = {
    id: library.bookIdCounter++,
    title: title,
    author: author,
    isbn: isbn,
    category: category,
    totalCopies: copies,
    availableCopies: copies,
    addedDate: new Date().toLocaleDateString('tr-TR')
  };
  
  library.books.push(book);
  console.log(`✅ Kitap eklendi: "${title}" (ID: ${book.id})`);
  return book;
}

// 2. Üye kayıt
function registerMember(name, email, phone) {
  // Email kontrolü
  let emailExists = false;
  for (let i = 0; i < library.members.length; i++) {
    if (library.members[i].email === email) {
      emailExists = true;
      break;
    }
  }
  
  if (emailExists) {
    console.log(`❌ Bu email adresi zaten kayıtlı: ${email}`);
    return null;
  }
  
  const member = {
    id: library.memberIdCounter++,
    name: name,
    email: email,
    phone: phone,
    registrationDate: new Date().toLocaleDateString('tr-TR'),
    borrowedBooks: [],
    totalBorrowedBooks: 0
  };
  
  library.members.push(member);
  console.log(`✅ Üye kaydedildi: ${name} (ID: ${member.id})`);
  return member;
}

// 3. Kitap ödünç verme
function borrowBook(memberId, bookId, daysToReturn = 14) {
  // Üyeyi bul
  let member = null;
  for (let i = 0; i < library.members.length; i++) {
    if (library.members[i].id === memberId) {
      member = library.members[i];
      break;
    }
  }
  
  if (!member) {
    console.log(`❌ Üye bulunamadı (ID: ${memberId})`);
    return null;
  }
  
  // Kitabı bul
  let book = null;
  for (let i = 0; i < library.books.length; i++) {
    if (library.books[i].id === bookId) {
      book = library.books[i];
      break;
    }
  }
  
  if (!book) {
    console.log(`❌ Kitap bulunamadı (ID: ${bookId})`);
    return null;
  }
  
  // Kopya kontrolü
  if (book.availableCopies === 0) {
    console.log(`❌ "${book.title}" kitabının müsait kopyası yok!`);
    return null;
  }
  
  // Üyenin daha önce aynı kitabı alıp almadığını kontrol et
  for (let i = 0; i < member.borrowedBooks.length; i++) {
    if (member.borrowedBooks[i].bookId === bookId) {
      console.log(`❌ ${member.name} bu kitabı zaten ödünç almış!`);
      return null;
    }
  }
  
  // Ödünç kayıt
  const borrowDate = new Date();
  const returnDate = new Date();
  returnDate.setDate(returnDate.getDate() + daysToReturn);
  
  const borrowRecord = {
    id: library.borrowIdCounter++,
    memberId: memberId,
    bookId: bookId,
    borrowDate: borrowDate.toLocaleDateString('tr-TR'),
    dueDate: returnDate.toLocaleDateString('tr-TR'),
    returnDate: null,
    isReturned: false
  };
  
  library.borrowedBooks.push(borrowRecord);
  
  // Üyenin ödünç listesine ekle
  member.borrowedBooks.push({
    bookId: bookId,
    borrowRecordId: borrowRecord.id
  });
  member.totalBorrowedBooks++;
  
  // Kitap kopyasını azalt
  book.availableCopies--;
  
  console.log(`✅ "${book.title}" kitabı ${member.name} tarafından ödünç alındı.`);
  console.log(`   İade tarihi: ${borrowRecord.dueDate}`);
  
  return borrowRecord;
}

// 4. Kitap iade
function returnBook(memberId, bookId) {
  // Üyeyi bul
  let member = null;
  for (let i = 0; i < library.members.length; i++) {
    if (library.members[i].id === memberId) {
      member = library.members[i];
      break;
    }
  }
  
  if (!member) {
    console.log(`❌ Üye bulunamadı (ID: ${memberId})`);
    return false;
  }
  
  // Ödünç kaydını bul
  let borrowRecord = null;
  for (let i = 0; i < library.borrowedBooks.length; i++) {
    const record = library.borrowedBooks[i];
    if (record.memberId === memberId && record.bookId === bookId && !record.isReturned) {
      borrowRecord = record;
      break;
    }
  }
  
  if (!borrowRecord) {
    console.log(`❌ Bu kitap için aktif ödünç kaydı bulunamadı!`);
    return false;
  }
  
  // Kitabı bul
  let book = null;
  for (let i = 0; i < library.books.length; i++) {
    if (library.books[i].id === bookId) {
      book = library.books[i];
      break;
    }
  }
  
  // İade işlemi
  borrowRecord.returnDate = new Date().toLocaleDateString('tr-TR');
  borrowRecord.isReturned = true;
  
  // Üyenin listesinden çıkar
  for (let i = 0; i < member.borrowedBooks.length; i++) {
    if (member.borrowedBooks[i].bookId === bookId) {
      member.borrowedBooks.splice(i, 1);
      break;
    }
  }
  
  // Kitap kopyasını artır
  book.availableCopies++;
  
  console.log(`✅ "${book.title}" kitabı ${member.name} tarafından iade edildi.`);
  
  // Geç iade kontrolü
  const today = new Date();
  const dueDateParts = borrowRecord.dueDate.split('.');
  const dueDate = new Date(dueDateParts[2], dueDateParts[1] - 1, dueDateParts[0]);
  
  if (today > dueDate) {
    const daysLate = Math.floor((today - dueDate) / (1000 * 60 * 60 * 24));
    console.log(`⚠️  Kitap ${daysLate} gün geç iade edildi!`);
  }
  
  return true;
}

// 5. Kitap arama (başlık veya yazara göre)
function searchBooks(searchTerm) {
  const results = [];
  const lowerSearch = searchTerm.toLowerCase();
  
  for (let i = 0; i < library.books.length; i++) {
    const book = library.books[i];
    if (book.title.toLowerCase().includes(lowerSearch) || 
        book.author.toLowerCase().includes(lowerSearch)) {
      results.push(book);
    }
  }
  
  return results;
}

// 6. Kategoriye göre kitap listeleme
function listBooksByCategory(category) {
  console.log(`\n📚 ${category.toUpperCase()} KATEGORİSİ KİTAPLAR:`);
  console.log("=".repeat(50));
  
  let found = false;
  for (let i = 0; i < library.books.length; i++) {
    if (library.books[i].category.toLowerCase() === category.toLowerCase()) {
      const book = library.books[i];
      console.log(`[${book.id}] ${book.title} - ${book.author}`);
      console.log(`    Müsait: ${book.availableCopies}/${book.totalCopies}`);
      found = true;
    }
  }
  
  if (!found) {
    console.log("Bu kategoride kitap bulunamadı.");
  }
}

// 7. Üye bilgilerini görüntüleme
function viewMemberInfo(memberId) {
  let member = null;
  for (let i = 0; i < library.members.length; i++) {
    if (library.members[i].id === memberId) {
      member = library.members[i];
      break;
    }
  }
  
  if (!member) {
    console.log(`❌ Üye bulunamadı (ID: ${memberId})`);
    return;
  }
  
  console.log("\n" + "=".repeat(50));
  console.log(`👤 ÜYE BİLGİLERİ: ${member.name}`);
  console.log("=".repeat(50));
  console.log(`ID: ${member.id}`);
  console.log(`Email: ${member.email}`);
  console.log(`Telefon: ${member.phone}`);
  console.log(`Kayıt Tarihi: ${member.registrationDate}`);
  console.log(`Toplam Ödünç Alınan: ${member.totalBorrowedBooks} kitap`);
  
  if (member.borrowedBooks.length > 0) {
    console.log(`\n📖 Şu anda ödünç aldığı kitaplar:`);
    for (let i = 0; i < member.borrowedBooks.length; i++) {
      const bookId = member.borrowedBooks[i].bookId;
      // Kitabı bul
      for (let j = 0; j < library.books.length; j++) {
        if (library.books[j].id === bookId) {
          console.log(`  - ${library.books[j].title}`);
          break;
        }
      }
    }
  } else {
    console.log(`\n📖 Şu anda ödünç alınmış kitap yok.`);
  }
}

// 8. Kütüphane istatistikleri
function showLibraryStats() {
  console.log("\n" + "=".repeat(50));
  console.log("📊 KÜTÜPHANE İSTATİSTİKLERİ");
  console.log("=".repeat(50));
  
  // Kitap istatistikleri
  let totalBooks = 0;
  let availableBooks = 0;
  let borrowedBooksCount = 0;
  
  for (let i = 0; i < library.books.length; i++) {
    totalBooks += library.books[i].totalCopies;
    availableBooks += library.books[i].availableCopies;
  }
  borrowedBooksCount = totalBooks - availableBooks;
  
  console.log(`\n📚 Kitaplar:`);
  console.log(`  Toplam Kitap Türü: ${library.books.length}`);
  console.log(`  Toplam Kopya: ${totalBooks}`);
  console.log(`  Müsait: ${availableBooks}`);
  console.log(`  Ödünç Verilmiş: ${borrowedBooksCount}`);
  
  // Üye istatistikleri
  console.log(`\n👥 Üyeler:`);
  console.log(`  Toplam Üye: ${library.members.length}`);
  
  let activeMembers = 0;
  for (let i = 0; i < library.members.length; i++) {
    if (library.members[i].borrowedBooks.length > 0) {
      activeMembers++;
    }
  }
  console.log(`  Aktif Üye: ${activeMembers}`);
  
  // En popüler kitaplar
  console.log(`\n🏆 En Çok Ödünç Alınan Kitaplar:`);
  const bookBorrowCount = {};
  
  for (let i = 0; i < library.borrowedBooks.length; i++) {
    const bookId = library.borrowedBooks[i].bookId;
    if (bookBorrowCount[bookId]) {
      bookBorrowCount[bookId]++;
    } else {
      bookBorrowCount[bookId] = 1;
    }
  }
  
  // En çok ödünç alınan kitapları sırala
  const sortedBooks = [];
  for (let bookId in bookBorrowCount) {
    sortedBooks.push({ bookId: parseInt(bookId), count: bookBorrowCount[bookId] });
  }
  
  for (let i = 0; i < sortedBooks.length - 1; i++) {
    for (let j = 0; j < sortedBooks.length - 1 - i; j++) {
      if (sortedBooks[j].count < sortedBooks[j + 1].count) {
        const temp = sortedBooks[j];
        sortedBooks[j] = sortedBooks[j + 1];
        sortedBooks[j + 1] = temp;
      }
    }
  }
  
  for (let i = 0; i < Math.min(3, sortedBooks.length); i++) {
    const bookId = sortedBooks[i].bookId;
    for (let j = 0; j < library.books.length; j++) {
      if (library.books[j].id === bookId) {
        console.log(`  ${i + 1}. ${library.books[j].title} - ${sortedBooks[i].count} kez`);
        break;
      }
    }
  }
}

// 9. Geciken kitapları listele
function listOverdueBooks() {
  console.log("\n⚠️  GECİKEN KİTAPLAR:");
  console.log("=".repeat(50));
  
  const today = new Date();
  let overdueCount = 0;
  
  for (let i = 0; i < library.borrowedBooks.length; i++) {
    const record = library.borrowedBooks[i];
    
    if (!record.isReturned) {
      const dueDateParts = record.dueDate.split('.');
      const dueDate = new Date(dueDateParts[2], dueDateParts[1] - 1, dueDateParts[0]);
      
      if (today > dueDate) {
        overdueCount++;
        const daysLate = Math.floor((today - dueDate) / (1000 * 60 * 60 * 24));
        
        // Üye ve kitap bilgilerini bul
        let memberName = "";
        let bookTitle = "";
        
        for (let j = 0; j < library.members.length; j++) {
          if (library.members[j].id === record.memberId) {
            memberName = library.members[j].name;
            break;
          }
        }
        
        for (let j = 0; j < library.books.length; j++) {
          if (library.books[j].id === record.bookId) {
            bookTitle = library.books[j].title;
            break;
          }
        }
        
        console.log(`📕 "${bookTitle}"`);
        console.log(`   Üye: ${memberName}`);
        console.log(`   İade tarihi: ${record.dueDate}`);
        console.log(`   Gecikme: ${daysLate} gün\n`);
      }
    }
  }
  
  if (overdueCount === 0) {
    console.log("✅ Geciken kitap yok!");
  } else {
    console.log(`Toplam ${overdueCount} geciken kitap var.`);
  }
}

// 10. Tüm kitapları listele
function listAllBooks() {
  console.log("\n📚 TÜM KİTAPLAR:");
  console.log("=".repeat(50));
  
  if (library.books.length === 0) {
    console.log("Kütüphanede kitap yok!");
    return;
  }
  
  for (let i = 0; i < library.books.length; i++) {
    const book = library.books[i];
    const availability = book.availableCopies > 0 ? "✅ Müsait" : "❌ Yok";
    console.log(`[${book.id}] ${book.title}`);
    console.log(`    Yazar: ${book.author}`);
    console.log(`    Kategori: ${book.category}`);
    console.log(`    Durum: ${availability} (${book.availableCopies}/${book.totalCopies})`);
    console.log();
  }
}

// ============================================
// TEST KODLARI
// ============================================

console.log("📚 KÜTÜPHANE YÖNETİM SİSTEMİ");
console.log("============================\n");

// Kitap ekle
addBook("1984", "George Orwell", "978-0451524935", "Roman", 3);
addBook("Suç ve Ceza", "Fyodor Dostoyevski", "978-0143058144", "Roman", 2);
addBook("Algoritmalar", "Robert Sedgewick", "978-0321573513", "Bilgisayar", 2);
addBook("JavaScript: The Good Parts", "Douglas Crockford", "978-0596517748", "Programlama", 1);
addBook("Clean Code", "Robert Martin", "978-0132350884", "Programlama", 2);

// Üye kaydet
registerMember("Ahmet Yılmaz", "ahmet@email.com", "555-0001");
registerMember("Ayşe Demir", "ayse@email.com", "555-0002");
registerMember("Mehmet Kaya", "mehmet@email.com", "555-0003");

// Kitap ödünç ver
borrowBook(1, 1, 7);  // Ahmet, 1984
borrowBook(1, 3, 14); // Ahmet, Algoritmalar
borrowBook(2, 2, 10); // Ayşe, Suç ve Ceza
borrowBook(3, 4, 14); // Mehmet, JavaScript

// Tüm kitapları listele
listAllBooks();

// Üye bilgilerini göster
viewMemberInfo(1);

// Kategori listele
listBooksByCategory("Programlama");

// Kitap ara
console.log("\n🔍 'JavaScript' araması:");
const searchResults = searchBooks("JavaScript");
for (let i = 0; i < searchResults.length; i++) {
  console.log(`  - ${searchResults[i].title} (${searchResults[i].author})`);
}

// İstatistikler
showLibraryStats();

// Kitap iade
returnBook(1, 1); // Ahmet, 1984'ü iade ediyor

// Güncel istatistikler
showLibraryStats();

// Geciken kitapları listele
listOverdueBooks();

console.log("\n💡 İPUCU: Sistemi geliştirebilirsiniz:");
console.log("- Kitap rezervasyonu");
console.log("- Ceza sistemi (geç iadeler için)");
console.log("- Kitap yorum/puanlama sistemi");
console.log("- Üye geçmişi raporu");
