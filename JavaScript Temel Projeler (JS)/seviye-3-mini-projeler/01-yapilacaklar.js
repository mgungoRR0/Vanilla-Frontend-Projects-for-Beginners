/*
========================================
PROJE 1: BASİT YAPILACAKLAR LİSTESİ
========================================

ÖĞRENİLECEKLER:
✓ Birden fazla fonksiyon birlikte çalışması
✓ CRUD işlemleri (Create, Read, Update, Delete)
✓ ID yönetimi
✓ Durum kontrolü

GÖREV:
Temel özelliklerle yapılacaklar listesi oluştur
*/

console.log("=== YAPILACAKLAR LİSTESİ ===\n");

// Global değişkenler
let gorevler = [];
let gorevIdSayaci = 1;

// 1. Görev ekleme
function gorevEkle(baslik, oncelik = "normal") {
    let yeniGorev = {
        id: gorevIdSayaci++,
        baslik: baslik,
        tamamlandi: false,
        oncelik: oncelik, // "düşük", "normal", "yüksek"
        olusturmaTarihi: new Date().toLocaleDateString('tr-TR')
    };
    
    gorevler.push(yeniGorev);
    console.log(`✅ Görev eklendi: "${baslik}"`);
    return yeniGorev;
}

// 2. Tüm görevleri listeleme
function gorevleriListele() {
    console.log("\n📋 GÖREV LİSTESİ:");
    console.log("─".repeat(50));
    
    if (gorevler.length === 0) {
        console.log("Henüz görev yok!\n");
        return;
    }
    
    for (let i = 0; i < gorevler.length; i++) {
        let g = gorevler[i];
        let durum = g.tamamlandi ? "✓" : "○";
        let oncelikIsareti = g.oncelik === "yüksek" ? "🔴" : 
                             g.oncelik === "normal" ? "🟡" : "🟢";
        
        console.log(`${durum} [${g.id}] ${oncelikIsareti} ${g.baslik}`);
    }
    
    console.log(`\nToplam: ${gorevler.length} görev\n`);
}

// 3. Görevi tamamlama
function goreviTamamla(id) {
    for (let i = 0; i < gorevler.length; i++) {
        if (gorevler[i].id === id) {
            gorevler[i].tamamlandi = true;
            console.log(`✅ Tamamlandı: "${gorevler[i].baslik}"`);
            return true;
        }
    }
    console.log(`❌ Görev bulunamadı (ID: ${id})`);
    return false;
}

// 4. Görev silme
function gorevSil(id) {
    for (let i = 0; i < gorevler.length; i++) {
        if (gorevler[i].id === id) {
            let silinen = gorevler[i];
            gorevler.splice(i, 1);
            console.log(`🗑️ Silindi: "${silinen.baslik}"`);
            return true;
        }
    }
    console.log(`❌ Görev bulunamadı (ID: ${id})`);
    return false;
}

// 5. Tamamlanmamış görevleri gösterme
function bekleyenGorevler() {
    console.log("\n⏳ BEKLEYEN GÖREVLER:");
    console.log("─".repeat(50));
    
    let bekleyenler = [];
    
    for (let i = 0; i < gorevler.length; i++) {
        if (!gorevler[i].tamamlandi) {
            bekleyenler.push(gorevler[i]);
        }
    }
    
    if (bekleyenler.length === 0) {
        console.log("Tüm görevler tamamlandı! 🎉\n");
        return;
    }
    
    for (let i = 0; i < bekleyenler.length; i++) {
        let g = bekleyenler[i];
        console.log(`[${g.id}] ${g.baslik}`);
    }
    
    console.log(`\nToplam: ${bekleyenler.length} bekleyen görev\n`);
}

// 6. Tamamlanan görevleri gösterme
function tamamlananGorevler() {
    console.log("\n✓ TAMAMLANAN GÖREVLER:");
    console.log("─".repeat(50));
    
    let tamamlananlar = [];
    
    for (let i = 0; i < gorevler.length; i++) {
        if (gorevler[i].tamamlandi) {
            tamamlananlar.push(gorevler[i]);
        }
    }
    
    if (tamamlananlar.length === 0) {
        console.log("Henüz tamamlanan görev yok!\n");
        return;
    }
    
    for (let i = 0; i < tamamlananlar.length; i++) {
        let g = tamamlananlar[i];
        console.log(`[${g.id}] ${g.baslik}`);
    }
    
    console.log(`\nToplam: ${tamamlananlar.length} tamamlanan görev\n`);
}

// 7. Önceliğe göre görevleri gösterme
function oncelikGorevleri(oncelik) {
    console.log(`\n${oncelik.toUpperCase()} ÖNCELİKLİ GÖREVLER:`);
    console.log("─".repeat(50));
    
    let filtrelenenler = [];
    
    for (let i = 0; i < gorevler.length; i++) {
        if (gorevler[i].oncelik === oncelik) {
            filtrelenenler.push(gorevler[i]);
        }
    }
    
    if (filtrelenenler.length === 0) {
        console.log(`${oncelik} öncelikli görev yok!\n`);
        return;
    }
    
    for (let i = 0; i < filtrelenenler.length; i++) {
        let g = filtrelenenler[i];
        let durum = g.tamamlandi ? "✓" : "○";
        console.log(`${durum} [${g.id}] ${g.baslik}`);
    }
    
    console.log(`\nToplam: ${filtrelenenler.length} görev\n`);
}

// 8. İstatistikler
function gorevIstatistikleri() {
    console.log("\n📊 İSTATİSTİKLER:");
    console.log("─".repeat(50));
    
    let toplam = gorevler.length;
    let tamamlanan = 0;
    let bekleyen = 0;
    let yuksek = 0;
    let normal = 0;
    let dusuk = 0;
    
    for (let i = 0; i < gorevler.length; i++) {
        let g = gorevler[i];
        
        if (g.tamamlandi) {
            tamamlanan++;
        } else {
            bekleyen++;
        }
        
        if (g.oncelik === "yüksek") yuksek++;
        else if (g.oncelik === "normal") normal++;
        else if (g.oncelik === "düşük") dusuk++;
    }
    
    console.log(`Toplam Görev: ${toplam}`);
    console.log(`Tamamlanan: ${tamamlanan}`);
    console.log(`Bekleyen: ${bekleyen}`);
    console.log(`\nÖncelik Dağılımı:`);
    console.log(`  🔴 Yüksek: ${yuksek}`);
    console.log(`  🟡 Normal: ${normal}`);
    console.log(`  🟢 Düşük: ${dusuk}`);
    
    if (toplam > 0) {
        let tamamlanmaOrani = (tamamlanan / toplam * 100).toFixed(1);
        console.log(`\nTamamlanma Oranı: %${tamamlanmaOrani}\n`);
    } else {
        console.log();
    }
}

// 9. Görev arama
function gorevAra(anahtar) {
    console.log(`\n🔍 "${anahtar}" ARAMA SONUÇLARI:`);
    console.log("─".repeat(50));
    
    let sonuclar = [];
    let kucukAnahtar = anahtar.toLowerCase();
    
    for (let i = 0; i < gorevler.length; i++) {
        if (gorevler[i].baslik.toLowerCase().includes(kucukAnahtar)) {
            sonuclar.push(gorevler[i]);
        }
    }
    
    if (sonuclar.length === 0) {
        console.log("Sonuç bulunamadı!\n");
        return;
    }
    
    for (let i = 0; i < sonuclar.length; i++) {
        let g = sonuclar[i];
        let durum = g.tamamlandi ? "✓" : "○";
        console.log(`${durum} [${g.id}] ${g.baslik}`);
    }
    
    console.log(`\nBulunan: ${sonuclar.length} görev\n`);
}

// 10. Tamamlanan görevleri temizleme
function tamamlananlariTemizle() {
    let oncekiUzunluk = gorevler.length;
    
    for (let i = gorevler.length - 1; i >= 0; i--) {
        if (gorevler[i].tamamlandi) {
            gorevler.splice(i, 1);
        }
    }
    
    let silinenSayisi = oncekiUzunluk - gorevler.length;
    console.log(`🗑️ ${silinenSayisi} tamamlanmış görev temizlendi!\n`);
}

// ============================================
// TEST KODLARI
// ============================================

console.log("🎯 Test Başlıyor...\n");

// Görevler ekle
gorevEkle("JavaScript öğren", "yüksek");
gorevEkle("Kahvaltı yap", "normal");
gorevEkle("Spor yap", "düşük");
gorevEkle("Proje tamamla", "yüksek");
gorevEkle("Kitap oku", "normal");
gorevEkle("Market alışverişi", "normal");

// Listeyi göster
gorevleriListele();

// Bazı görevleri tamamla
console.log("─".repeat(50));
goreviTamamla(2);
goreviTamamla(5);
goreviTamamla(6);

// Güncel listeyi göster
gorevleriListele();

// Bekleyen ve tamamlanan görevleri göster
bekleyenGorevler();
tamamlananGorevler();

// Öncelik kontrolü
oncelikGorevleri("yüksek");

// Arama
gorevAra("proje");

// İstatistikler
gorevIstatistikleri();

// Görev sil
console.log("─".repeat(50));
gorevSil(3);

// Tamamlananları temizle
tamamlananlariTemizle();

// Son durum
gorevleriListele();
gorevIstatistikleri();

console.log("✅ Test tamamlandı!\n");

/*
💡 GELİŞTİRME FİKİRLERİ:
1. Görev düzenleme (baslik değiştirme)
2. Son tamamlanma tarihi ekleme
3. Alt görevler (sub-tasks)
4. Kategoriler ekleme
5. Görev notları
*/
