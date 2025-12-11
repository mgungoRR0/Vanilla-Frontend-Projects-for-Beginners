/*
========================================
PROJE 3: BÜTÇE TAKİP SİSTEMİ
========================================

ÖĞRENİLECEKLER:
✓ Gelir/gider yönetimi
✓ Hesaplamalar ve toplam tutarlar
✓ Kategorilere göre gruplama
✓ Tarih bazlı filtreleme

GÖREV:
Gelir ve giderleri takip eden basit bir sistem
*/

console.log("=== BÜTÇE TAKİP SİSTEMİ ===\n");

// Global değişkenler
let islemler = [];
let islemIdSayaci = 1;

// 1. İşlem ekleme (gelir veya gider)
function islemEkle(tip, miktar, kategori, aciklama) {
    // Tip kontrolü
    if (tip !== "gelir" && tip !== "gider") {
        console.log(`❌ Hata: Tip "gelir" veya "gider" olmalı!`);
        return null;
    }
    
    if (miktar <= 0) {
        console.log(`❌ Hata: Miktar 0'dan büyük olmalı!`);
        return null;
    }
    
    let yeniIslem = {
        id: islemIdSayaci++,
        tip: tip,
        miktar: miktar,
        kategori: kategori,
        aciklama: aciklama,
        tarih: new Date().toLocaleDateString('tr-TR')
    };
    
    islemler.push(yeniIslem);
    let isaret = tip === "gelir" ? "+" : "-";
    console.log(`${tip === "gelir" ? "💰" : "💸"} ${tip}: ${isaret}${miktar}₺ (${kategori})`);
    return yeniIslem;
}

// 2. Gelir ekleme kısayolu
function gelirEkle(miktar, kategori, aciklama) {
    return islemEkle("gelir", miktar, kategori, aciklama);
}

// 3. Gider ekleme kısayolu
function giderEkle(miktar, kategori, aciklama) {
    return islemEkle("gider", miktar, kategori, aciklama);
}

// 4. Tüm işlemleri listeleme
function islemleriListele() {
    console.log("\n💼 TÜM İŞLEMLER:");
    console.log("─".repeat(70));
    
    if (islemler.length === 0) {
        console.log("Henüz işlem yok!\n");
        return;
    }
    
    for (let i = 0; i < islemler.length; i++) {
        let is = islemler[i];
        let isaret = is.tip === "gelir" ? "+" : "-";
        let emoji = is.tip === "gelir" ? "💰" : "💸";
        
        console.log(`${emoji} [${is.id}] ${is.tarih} | ${is.kategori}`);
        console.log(`   ${isaret}${is.miktar}₺ - ${is.aciklama}`);
    }
    
    console.log(`\nToplam: ${islemler.length} işlem\n`);
}

// 5. Toplam gelir hesaplama
function toplamGelir() {
    let toplam = 0;
    
    for (let i = 0; i < islemler.length; i++) {
        if (islemler[i].tip === "gelir") {
            toplam += islemler[i].miktar;
        }
    }
    
    return toplam;
}

// 6. Toplam gider hesaplama
function toplamGider() {
    let toplam = 0;
    
    for (let i = 0; i < islemler.length; i++) {
        if (islemler[i].tip === "gider") {
            toplam += islemler[i].miktar;
        }
    }
    
    return toplam;
}

// 7. Bakiye hesaplama
function bakiyeHesapla() {
    return toplamGelir() - toplamGider();
}

// 8. Özet rapor
function ozetRapor() {
    console.log("\n📊 BÜTÇE ÖZETİ:");
    console.log("─".repeat(70));
    
    let gelir = toplamGelir();
    let gider = toplamGider();
    let bakiye = bakiyeHesapla();
    
    console.log(`💰 Toplam Gelir:  ${gelir.toFixed(2)}₺`);
    console.log(`💸 Toplam Gider:  ${gider.toFixed(2)}₺`);
    console.log(`─".repeat(70)`);
    
    if (bakiye >= 0) {
        console.log(`✅ Bakiye:        ${bakiye.toFixed(2)}₺ (Pozitif)`);
    } else {
        console.log(`❌ Bakiye:        ${bakiye.toFixed(2)}₺ (Negatif)`);
    }
    
    if (gelir > 0) {
        let giderOrani = (gider / gelir * 100).toFixed(1);
        console.log(`📈 Gider Oranı:   %${giderOrani}`);
    }
    
    console.log();
}

// 9. Sadece gelirleri gösterme
function gelirleriGoster() {
    console.log("\n💰 GELİRLER:");
    console.log("─".repeat(70));
    
    let gelirler = [];
    
    for (let i = 0; i < islemler.length; i++) {
        if (islemler[i].tip === "gelir") {
            gelirler.push(islemler[i]);
        }
    }
    
    if (gelirler.length === 0) {
        console.log("Henüz gelir kaydı yok!\n");
        return;
    }
    
    for (let i = 0; i < gelirler.length; i++) {
        let g = gelirler[i];
        console.log(`[${g.id}] ${g.tarih} | ${g.kategori}`);
        console.log(`   +${g.miktar}₺ - ${g.aciklama}`);
    }
    
    console.log(`\nToplam Gelir: ${toplamGelir().toFixed(2)}₺\n`);
}

// 10. Sadece giderleri gösterme
function giderleriGoster() {
    console.log("\n💸 GİDERLER:");
    console.log("─".repeat(70));
    
    let giderler = [];
    
    for (let i = 0; i < islemler.length; i++) {
        if (islemler[i].tip === "gider") {
            giderler.push(islemler[i]);
        }
    }
    
    if (giderler.length === 0) {
        console.log("Henüz gider kaydı yok!\n");
        return;
    }
    
    for (let i = 0; i < giderler.length; i++) {
        let g = giderler[i];
        console.log(`[${g.id}] ${g.tarih} | ${g.kategori}`);
        console.log(`   -${g.miktar}₺ - ${g.aciklama}`);
    }
    
    console.log(`\nToplam Gider: ${toplamGider().toFixed(2)}₺\n`);
}

// 11. Kategoriye göre harcama
function kategoriyeGoreHarcama(kategori) {
    console.log(`\n📂 ${kategori.toUpperCase()} KATEGORİSİ:`);
    console.log("─".repeat(70));
    
    let toplam = 0;
    let islemSayisi = 0;
    
    for (let i = 0; i < islemler.length; i++) {
        let is = islemler[i];
        if (is.kategori.toLowerCase() === kategori.toLowerCase()) {
            let isaret = is.tip === "gelir" ? "+" : "-";
            console.log(`[${is.id}] ${is.tarih} | ${isaret}${is.miktar}₺ - ${is.aciklama}`);
            
            if (is.tip === "gelir") {
                toplam += is.miktar;
            } else {
                toplam -= is.miktar;
            }
            islemSayisi++;
        }
    }
    
    if (islemSayisi === 0) {
        console.log(`Bu kategoride işlem yok!\n`);
        return;
    }
    
    console.log(`\nToplam: ${toplam.toFixed(2)}₺ (${islemSayisi} işlem)\n`);
}

// 12. Kategori istatistikleri
function kategoriIstatistikleri() {
    console.log("\n📊 KATEGORİ İSTATİSTİKLERİ:");
    console.log("─".repeat(70));
    
    let kategoriler = {};
    
    // Kategori bazında topla
    for (let i = 0; i < islemler.length; i++) {
        let is = islemler[i];
        let kategori = is.kategori;
        
        if (!kategoriler[kategori]) {
            kategoriler[kategori] = {
                gelir: 0,
                gider: 0,
                islemSayisi: 0
            };
        }
        
        if (is.tip === "gelir") {
            kategoriler[kategori].gelir += is.miktar;
        } else {
            kategoriler[kategori].gider += is.miktar;
        }
        
        kategoriler[kategori].islemSayisi++;
    }
    
    // Göster
    for (let kategori in kategoriler) {
        let k = kategoriler[kategori];
        console.log(`\n${kategori}:`);
        console.log(`  Gelir: +${k.gelir.toFixed(2)}₺`);
        console.log(`  Gider: -${k.gider.toFixed(2)}₺`);
        console.log(`  Net:   ${(k.gelir - k.gider).toFixed(2)}₺`);
        console.log(`  İşlem: ${k.islemSayisi}`);
    }
    
    console.log();
}

// 13. En yüksek giderler
function enYuksekGiderler(limit = 5) {
    console.log(`\n💸 EN YÜKSEK ${limit} GİDER:`);
    console.log("─".repeat(70));
    
    let giderler = [];
    
    for (let i = 0; i < islemler.length; i++) {
        if (islemler[i].tip === "gider") {
            giderler.push(islemler[i]);
        }
    }
    
    if (giderler.length === 0) {
        console.log("Gider kaydı yok!\n");
        return;
    }
    
    // Miktara göre sırala (büyükten küçüğe)
    for (let i = 0; i < giderler.length - 1; i++) {
        for (let j = 0; j < giderler.length - 1 - i; j++) {
            if (giderler[j].miktar < giderler[j + 1].miktar) {
                let temp = giderler[j];
                giderler[j] = giderler[j + 1];
                giderler[j + 1] = temp;
            }
        }
    }
    
    // İlk N tanesini göster
    let gosterilecek = Math.min(limit, giderler.length);
    
    for (let i = 0; i < gosterilecek; i++) {
        let g = giderler[i];
        console.log(`${i + 1}. ${g.miktar}₺ - ${g.aciklama} (${g.kategori})`);
    }
    
    console.log();
}

// 14. İşlem silme
function islemSil(id) {
    for (let i = 0; i < islemler.length; i++) {
        if (islemler[i].id === id) {
            let silinen = islemler[i];
            islemler.splice(i, 1);
            console.log(`🗑️ Silindi: ${silinen.miktar}₺ (${silinen.aciklama})`);
            return true;
        }
    }
    console.log(`❌ İşlem bulunamadı (ID: ${id})`);
    return false;
}

// ============================================
// TEST KODLARI
// ============================================

console.log("💰 Test Başlıyor...\n");

// Gelirler ekle
gelirEkle(5000, "Maaş", "Aylık maaş ödemesi");
gelirEkle(1500, "Freelance", "Web sitesi projesi");
gelirEkle(500, "Diğer", "Hediye");

// Giderler ekle
giderEkle(1500, "Kira", "Aylık kira ödemesi");
giderEkle(800, "Market", "Aylık market alışverişi");
giderEkle(300, "Faturalar", "Elektrik + Su + İnternet");
giderEkle(500, "Ulaşım", "Toplu taşıma + Benzin");
giderEkle(400, "Yemek", "Dışarıda yemek");
giderEkle(200, "Eğlence", "Sinema + Kahve");
giderEkle(1200, "Diğer", "Telefon alımı");

console.log("\n─".repeat(70));

// Tüm işlemleri listele
islemleriListele();

// Özet rapor
ozetRapor();

// Gelirleri göster
gelirleriGoster();

// Giderleri göster
giderleriGoster();

// Kategori bazlı görüntüleme
kategoriyeGoreHarcama("Market");
kategoriyeGoreHarcama("Yemek");

// Kategori istatistikleri
kategoriIstatistikleri();

// En yüksek giderler
enYuksekGiderler(3);

// İşlem sil
console.log("─".repeat(70));
islemSil(10);

// Son durum
ozetRapor();

console.log("✅ Test tamamlandı!\n");

/*
💡 GELİŞTİRME FİKİRLERİ:
1. Aylık bütçe hedefi belirleme
2. Uyarı sistemi (bütçe aşımı)
3. Tarih aralığına göre filtreleme
4. Düzenli ödemeler (otomatik kayıt)
5. Tasarruf hedefleri
6. Grafik gösterimi (string'lerle)
*/
