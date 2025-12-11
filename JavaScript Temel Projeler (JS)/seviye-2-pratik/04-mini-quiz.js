/*
========================================
PROJE 4: MİNİ QUIZ
========================================

ÖĞRENİLECEKLER:
✓ Object (nesne) kullanımı
✓ Array içinde object
✓ Döngü ile soru sorma
✓ Puan hesaplama

GÖREV:
Basit bir quiz sistemi oluştur
*/

console.log("=== MİNİ QUIZ SİSTEMİ ===\n");

// 1. Sorular (Object dizisi)
let sorular = [
    {
        soru: "JavaScript hangi yılda çıktı?",
        secenekler: ["A) 1995", "B) 2000", "C) 1990", "D) 2005"],
        dogruCevap: "A",
        aciklama: "JavaScript 1995 yılında Brendan Eich tarafından geliştirildi."
    },
    {
        soru: "HTML'in açılımı nedir?",
        secenekler: ["A) Hyper Text Markup Language", "B) High Tech Modern Language", "C) Home Tool Markup Language", "D) Hyperlinks and Text Markup Language"],
        dogruCevap: "A",
        aciklama: "HTML: HyperText Markup Language"
    },
    {
        soru: "CSS neyi stillendirir?",
        secenekler: ["A) Veritabanı", "B) Web sayfası", "C) Sunucu", "D) Backend"],
        dogruCevap: "B",
        aciklama: "CSS web sayfalarının görünümünü stillendirir."
    }
];

console.log(`Toplam ${sorular.length} soru var!\n`);

// 2. Quiz'i göster
console.log("=== SORULAR ===\n");

for (let i = 0; i < sorular.length; i++) {
    console.log(`Soru ${i + 1}: ${sorular[i].soru}`);
    
    for (let j = 0; j < sorular[i].secenekler.length; j++) {
        console.log(`  ${sorular[i].secenekler[j]}`);
    }
    
    console.log(`Doğru cevap: ${sorular[i].dogruCevap}`);
    console.log(`Açıklama: ${sorular[i].aciklama}\n`);
}

// 3. Cevapları kontrol etme
console.log("=== CEVAP KONTROLÜ ===\n");

let kullaniciCevaplari = ["A", "A", "B"]; // Kullanıcının verdiği cevaplar

let dogruSayisi = 0;
let yanlisSayisi = 0;

for (let i = 0; i < sorular.length; i++) {
    let soru = sorular[i];
    let kullaniciCevap = kullaniciCevaplari[i];
    let dogruCevap = soru.dogruCevap;
    
    console.log(`Soru ${i + 1}: ${soru.soru}`);
    console.log(`Sizin cevabınız: ${kullaniciCevap}`);
    console.log(`Doğru cevap: ${dogruCevap}`);
    
    if (kullaniciCevap === dogruCevap) {
        console.log(`✅ Doğru!\n`);
        dogruSayisi++;
    } else {
        console.log(`❌ Yanlış! ${soru.aciklama}\n`);
        yanlisSayisi++;
    }
}

// 4. Sonuç hesaplama
console.log("=== SONUÇ ===\n");

let toplamSoru = sorular.length;
let puan = (dogruSayisi / toplamSoru) * 100;

console.log(`Doğru: ${dogruSayisi}`);
console.log(`Yanlış: ${yanlisSayisi}`);
console.log(`Puan: ${puan}%\n`);

// 5. Değerlendirme
if (puan >= 80) {
    console.log("🌟 Mükemmel! Harikasın!");
} else if (puan >= 60) {
    console.log("👍 İyi! Güzel gidiyorsun!");
} else if (puan >= 40) {
    console.log("📚 Orta. Biraz daha çalışmalısın.");
} else {
    console.log("💪 Tekrar dene! Pratik yapmaya devam et!");
}

// 6. Cevap kontrol fonksiyonu
console.log("\n=== FONKSİYONLAR ===\n");

function cevapKontrol(soru, kullaniciCevap) {
    if (kullaniciCevap === soru.dogruCevap) {
        return {
            dogru: true,
            mesaj: "✅ Doğru!",
            aciklama: soru.aciklama
        };
    } else {
        return {
            dogru: false,
            mesaj: "❌ Yanlış!",
            aciklama: soru.aciklama
        };
    }
}

// Kullanım
let sonuc1 = cevapKontrol(sorular[0], "A");
console.log(sonuc1.mesaj);
console.log(sonuc1.aciklama);

// 7. Puan hesaplama fonksiyonu
function puanHesapla(dogruSayisi, toplamSoru) {
    return (dogruSayisi / toplamSoru) * 100;
}

console.log(`\nPuan: ${puanHesapla(2, 3).toFixed(2)}%`);

// 8. Quiz sonuç raporu
function quizSonucu(sorular, cevaplar) {
    console.log("\n=== DETAYLI RAPOR ===\n");
    
    let dogru = 0;
    let yanlis = 0;
    
    for (let i = 0; i < sorular.length; i++) {
        let kontrol = cevapKontrol(sorular[i], cevaplar[i]);
        
        console.log(`Soru ${i + 1}:`);
        console.log(`  ${sorular[i].soru}`);
        console.log(`  Cevabınız: ${cevaplar[i]}`);
        console.log(`  ${kontrol.mesaj}`);
        
        if (kontrol.dogru) {
            dogru++;
        } else {
            yanlis++;
            console.log(`  ${kontrol.aciklama}`);
        }
        console.log();
    }
    
    let puan = puanHesapla(dogru, sorular.length);
    
    console.log("Özet:");
    console.log(`  Doğru: ${dogru}`);
    console.log(`  Yanlış: ${yanlis}`);
    console.log(`  Puan: ${puan.toFixed(2)}%`);
    
    return {
        dogru: dogru,
        yanlis: yanlis,
        puan: puan
    };
}

// Test
let testCevaplar = ["A", "B", "B"];
quizSonucu(sorular, testCevaplar);

/*
🧪 DENEY ZAMANI!
Kendi sorularını ekle ve dene!
*/

let yeniSorular = [
    {
        soru: "2 + 2 kaç eder?",
        secenekler: ["A) 3", "B) 4", "C) 5", "D) 6"],
        dogruCevap: "B",
        aciklama: "2 + 2 = 4"
    }
];

/*
💡 ALIŞTIRMA:
1. Rastgele soru sırası oluşturan fonksiyon
2. Zorluk seviyesi ekleyen sistem (kolay/orta/zor)
3. Zaman sınırı ekleyen sistem
4. Çoktan fazla doğru cevaplı sorular

İpucu:
let soru = {
    soru: "Hangileri programlama dilidir?",
    secenekler: ["JavaScript", "HTML", "Python", "CSS"],
    dogruCevaplar: ["JavaScript", "Python"],
    tip: "coklu"
};
*/
