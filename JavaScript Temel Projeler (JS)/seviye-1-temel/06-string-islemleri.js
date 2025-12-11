/*
========================================
PROJE 6: STRING İŞLEMLERİ
========================================

ÖĞRENİLECEKLER:
✓ String metodları
✓ length özelliği
✓ toUpperCase, toLowerCase
✓ includes, indexOf
✓ slice, substring

GÖREV:
String'lerle temel işlemler yap
*/

console.log("=== STRING İŞLEMLERİ ===\n");

// 1. String oluşturma ve uzunluk
let isim = "Ahmet";
let soyisim = "Yılmaz";
let tamIsim = isim + " " + soyisim;

console.log(`İsim: ${isim}`);
console.log(`Uzunluğu: ${isim.length} karakter`);
console.log(`Tam isim: ${tamIsim}`);
console.log(`Tam isim uzunluğu: ${tamIsim.length} karakter\n`);

// 2. Büyük/Küçük harf dönüşümü
console.log("--- Büyük/Küçük Harf ---");
let metin = "JavaScript Öğreniyorum";

console.log(`Orijinal: ${metin}`);
console.log(`Büyük harf: ${metin.toUpperCase()}`);
console.log(`Küçük harf: ${metin.toLowerCase()}\n`);

// 3. Belirli bir harfi arama
console.log("--- Arama İşlemleri ---");
let cumle = "Merhaba dünya, güzel dünya!";

console.log(`Cümle: "${cumle}"`);
console.log(`"dünya" kelimesi var mı? ${cumle.includes("dünya")}`);
console.log(`"dünya" ilk nerede? ${cumle.indexOf("dünya")}. karakter`);
console.log(`"güzel" var mı? ${cumle.includes("güzel")}`);
console.log(`"kötü" var mı? ${cumle.includes("kötü")}\n`);

// 4. String'i bölme (slice)
console.log("--- String Bölme ---");
let alfabe = "ABCDEFGHIJ";

console.log(`Tam string: ${alfabe}`);
console.log(`İlk 3 harf: ${alfabe.slice(0, 3)}`);      // ABC
console.log(`4-7 arası: ${alfabe.slice(3, 7)}`);       // DEFG
console.log(`Son 3 harf: ${alfabe.slice(-3)}\n`);      // HIJ

// 5. String birleştirme
console.log("--- Birleştirme ---");
let ad = "Ali";
let yas = 25;
let sehir = "İstanbul";

// Yöntem 1: + operatörü
let mesaj1 = "Benim adım " + ad + ", " + yas + " yaşındayım ve " + sehir + "'da yaşıyorum.";
console.log(mesaj1);

// Yöntem 2: Template literals (daha kolay!)
let mesaj2 = `Benim adım ${ad}, ${yas} yaşındayım ve ${sehir}'da yaşıyorum.`;
console.log(mesaj2 + "\n");

// 6. Boşlukları temizleme
console.log("--- Boşluk Temizleme ---");
let bosluklu = "   JavaScript   ";

console.log(`Orijinal: "${bosluklu}"`);
console.log(`Temizlenmiş: "${bosluklu.trim()}"`);
console.log(`Uzunluk farkı: ${bosluklu.length} → ${bosluklu.trim().length}\n`);

// 7. String'i parçalara ayırma
console.log("--- Parçalara Ayırma ---");
let meyveler = "elma,armut,muz,çilek";

console.log(`Liste: ${meyveler}`);
let meyveArray = meyveler.split(",");
console.log(`Array: ${meyveArray}`);
console.log(`İlk meyve: ${meyveArray[0]}`);
console.log(`İkinci meyve: ${meyveArray[1]}\n`);

// 8. Karakter değiştirme
console.log("--- Değiştirme ---");
let eskiCumle = "JavaScript zordur";
let yeniCumle = eskiCumle.replace("zordur", "eğlencelidir");

console.log(`Eski: ${eskiCumle}`);
console.log(`Yeni: ${yeniCumle}\n`);

// 9. Pratik örnekler
console.log("=== PRATİK ÖRNEKLER ===\n");

// Email kontrolü
function emailKontrolu(email) {
    if (email.includes("@") && email.includes(".")) {
        console.log(`✅ "${email}" geçerli görünüyor`);
    } else {
        console.log(`❌ "${email}" geçersiz email!`);
    }
}

emailKontrolu("ahmet@gmail.com");
emailKontrolu("ayse.gmail.com");

// Şifre uzunluğu kontrolü
console.log("\n--- Şifre Kontrolü ---");

function sifreKontrolu(sifre) {
    if (sifre.length < 6) {
        console.log(`❌ Şifre çok kısa! En az 6 karakter olmalı`);
    } else if (sifre.length > 20) {
        console.log(`❌ Şifre çok uzun! En fazla 20 karakter olmalı`);
    } else {
        console.log(`✅ Şifre uygun uzunlukta (${sifre.length} karakter)`);
    }
}

sifreKontrolu("123");
sifreKontrolu("sifre123");
sifreKontrolu("buçoksupergüvenlibirsifre12345");

// İsim formatlama
console.log("\n--- İsim Formatlama ---");

function isimFormatla(isim) {
    // İlk harf büyük, diğerleri küçük
    let temiz = isim.trim().toLowerCase();
    let formatli = temiz.charAt(0).toUpperCase() + temiz.slice(1);
    return formatli;
}

console.log(`"  ahMET  " → "${isimFormatla("  ahMET  ")}"`);
console.log(`"AYŞE" → "${isimFormatla("AYŞE")}"`);
console.log(`"mEhMeT" → "${isimFormatla("mEhMeT")}"`);

/*
🧪 DENEY ZAMANI!
Farklı metinlerle dene!
*/

/*
💡 ALIŞTIRMA:
1. Bir cümledeki kelime sayısını bul (split ve length kullan)
2. Bir metindeki tüm "a" harflerini "e" ile değiştir
3. Kullanıcı adının geçerli olup olmadığını kontrol et (3-15 karakter arası)
4. Bir URL'nin "http://" veya "https://" ile başlayıp başlamadığını kontrol et

İpucu:
let kelimeSayisi = cumle.split(" ").length;
let baslamaKontrol = url.startsWith("http");
*/
