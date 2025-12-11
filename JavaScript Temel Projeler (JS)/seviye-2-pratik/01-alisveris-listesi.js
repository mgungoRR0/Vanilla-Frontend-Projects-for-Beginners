/*
========================================
PROJE 1: ALIŞVERİŞ LİSTESİ
========================================

ÖĞRENİLECEKLER:
✓ Array (dizi) oluşturma
✓ push, pop, shift, unshift
✓ Array uzunluğu (length)
✓ Döngü ile listeleme

GÖREV:
Alışveriş listesi oluştur ve yönet
*/

console.log("=== ALIŞVERİŞ LİSTESİ ===\n");

// 1. Boş liste oluştur
let alisverisListesi = [];

console.log(`Başlangıç: Liste boş → ${alisverisListesi}`);
console.log(`Eleman sayısı: ${alisverisListesi.length}\n`);

// 2. Listeye ürün ekle (push - sona ekler)
console.log("--- Ürün Ekleme ---");

alisverisListesi.push("Ekmek");
console.log(`"Ekmek" eklendi → ${alisverisListesi}`);

alisverisListesi.push("Süt");
console.log(`"Süt" eklendi → ${alisverisListesi}`);

alisverisListesi.push("Yumurta");
console.log(`"Yumurta" eklendi → ${alisverisListesi}`);

console.log(`\nToplam ürün: ${alisverisListesi.length}\n`);

// 3. Listenin başına ürün ekle (unshift)
console.log("--- Başa Ekleme ---");
alisverisListesi.unshift("Su");
console.log(`"Su" başa eklendi → ${alisverisListesi}\n`);

// 4. Listeden son ürünü çıkar (pop)
console.log("--- Son Ürünü Çıkar ---");
let sonUrun = alisverisListesi.pop();
console.log(`"${sonUrun}" çıkarıldı → ${alisverisListesi}\n`);

// 5. Listeden ilk ürünü çıkar (shift)
console.log("--- İlk Ürünü Çıkar ---");
let ilkUrun = alisverisListesi.shift();
console.log(`"${ilkUrun}" çıkarıldı → ${alisverisListesi}\n`);

// 6. Listeyi döngü ile göster
console.log("=== LİSTEYİ GÖSTER ===\n");

for (let i = 0; i < alisverisListesi.length; i++) {
    console.log(`${i + 1}. ${alisverisListesi[i]}`);
}

// 7. Yeni bir liste oluşturalım
console.log("\n--- Yeni Liste ---");

let meyveler = ["Elma", "Armut", "Muz", "Çilek", "Kiraz"];

console.log("Meyve listesi:");
for (let i = 0; i < meyveler.length; i++) {
    console.log(`  ✓ ${meyveler[i]}`);
}

// 8. Belirli bir elemana erişme
console.log("\n--- Elemanlara Erişim ---");
console.log(`İlk meyve: ${meyveler[0]}`);
console.log(`İkinci meyve: ${meyveler[1]}`);
console.log(`Son meyve: ${meyveler[meyveler.length - 1]}`);

// 9. Eleman değiştirme
console.log("\n--- Eleman Değiştirme ---");
console.log(`Eski 2. eleman: ${meyveler[1]}`);
meyveler[1] = "Portakal";
console.log(`Yeni 2. eleman: ${meyveler[1]}`);
console.log(`Yeni liste: ${meyveler}`);

// 10. Pratik fonksiyonlar
console.log("\n=== FONKSİYONLAR ===\n");

// Liste gösterme fonksiyonu
function listeyiGoster(liste, baslik) {
    console.log(`--- ${baslik} ---`);
    if (liste.length === 0) {
        console.log("Liste boş!");
    } else {
        for (let i = 0; i < liste.length; i++) {
            console.log(`${i + 1}. ${liste[i]}`);
        }
    }
    console.log(`Toplam: ${liste.length} ürün\n`);
}

// Kullanım
let sebzeler = ["Domates", "Salatalık", "Biber"];
listeyiGoster(sebzeler, "Sebze Listesi");

// Ürün ekleme fonksiyonu
function urunEkle(liste, urun) {
    liste.push(urun);
    console.log(`✅ "${urun}" listeye eklendi!`);
}

urunEkle(sebzeler, "Patlıcan");
urunEkle(sebzeler, "Soğan");
listeyiGoster(sebzeler, "Güncel Sebze Listesi");

// Ürün arama fonksiyonu
function urunAra(liste, urun) {
    for (let i = 0; i < liste.length; i++) {
        if (liste[i] === urun) {
            console.log(`✅ "${urun}" listede var! (${i + 1}. sırada)`);
            return true;
        }
    }
    console.log(`❌ "${urun}" listede yok!`);
    return false;
}

console.log("--- Ürün Arama ---");
urunAra(sebzeler, "Domates");
urunAra(sebzeler, "Elma");

/*
🧪 DENEY ZAMANI!
Kendi listeni oluştur!
*/

console.log("\n=== DENEMELER ===\n");

let benimliste = [];
benimliste.push("Telefon");
benimliste.push("Laptop");
benimliste.push("Mouse");
listeyiGoster(benimliste, "Alışveriş Sepetim");

/*
💡 ALIŞTIRMA:
1. Liste temizleme fonksiyonu yap (tüm elemanları sil)
2. Listenin son 3 elemanını gösteren fonksiyon
3. Belirli bir elemanı silen fonksiyon
4. İki listeyi birleştiren fonksiyon

İpucu:
function listeyiTemizle(liste) {
    liste.length = 0;
}
*/
