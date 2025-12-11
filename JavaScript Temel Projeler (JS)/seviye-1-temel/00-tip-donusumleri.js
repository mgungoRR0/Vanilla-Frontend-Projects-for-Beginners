console.log("===== Tip Dönüştürme Örnekleri =====");

// 1
console.log("", 1, "+ 0 =", "" + 1 + 0);
// "" + 1 = "1", sonra "1" + 0 = "10"

// 2
console.log('"" - 1 + 0 =', "" - 1 + 0);
// "" → 0, 0 - 1 = -1, -1 + 0 = -1

// 3
console.log("true + false =", true + false);
// true → 1, false → 0 → sonuç 1

// 4
console.log('6 / "3" =', 6 / "3");
// "3" → 3, 6 / 3 = 2

// 5
console.log('"2" * "3" =', "2" * "3");
// ikisi de sayı olur → 2 * 3 = 6

// 6
console.log("4 + 5 + 'px' =", 4 + 5 + "px");
// 4 + 5 = 9, sonra "9" + "px" = "9px"

// 7
console.log('"$" + 4 + 5 =', "$" + 4 + 5);
// "$" + 4 = "$4", sonra "$4" + 5 = "$45"

// 8
console.log('"4" - 2 =', "4" - 2);
// "4" → 4, 4 - 2 = 2

// 9
console.log('"4px" - 2 =', "4px" - 2);
// "4px" number olamaz → NaN

// 10
console.log("7 / 0 =", 7 / 0);
// Infinity

// 11
console.log('"-9\\n" + 5 =', "-9\n" + 5);
// string concatenation, satır atlar

// 12
console.log('"-9\\n" - 5 =', "-9\n" - 5);
// "-9\n" → -9, -9 - 5 = -14

// 13
console.log("null + 1 =", null + 1);
// null → 0, 0 + 1 = 1

// 14
console.log("undefined + 1 =", undefined + 1);
// undefined → NaN, NaN + 1 = NaN

console.log("===== Bitti =====");
