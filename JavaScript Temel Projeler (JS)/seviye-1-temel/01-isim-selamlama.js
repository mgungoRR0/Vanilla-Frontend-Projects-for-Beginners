/*
========================================
PROJE 1: İSİM SELAMLAMA
========================================

ÖĞRENİLECEKLER:
✓ Değişken tanımlama (let, const)
✓ String birleştirme
✓ Console'a yazdırma

GÖREV:
İsim ve soyisim bilgisini alıp selam mesajı oluştur
*/

// 1. Değişken tanımlama
let isim = 'Ahmet';
let soyisim = 'Yılmaz';

// 2. String birleştirme (+ operatörü ile)
let selamMesaji = 'Merhaba ' + isim + ' ' + soyisim + '!';

// 3. Ekrana yazdırma
console.log(selamMesaji);

// 4. Template Literals kullanımı (daha modern yöntem)
let selamMesaji2 = `Merhaba ${isim} ${soyisim}! Hoş geldin!`;
console.log(selamMesaji2);

// 5. Farklı mesajlar deneyelim
let gunAydinMesaji = `Günaydın ${isim}! Bugün harika bir gün!`;
console.log(gunAydinMesaji);

/*
🧪 DENEY ZAMANI!
Aşağıdaki değişkenleri değiştirerek farklı isimler dene:
*/

let arkadasIsim = 'Ayşe';
let mesaj = `Selam ${arkadasIsim}, nasılsın?`;
console.log(mesaj);

/*
💡 ALIŞTIRIM:
1. Kendi isim ve soyismini yaz
2. Bir hoşçakal mesajı oluştur
3. Yaş bilgisini de ekle (örnek: "Merhaba Ahmet, 25 yaşındasın!")
*/
