/*
========================================
PROJE 6: BASİT KAYIT SİSTEMİ
========================================

ÖĞRENİLECEKLER:
✓ Object içinde bilgi saklama
✓ Array ile kayıt listesi
✓ ID oluşturma
✓ Arama ve filtreleme

GÖREV:
Kullanıcı kayıt sistemi oluştur
*/

console.log("=== KULLANICI KAYIT SİSTEMİ ===\n");

// 1. Kayıt listesi
let kullanicilar = [];
let idSayaci = 1;

// 2. Kullanıcı ekleme fonksiyonu
function kullaniciEkle(isim, email, yas) {
    let yeniKullanici = {
        id: idSayaci++,
        isim: isim,
        email: email,
        yas: yas,
        kayitTarihi: new Date().toLocaleDateString('tr-TR'),
        aktif: true
    };
    
    kullanicilar.push(yeniKullanici);
    console.log(`✅ Kullanıcı eklendi: ${isim} (ID: ${yeniKullanici.id})`);
    return yeniKullanici;
}

// 3. Kullanıcıları listeleme
function kullanicilariListele() {
    console.log("\n--- KULLANICI LİSTESİ ---");
    
    if (kullanicilar.length === 0) {
        console.log("Henüz kullanıcı yok!");
        return;
    }
    
    for (let i = 0; i < kullanicilar.length; i++) {
        let k = kullanicilar[i];
        let durum = k.aktif ? "✅ Aktif" : "❌ Pasif";
        console.log(`[${k.id}] ${k.isim} - ${k.email} (${k.yas} yaş) ${durum}`);
    }
    
    console.log(`\nToplam: ${kullanicilar.length} kullanıcı\n`);
}

// 4. ID ile kullanıcı bulma
function kullaniciBul(id) {
    for (let i = 0; i < kullanicilar.length; i++) {
        if (kullanicilar[i].id === id) {
            return kullanicilar[i];
        }
    }
    return null;
}

// 5. Email ile arama
function emailIleAra(email) {
    for (let i = 0; i < kullanicilar.length; i++) {
        if (kullanicilar[i].email === email) {
            return kullanicilar[i];
        }
    }
    return null;
}

// 6. Test - Kullanıcı ekleme
console.log("=== KULLANICI EKLEME ===\n");

kullaniciEkle("Ahmet Yılmaz", "ahmet@email.com", 25);
kullaniciEkle("Ayşe Demir", "ayse@email.com", 30);
kullaniciEkle("Mehmet Kaya", "mehmet@email.com", 22);
kullaniciEkle("Fatma Şahin", "fatma@email.com", 28);

kullanicilariListele();

// 7. Kullanıcı bilgilerini gösterme
console.log("=== KULLANICI DETAYLARI ===\n");

function kullaniciBilgileri(id) {
    let kullanici = kullaniciBul(id);
    
    if (!kullanici) {
        console.log(`❌ Kullanıcı bulunamadı (ID: ${id})`);
        return;
    }
    
    console.log(`👤 Kullanıcı #${kullanici.id}`);
    console.log(`İsim: ${kullanici.isim}`);
    console.log(`Email: ${kullanici.email}`);
    console.log(`Yaş: ${kullanici.yas}`);
    console.log(`Kayıt Tarihi: ${kullanici.kayitTarihi}`);
    console.log(`Durum: ${kullanici.aktif ? "Aktif ✅" : "Pasif ❌"}\n`);
}

kullaniciBilgileri(1);
kullaniciBilgileri(3);

// 8. Email kontrolü
console.log("=== EMAIL KONTROLÜ ===\n");

let arananEmail = "ayse@email.com";
let bulunanKullanici = emailIleAra(arananEmail);

if (bulunanKullanici) {
    console.log(`✅ Email bulundu: ${bulunanKullanici.isim}`);
} else {
    console.log(`❌ Email bulunamadı: ${arananEmail}`);
}

// 9. Yaşa göre filtreleme
console.log("\n=== YAŞ FİLTRELEME ===\n");

function yasaGoreFilitrele(minYas, maxYas) {
    let sonuclar = [];
    
    for (let i = 0; i < kullanicilar.length; i++) {
        let k = kullanicilar[i];
        if (k.yas >= minYas && k.yas <= maxYas) {
            sonuclar.push(k);
        }
    }
    
    return sonuclar;
}

let gencler = yasaGoreFilitrele(20, 25);
console.log("20-25 yaş arası kullanıcılar:");
for (let i = 0; i < gencler.length; i++) {
    console.log(`  ${gencler[i].isim} (${gencler[i].yas} yaş)`);
}

// 10. Kullanıcı güncelleme
console.log("\n=== KULLANICI GÜNCELLEME ===\n");

function kullaniciGuncelle(id, yeniIsim, yeniEmail, yeniYas) {
    let kullanici = kullaniciBul(id);
    
    if (!kullanici) {
        console.log(`❌ Kullanıcı bulunamadı (ID: ${id})`);
        return false;
    }
    
    if (yeniIsim) kullanici.isim = yeniIsim;
    if (yeniEmail) kullanici.email = yeniEmail;
    if (yeniYas) kullanici.yas = yeniYas;
    
    console.log(`✅ Kullanıcı güncellendi: ${kullanici.isim}`);
    return true;
}

kullaniciGuncelle(2, "Ayşe Yılmaz", null, 31);
kullaniciBilgileri(2);

// 11. Kullanıcı silme
console.log("=== KULLANICI SİLME ===\n");

function kullaniciSil(id) {
    for (let i = 0; i < kullanicilar.length; i++) {
        if (kullanicilar[i].id === id) {
            let silinen = kullanicilar[i];
            kullanicilar.splice(i, 1);
            console.log(`🗑️ Kullanıcı silindi: ${silinen.isim}`);
            return true;
        }
    }
    console.log(`❌ Kullanıcı bulunamadı (ID: ${id})`);
    return false;
}

kullaniciSil(4);
kullanicilariListele();

// 12. Aktif/Pasif yapma
console.log("=== AKTİF/PASİF YAPMA ===\n");

function durumDegistir(id) {
    let kullanici = kullaniciBul(id);
    
    if (!kullanici) {
        console.log(`❌ Kullanıcı bulunamadı (ID: ${id})`);
        return false;
    }
    
    kullanici.aktif = !kullanici.aktif;
    let durum = kullanici.aktif ? "aktif" : "pasif";
    console.log(`${kullanici.isim} → ${durum} yapıldı`);
    return true;
}

durumDegistir(1);
durumDegistir(2);
kullanicilariListele();

// 13. İstatistikler
console.log("=== İSTATİSTİKLER ===\n");

function istatistikler() {
    let toplamKullanici = kullanicilar.length;
    let aktifSayisi = 0;
    let pasifSayisi = 0;
    let toplamYas = 0;
    
    for (let i = 0; i < kullanicilar.length; i++) {
        if (kullanicilar[i].aktif) {
            aktifSayisi++;
        } else {
            pasifSayisi++;
        }
        toplamYas += kullanicilar[i].yas;
    }
    
    let ortalamaYas = toplamYas / toplamKullanici;
    
    console.log(`Toplam Kullanıcı: ${toplamKullanici}`);
    console.log(`Aktif: ${aktifSayisi}`);
    console.log(`Pasif: ${pasifSayisi}`);
    console.log(`Ortalama Yaş: ${ortalamaYas.toFixed(1)}`);
}

istatistikler();

// 14. İsme göre arama
console.log("\n=== İSİM ARAMA ===\n");

function isimAra(aranacakIsim) {
    let sonuclar = [];
    let kucukArama = aranacakIsim.toLowerCase();
    
    for (let i = 0; i < kullanicilar.length; i++) {
        let k = kullanicilar[i];
        if (k.isim.toLowerCase().includes(kucukArama)) {
            sonuclar.push(k);
        }
    }
    
    return sonuclar;
}

let bulunanlar = isimAra("me");
console.log(`"me" içeren isimler:`);
for (let i = 0; i < bulunanlar.length; i++) {
    console.log(`  ${bulunanlar[i].isim}`);
}

/*
🧪 DENEY ZAMANI!
Kendi kullanıcılarını ekle!
*/

/*
💡 ALIŞTIRMA:
1. Şifre ekleme ve doğrulama sistemi
2. Kullanıcı rolleri (admin, user, guest)
3. En genç ve en yaşlı kullanıcı bulma
4. Kayıt tarihine göre sıralama

İpucu:
function sifreDogrula(email, sifre) {
    let kullanici = emailIleAra(email);
    if (kullanici && kullanici.sifre === sifre) {
        return true;
    }
    return false;
}
*/
