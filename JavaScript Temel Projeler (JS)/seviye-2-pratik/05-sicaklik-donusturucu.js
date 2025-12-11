/*
========================================
PROJE 5: SICAKLIK DÖNÜŞTÜRÜCÜsü
========================================

ÖĞRENİLECEKLER:
✓ Matematiksel formüller
✓ Fonksiyonlar arası çağrı
✓ Farklı birim dönüşümleri
✓ toFixed() ile ondalık format

GÖREV:
Celsius, Fahrenheit ve Kelvin arasında dönüşüm yap
*/

console.log("=== SICAKLIK DÖNÜŞTÜRÜCÜsü ===\n");

// 1. Celsius'tan Fahrenheit'a
function celsiusToFahrenheit(celsius) {
    return (celsius * 9/5) + 32;
}

// 2. Celsius'tan Kelvin'e
function celsiusToKelvin(celsius) {
    return celsius + 273.15;
}

// 3. Fahrenheit'tan Celsius'a
function fahrenheitToCelsius(fahrenheit) {
    return (fahrenheit - 32) * 5/9;
}

// 4. Fahrenheit'tan Kelvin'e
function fahrenheitToKelvin(fahrenheit) {
    let celsius = fahrenheitToCelsius(fahrenheit);
    return celsiusToKelvin(celsius);
}

// 5. Kelvin'den Celsius'a
function kelvinToCelsius(kelvin) {
    return kelvin - 273.15;
}

// 6. Kelvin'den Fahrenheit'a
function kelvinToFahrenheit(kelvin) {
    let celsius = kelvinToCelsius(kelvin);
    return celsiusToFahrenheit(celsius);
}

// 7. Test edelim
console.log("--- Celsius Dönüşümleri ---");
let celsiusTemp = 25;

console.log(`${celsiusTemp}°C =`);
console.log(`  ${celsiusToFahrenheit(celsiusTemp).toFixed(2)}°F`);
console.log(`  ${celsiusToKelvin(celsiusTemp).toFixed(2)}K\n`);

console.log("--- Fahrenheit Dönüşümleri ---");
let fahrenheitTemp = 77;

console.log(`${fahrenheitTemp}°F =`);
console.log(`  ${fahrenheitToCelsius(fahrenheitTemp).toFixed(2)}°C`);
console.log(`  ${fahrenheitToKelvin(fahrenheitTemp).toFixed(2)}K\n`);

console.log("--- Kelvin Dönüşümleri ---");
let kelvinTemp = 300;

console.log(`${kelvinTemp}K =`);
console.log(`  ${kelvinToCelsius(kelvinTemp).toFixed(2)}°C`);
console.log(`  ${kelvinToFahrenheit(kelvinTemp).toFixed(2)}°F\n`);

// 8. Yaygın sıcaklıklar
console.log("=== ÖZEL SICAKLIKLAR ===\n");

let ozelSicakliklar = [
    { isim: "Su'nun donma noktası", celsius: 0 },
    { isim: "Oda sıcaklığı", celsius: 20 },
    { isim: "Vücut ısısı", celsius: 36.5 },
    { isim: "Su'nun kaynama noktası", celsius: 100 },
    { isim: "Mutlak sıfır", celsius: -273.15 }
];

for (let i = 0; i < ozelSicakliklar.length; i++) {
    let sicaklik = ozelSicakliklar[i];
    console.log(`${sicaklik.isim}:`);
    console.log(`  ${sicaklik.celsius}°C`);
    console.log(`  ${celsiusToFahrenheit(sicaklik.celsius).toFixed(2)}°F`);
    console.log(`  ${celsiusToKelvin(sicaklik.celsius).toFixed(2)}K\n`);
}

// 9. Hava durumu yorumu
console.log("=== HAVA DURUMU YORUMU ===\n");

function havaDurumuYorum(celsius) {
    if (celsius < 0) {
        return "🥶 Çok soğuk! Dondurucu!";
    } else if (celsius < 10) {
        return "❄️ Soğuk! Kalın giyinin!";
    } else if (celsius < 20) {
        return "😊 Serin! Hafif soğuk!";
    } else if (celsius < 30) {
        return "☀️ İlık! Güzel hava!";
    } else if (celsius < 40) {
        return "🔥 Sıcak! Serinleyin!";
    } else {
        return "🌡️ Çok sıcak! Aşırı sıcak!";
    }
}

let testSicakliklari = [-5, 5, 15, 25, 35, 45];

for (let i = 0; i < testSicakliklari.length; i++) {
    let temp = testSicakliklari[i];
    console.log(`${temp}°C → ${havaDurumuYorum(temp)}`);
}

// 10. Kapsamlı dönüştürücü fonksiyon
console.log("\n=== KAPSAMLI DÖNÜŞTÜRÜCÜsü ===\n");

function sicaklikDonustur(deger, birimden, birime) {
    // Önce her şeyi Celsius'a çevir
    let celsius;
    
    if (birimden === "C") {
        celsius = deger;
    } else if (birimden === "F") {
        celsius = fahrenheitToCelsius(deger);
    } else if (birimden === "K") {
        celsius = kelvinToCelsius(deger);
    } else {
        return "Hata: Geçersiz birim!";
    }
    
    // Sonra istenen birime çevir
    if (birime === "C") {
        return celsius;
    } else if (birime === "F") {
        return celsiusToFahrenheit(celsius);
    } else if (birime === "K") {
        return celsiusToKelvin(celsius);
    } else {
        return "Hata: Geçersiz birim!";
    }
}

// Test
console.log(`100°F = ${sicaklikDonustur(100, "F", "C").toFixed(2)}°C`);
console.log(`0°C = ${sicaklikDonustur(0, "C", "K").toFixed(2)}K`);
console.log(`300K = ${sicaklikDonustur(300, "K", "F").toFixed(2)}°F`);

// 11. Sıcaklık tablosu
console.log("\n=== SICAKLIK TABLOSU ===\n");

function sicaklikTablosu(baslangic, bitis, adim) {
    console.log("°C\t\t°F\t\tK");
    console.log("─".repeat(40));
    
    for (let c = baslangic; c <= bitis; c += adim) {
        let f = celsiusToFahrenheit(c);
        let k = celsiusToKelvin(c);
        console.log(`${c}\t\t${f.toFixed(1)}\t\t${k.toFixed(2)}`);
    }
}

sicaklikTablosu(0, 100, 20);

/*
🧪 DENEY ZAMANI!
Farklı sıcaklıklar dene!
*/

console.log("\n=== DENEMELER ===\n");
console.log(`Bugün 18°C → ${celsiusToFahrenheit(18).toFixed(1)}°F`);
console.log(`Dışarıda 86°F → ${fahrenheitToCelsius(86).toFixed(1)}°C`);

/*
💡 ALIŞTIRMA:
1. Diğer birimleri ekle (Rankine, Réaumur)
2. İki sıcaklığın farkını hesapla
3. Sıcaklık aralığı kontrolü (donma/kaynama arası)
4. Tüm dönüşümleri gösteren fonksiyon

İpucu:
function tumDonusumler(celsius) {
    console.log(`${celsius}°C eşittir:`);
    console.log(`  Fahrenheit: ${celsiusToFahrenheit(celsius).toFixed(2)}°F`);
    console.log(`  Kelvin: ${celsiusToKelvin(celsius).toFixed(2)}K`);
}
*/
