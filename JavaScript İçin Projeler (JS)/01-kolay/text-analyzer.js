/*
===========================================
PROJE 3: METİN ANALİZ ARACI
===========================================

KAPSANAN KONULAR:
- Strings (Metinler)
- String metodları
- Functions (Fonksiyonlar)
- Loops (Döngüler)
- Objects (Nesneler)
- Arrays (Diziler)

AÇIKLAMA:
Metin analizi yapan bir araç. Kelime sayısı, karakter sayısı,
en sık kullanılan kelimeler gibi istatistikleri hesaplar.
*/

// 1. Temel metin istatistikleri
function getBasicStats(text) {
  const stats = {
    totalCharacters: text.length,
    charactersWithoutSpaces: 0,
    words: 0,
    sentences: 0,
    paragraphs: 0,
    lines: 0
  };
  
  // Boşluksuz karakter sayısı
  for (let i = 0; i < text.length; i++) {
    if (text[i] !== ' ' && text[i] !== '\n' && text[i] !== '\t') {
      stats.charactersWithoutSpaces++;
    }
  }
  
  // Kelime sayısı
  const words = text.trim().split(/\s+/);
  stats.words = text.trim().length > 0 ? words.length : 0;
  
  // Cümle sayısı (. ! ? ile bitenler)
  const sentences = text.split(/[.!?]+/);
  stats.sentences = sentences.filter(s => s.trim().length > 0).length;
  
  // Paragraf sayısı (çift satır sonu)
  const paragraphs = text.split(/\n\s*\n/);
  stats.paragraphs = paragraphs.filter(p => p.trim().length > 0).length;
  
  // Satır sayısı
  const lines = text.split('\n');
  stats.lines = lines.length;
  
  return stats;
}

// 2. Kelime sıklığı analizi
function analyzeWordFrequency(text) {
  // Metni küçük harfe çevir ve kelimelere ayır
  const words = text.toLowerCase()
                    .replace(/[.,!?;:()]/g, '') // Noktalama işaretlerini kaldır
                    .split(/\s+/)
                    .filter(word => word.length > 0);
  
  const frequency = {};
  
  // Her kelimenin kaç kez geçtiğini say
  for (let i = 0; i < words.length; i++) {
    const word = words[i];
    if (frequency[word]) {
      frequency[word]++;
    } else {
      frequency[word] = 1;
    }
  }
  
  return frequency;
}

// 3. En sık kullanılan kelimeleri bulma
function findMostCommonWords(text, count = 5) {
  const frequency = analyzeWordFrequency(text);
  
  // Object'i array'e çevir
  const wordArray = [];
  for (let word in frequency) {
    wordArray.push({ word: word, count: frequency[word] });
  }
  
  // Sıklığa göre sırala (bubble sort)
  for (let i = 0; i < wordArray.length - 1; i++) {
    for (let j = 0; j < wordArray.length - 1 - i; j++) {
      if (wordArray[j].count < wordArray[j + 1].count) {
        // Swap
        const temp = wordArray[j];
        wordArray[j] = wordArray[j + 1];
        wordArray[j + 1] = temp;
      }
    }
  }
  
  // İlk N kelimeyi al
  const result = [];
  for (let i = 0; i < Math.min(count, wordArray.length); i++) {
    result.push(wordArray[i]);
  }
  
  return result;
}

// 4. Ortalama kelime uzunluğu
function calculateAverageWordLength(text) {
  const words = text.trim().split(/\s+/).filter(word => word.length > 0);
  
  if (words.length === 0) return 0;
  
  let totalLength = 0;
  for (let i = 0; i < words.length; i++) {
    // Noktalama işaretlerini temizle
    const cleanWord = words[i].replace(/[.,!?;:()]/g, '');
    totalLength += cleanWord.length;
  }
  
  return totalLength / words.length;
}

// 5. Metin temizleme
function cleanText(text) {
  let cleaned = text;
  
  // Çoklu boşlukları tek boşluğa indir
  cleaned = cleaned.replace(/\s+/g, ' ');
  
  // Baştan ve sondan boşlukları temizle
  cleaned = cleaned.trim();
  
  return cleaned;
}

// 6. Büyük/küçük harf dönüşümleri
function changeCase(text, caseType) {
  switch(caseType) {
    case 'upper':
      return text.toUpperCase();
    case 'lower':
      return text.toLowerCase();
    case 'title':
      // Her kelimenin ilk harfini büyük yap
      const words = text.toLowerCase().split(' ');
      for (let i = 0; i < words.length; i++) {
        if (words[i].length > 0) {
          words[i] = words[i][0].toUpperCase() + words[i].slice(1);
        }
      }
      return words.join(' ');
    case 'sentence':
      // Her cümlenin ilk harfini büyük yap
      let result = text.toLowerCase();
      result = result.charAt(0).toUpperCase() + result.slice(1);
      result = result.replace(/[.!?]\s+\w/g, match => match.toUpperCase());
      return result;
    default:
      return text;
  }
}

// 7. Kelime arama
function searchWord(text, searchTerm) {
  const lowerText = text.toLowerCase();
  const lowerSearch = searchTerm.toLowerCase();
  
  let count = 0;
  let positions = [];
  let index = 0;
  
  while ((index = lowerText.indexOf(lowerSearch, index)) !== -1) {
    count++;
    positions.push(index);
    index += searchTerm.length;
  }
  
  return {
    found: count > 0,
    count: count,
    positions: positions
  };
}

// 8. Palindrome kontrolü
function isPalindrome(text) {
  // Boşlukları ve noktalama işaretlerini kaldır
  const cleaned = text.toLowerCase().replace(/[^a-zçğıöşü]/g, '');
  
  // Tersten oku
  let reversed = '';
  for (let i = cleaned.length - 1; i >= 0; i--) {
    reversed += cleaned[i];
  }
  
  return cleaned === reversed;
}

// 9. Sesli ve sessiz harf sayısı
function countVowelsConsonants(text) {
  const vowels = 'aeıioöuüAEIİOÖUÜ';
  let vowelCount = 0;
  let consonantCount = 0;
  
  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    if (/[a-zA-ZçÇğĞıİöÖşŞüÜ]/.test(char)) {
      if (vowels.includes(char)) {
        vowelCount++;
      } else {
        consonantCount++;
      }
    }
  }
  
  return { vowels: vowelCount, consonants: consonantCount };
}

// 10. Okuma süresi tahmini
function estimateReadingTime(text) {
  const wordsPerMinute = 200; // Ortalama okuma hızı
  const words = text.trim().split(/\s+/).length;
  const minutes = words / wordsPerMinute;
  
  const mins = Math.floor(minutes);
  const secs = Math.round((minutes - mins) * 60);
  
  return {
    totalMinutes: minutes.toFixed(2),
    formatted: `${mins} dakika ${secs} saniye`
  };
}

// 11. Detaylı metin raporu
function generateTextReport(text, title = "Metin Analizi") {
  console.log("\n" + "=".repeat(60));
  console.log(`📝 ${title.toUpperCase()}`);
  console.log("=".repeat(60));
  
  // Örnek metin göster
  const preview = text.length > 100 ? text.substring(0, 100) + "..." : text;
  console.log(`\n📄 Metin Önizleme:\n"${preview}"\n`);
  
  // Temel istatistikler
  const stats = getBasicStats(text);
  console.log("📊 Temel İstatistikler:");
  console.log(`  Toplam Karakter: ${stats.totalCharacters}`);
  console.log(`  Boşluksuz Karakter: ${stats.charactersWithoutSpaces}`);
  console.log(`  Kelime Sayısı: ${stats.words}`);
  console.log(`  Cümle Sayısı: ${stats.sentences}`);
  console.log(`  Paragraf Sayısı: ${stats.paragraphs}`);
  console.log(`  Satır Sayısı: ${stats.lines}`);
  
  // Ortalama değerler
  const avgWordLength = calculateAverageWordLength(text);
  const avgWordsPerSentence = stats.sentences > 0 ? (stats.words / stats.sentences).toFixed(2) : 0;
  
  console.log("\n📈 Ortalamalar:");
  console.log(`  Ortalama Kelime Uzunluğu: ${avgWordLength.toFixed(2)} harf`);
  console.log(`  Cümle Başına Kelime: ${avgWordsPerSentence}`);
  
  // Sesli/sessiz harf
  const vowelConsonant = countVowelsConsonants(text);
  console.log("\n🔤 Harf Analizi:");
  console.log(`  Sesli Harf: ${vowelConsonant.vowels}`);
  console.log(`  Sessiz Harf: ${vowelConsonant.consonants}`);
  
  // En sık kullanılan kelimeler
  const commonWords = findMostCommonWords(text, 5);
  console.log("\n🏆 En Sık Kullanılan 5 Kelime:");
  for (let i = 0; i < commonWords.length; i++) {
    console.log(`  ${i + 1}. "${commonWords[i].word}" - ${commonWords[i].count} kez`);
  }
  
  // Okuma süresi
  const readingTime = estimateReadingTime(text);
  console.log(`\n⏱️  Tahmini Okuma Süresi: ${readingTime.formatted}`);
  
  // Palindrome kontrolü
  if (isPalindrome(text)) {
    console.log("\n🔄 Bu metin bir palindrome!");
  }
}

// 12. Metin karşılaştırma
function compareTexts(text1, text2) {
  const stats1 = getBasicStats(text1);
  const stats2 = getBasicStats(text2);
  
  console.log("\n🔄 METİN KARŞILAŞTIRMA:");
  console.log("======================");
  console.log("\nMetin 1 vs Metin 2:");
  console.log(`Karakter: ${stats1.totalCharacters} vs ${stats2.totalCharacters}`);
  console.log(`Kelime: ${stats1.words} vs ${stats2.words}`);
  console.log(`Cümle: ${stats1.sentences} vs ${stats2.sentences}`);
  
  if (stats1.words > stats2.words) {
    console.log("\n📊 Metin 1 daha uzun!");
  } else if (stats2.words > stats1.words) {
    console.log("\n📊 Metin 2 daha uzun!");
  } else {
    console.log("\n📊 İki metin de eşit uzunlukta!");
  }
}

// ============================================
// TEST KODLARI
// ============================================

console.log("📝 METİN ANALİZ ARACI");
console.log("=====================\n");

// Test metni
const sampleText = `
JavaScript öğrenmek çok eğlenceli! JavaScript ile web geliştirme yapabilirsiniz.
JavaScript modern programlama dillerinden biridir. JavaScript her yerde kullanılır.

Değişkenler, fonksiyonlar, diziler ve nesneler JavaScript'in temel yapı taşlarıdır.
Bu kavramları öğrendikten sonra DOM manipülasyonuna geçebilirsiniz.
`;

// Detaylı rapor oluştur
generateTextReport(sampleText, "JavaScript Öğrenme Metni");

// Farklı fonksiyonları test et
console.log("\n🧪 FONKSİYON TESTLERİ:");
console.log("======================");

// Kelime arama
const searchResult = searchWord(sampleText, "JavaScript");
console.log(`\n"JavaScript" kelimesi ${searchResult.count} kez geçiyor.`);

// Harf tipi değişimleri
console.log("\n🔤 Harf Tipi Dönüşümleri:");
const testString = "javascript öğrenmek çok eğlenceli!";
console.log(`Orijinal: ${testString}`);
console.log(`BÜYÜK HARF: ${changeCase(testString, 'upper')}`);
console.log(`küçük harf: ${changeCase(testString, 'lower')}`);
console.log(`Title Case: ${changeCase(testString, 'title')}`);
console.log(`Sentence case: ${changeCase(testString, 'sentence')}`);

// Palindrome testi
console.log("\n🔄 Palindrome Testleri:");
const palindromes = ["ey edip adana da pide ye", "kabak", "javascript", "ama"];
for (let i = 0; i < palindromes.length; i++) {
  const result = isPalindrome(palindromes[i]) ? "✅ Palindrome" : "❌ Değil";
  console.log(`"${palindromes[i]}" - ${result}`);
}

// İki metni karşılaştır
const text1 = "JavaScript çok güçlü bir programlama dilidir.";
const text2 = "Python da popüler bir dildir.";
compareTexts(text1, text2);

console.log("\n💡 İPUCU: Bu aracı geliştirebilirsiniz:");
console.log("- Yazım hatası kontrolü");
console.log("- Metin özetleme");
console.log("- Karakter encoding dönüşümü");
console.log("- Metin şifreleme/şifre çözme");
