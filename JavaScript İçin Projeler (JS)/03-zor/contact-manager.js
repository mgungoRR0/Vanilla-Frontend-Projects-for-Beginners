/*
===========================================
PROJE 8: KİŞİ YÖNETİM SİSTEMİ (CRUD)
===========================================

KAPSANAN KONULAR:
- CRUD Operations (Create, Read, Update, Delete)
- Kompleks Objects (İç içe nesneler)
- Arrays (Diziler)
- Functions (Fonksiyonlar)
- String manipülasyonu
- Veri validasyonu

AÇIKLAMA:
Profesyonel kişi yönetim sistemi. Kişi ekleme, düzenleme, silme,
arama, gruplama, etiketleme, notlar ve detaylı raporlama.
*/

// Global veri yapıları
const contactManager = {
  contacts: [],
  groups: [],
  tags: [],
  notes: [],
  contactIdCounter: 1,
  groupIdCounter: 1,
  noteIdCounter: 1
};

// 1. Kişi ekleme (Create)
function createContact(data) {
  // Email validasyonu
  if (!validateEmail(data.email)) {
    console.log(`❌ Geçersiz email: ${data.email}`);
    return null;
  }
  
  // Telefon validasyonu
  if (!validatePhone(data.phone)) {
    console.log(`❌ Geçersiz telefon: ${data.phone}`);
    return null;
  }
  
  // Email tekrar kontrolü
  for (let i = 0; i < contactManager.contacts.length; i++) {
    if (contactManager.contacts[i].email === data.email) {
      console.log(`❌ Bu email zaten kayıtlı: ${data.email}`);
      return null;
    }
  }
  
  const contact = {
    id: contactManager.contactIdCounter++,
    firstName: data.firstName,
    lastName: data.lastName,
    fullName: `${data.firstName} ${data.lastName}`,
    email: data.email,
    phone: data.phone,
    company: data.company || "",
    jobTitle: data.jobTitle || "",
    address: {
      street: data.address?.street || "",
      city: data.address?.city || "",
      country: data.address?.country || "",
      zipCode: data.address?.zipCode || ""
    },
    socialMedia: {
      linkedin: data.socialMedia?.linkedin || "",
      twitter: data.socialMedia?.twitter || "",
      facebook: data.socialMedia?.facebook || ""
    },
    groups: [], // Group ID'leri
    tags: [], // Tag isimleri
    notes: [], // Note ID'leri
    isFavorite: false,
    createdDate: new Date().toLocaleString('tr-TR'),
    lastModified: new Date().toLocaleString('tr-TR'),
    lastContacted: null
  };
  
  contactManager.contacts.push(contact);
  console.log(`✅ Kişi eklendi: ${contact.fullName}`);
  return contact;
}

// 2. Kişi okuma (Read - tek kişi)
function readContact(contactId) {
  for (let i = 0; i < contactManager.contacts.length; i++) {
    if (contactManager.contacts[i].id === contactId) {
      return contactManager.contacts[i];
    }
  }
  return null;
}

// 3. Tüm kişileri listeleme (Read - tümü)
function listAllContacts() {
  console.log("\n" + "=".repeat(70));
  console.log("👥 TÜM KİŞİLER");
  console.log("=".repeat(70));
  
  if (contactManager.contacts.length === 0) {
    console.log("Henüz kişi eklenmemiş.");
    return;
  }
  
  for (let i = 0; i < contactManager.contacts.length; i++) {
    const contact = contactManager.contacts[i];
    const favorite = contact.isFavorite ? "⭐" : "  ";
    console.log(`${favorite} [${contact.id}] ${contact.fullName}`);
    console.log(`      ${contact.email} | ${contact.phone}`);
    if (contact.company) {
      console.log(`      ${contact.company} - ${contact.jobTitle}`);
    }
  }
}

// 4. Kişi güncelleme (Update)
function updateContact(contactId, updates) {
  let contact = null;
  for (let i = 0; i < contactManager.contacts.length; i++) {
    if (contactManager.contacts[i].id === contactId) {
      contact = contactManager.contacts[i];
      break;
    }
  }
  
  if (!contact) {
    console.log(`❌ Kişi bulunamadı (ID: ${contactId})`);
    return false;
  }
  
  // Email güncelleme kontrolü
  if (updates.email && updates.email !== contact.email) {
    if (!validateEmail(updates.email)) {
      console.log(`❌ Geçersiz email: ${updates.email}`);
      return false;
    }
    
    // Email tekrarı kontrolü
    for (let i = 0; i < contactManager.contacts.length; i++) {
      if (contactManager.contacts[i].email === updates.email && 
          contactManager.contacts[i].id !== contactId) {
        console.log(`❌ Bu email başka bir kişide kayıtlı: ${updates.email}`);
        return false;
      }
    }
  }
  
  // Telefon güncelleme kontrolü
  if (updates.phone && !validatePhone(updates.phone)) {
    console.log(`❌ Geçersiz telefon: ${updates.phone}`);
    return false;
  }
  
  // Güncellemeleri uygula
  if (updates.firstName) contact.firstName = updates.firstName;
  if (updates.lastName) contact.lastName = updates.lastName;
  if (updates.firstName || updates.lastName) {
    contact.fullName = `${contact.firstName} ${contact.lastName}`;
  }
  if (updates.email) contact.email = updates.email;
  if (updates.phone) contact.phone = updates.phone;
  if (updates.company !== undefined) contact.company = updates.company;
  if (updates.jobTitle !== undefined) contact.jobTitle = updates.jobTitle;
  
  if (updates.address) {
    if (updates.address.street !== undefined) contact.address.street = updates.address.street;
    if (updates.address.city !== undefined) contact.address.city = updates.address.city;
    if (updates.address.country !== undefined) contact.address.country = updates.address.country;
    if (updates.address.zipCode !== undefined) contact.address.zipCode = updates.address.zipCode;
  }
  
  if (updates.socialMedia) {
    if (updates.socialMedia.linkedin !== undefined) contact.socialMedia.linkedin = updates.socialMedia.linkedin;
    if (updates.socialMedia.twitter !== undefined) contact.socialMedia.twitter = updates.socialMedia.twitter;
    if (updates.socialMedia.facebook !== undefined) contact.socialMedia.facebook = updates.socialMedia.facebook;
  }
  
  contact.lastModified = new Date().toLocaleString('tr-TR');
  
  console.log(`✅ Kişi güncellendi: ${contact.fullName}`);
  return true;
}

// 5. Kişi silme (Delete)
function deleteContact(contactId) {
  for (let i = 0; i < contactManager.contacts.length; i++) {
    if (contactManager.contacts[i].id === contactId) {
      const contact = contactManager.contacts[i];
      
      // İlişkili notları da sil
      for (let j = contactManager.notes.length - 1; j >= 0; j--) {
        if (contactManager.notes[j].contactId === contactId) {
          contactManager.notes.splice(j, 1);
        }
      }
      
      contactManager.contacts.splice(i, 1);
      console.log(`🗑️ Kişi silindi: ${contact.fullName}`);
      return true;
    }
  }
  
  console.log(`❌ Kişi bulunamadı (ID: ${contactId})`);
  return false;
}

// 6. Kişi arama (çoklu kriter)
function searchContacts(query) {
  const results = [];
  const lowerQuery = query.toLowerCase();
  
  for (let i = 0; i < contactManager.contacts.length; i++) {
    const contact = contactManager.contacts[i];
    
    if (contact.fullName.toLowerCase().includes(lowerQuery) ||
        contact.email.toLowerCase().includes(lowerQuery) ||
        contact.phone.includes(query) ||
        contact.company.toLowerCase().includes(lowerQuery) ||
        contact.jobTitle.toLowerCase().includes(lowerQuery)) {
      results.push(contact);
    }
  }
  
  return results;
}

// 7. Grup oluşturma ve yönetme
function createGroup(name, description = "") {
  const group = {
    id: contactManager.groupIdCounter++,
    name: name,
    description: description,
    contacts: [],
    createdDate: new Date().toLocaleDateString('tr-TR')
  };
  
  contactManager.groups.push(group);
  console.log(`✅ Grup oluşturuldu: ${name}`);
  return group;
}

function addToGroup(contactId, groupId) {
  let contact = readContact(contactId);
  if (!contact) {
    console.log(`❌ Kişi bulunamadı (ID: ${contactId})`);
    return false;
  }
  
  let group = null;
  for (let i = 0; i < contactManager.groups.length; i++) {
    if (contactManager.groups[i].id === groupId) {
      group = contactManager.groups[i];
      break;
    }
  }
  
  if (!group) {
    console.log(`❌ Grup bulunamadı (ID: ${groupId})`);
    return false;
  }
  
  // Zaten grupta mı kontrol et
  if (contact.groups.includes(groupId)) {
    console.log(`❌ Kişi zaten bu grupta: ${contact.fullName}`);
    return false;
  }
  
  contact.groups.push(groupId);
  group.contacts.push(contactId);
  
  console.log(`✅ ${contact.fullName} → ${group.name} grubuna eklendi`);
  return true;
}

// 8. Etiket (Tag) yönetimi
function addTag(contactId, tagName) {
  let contact = readContact(contactId);
  if (!contact) {
    console.log(`❌ Kişi bulunamadı (ID: ${contactId})`);
    return false;
  }
  
  const lowerTag = tagName.toLowerCase();
  
  // Zaten var mı kontrol et
  for (let i = 0; i < contact.tags.length; i++) {
    if (contact.tags[i].toLowerCase() === lowerTag) {
      console.log(`❌ Bu etiket zaten mevcut: ${tagName}`);
      return false;
    }
  }
  
  contact.tags.push(tagName);
  
  // Global tag listesine ekle (yoksa)
  let tagExists = false;
  for (let i = 0; i < contactManager.tags.length; i++) {
    if (contactManager.tags[i].toLowerCase() === lowerTag) {
      tagExists = true;
      break;
    }
  }
  if (!tagExists) {
    contactManager.tags.push(tagName);
  }
  
  console.log(`✅ Etiket eklendi: ${tagName} → ${contact.fullName}`);
  return true;
}

function removeTag(contactId, tagName) {
  let contact = readContact(contactId);
  if (!contact) {
    console.log(`❌ Kişi bulunamadı (ID: ${contactId})`);
    return false;
  }
  
  const lowerTag = tagName.toLowerCase();
  
  for (let i = 0; i < contact.tags.length; i++) {
    if (contact.tags[i].toLowerCase() === lowerTag) {
      contact.tags.splice(i, 1);
      console.log(`🗑️ Etiket silindi: ${tagName}`);
      return true;
    }
  }
  
  console.log(`❌ Etiket bulunamadı: ${tagName}`);
  return false;
}

// 9. Not ekleme
function addNote(contactId, noteText) {
  let contact = readContact(contactId);
  if (!contact) {
    console.log(`❌ Kişi bulunamadı (ID: ${contactId})`);
    return null;
  }
  
  const note = {
    id: contactManager.noteIdCounter++,
    contactId: contactId,
    text: noteText,
    createdDate: new Date().toLocaleString('tr-TR')
  };
  
  contactManager.notes.push(note);
  contact.notes.push(note.id);
  
  console.log(`✅ Not eklendi: ${contact.fullName}`);
  return note;
}

// 10. Favori işlemi
function toggleFavorite(contactId) {
  let contact = readContact(contactId);
  if (!contact) {
    console.log(`❌ Kişi bulunamadı (ID: ${contactId})`);
    return false;
  }
  
  contact.isFavorite = !contact.isFavorite;
  const status = contact.isFavorite ? "favorilere eklendi" : "favorilerden çıkarıldı";
  console.log(`⭐ ${contact.fullName} ${status}`);
  return true;
}

// 11. Detaylı kişi profili gösterme
function viewContactProfile(contactId) {
  let contact = readContact(contactId);
  if (!contact) {
    console.log(`❌ Kişi bulunamadı (ID: ${contactId})`);
    return;
  }
  
  console.log("\n" + "=".repeat(70));
  console.log(`👤 ${contact.fullName.toUpperCase()}`);
  console.log("=".repeat(70));
  
  console.log(`\n📧 İletişim:`);
  console.log(`  Email: ${contact.email}`);
  console.log(`  Telefon: ${contact.phone}`);
  
  if (contact.company || contact.jobTitle) {
    console.log(`\n💼 İş:`);
    if (contact.company) console.log(`  Şirket: ${contact.company}`);
    if (contact.jobTitle) console.log(`  Pozisyon: ${contact.jobTitle}`);
  }
  
  if (contact.address.street || contact.address.city) {
    console.log(`\n📍 Adres:`);
    if (contact.address.street) console.log(`  ${contact.address.street}`);
    if (contact.address.city) console.log(`  ${contact.address.city}, ${contact.address.country}`);
    if (contact.address.zipCode) console.log(`  ${contact.address.zipCode}`);
  }
  
  if (contact.socialMedia.linkedin || contact.socialMedia.twitter) {
    console.log(`\n🌐 Sosyal Medya:`);
    if (contact.socialMedia.linkedin) console.log(`  LinkedIn: ${contact.socialMedia.linkedin}`);
    if (contact.socialMedia.twitter) console.log(`  Twitter: ${contact.socialMedia.twitter}`);
    if (contact.socialMedia.facebook) console.log(`  Facebook: ${contact.socialMedia.facebook}`);
  }
  
  if (contact.tags.length > 0) {
    console.log(`\n🏷️  Etiketler:`);
    console.log(`  ${contact.tags.join(", ")}`);
  }
  
  if (contact.groups.length > 0) {
    console.log(`\n👥 Gruplar:`);
    for (let i = 0; i < contact.groups.length; i++) {
      const groupId = contact.groups[i];
      for (let j = 0; j < contactManager.groups.length; j++) {
        if (contactManager.groups[j].id === groupId) {
          console.log(`  - ${contactManager.groups[j].name}`);
          break;
        }
      }
    }
  }
  
  if (contact.notes.length > 0) {
    console.log(`\n📝 Notlar:`);
    for (let i = 0; i < contact.notes.length; i++) {
      const noteId = contact.notes[i];
      for (let j = 0; j < contactManager.notes.length; j++) {
        if (contactManager.notes[j].id === noteId) {
          const note = contactManager.notes[j];
          console.log(`  [${note.createdDate}] ${note.text}`);
          break;
        }
      }
    }
  }
  
  console.log(`\n📅 Bilgiler:`);
  console.log(`  Oluşturulma: ${contact.createdDate}`);
  console.log(`  Son Güncelleme: ${contact.lastModified}`);
  if (contact.lastContacted) {
    console.log(`  Son İletişim: ${contact.lastContacted}`);
  }
  
  if (contact.isFavorite) {
    console.log(`\n⭐ Favori kişi`);
  }
}

// 12. Validasyon fonksiyonları
function validateEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

function validatePhone(phone) {
  // Basit telefon validasyonu
  const phoneRegex = /^[\d\s\-\+\(\)]+$/;
  return phone.length >= 10 && phoneRegex.test(phone);
}

// 13. İstatistikler
function showStatistics() {
  console.log("\n" + "=".repeat(70));
  console.log("📊 İSTATİSTİKLER");
  console.log("=".repeat(70));
  
  console.log(`\nToplam Kişi: ${contactManager.contacts.length}`);
  console.log(`Toplam Grup: ${contactManager.groups.length}`);
  console.log(`Toplam Not: ${contactManager.notes.length}`);
  
  let favoriteCount = 0;
  for (let i = 0; i < contactManager.contacts.length; i++) {
    if (contactManager.contacts[i].isFavorite) {
      favoriteCount++;
    }
  }
  console.log(`Favori Kişiler: ${favoriteCount}`);
  
  if (contactManager.tags.length > 0) {
    console.log(`\nKullanılan Etiketler: ${contactManager.tags.join(", ")}`);
  }
}

// ============================================
// TEST KODLARI
// ============================================

console.log("👥 KİŞİ YÖNETİM SİSTEMİ");
console.log("=======================\n");

// Kişiler ekle
const contact1 = createContact({
  firstName: "Ahmet",
  lastName: "Yılmaz",
  email: "ahmet@example.com",
  phone: "555-0001",
  company: "Tech Corp",
  jobTitle: "Software Developer",
  address: {
    street: "Atatürk Cad. No: 123",
    city: "İstanbul",
    country: "Türkiye",
    zipCode: "34000"
  },
  socialMedia: {
    linkedin: "linkedin.com/in/ahmetyilmaz",
    twitter: "@ahmetyilmaz"
  }
});

const contact2 = createContact({
  firstName: "Ayşe",
  lastName: "Demir",
  email: "ayse@example.com",
  phone: "555-0002",
  company: "Design Studio",
  jobTitle: "UX Designer"
});

const contact3 = createContact({
  firstName: "Mehmet",
  lastName: "Kaya",
  email: "mehmet@example.com",
  phone: "555-0003",
  company: "StartupX",
  jobTitle: "CEO"
});

// Gruplar oluştur
const workGroup = createGroup("İş Arkadaşları", "Profesyonel iletişim");
const friendsGroup = createGroup("Arkadaşlar", "Kişisel iletişim");

// Gruplara ekle
addToGroup(contact1.id, workGroup.id);
addToGroup(contact2.id, workGroup.id);
addToGroup(contact3.id, workGroup.id);
addToGroup(contact2.id, friendsGroup.id);

// Etiketler ekle
addTag(contact1.id, "Developer");
addTag(contact1.id, "JavaScript");
addTag(contact2.id, "Design");
addTag(contact3.id, "Entrepreneur");

// Notlar ekle
addNote(contact1.id, "Yeni proje için görüşülecek");
addNote(contact2.id, "Portfolio incelenecek");
addNote(contact3.id, "Yatırım fırsatı hakkında konuşuldu");

// Favori işaretleme
toggleFavorite(contact1.id);

// Kişi güncelleme
console.log("\n📝 Güncelleme yapılıyor...\n");
updateContact(contact2.id, {
  jobTitle: "Senior UX Designer",
  address: {
    city: "Ankara"
  }
});

// Tüm kişileri listele
listAllContacts();

// Detaylı profil göster
viewContactProfile(contact1.id);

// Arama yap
console.log("\n🔍 ARAMA SONUÇLARI: 'Developer'");
console.log("=".repeat(70));
const searchResults = searchContacts("Developer");
for (let i = 0; i < searchResults.length; i++) {
  console.log(`${searchResults[i].fullName} - ${searchResults[i].email}`);
}

// İstatistikler
showStatistics();

// Kişi silme
console.log("\n🗑️ Kişi silme işlemi...\n");
deleteContact(contact3.id);

// Son durum
listAllContacts();

console.log("\n💡 İPUCU: Sistemi geliştirebilirsiniz:");
console.log("- Kişi birleştirme");
console.log("- Toplu işlemler");
console.log("- İletişim geçmişi");
console.log("- Doğum günü hatırlatıcı");
console.log("- VCard import/export");
console.log("- Yedekleme ve geri yükleme");
