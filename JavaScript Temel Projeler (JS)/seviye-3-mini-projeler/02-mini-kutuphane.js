/*
========================================
PROJE 2: MİNİ KÜTÜPHANE
========================================

ÖĞRENİLECEKLER:
✓ Kompleks object yapıları
✓ İlişkisel veri yönetimi
✓ Arama ve filtreleme
✓ Durum takibi

GÖREV:
Basit kitap takip sistemi oluştur
*/

console.log("=== MİNİ KÜTÜPHANE SİSTEMİ ===\n");

// Global değişkenler
let kitaplar = [];
let kitapIdSayaci = 1;

// 1. Kitap ekleme
function kitapEkle(baslik, yazar, sayfa, kategori) {
    let yeniKitap = {
        id: kitapIdSayaci++,
        baslik: baslik,
        yazar: yazar,
        sayfa: sayfa,
        kategori: kategori,
        okundu: false,
        puan: 0,
        eklemeTarihi: new Date().toLocaleDateString('tr-TR')
    };
    
    kitaplar.push(yeniKitap);
    console.log(`📚 Kitap eklendi: "${baslik}" - ${yazar}`);
    return yeniKitap;
}

// 2. Tüm kitapları listeleme
function kitaplariListele() {
    console.log("\n📚 KÜTÜPHANE:");
    console.log("─".repeat(60));
    
    if (kitaplar.length === 0) {
        console.log("Kütüphanede kitap yok!\n");
        return;
    }
    
    for (let i = 0; i < kitaplar.length; i++) {
        let k = kitaplar[i];
        let durum = k.okundu ? "✓" : "○";
        let puanStr = k.puan > 0 ? ` ⭐${k.puan}/5` : "";
        
        console.log(`${durum} [${k.id}] ${k.baslik}`);
        console.log(`     Yazar: ${k.yazar} | Sayfa: ${k.sayfa}${puanStr}`);
    }
    
    console.log(`\nToplam: ${kitaplar.length} kitap\n`);
}

// 3. Kitabı okundu olarak işaretle ve puanla
function kitapOkundu(id, puan = 0) {
    for (let i = 0; i < kitaplar.length; i++) {
        if (kitaplar[i].id === id) {
            kitaplar[i].okundu = true;
            
            if (puan >= 1 && puan <= 5) {
                kitaplar[i].puan = puan;
                console.log(`✅ Okundu: "${kitaplar[i].baslik}" ⭐${puan}/5`);
            } else {
                console.log(`✅ Okundu: "${kitaplar[i].baslik}"`);
            }
            
            return true;
        }
    }
    console.log(`❌ Kitap bulunamadı (ID: ${id})`);
    return false;
}

// 4. Okunacak kitaplar
function okunacakKitaplar() {
    console.log("\n📖 OKUNACAK KİTAPLAR:");
    console.log("─".repeat(60));
    
    let okunacaklar = [];
    
    for (let i = 0; i < kitaplar.length; i++) {
        if (!kitaplar[i].okundu) {
            okunacaklar.push(kitaplar[i]);
        }
    }
    
    if (okunacaklar.length === 0) {
        console.log("Tüm kitaplar okundu! 🎉\n");
        return;
    }
    
    for (let i = 0; i < okunacaklar.length; i++) {
        let k = okunacaklar[i];
        console.log(`[${k.id}] ${k.baslik} - ${k.yazar} (${k.sayfa} sayfa)`);
    }
    
    console.log(`\nToplam: ${okunacaklar.length} kitap\n`);
}

// 5. Okunan kitaplar
function okunanKitaplar() {
    console.log("\n✓ OKUNAN KİTAPLAR:");
    console.log("─".repeat(60));
    
    let okunanlar = [];
    
    for (let i = 0; i < kitaplar.length; i++) {
        if (kitaplar[i].okundu) {
            okunanlar.push(kitaplar[i]);
        }
    }
    
    if (okunanlar.length === 0) {
        console.log("Henüz okunan kitap yok!\n");
        return;
    }
    
    for (let i = 0; i < okunanlar.length; i++) {
        let k = okunanlar[i];
        let puanStr = k.puan > 0 ? ` ⭐${k.puan}/5` : "";
        console.log(`[${k.id}] ${k.baslik} - ${k.yazar}${puanStr}`);
    }
    
    console.log(`\nToplam: ${okunanlar.length} kitap\n`);
}

// 6. Kategoriye göre listeleme
function kategoriyeGoreListele(kategori) {
    console.log(`\n📂 ${kategori.toUpperCase()} KATEGORİSİ:`);
    console.log("─".repeat(60));
    
    let filtrelenenler = [];
    
    for (let i = 0; i < kitaplar.length; i++) {
        if (kitaplar[i].kategori.toLowerCase() === kategori.toLowerCase()) {
            filtrelenenler.push(kitaplar[i]);
        }
    }
    
    if (filtrelenenler.length === 0) {
        console.log(`${kategori} kategorisinde kitap yok!\n`);
        return;
    }
    
    for (let i = 0; i < filtrelenenler.length; i++) {
        let k = filtrelenenler[i];
        let durum = k.okundu ? "✓" : "○";
        console.log(`${durum} [${k.id}] ${k.baslik} - ${k.yazar}`);
    }
    
    console.log(`\nToplam: ${filtrelenenler.length} kitap\n`);
}

// 7. Kitap arama
function kitapAra(anahtar) {
    console.log(`\n🔍 "${anahtar}" ARAMA:`);
    console.log("─".repeat(60));
    
    let sonuclar = [];
    let kucukAnahtar = anahtar.toLowerCase();
    
    for (let i = 0; i < kitaplar.length; i++) {
        let k = kitaplar[i];
        if (k.baslik.toLowerCase().includes(kucukAnahtar) || 
            k.yazar.toLowerCase().includes(kucukAnahtar)) {
            sonuclar.push(k);
        }
    }
    
    if (sonuclar.length === 0) {
        console.log("Sonuç bulunamadı!\n");
        return;
    }
    
    for (let i = 0; i < sonuclar.length; i++) {
        let k = sonuclar[i];
        console.log(`[${k.id}] ${k.baslik} - ${k.yazar}`);
    }
    
    console.log(`\nBulunan: ${sonuclar.length} kitap\n`);
}

// 8. En çok puanlı kitaplar
function enYuksekPuanlilar() {
    console.log("\n⭐ EN YÜKSEK PUANLI KİTAPLAR:");
    console.log("─".repeat(60));
    
    let puanlilar = [];
    
    for (let i = 0; i < kitaplar.length; i++) {
        if (kitaplar[i].puan > 0) {
            puanlilar.push(kitaplar[i]);
        }
    }
    
    if (puanlilar.length === 0) {
        console.log("Henüz puanlanmış kitap yok!\n");
        return;
    }
    
    // Puana göre sırala (bubble sort)
    for (let i = 0; i < puanlilar.length - 1; i++) {
        for (let j = 0; j < puanlilar.length - 1 - i; j++) {
            if (puanlilar[j].puan < puanlilar[j + 1].puan) {
                let temp = puanlilar[j];
                puanlilar[j] = puanlilar[j + 1];
                puanlilar[j + 1] = temp;
            }
        }
    }
    
    for (let i = 0; i < puanlilar.length; i++) {
        let k = puanlilar[i];
        console.log(`⭐${k.puan}/5 - ${k.baslik} (${k.yazar})`);
    }
    console.log();
}

// 9. İstatistikler
function kitapIstatistikleri() {
    console.log("\n📊 KÜTÜPHANE İSTATİSTİKLERİ:");
    console.log("─".repeat(60));
    
    let toplam = kitaplar.length;
    let okunan = 0;
    let okunacak = 0;
    let toplamSayfa = 0;
    let puanToplam = 0;
    let puanliKitapSayisi = 0;
    
    // Kategorileri say
    let kategoriler = {};
    
    for (let i = 0; i < kitaplar.length; i++) {
        let k = kitaplar[i];
        
        if (k.okundu) {
            okunan++;
        } else {
            okunacak++;
        }
        
        toplamSayfa += k.sayfa;
        
        if (k.puan > 0) {
            puanToplam += k.puan;
            puanliKitapSayisi++;
        }
        
        if (kategoriler[k.kategori]) {
            kategoriler[k.kategori]++;
        } else {
            kategoriler[k.kategori] = 1;
        }
    }
    
    console.log(`Toplam Kitap: ${toplam}`);
    console.log(`Okunan: ${okunan}`);
    console.log(`Okunacak: ${okunacak}`);
    console.log(`Toplam Sayfa: ${toplamSayfa}`);
    
    if (okunan > 0) {
        let ortSayfa = toplamSayfa / okunan;
        console.log(`Okunan Ortalama Sayfa: ${ortSayfa.toFixed(0)}`);
    }
    
    if (puanliKitapSayisi > 0) {
        let ortPuan = puanToplam / puanliKitapSayisi;
        console.log(`Ortalama Puan: ⭐${ortPuan.toFixed(1)}/5`);
    }
    
    console.log("\nKategoriler:");
    for (let kategori in kategoriler) {
        console.log(`  ${kategori}: ${kategoriler[kategori]} kitap`);
    }
    
    if (toplam > 0) {
        let okumOrani = (okunan / toplam * 100).toFixed(1);
        console.log(`\nOkuma Oranı: %${okumOrani}\n`);
    } else {
        console.log();
    }
}

// 10. Kitap silme
function kitapSil(id) {
    for (let i = 0; i < kitaplar.length; i++) {
        if (kitaplar[i].id === id) {
            let silinen = kitaplar[i];
            kitaplar.splice(i, 1);
            console.log(`🗑️ Silindi: "${silinen.baslik}"`);
            return true;
        }
    }
    console.log(`❌ Kitap bulunamadı (ID: ${id})`);
    return false;
}

// ============================================
// TEST KODLARI
// ============================================

console.log("📖 Test Başlıyor...\n");

// Kitaplar ekle
kitapEkle("Suç ve Ceza", "Dostoyevski", 600, "Roman");
kitapEkle("1984", "George Orwell", 328, "Distopya");
kitapEkle("Simyacı", "Paulo Coelho", 208, "Roman");
kitapEkle("Satranç", "Stefan Zweig", 80, "Hikaye");
kitapEkle("Hayvan Çiftliği", "George Orwell", 112, "Distopya");
kitapEkle("Sefiller", "Victor Hugo", 1500, "Roman");

// Listeyi göster
kitaplariListele();

// Bazı kitapları oku ve puanla
console.log("─".repeat(60));
kitapOkundu(2, 5);
kitapOkundu(4, 4);
kitapOkundu(5, 5);

// Durumları göster
okunacakKitaplar();
okunanKitaplar();

// Kategori listele
kategoriyeGoreListele("Roman");

// Arama
kitapAra("Orwell");

// En yüksek puanlılar
enYuksekPuanlilar();

// İstatistikler
kitapIstatistikleri();

// Kitap sil
console.log("─".repeat(60));
kitapSil(6);

// Son durum
kitaplariListele();
kitapIstatistikleri();

console.log("✅ Test tamamlandı!\n");

/*
💡 GELİŞTİRME FİKİRLERİ:
1. Okuma tarihi ekleme
2. Kitap notları/yorumlar
3. Yazar istatistikleri
4. Sayfa hedefi (örn: yılda 10000 sayfa)
5. Favori kitaplar listesi
*/
