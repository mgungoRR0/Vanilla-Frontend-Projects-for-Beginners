/*
========================================
PROJE 2: ÇİFT Mİ TEK Mİ?
========================================

ÖĞRENİLECEKLER:
✓ Boolean (true/false)
✓ if/else koşulları
✓ % (mod) operatörü
✓ Karşılaştırma operatörleri

GÖREV:
Bir sayının çift mi tek mi olduğunu kontrol et
*/

// 1. Kontrol edilecek sayı
let sayi = 7;

console.log(`Kontrol edilen sayı: ${sayi}`);

// 2. Çift mi tek mi kontrol (% operatörü kullanarak)
// Bir sayı 2'ye bölünürse ve kalan 0 ise çifttir
if (sayi % 2 === 0) {
    console.log(`${sayi} bir ÇİFT sayıdır! ✅`);
} else {
    console.log(`${sayi} bir TEK sayıdır! ✅`);
}

// 3. Farklı sayılarla deneyelim
console.log("\n--- Farklı Örnekler ---");

let sayi1 = 10;
let sayi2 = 15;
let sayi3 = 0;

// Sayi 1 kontrolü
if (sayi1 % 2 === 0) {
    console.log(`${sayi1} çifttir`);
} else {
    console.log(`${sayi1} tektir`);
}

// Sayi 2 kontrolü
if (sayi2 % 2 === 0) {
    console.log(`${sayi2} çifttir`);
} else {
    console.log(`${sayi2} tektir`);
}

// Sayi 3 kontrolü (0 çift sayıdır!)
if (sayi3 % 2 === 0) {
    console.log(`${sayi3} çifttir`);
} else {
    console.log(`${sayi3} tektir`);
}

// 4. Bonus: Pozitif/Negatif kontrolü
console.log("\n--- Pozitif/Negatif Kontrol ---");

let kontrol = -5;

if (kontrol > 0) {
    console.log(`${kontrol} pozitif bir sayıdır`);
} else if (kontrol < 0) {
    console.log(`${kontrol} negatif bir sayıdır`);
} else {
    console.log(`${kontrol} sıfırdır`);
}

/*
🧪 DENEY ZAMANI!
Farklı sayılar dene:
- Pozitif sayılar: 42, 99, 1000
- Negatif sayılar: -8, -13
- Sıfır: 0
*/

/*
💡 ALIŞTIRIM:
1. Bir sayının 3'e tam bölünüp bölünmediğini kontrol et
2. Bir sayının 5'e tam bölünüp bölünmediğini kontrol et
3. Hem 2'ye hem 3'e bölünebilen sayıları kontrol et
*/
