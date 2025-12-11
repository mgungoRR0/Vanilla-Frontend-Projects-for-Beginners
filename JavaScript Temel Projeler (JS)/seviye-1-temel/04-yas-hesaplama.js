/*
========================================
PROJE 4: YAŞ HESAPLAMA
========================================

ÖĞRENİLECEKLER:
✓ Date objesi kullanımı
✓ Yıl hesaplama
✓ Koşullu mesajlar
✓ Number işlemleri

GÖREV:
Doğum yılından yaş hesapla ve mesajlar göster
*/

// 1. Bugünün tarihini al
let bugun = new Date();
let suankiYil = bugun.getFullYear();

console.log(`Bugünün tarihi: ${bugun.toLocaleDateString("tr-TR")}`);
console.log(`Şu anki yıl: ${suankiYil}\n`);

// 2. Yaş hesaplama fonksiyonu
function yasHesapla(dogumYili) {
  return suankiYil - dogumYili;
}

// 3. Örnekler
let dogumYili = 2000;
let yas = yasHesapla(dogumYili);

console.log(`Doğum yılınız: ${dogumYili}`);
console.log(`Yaşınız: ${yas}\n`);

// 4. Yaşa göre mesajlar
console.log("=== YAŞ GRUPLARI ===\n");

function yasGrubu(yas) {
  if (yas < 13) {
    return "Çocuk 👶";
  } else if (yas < 20) {
    return "Genç 🧒";
  } else if (yas < 40) {
    return "Yetişkin 👨";
  } else if (yas < 60) {
    return "Orta Yaş 👴";
  } else {
    return "Yaşlı 👵";
  }
}

console.log(`${yas} yaşında: ${yasGrubu(yas)}`);

// 5. Farklı doğum yılları örnekleri
console.log("\n--- Farklı Örnekler ---");

let ornekler = [1990, 2005, 1975, 2010, 1960];

for (let i = 0; i < ornekler.length; i++) {
  let y = yasHesapla(ornekler[i]);
  console.log(`${ornekler[i]} doğumlu → ${y} yaşında → ${yasGrubu(y)}`);
}

// 6. Ehliyet alabilir mi?
console.log("\n=== EHLİYET KONTROLÜ ===");

function ehliyetKontrolu(yas) {
  if (yas >= 18) {
    console.log(`✅ ${yas} yaşındasınız, ehliyet alabilirsiniz!`);
  } else {
    let kalanYil = 18 - yas;
    console.log(
      `❌ ${yas} yaşındasınız, ${kalanYil} yıl sonra ehliyet alabilirsiniz`
    );
  }
}

ehliyetKontrolu(yasHesapla(2000));
ehliyetKontrolu(yasHesapla(2010));
ehliyetKontrolu(yasHesapla(1995));

// 7. Hangi yılda kaç yaşında olacağız?
console.log("\n=== GELECEK HESAPLAMA ===");

function gelecekYasHesapla(dogumYili, gelecekYil) {
  return gelecekYil - dogumYili;
}

let benimDogum = 2000;
console.log(`${benimDogum} doğumluyum:`);
console.log(`2030'da ${gelecekYasHesapla(benimDogum, 2030)} yaşında olacağım`);
console.log(`2040'da ${gelecekYasHesapla(benimDogum, 2040)} yaşında olacağım`);
console.log(`2050'de ${gelecekYasHesapla(benimDogum, 2050)} yaşında olacağım`);

/*
💡 ALIŞTIRMA:
1. Emeklilik yaşını hesapla (65 yaş)
2. 100 yaşına kaç yıl kaldığını hesapla
3. Ay ve gün bilgisiyle daha detaylı yaş hesapla
4. "X yıl Y ay Z gün" formatında göster

İpucu:
let dogumTarihi = new Date(2000, 0, 15); // 15 Ocak 2000
*/
