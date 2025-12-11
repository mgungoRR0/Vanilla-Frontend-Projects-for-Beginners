/*
========================================
PROJE 5: KARŞILAŞTIRMA İŞLEMLERİ
========================================

ÖĞRENİLECEKLER:
✓ Karşılaştırma operatörleri (>, <, >=, <=, ==, ===, !=, !==)
✓ Mantıksal operatörler (&&, ||, !)
✓ Boolean sonuçlar
✓ Koşullu ifadeler

GÖREV:
Sayıları karşılaştır ve sonuçları göster
*/

console.log("=== KARŞILAŞTIRMA OPERATÖRLERİ ===\n");

let sayi1 = 10;
let sayi2 = 20;

console.log(`Sayı 1: ${sayi1}`);
console.log(`Sayı 2: ${sayi2}\n`);

// 1. Büyüklük karşılaştırmaları
console.log("--- Büyüklük Karşılaştırmaları ---");
console.log(`${sayi1} > ${sayi2} = ${sayi1 > sayi2}`);     // false
console.log(`${sayi1} < ${sayi2} = ${sayi1 < sayi2}`);     // true
console.log(`${sayi1} >= ${sayi2} = ${sayi1 >= sayi2}`);   // false
console.log(`${sayi1} <= ${sayi2} = ${sayi1 <= sayi2}`);   // true

// 2. Eşitlik karşılaştırmaları
console.log("\n--- Eşitlik Karşılaştırmaları ---");
let a = 5;
let b = 5;
let c = "5"; // String!

console.log(`${a} == ${b} = ${a == b}`);       // true (değer eşit)
console.log(`${a} === ${b} = ${a === b}`);     // true (değer ve tip eşit)
console.log(`${a} == "${c}" = ${a == c}`);     // true (sadece değer eşit)
console.log(`${a} === "${c}" = ${a === c}`);   // false (tip farklı!)

// 3. Eşit değil karşılaştırmaları
console.log("\n--- Eşit Değil Karşılaştırmaları ---");
console.log(`${sayi1} != ${sayi2} = ${sayi1 != sayi2}`);   // true
console.log(`${a} !== "${c}" = ${a !== c}`);                // true (tip farklı)

// 4. Mantıksal operatörler (VE, VEYA, DEĞİL)
console.log("\n=== MANTIKSAL OPERATÖRLER ===\n");

let yas = 25;
let ehliyet = true;

console.log("--- VE (&&) Operatörü ---");
console.log(`Yaş: ${yas}, Ehliyet: ${ehliyet}`);
console.log(`Araba kullanabilir mi? ${yas >= 18 && ehliyet}`); // true

let genç = 16;
let gencEhliyet = false;
console.log(`\nYaş: ${genç}, Ehliyet: ${gencEhliyet}`);
console.log(`Araba kullanabilir mi? ${genç >= 18 && gencEhliyet}`); // false

console.log("\n--- VEYA (||) Operatörü ---");
let vizeSinavi = 40;
let finalSinavi = 80;

console.log(`Vize: ${vizeSinavi}, Final: ${finalSinavi}`);
console.log(`Geçti mi? ${vizeSinavi >= 50 || finalSinavi >= 50}`); // true (final yeterli)

console.log("\n--- DEĞİL (!) Operatörü ---");
let yagmurYagiyor = false;
console.log(`Yağmur yağıyor: ${yagmurYagiyor}`);
console.log(`Dışarı çıkabilir miyim? ${!yagmurYagiyor}`); // true

// 5. Pratik örnekler
console.log("\n=== PRATİK ÖRNEKLER ===\n");

// Örnek 1: Sinema bileti
function sinemayaGidebilirMi(yas, para) {
    let yasUygun = yas >= 13;
    let paraYeterli = para >= 50;
    
    if (yasUygun && paraYeterli) {
        console.log("✅ Sinemaya gidebilirsin!");
    } else if (!yasUygun) {
        console.log("❌ Yaşın yetmiyor!");
    } else if (!paraYeterli) {
        console.log("❌ Paran yetmiyor!");
    }
}

console.log("Sinema Kontrolü:");
sinemayaGidebilirMi(15, 60);
sinemayaGidebilirMi(10, 60);
sinemayaGidebilirMi(15, 30);

// Örnek 2: Not durumu
console.log("\n--- Not Durumu ---");

function notKontrolu(not) {
    if (not >= 90) {
        console.log(`${not} puan → Mükemmel! 🌟`);
    } else if (not >= 70) {
        console.log(`${not} puan → İyi! 👍`);
    } else if (not >= 50) {
        console.log(`${not} puan → Geçer 😊`);
    } else {
        console.log(`${not} puan → Kaldı ❌`);
    }
}

notKontrolu(95);
notKontrolu(75);
notKontrolu(55);
notKontrolu(40);

/*
🧪 DENEY ZAMANI!
Farklı değerler dene!
*/

/*
💡 ALIŞTIRMA:
1. Bir sayının 10 ile 20 arasında olup olmadığını kontrol et
2. Bir string'in boş olup olmadığını kontrol et
3. Bir sayının hem çift hem de 10'dan büyük olduğunu kontrol et
4. Bir kullanıcının admin VEYA moderator olup olmadığını kontrol et

İpucu:
let sayi = 15;
let aralik = sayi >= 10 && sayi <= 20;
*/
