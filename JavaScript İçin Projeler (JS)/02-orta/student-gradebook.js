/*
===========================================
PROJE 6: ÖĞRENCİ NOT DEFTERİ
===========================================

KAPSANAN KONULAR:
- Objects (Nesneler)
- Arrays (Diziler)
- Functions (Fonksiyonlar)
- Loops (Döngüler)
- Matematiksel işlemler
- Kompleks veri yapıları

AÇIKLAMA:
Öğretmenler için öğrenci not takip sistemi.
Sınav ekleme, not girişi, otomatik ortalama hesaplama,
sınıf analizi ve rapor oluşturma.
*/

// Global veri yapıları
const gradebook = {
  students: [],
  courses: [],
  exams: [],
  studentIdCounter: 1,
  courseIdCounter: 1,
  examIdCounter: 1
};

// 1. Ders ekleme
function addCourse(name, code, credits, coefficient = 1) {
  const course = {
    id: gradebook.courseIdCounter++,
    name: name,
    code: code,
    credits: credits,
    coefficient: coefficient // Ders katsayısı
  };
  
  gradebook.courses.push(course);
  console.log(`✅ Ders eklendi: ${name} (${code})`);
  return course;
}

// 2. Öğrenci ekleme
function addStudent(name, studentNo, classLevel) {
  const student = {
    id: gradebook.studentIdCounter++,
    name: name,
    studentNo: studentNo,
    classLevel: classLevel,
    grades: {} // courseId: { examId: grade }
  };
  
  gradebook.students.push(student);
  console.log(`✅ Öğrenci eklendi: ${name} (${studentNo})`);
  return student;
}

// 3. Sınav ekleme
function addExam(courseId, examName, weight, maxScore = 100) {
  // Dersi bul
  let course = null;
  for (let i = 0; i < gradebook.courses.length; i++) {
    if (gradebook.courses[i].id === courseId) {
      course = gradebook.courses[i];
      break;
    }
  }
  
  if (!course) {
    console.log(`❌ Ders bulunamadı (ID: ${courseId})`);
    return null;
  }
  
  const exam = {
    id: gradebook.examIdCounter++,
    courseId: courseId,
    courseName: course.name,
    examName: examName,
    weight: weight, // %30, %40 gibi
    maxScore: maxScore
  };
  
  gradebook.exams.push(exam);
  console.log(`✅ Sınav eklendi: ${course.name} - ${examName} (%${weight})`);
  return exam;
}

// 4. Not girişi
function enterGrade(studentId, examId, score) {
  // Öğrenciyi bul
  let student = null;
  for (let i = 0; i < gradebook.students.length; i++) {
    if (gradebook.students[i].id === studentId) {
      student = gradebook.students[i];
      break;
    }
  }
  
  if (!student) {
    console.log(`❌ Öğrenci bulunamadı (ID: ${studentId})`);
    return false;
  }
  
  // Sınavı bul
  let exam = null;
  for (let i = 0; i < gradebook.exams.length; i++) {
    if (gradebook.exams[i].id === examId) {
      exam = gradebook.exams[i];
      break;
    }
  }
  
  if (!exam) {
    console.log(`❌ Sınav bulunamadı (ID: ${examId})`);
    return false;
  }
  
  // Maksimum puan kontrolü
  if (score > exam.maxScore) {
    console.log(`❌ Not maksimum puandan (${exam.maxScore}) büyük olamaz!`);
    return false;
  }
  
  if (score < 0) {
    console.log(`❌ Not negatif olamaz!`);
    return false;
  }
  
  // Notu kaydet
  if (!student.grades[exam.courseId]) {
    student.grades[exam.courseId] = {};
  }
  
  student.grades[exam.courseId][examId] = score;
  console.log(`✅ Not girildi: ${student.name} - ${exam.courseName} ${exam.examName}: ${score}`);
  return true;
}

// 5. Öğrencinin ders ortalamasını hesaplama
function calculateCourseAverage(studentId, courseId) {
  let student = null;
  for (let i = 0; i < gradebook.students.length; i++) {
    if (gradebook.students[i].id === studentId) {
      student = gradebook.students[i];
      break;
    }
  }
  
  if (!student || !student.grades[courseId]) {
    return null;
  }
  
  let totalWeightedScore = 0;
  let totalWeight = 0;
  
  // Bu derse ait tüm sınavları bul
  for (let i = 0; i < gradebook.exams.length; i++) {
    const exam = gradebook.exams[i];
    if (exam.courseId === courseId) {
      const grade = student.grades[courseId][exam.id];
      if (grade !== undefined) {
        // 100 üzerinden normalize et
        const normalizedGrade = (grade / exam.maxScore) * 100;
        totalWeightedScore += normalizedGrade * exam.weight;
        totalWeight += exam.weight;
      }
    }
  }
  
  if (totalWeight === 0) {
    return null;
  }
  
  return totalWeightedScore / totalWeight;
}

// 6. Öğrencinin genel ortalamasını hesaplama (GPA)
function calculateGPA(studentId) {
  let student = null;
  for (let i = 0; i < gradebook.students.length; i++) {
    if (gradebook.students[i].id === studentId) {
      student = gradebook.students[i];
      break;
    }
  }
  
  if (!student) {
    return null;
  }
  
  let totalPoints = 0;
  let totalCredits = 0;
  
  // Her ders için ortalama hesapla
  for (let courseId in student.grades) {
    const average = calculateCourseAverage(studentId, parseInt(courseId));
    if (average !== null) {
      // Dersi bul
      for (let i = 0; i < gradebook.courses.length; i++) {
        if (gradebook.courses[i].id === parseInt(courseId)) {
          const course = gradebook.courses[i];
          // Harf notuna çevir ve puan hesapla
          const gradePoint = getGradePoint(average);
          totalPoints += gradePoint * course.credits * course.coefficient;
          totalCredits += course.credits;
          break;
        }
      }
    }
  }
  
  if (totalCredits === 0) {
    return 0;
  }
  
  return totalPoints / totalCredits;
}

// 7. Harf notu ve puan karşılığı
function getLetterGrade(score) {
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

function getGradePoint(score) {
  if (score >= 90) return 4.0;
  if (score >= 85) return 3.5;
  if (score >= 80) return 3.0;
  if (score >= 75) return 2.5;
  if (score >= 70) return 2.0;
  if (score >= 65) return 1.5;
  if (score >= 60) return 1.0;
  if (score >= 50) return 0.5;
  return 0.0;
}

// 8. Öğrenci raporu
function generateStudentReport(studentId) {
  let student = null;
  for (let i = 0; i < gradebook.students.length; i++) {
    if (gradebook.students[i].id === studentId) {
      student = gradebook.students[i];
      break;
    }
  }
  
  if (!student) {
    console.log(`❌ Öğrenci bulunamadı (ID: ${studentId})`);
    return;
  }
  
  console.log("\n" + "=".repeat(70));
  console.log(`📊 ÖĞRENCİ RAPORU: ${student.name.toUpperCase()}`);
  console.log("=".repeat(70));
  console.log(`Öğrenci No: ${student.studentNo}`);
  console.log(`Sınıf: ${student.classLevel}`);
  
  console.log("\n📚 DERSLER:");
  console.log("-".repeat(70));
  
  let hasGrades = false;
  
  for (let courseId in student.grades) {
    hasGrades = true;
    const avg = calculateCourseAverage(studentId, parseInt(courseId));
    
    if (avg !== null) {
      // Dersi bul
      let courseName = "";
      let courseCode = "";
      for (let i = 0; i < gradebook.courses.length; i++) {
        if (gradebook.courses[i].id === parseInt(courseId)) {
          courseName = gradebook.courses[i].name;
          courseCode = gradebook.courses[i].code;
          break;
        }
      }
      
      const letter = getLetterGrade(avg);
      const point = getGradePoint(avg);
      const status = avg >= 60 ? "✅ Geçti" : "❌ Kaldı";
      
      console.log(`\n${courseName} (${courseCode})`);
      console.log(`Ortalama: ${avg.toFixed(2)} | Harf: ${letter} | Puan: ${point} | ${status}`);
      
      // Sınav detayları
      console.log("  Sınavlar:");
      for (let examId in student.grades[courseId]) {
        // Sınavı bul
        for (let i = 0; i < gradebook.exams.length; i++) {
          const exam = gradebook.exams[i];
          if (exam.id === parseInt(examId)) {
            const score = student.grades[courseId][examId];
            const percentage = (score / exam.maxScore * 100).toFixed(1);
            console.log(`    - ${exam.examName}: ${score}/${exam.maxScore} (%${percentage}) [Ağırlık: %${exam.weight}]`);
            break;
          }
        }
      }
    }
  }
  
  if (!hasGrades) {
    console.log("Henüz not girilmemiş.");
  } else {
    const gpa = calculateGPA(studentId);
    console.log("\n" + "=".repeat(70));
    console.log(`🎯 GENEL ORTALAMA (GPA): ${gpa.toFixed(2)} / 4.00`);
    
    if (gpa >= 3.5) {
      console.log("🌟 Onur Öğrencisi!");
    } else if (gpa >= 3.0) {
      console.log("👏 Yüksek Onur!");
    } else if (gpa >= 2.5) {
      console.log("👍 İyi performans!");
    }
  }
}

// 9. Sınıf ortalaması
function calculateClassAverage(courseId) {
  let totalAverage = 0;
  let studentCount = 0;
  
  for (let i = 0; i < gradebook.students.length; i++) {
    const student = gradebook.students[i];
    const avg = calculateCourseAverage(student.id, courseId);
    
    if (avg !== null) {
      totalAverage += avg;
      studentCount++;
    }
  }
  
  if (studentCount === 0) {
    return null;
  }
  
  return totalAverage / studentCount;
}

// 10. Ders raporu
function generateCourseReport(courseId) {
  let course = null;
  for (let i = 0; i < gradebook.courses.length; i++) {
    if (gradebook.courses[i].id === courseId) {
      course = gradebook.courses[i];
      break;
    }
  }
  
  if (!course) {
    console.log(`❌ Ders bulunamadı (ID: ${courseId})`);
    return;
  }
  
  console.log("\n" + "=".repeat(70));
  console.log(`📚 DERS RAPORU: ${course.name.toUpperCase()} (${course.code})`);
  console.log("=".repeat(70));
  
  console.log(`Kredi: ${course.credits}`);
  console.log(`Katsayı: ${course.coefficient}`);
  
  // Öğrenci notlarını topla
  const studentAverages = [];
  
  for (let i = 0; i < gradebook.students.length; i++) {
    const student = gradebook.students[i];
    const avg = calculateCourseAverage(student.id, courseId);
    
    if (avg !== null) {
      studentAverages.push({
        name: student.name,
        studentNo: student.studentNo,
        average: avg,
        letter: getLetterGrade(avg)
      });
    }
  }
  
  if (studentAverages.length === 0) {
    console.log("\nHenüz not girilmemiş.");
    return;
  }
  
  // Sırala (yüksekten düşüğe)
  for (let i = 0; i < studentAverages.length - 1; i++) {
    for (let j = 0; j < studentAverages.length - 1 - i; j++) {
      if (studentAverages[j].average < studentAverages[j + 1].average) {
        const temp = studentAverages[j];
        studentAverages[j] = studentAverages[j + 1];
        studentAverages[j + 1] = temp;
      }
    }
  }
  
  console.log("\n📋 ÖĞRENCİ NOTLARI:");
  console.log("-".repeat(70));
  
  let totalAvg = 0;
  let passCount = 0;
  let failCount = 0;
  
  for (let i = 0; i < studentAverages.length; i++) {
    const s = studentAverages[i];
    const status = s.average >= 60 ? "✅" : "❌";
    console.log(`${i + 1}. ${s.name} (${s.studentNo}): ${s.average.toFixed(2)} [${s.letter}] ${status}`);
    
    totalAvg += s.average;
    if (s.average >= 60) {
      passCount++;
    } else {
      failCount++;
    }
  }
  
  const classAvg = totalAvg / studentAverages.length;
  const passRate = (passCount / studentAverages.length * 100).toFixed(1);
  
  console.log("\n📊 İSTATİSTİKLER:");
  console.log("-".repeat(70));
  console.log(`Toplam Öğrenci: ${studentAverages.length}`);
  console.log(`Sınıf Ortalaması: ${classAvg.toFixed(2)}`);
  console.log(`En Yüksek: ${studentAverages[0].average.toFixed(2)} (${studentAverages[0].name})`);
  console.log(`En Düşük: ${studentAverages[studentAverages.length - 1].average.toFixed(2)} (${studentAverages[studentAverages.length - 1].name})`);
  console.log(`Geçen: ${passCount} (%${passRate})`);
  console.log(`Kalan: ${failCount}`);
}

// 11. En başarılı öğrenciler
function showTopStudents(count = 5) {
  console.log("\n🏆 EN BAŞARILI ÖĞRENCİLER:");
  console.log("=".repeat(70));
  
  const studentGPAs = [];
  
  for (let i = 0; i < gradebook.students.length; i++) {
    const student = gradebook.students[i];
    const gpa = calculateGPA(student.id);
    
    if (gpa > 0) {
      studentGPAs.push({
        name: student.name,
        studentNo: student.studentNo,
        gpa: gpa
      });
    }
  }
  
  if (studentGPAs.length === 0) {
    console.log("Henüz not girilmemiş.");
    return;
  }
  
  // Sırala
  for (let i = 0; i < studentGPAs.length - 1; i++) {
    for (let j = 0; j < studentGPAs.length - 1 - i; j++) {
      if (studentGPAs[j].gpa < studentGPAs[j + 1].gpa) {
        const temp = studentGPAs[j];
        studentGPAs[j] = studentGPAs[j + 1];
        studentGPAs[j + 1] = temp;
      }
    }
  }
  
  for (let i = 0; i < Math.min(count, studentGPAs.length); i++) {
    const s = studentGPAs[i];
    console.log(`${i + 1}. ${s.name} (${s.studentNo}) - GPA: ${s.gpa.toFixed(2)}`);
  }
}

// ============================================
// TEST KODLARI
// ============================================

console.log("📚 ÖĞRENCİ NOT DEFTERİ");
console.log("=======================\n");

// Dersler ekle
const math = addCourse("Matematik", "MAT101", 4, 1.2);
const physics = addCourse("Fizik", "FIZ101", 4, 1.0);
const programming = addCourse("Programlama", "BIL101", 3, 1.0);

// Öğrenciler ekle
const student1 = addStudent("Ahmet Yılmaz", "2024001", "9-A");
const student2 = addStudent("Ayşe Demir", "2024002", "9-A");
const student3 = addStudent("Mehmet Kaya", "2024003", "9-A");

// Sınavlar ekle
const mathVize = addExam(math.id, "Vize", 40);
const mathFinal = addExam(math.id, "Final", 60);

const physicsVize = addExam(physics.id, "Vize", 40);
const physicsFinal = addExam(physics.id, "Final", 60);

const progQuiz1 = addExam(programming.id, "Quiz 1", 10);
const progQuiz2 = addExam(programming.id, "Quiz 2", 10);
const progMidterm = addExam(programming.id, "Ara Sınav", 30);
const progFinal = addExam(programming.id, "Final", 50);

console.log("\n📝 Not girişi yapılıyor...\n");

// Ahmet'in notları
enterGrade(student1.id, mathVize.id, 85);
enterGrade(student1.id, mathFinal.id, 90);
enterGrade(student1.id, physicsVize.id, 75);
enterGrade(student1.id, physicsFinal.id, 80);
enterGrade(student1.id, progQuiz1.id, 95);
enterGrade(student1.id, progQuiz2.id, 90);
enterGrade(student1.id, progMidterm.id, 88);
enterGrade(student1.id, progFinal.id, 92);

// Ayşe'nin notları
enterGrade(student2.id, mathVize.id, 95);
enterGrade(student2.id, mathFinal.id, 98);
enterGrade(student2.id, physicsVize.id, 90);
enterGrade(student2.id, physicsFinal.id, 95);
enterGrade(student2.id, progQuiz1.id, 100);
enterGrade(student2.id, progQuiz2.id, 98);
enterGrade(student2.id, progMidterm.id, 96);
enterGrade(student2.id, progFinal.id, 97);

// Mehmet'in notları
enterGrade(student3.id, mathVize.id, 65);
enterGrade(student3.id, mathFinal.id, 70);
enterGrade(student3.id, physicsVize.id, 60);
enterGrade(student3.id, physicsFinal.id, 65);
enterGrade(student3.id, progQuiz1.id, 75);
enterGrade(student3.id, progQuiz2.id, 70);
enterGrade(student3.id, progMidterm.id, 72);
enterGrade(student3.id, progFinal.id, 68);

// Öğrenci raporları
generateStudentReport(student1.id);
generateStudentReport(student2.id);

// Ders raporu
generateCourseReport(math.id);
generateCourseReport(programming.id);

// En başarılı öğrenciler
showTopStudents(3);

console.log("\n💡 İPUCU: Sistemi geliştirebilirsiniz:");
console.log("- Devamsızlık takibi");
console.log("- Ödev ve proje notları");
console.log("- Not grafiği (ASCII art ile)");
console.log("- Velilere rapor gönderme");
console.log("- Not dağılımı analizi");
