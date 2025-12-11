/*
========================================
PROJE 3: KELİME SAYACI
========================================

ÖĞRENİLECEKLER:
✓ String metodları
✓ split() ile array'e çevirme
✓ Döngü ile sayma
✓ Object ile veri saklama

GÖREV:
Bir metindeki kelimeleri say ve analiz et
*/

console.log("=== KELİME SAYACI ===\n");

// 1. Metin örneği
let metin = "JavaScript öğrenmek çok eğlenceli JavaScript her yerde kullanılıyor";

console.log(`Metin: "${metin}"\n`);

// 2. Kelimelere ayır
let kelimeler = metin.split(" ");

console.log("--- Kelimeler ---");
console.log(kelimeler);
console.log(`Toplam kelime sayısı: ${kelimeler.length}\n`);

// 3. Her kelimeyi numaralandır
console.log("--- Numaralandırma ---");
for (let i = 0; i < kelimeler.length; i++) {
    console.log(`${i + 1}. ${kelimeler[i]}`);
}

// 4. Toplam karakter sayısı
console.log("\n--- Karakter Sayısı ---");
console.log(`Boşluklu: ${metin.length} karakter`);

let bosluklarHaric = metin.replace(/ /g, "");
console.log(`Boşluksuz: ${bosluklarHaric.length} karakter`);

// 5. En uzun ve en kısa kelime
console.log("\n--- En Uzun ve Kısa Kelime ---");

let enUzun = kelimeler[0];
let enKisa = kelimeler[0];

for (let i = 1; i < kelimeler.length; i++) {
    if (kelimeler[i].length > enUzun.length) {
        enUzun = kelimeler[i];
    }
    if (kelimeler[i].length < enKisa.length) {
        enKisa = kelimeler[i];
    }
}

console.log(`En uzun kelime: "${enUzun}" (${enUzun.length} harf)`);
console.log(`En kısa kelime: "${enKisa}" (${enKisa.length} harf)`);

// 6. Belirli bir kelimenin kaç kez geçtiği
console.log("\n--- Kelime Frekansı ---");

function kelimeSay(metin, arananKelime) {
    let kelimeler = metin.toLowerCase().split(" ");
    let sayac = 0;
    
    for (let i = 0; i < kelimeler.length; i++) {
        if (kelimeler[i] === arananKelime.toLowerCase()) {
            sayac++;
        }
    }
    
    return sayac;
}

console.log(`"JavaScript" kelimesi ${kelimeSay(metin, "JavaScript")} kez geçiyor`);
console.log(`"öğrenmek" kelimesi ${kelimeSay(metin, "öğrenmek")} kez geçiyor`);
console.log(`"python" kelimesi ${kelimeSay(metin, "python")} kez geçiyor`);

// 7. Ortalama kelime uzunluğu
console.log("\n--- Ortalama Kelime Uzunluğu ---");

function ortalamaKelimeUzunlugu(metin) {
    let kelimeler = metin.split(" ");
    let toplamUzunluk = 0;
    
    for (let i = 0; i < kelimeler.length; i++) {
        toplamUzunluk += kelimeler[i].length;
    }
    
    return toplamUzunluk / kelimeler.length;
}

let ortUzunluk = ortalamaKelimeUzunlugu(metin);
console.log(`Ortalama kelime uzunluğu: ${ortUzunluk.toFixed(2)} harf`);

// 8. Sesli harf sayısı
console.log("\n--- Sesli Harf Analizi ---");

function sesliHarfSay(metin) {
    let sesliHarfler = "aeıioöuüAEIİOÖUÜ";
    let sayac = 0;
    
    for (let i = 0; i < metin.length; i++) {
        if (sesliHarfler.includes(metin[i])) {
            sayac++;
        }
    }
    
    return sayac;
}

let sesliSayisi = sesliHarfSay(metin);
console.log(`Toplam sesli harf: ${sesliSayisi}`);
console.log(`Toplam harf: ${bosluklarHaric.length}`);
console.log(`Sessiz harf: ${bosluklarHaric.length - sesliSayisi}`);

// 9. Büyük harfle başlayan kelimeler
console.log("\n--- Büyük Harfle Başlayanlar ---");

function buyukHarfleBaslayanlar(metin) {
    let kelimeler = metin.split(" ");
    let bulunanlar = [];
    
    for (let i = 0; i < kelimeler.length; i++) {
        let ilkHarf = kelimeler[i][0];
        if (ilkHarf === ilkHarf.toUpperCase() && ilkHarf !== ilkHarf.toLowerCase()) {
            bulunanlar.push(kelimeler[i]);
        }
    }
    
    return bulunanlar;
}

let buyukKelimeler = buyukHarfleBaslayanlar(metin);
console.log(`Büyük harfle başlayan kelimeler: ${buyukKelimeler}`);
console.log(`Sayısı: ${buyukKelimeler.length}`);

// 10. Pratik örnekler
console.log("\n=== PRATİK ÖRNEKLER ===\n");

// Örnek 1: Cümle analizi
let cumle = "Bugün hava çok güzel JavaScript öğreniyorum";

console.log(`Cümle: "${cumle}"`);
console.log(`Kelime sayısı: ${cumle.split(" ").length}`);
console.log(`Karakter sayısı: ${cumle.length}`);
console.log(`Sesli harf: ${sesliHarfSay(cumle)}`);
console.log(`Ortalama kelime uzunluğu: ${ortalamaKelimeUzunlugu(cumle).toFixed(2)}\n`);

// Örnek 2: Tekrarlayan kelimeler
console.log("--- Tekrarlayan Kelimeler ---");

let metin2 = "elma armut elma muz elma kiraz";
let kelimeler2 = metin2.split(" ");

console.log(`Metin: "${metin2}"`);

// Her kelimeyi say
let sayimlar = {};

for (let i = 0; i < kelimeler2.length; i++) {
    let kelime = kelimeler2[i];
    
    if (sayimlar[kelime]) {
        sayimlar[kelime]++;
    } else {
        sayimlar[kelime] = 1;
    }
}

console.log("\nKelime frekansları:");
for (let kelime in sayimlar) {
    console.log(`  "${kelime}": ${sayimlar[kelime]} kez`);
}

// 11. Metin özetleme
console.log("\n--- Metin Özeti ---");

function metinOzeti(metin) {
    let kelimeler = metin.split(" ");
    let karakterler = metin.replace(/ /g, "");
    
    console.log("Metin Özeti:");
    console.log(`  📝 Toplam kelime: ${kelimeler.length}`);
    console.log(`  🔤 Toplam karakter: ${karakterler.length}`);
    console.log(`  📏 Ortalama kelime uzunluğu: ${ortalamaKelimeUzunlugu(metin).toFixed(2)}`);
    console.log(`  🔊 Sesli harf: ${sesliHarfSay(metin)}`);
    console.log(`  🔇 Sessiz harf: ${karakterler.length - sesliHarfSay(metin)}`);
}

let uzunMetin = "JavaScript programlama dilini öğrenmek gerçekten harika bir deneyim";
console.log(`\nMetin: "${uzunMetin}"`);
metinOzeti(uzunMetin);

/*
🧪 DENEY ZAMANI!
Kendi metinlerini dene!
*/

/*
💡 ALIŞTIRMA:
1. En çok tekrarlanan kelimeyi bulan fonksiyon
2. Palindrome (tersten okunuşu aynı) kontrol eden fonksiyon
3. Belirli uzunluktaki kelimeleri filtreleyen fonksiyon
4. Cümle sayısını bulan fonksiyon (nokta, ünlem, soru işareti)

İpucu:
function uzunKelimeler(metin, minUzunluk) {
    let kelimeler = metin.split(" ");
    let sonuc = [];
    for (let i = 0; i < kelimeler.length; i++) {
        if (kelimeler[i].length >= minUzunluk) {
            sonuc.push(kelimeler[i]);
        }
    }
    return sonuc;
}
*/
