/*
===========================================
PROJE 2: NOT HESAPLAMA SİSTEMİ
===========================================

KAPSANAN KONULAR:
- Numbers (Sayılar)
- Booleans (Boolean değerler)
- Functions (Fonksiyonlar)
- Arrays (Diziler)
- Conditionals (Koşullu ifadeler)
- Loops (Döngüler)

AÇIKLAMA:
Öğrenci notlarını hesaplayan ve analiz eden bir sistem.
Ortalama hesaplama, harf notu belirleme ve geçme/kalma durumu kontrolü.
*/

// 1. Harf notu hesaplama fonksiyonu
function calculateLetterGrade(score) {
  if (score < 0 || score > 100) {
    return "Geçersiz not!";
  }
  
  if (score >= 90) return "AA";
  if (score >= 85) return "BA";
  if (score >= 80) return "BB";
  if (score >= 75) return "CB";
  if (score >= 70) return "CC";
  if (score >= 65) return "DC";
  if (score >= 60) return "DD";
  if (score >= 50) return "FD";
  return "FF";
}

// 2. Geçme durumu kontrolü
function isPassing(score) {
  return score >= 60;
}

// 3. Dizideki notların ortalamasını hesaplama
function calculateAverage(grades) {
  if (grades.length === 0) {
    return 0;
  }
  
  let sum = 0;
  for (let i = 0; i < grades.length; i++) {
    sum += grades[i];
  }
  
  return sum / grades.length;
}

// 4. En yüksek ve en düşük notu bulma
function findMinMax(grades) {
  if (grades.length === 0) {
    return { min: 0, max: 0 };
  }
  
  let min = grades[0];
  let max = grades[0];
  
  for (let i = 1; i < grades.length; i++) {
    if (grades[i] < min) {
      min = grades[i];
    }
    if (grades[i] > max) {
      max = grades[i];
    }
  }
  
  return { min: min, max: max };
}

// 5. Geçen ve kalan öğrenci sayısını hesaplama
function countPassFail(grades) {
  let passed = 0;
  let failed = 0;
  
  for (let i = 0; i < grades.length; i++) {
    if (isPassing(grades[i])) {
      passed++;
    } else {
      failed++;
    }
  }
  
  return { passed: passed, failed: failed };
}

// 6. Standart sapma hesaplama
function calculateStandardDeviation(grades) {
  if (grades.length === 0) return 0;
  
  const average = calculateAverage(grades);
  let sumOfSquares = 0;
  
  for (let i = 0; i < grades.length; i++) {
    const difference = grades[i] - average;
    sumOfSquares += difference * difference;
  }
  
  const variance = sumOfSquares / grades.length;
  return Math.sqrt(variance);
}

// 7. Harf notuna göre sınıflandırma
function classifyByLetterGrade(grades) {
  const classification = {
    AA: 0,
    BA: 0,
    BB: 0,
    CB: 0,
    CC: 0,
    DC: 0,
    DD: 0,
    FD: 0,
    FF: 0
  };
  
  for (let i = 0; i < grades.length; i++) {
    const letter = calculateLetterGrade(grades[i]);
    if (classification[letter] !== undefined) {
      classification[letter]++;
    }
  }
  
  return classification;
}

// 8. Detaylı öğrenci raporu
function generateStudentReport(name, grades) {
  console.log("\n" + "=".repeat(50));
  console.log(`📊 ${name.toUpperCase()} İÇİN DETAYLI RAPOR`);
  console.log("=".repeat(50));
  
  console.log("\n📝 Notlar:");
  for (let i = 0; i < grades.length; i++) {
    const letter = calculateLetterGrade(grades[i]);
    const status = isPassing(grades[i]) ? "✅ Geçti" : "❌ Kaldı";
    console.log(`  Sınav ${i + 1}: ${grades[i]} - Harf: ${letter} - ${status}`);
  }
  
  const average = calculateAverage(grades);
  const letterGrade = calculateLetterGrade(average);
  const minMax = findMinMax(grades);
  const passStatus = isPassing(average) ? "✅ GEÇTİ" : "❌ KALDI";
  
  console.log("\n📈 İstatistikler:");
  console.log(`  Ortalama: ${average.toFixed(2)}`);
  console.log(`  Harf Notu: ${letterGrade}`);
  console.log(`  En Yüksek Not: ${minMax.max}`);
  console.log(`  En Düşük Not: ${minMax.min}`);
  console.log(`  Durum: ${passStatus}`);
  
  // Performans değerlendirmesi
  console.log("\n💬 Değerlendirme:");
  if (average >= 90) {
    console.log("  Mükemmel performans! 🌟");
  } else if (average >= 80) {
    console.log("  Çok iyi! Böyle devam et! 👏");
  } else if (average >= 70) {
    console.log("  İyi bir performans. 👍");
  } else if (average >= 60) {
    console.log("  Geçer not ama gelişmeye açık. 📚");
  } else {
    console.log("  Daha fazla çalışma gerekiyor. 💪");
  }
}

// 9. Sınıf raporu oluşturma
function generateClassReport(students) {
  console.log("\n" + "=".repeat(50));
  console.log("📊 SINIF RAPORU");
  console.log("=".repeat(50));
  
  if (students.length === 0) {
    console.log("Sınıfta öğrenci yok!");
    return;
  }
  
  let allGrades = [];
  let totalAverage = 0;
  
  // Her öğrencinin bilgilerini topla
  for (let i = 0; i < students.length; i++) {
    const student = students[i];
    const average = calculateAverage(student.grades);
    totalAverage += average;
    
    // Tüm notları birleştir
    for (let j = 0; j < student.grades.length; j++) {
      allGrades.push(student.grades[j]);
    }
    
    const status = isPassing(average) ? "✅" : "❌";
    console.log(`${status} ${student.name}: Ort: ${average.toFixed(2)} - Harf: ${calculateLetterGrade(average)}`);
  }
  
  // Sınıf ortalaması
  const classAverage = totalAverage / students.length;
  const passFailCount = countPassFail(allGrades);
  const letterDistribution = classifyByLetterGrade(allGrades);
  const minMax = findMinMax(allGrades);
  const stdDev = calculateStandardDeviation(allGrades);
  
  console.log("\n📊 Sınıf İstatistikleri:");
  console.log(`  Toplam Öğrenci: ${students.length}`);
  console.log(`  Sınıf Ortalaması: ${classAverage.toFixed(2)}`);
  console.log(`  En Yüksek Not: ${minMax.max}`);
  console.log(`  En Düşük Not: ${minMax.min}`);
  console.log(`  Standart Sapma: ${stdDev.toFixed(2)}`);
  console.log(`  Geçen Öğrenci: ${passFailCount.passed}`);
  console.log(`  Kalan Öğrenci: ${passFailCount.failed}`);
  
  console.log("\n📈 Harf Notu Dağılımı:");
  for (let grade in letterDistribution) {
    if (letterDistribution[grade] > 0) {
      const percentage = (letterDistribution[grade] / allGrades.length * 100).toFixed(1);
      console.log(`  ${grade}: ${letterDistribution[grade]} (${percentage}%)`);
    }
  }
}

// 10. Not karşılaştırma
function compareStudents(student1, student2) {
  const avg1 = calculateAverage(student1.grades);
  const avg2 = calculateAverage(student2.grades);
  
  console.log("\n🔄 KARŞILAŞTIRMA:");
  console.log("=================");
  console.log(`${student1.name}: ${avg1.toFixed(2)} (${calculateLetterGrade(avg1)})`);
  console.log(`${student2.name}: ${avg2.toFixed(2)} (${calculateLetterGrade(avg2)})`);
  
  if (avg1 > avg2) {
    const difference = avg1 - avg2;
    console.log(`\n🏆 ${student1.name}, ${student2.name}'dan ${difference.toFixed(2)} puan daha başarılı!`);
  } else if (avg2 > avg1) {
    const difference = avg2 - avg1;
    console.log(`\n🏆 ${student2.name}, ${student1.name}'dan ${difference.toFixed(2)} puan daha başarılı!`);
  } else {
    console.log("\n🤝 İki öğrenci de eşit performans göstermiş!");
  }
}

// ============================================
// TEST KODLARI
// ============================================

console.log("🎓 NOT HESAPLAMA SİSTEMİ");
console.log("=========================\n");

// Tek bir öğrenci için test
const ahmetNotes = [85, 92, 78, 88, 95];
generateStudentReport("Ahmet Yılmaz", ahmetNotes);

// Birden fazla öğrenci için sınıf raporu
const students = [
  { name: "Ahmet Yılmaz", grades: [85, 92, 78, 88, 95] },
  { name: "Ayşe Demir", grades: [72, 68, 75, 70, 73] },
  { name: "Mehmet Kaya", grades: [55, 60, 58, 52, 59] },
  { name: "Fatma Şahin", grades: [95, 98, 96, 94, 97] },
  { name: "Can Öztürk", grades: [45, 50, 48, 42, 47] }
];

generateClassReport(students);

// İki öğrenciyi karşılaştır
compareStudents(students[0], students[3]);

// Bazı fonksiyonları ayrı ayrı test et
console.log("\n🧪 FONKSİYON TESTLERİ:");
console.log("=====================");

const testGrades = [75, 80, 65, 90, 85];
console.log("Test notları:", testGrades);
console.log("Ortalama:", calculateAverage(testGrades).toFixed(2));
console.log("Harf Notu:", calculateLetterGrade(calculateAverage(testGrades)));
console.log("Min/Max:", findMinMax(testGrades));
console.log("Geçen/Kalan:", countPassFail(testGrades));
console.log("Standart Sapma:", calculateStandardDeviation(testGrades).toFixed(2));

console.log("\n💡 İPUCU: Bu sistemi geliştirebilirsiniz:");
console.log("- Ağırlıklı ortalama hesaplama");
console.log("- Bütünleme sınavı ekleme");
console.log("- Devamsızlık hesaplama");
console.log("- Grafik oluşturma (string'lerle)");
