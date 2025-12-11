/*
========================================
PROJE 3: BASİT HESAP MAKİNESİ
========================================

ÖĞRENİLECEKLER:
✓ Fonksiyon tanımlama
✓ Parametre kullanımı
✓ Return değeri
✓ Matematiksel işlemler

GÖREV:
Toplama, çıkarma, çarpma, bölme fonksiyonları oluştur
*/

// 1. Toplama fonksiyonu
function topla(sayi1, sayi2) {
    return sayi1 + sayi2;
}

// 2. Çıkarma fonksiyonu
function cikar(sayi1, sayi2) {
    return sayi1 - sayi2;
}

// 3. Çarpma fonksiyonu
function carp(sayi1, sayi2) {
    return sayi1 * sayi2;
}

// 4. Bölme fonksiyonu
function bol(sayi1, sayi2) {
    // Sıfıra bölme kontrolü
    if (sayi2 === 0) {
        return "Hata: Sıfıra bölme yapılamaz!";
    }
    return sayi1 / sayi2;
}

// 5. Fonksiyonları kullanalım
console.log("=== HESAP MAKİNESİ ===\n");

let a = 20;
let b = 5;

console.log(`Sayılar: ${a} ve ${b}\n`);

console.log(`${a} + ${b} = ${topla(a, b)}`);
console.log(`${a} - ${b} = ${cikar(a, b)}`);
console.log(`${a} × ${b} = ${carp(a, b)}`);
console.log(`${a} ÷ ${b} = ${bol(a, b)}`);

// 6. Farklı sayılarla denemeler
console.log("\n--- Farklı Hesaplamalar ---");

console.log(`10 + 15 = ${topla(10, 15)}`);
console.log(`100 - 35 = ${cikar(100, 35)}`);
console.log(`7 × 8 = ${carp(7, 8)}`);
console.log(`50 ÷ 2 = ${bol(50, 2)}`);

// 7. Sıfıra bölme testi
console.log("\n--- Hata Kontrolü ---");
console.log(`10 ÷ 0 = ${bol(10, 0)}`);

// 8. İç içe fonksiyon kullanımı
console.log("\n--- Karmaşık İşlem ---");
let sonuc = topla(carp(3, 4), bol(20, 2));
console.log(`(3 × 4) + (20 ÷ 2) = ${sonuc}`);

/*
🧪 DENEY ZAMANI!
Aşağıdaki hesaplamaları yap:
*/

console.log("\n=== DENEMELER ===");
console.log(`5 + 7 = ${topla(5, 7)}`);
console.log(`100 - 45 = ${cikar(100, 45)}`);
console.log(`9 × 9 = ${carp(9, 9)}`);
console.log(`81 ÷ 9 = ${bol(81, 9)}`);

/*
💡 ALIŞTIRMA:
1. Üs alma fonksiyonu yap (üssü, taban)
2. Karekök alma fonksiyonu (Math.sqrt kullan)
3. Mod alma fonksiyonu (kalan)
4. Ortalama hesaplama fonksiyonu

İpucu:
function usAl(taban, us) {
    return Math.pow(taban, us);
}
*/
