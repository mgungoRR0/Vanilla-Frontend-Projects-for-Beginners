/*
========================================
PROJE 2: NOT ORTALAMASI
========================================

ÖĞRENİLECEKLER:
✓ Sayı dizileri
✓ For döngüsü
✓ Toplam ve ortalama hesaplama
✓ Math.max ve Math.min

GÖREV:
Notları topla, ortalama hesapla, en yüksek ve en düşük notu bul
*/

console.log("=== NOT ORTALAMASI HESAPLAMA ===\n");

// 1. Notlar dizisi
let notlar = [85, 72, 90, 68, 95, 78, 88];

console.log(`Notlar: ${notlar}`);
console.log(`Not sayısı: ${notlar.length}\n`);

// 2. Notları tek tek yazdır
console.log("--- Notlar ---");
for (let i = 0; i < notlar.length; i++) {
    console.log(`${i + 1}. Sınav: ${notlar[i]}`);
}

// 3. Toplam hesaplama
console.log("\n--- Toplam Hesaplama ---");
let toplam = 0;

for (let i = 0; i < notlar.length; i++) {
    toplam = toplam + notlar[i];
    console.log(`Adım ${i + 1}: ${toplam}`);
}

console.log(`\nToplam: ${toplam}`);

// 4. Ortalama hesaplama
let ortalama = toplam / notlar.length;
console.log(`Ortalama: ${ortalama.toFixed(2)}`); // 2 ondalık basamak

// 5. En yüksek ve en düşük not
console.log("\n--- En Yüksek ve En Düşük ---");

let enYuksek = notlar[0]; // İlk elemanla başla
let enDusuk = notlar[0];

for (let i = 1; i < notlar.length; i++) {
    if (notlar[i] > enYuksek) {
        enYuksek = notlar[i];
    }
    if (notlar[i] < enDusuk) {
        enDusuk = notlar[i];
    }
}

console.log(`En yüksek not: ${enYuksek}`);
console.log(`En düşük not: ${enDusuk}`);
console.log(`Fark: ${enYuksek - enDusuk}`);

// 6. Harf notu belirleme
console.log("\n--- Harf Notu ---");

function harfNotu(not) {
    if (not >= 90) return "AA";
    if (not >= 80) return "BA";
    if (not >= 70) return "BB";
    if (not >= 60) return "CB";
    if (not >= 50) return "CC";
    return "FF";
}

console.log(`Ortalama ${ortalama.toFixed(2)} → Harf notu: ${harfNotu(ortalama)}`);

// 7. Her notun harf karşılığı
console.log("\n--- Tüm Notların Harf Karşılıkları ---");
for (let i = 0; i < notlar.length; i++) {
    console.log(`${notlar[i]} → ${harfNotu(notlar[i])}`);
}

// 8. Geçme/Kalma durumu
console.log("\n--- Geçme Durumu ---");

function geçtiMi(not) {
    return not >= 50;
}

let geçenSayisi = 0;
let kalanSayisi = 0;

for (let i = 0; i < notlar.length; i++) {
    if (geçtiMi(notlar[i])) {
        geçenSayisi++;
        console.log(`${notlar[i]} → Geçti ✅`);
    } else {
        kalanSayisi++;
        console.log(`${notlar[i]} → Kaldı ❌`);
    }
}

console.log(`\nGeçen: ${geçenSayisi}, Kalan: ${kalanSayisi}`);

// 9. Fonksiyon ile ortalama hesaplama
console.log("\n=== FONKSİYONLAR ===\n");

function ortalamaHesapla(notDizisi) {
    let toplam = 0;
    for (let i = 0; i < notDizisi.length; i++) {
        toplam += notDizisi[i];
    }
    return toplam / notDizisi.length;
}

// Farklı öğrenciler
let ahmetNotlari = [75, 80, 85, 78, 82];
let ayseNotlari = [90, 95, 88, 92, 94];
let mehmetNotlari = [45, 50, 48, 52, 47];

console.log(`Ahmet'in ortalaması: ${ortalamaHesapla(ahmetNotlari).toFixed(2)}`);
console.log(`Ayşe'nin ortalaması: ${ortalamaHesapla(ayseNotlari).toFixed(2)}`);
console.log(`Mehmet'in ortalaması: ${ortalamaHesapla(mehmetNotlari).toFixed(2)}`);

// 10. Karşılaştırma
console.log("\n--- Öğrenci Karşılaştırma ---");

let ahmetOrt = ortalamaHesapla(ahmetNotlari);
let ayseOrt = ortalamaHesapla(ayseNotlari);

if (ahmetOrt > ayseOrt) {
    console.log(`Ahmet daha başarılı! (${ahmetOrt.toFixed(2)} > ${ayseOrt.toFixed(2)})`);
} else if (ayseOrt > ahmetOrt) {
    console.log(`Ayşe daha başarılı! (${ayseOrt.toFixed(2)} > ${ahmetOrt.toFixed(2)})`);
} else {
    console.log("İkisi de eşit başarılı!");
}

// 11. Not istatistikleri fonksiyonu
console.log("\n=== DETAYLI İSTATİSTİKLER ===\n");

function notIstatistikleri(notlar, isim) {
    let toplam = 0;
    let enYuksek = notlar[0];
    let enDusuk = notlar[0];
    
    for (let i = 0; i < notlar.length; i++) {
        toplam += notlar[i];
        if (notlar[i] > enYuksek) enYuksek = notlar[i];
        if (notlar[i] < enDusuk) enDusuk = notlar[i];
    }
    
    let ortalama = toplam / notlar.length;
    
    console.log(`${isim}'in İstatistikleri:`);
    console.log(`  Notlar: ${notlar}`);
    console.log(`  Ortalama: ${ortalama.toFixed(2)}`);
    console.log(`  En Yüksek: ${enYuksek}`);
    console.log(`  En Düşük: ${enDusuk}`);
    console.log(`  Harf Notu: ${harfNotu(ortalama)}`);
    console.log(`  Durum: ${ortalama >= 50 ? "Geçti ✅" : "Kaldı ❌"}\n`);
}

notIstatistikleri(ahmetNotlari, "Ahmet");
notIstatistikleri(ayseNotlari, "Ayşe");
notIstatistikleri(mehmetNotlari, "Mehmet");

/*
🧪 DENEY ZAMANI!
Kendi notlarını gir!
*/

/*
💡 ALIŞTIRMA:
1. 80'in üzerindeki not sayısını bulan fonksiyon
2. Tüm notları 10 puan artıran fonksiyon
3. 50'nin altındaki notları bulan fonksiyon
4. Standart sapma hesaplayan fonksiyon (zor!)

İpucu:
function yuksekNotSayisi(notlar) {
    let sayac = 0;
    for (let i = 0; i < notlar.length; i++) {
        if (notlar[i] > 80) sayac++;
    }
    return sayac;
}
*/
