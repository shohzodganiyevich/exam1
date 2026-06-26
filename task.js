// Group Words by Anagrams
// Input: ["bat", "tab", "tap", "pat", "cat"]
// Output: [["bat", "tab"], ["tap", "pat"], ["cat"]]

function groupWordsAnagrams(arr) {
  let res = [];
  for (const e of arr) {
    let words = e.split("");
    words.sort();
    let resim = words.join("");
    console.log(resim);
    res.push(resim);
  }
  console.log(res);
}
// groupWordsAnagrams(["bat", "tab", "tap", "pat", "cat"])

//-------------------------------------------------------------

//  Sort by Frequency
// Input: [4,1,2,1,2,3,3,3] → Output: [3,3,3,1,1,2,2,4]

function sortbyFrequency(arr) {
  arr.sort();
  console.log(arr);
  let myMap = new Map();
  for (let i = 0; i < arr.length; i++) {
    let cnt = 0;
    for (const ch of arr) {
      if (arr[i] == ch) {
        cnt++;
      }
    }
    myMap.set(arr[i], cnt);
  }
  console.log(myMap);
}

// sortbyFrequency([4,1,2,1,2,3,3,3])

//-------------------------------------------------------------

// Rotate Array (k times)
// Input: [1,2,3,4,5,6,7], k = 3 → Output: [5,6,7,1,2,3,4]

function rotateArray(arr, k) {
  let olcham = arr.length;
  for (let i = 0; i < k; i++) {
    arr.unshift(arr[olcham - 1]);
    arr.pop();
  }
  console.log(arr);
}
// rotateArray([1,2,3,4,5,6,7],3)

//--------------------------------------------------------------

// Check if Two Strings are Isomorphic
// egg = add  //true
// hello = salom //false

//----------------------------------------------------------------

// Find Common Elements in Two Arrays
// Input: [1, 2, 3] and [2, 3, 4] → Output: [2, 3]

function findCommonElements(ar1, ar2) {
  let res = [];
  for (const element of ar1) {
    if (ar2.includes(element)) {
      res.push(element);
    }
  }
  console.log(res);
}
// findCommonElements([1, 2, 3],[2, 3, 4])

//-------------------------------------------------------------------

// Find Majority Element
// Input: [3, 3, 4, 2, 3, 3, 3] → Output: 3

function findMajorityElement(arr) {
  let nat;
  let max = 0;
  for (const element of arr) {
    let check = 0;
    for (const eee of arr) {
      if (element == eee) {
        check++;
      }
    }
    if (max < check) {
      max = check;
      nat = element;
    }
  }
  console.log(nat);
}
// findMajorityElement([3, 3, 4, 2, 3, 3, 3, 4, 5, 4, 5, 4, 4, 4, 4, 4, 4, 4, 4]);

//-------------------------------------------------------------------

// Remove K Digits to Get Smallest Number
// Input: num = "1432219", k = 3 → Output: "1219"

// Email checker
// Input: hello@loremipsum → Output: false
// Input: hello@lorem.ipsum → Output: true
// Input: he.llo@loremipsum. → Output: false
// Input: @hello.loremipsum → Output: false
// Input: @helloloremipsum → Output: false
// Input: hello.lor@emipsum → Output: false
// Input: hello@world.com → Output: true

function emailChecker(email) {
  let arr = email.split("");
  if (arr[0] == "@") {
    return false;
  }
  let sobin;
  let nuqtain;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] == "@") {
      sobin = i;
    }
    if (arr[i] == ".") {
      nuqtain = i;
    }
  }
  return sobin < nuqtain;
}

// console.log(emailChecker("he@llo.loremipsum"));

//--------------------------------------------------------------------------

// Function numberlardan iborat array qabul qiladi va juft indexdagi numberlarni array orqasiga qo'shib qaytaradi.
// Example:Function([1,2,3,4]) => [1,2,3,4, 1, 3]  1 va 3 qo'shilganining sababi ularning indexi juft yani 1 bu 0-indexda 3 esa 2-indexda

function juftindexlarniqoshish(arr) {
  let ms = arr.concat([]);
  for (let i = 0; i < arr.length; i++) {
    if (i % 2 == 0) {
      ms.push(arr[i]);
    }
  }
  console.log(ms);
}
// juftindexlarniqoshish([1, 2, 3, 4]);

//------------------------------------------------------------------------------

// Function array va string qabul qiladi. Qabul qilingan string array ichida qancha marotaba qaytarilganini sanaydi
// Example: function(["hello", "string hello", "woreld is beautiful"], "e") => "e" harfi arrayda 4 marta ishlatilgan.

function symbolCount(arr, str) {
  let cnt = 0;
  for (const element of arr) {
    for (const eeee of element) {
      if (str == eeee) {
        cnt++;
      }
    }
  }
  console.log(cnt);
}

symbolCount(["hello", "string hello", "woreld is beautiful"], "e")

//-------------------------------------------------------------------------------------------------------

// Function stringda so'z qabul qiladi, boshidagi va oxiridagi ikta harfni katta yozuvda chiqarib beradi. functionga 8 tadan kam so'z kiritib bo'lmasin!!!
// Example: function("javascript") => "JAvascriPT", function("java") => error:8 tadan kam harf kiritildi

function harfniKattaQilish(str) {
  if (str.length < 8) {
    return "8 tadan kam harf kiritildi";
  }
  let arrr = str.split("");
  let l = arrr.length;
  let a = arrr[0].toUpperCase();
  arrr[0] = a;
  let b = arrr[1].toUpperCase();
  arrr[1] = b;
  let c = arrr[l - 2].toUpperCase();
  arrr[l - 2] = c;
  let d = arrr[l - 1].toUpperCase();
  arrr[l - 1] = d;
  let sss = arrr.join("");
  return sss;
}
// console.log(harfniKattaQilish("javascript"));

//-----------------------------------------------------------------------------------------------------

// function 2 ta kun qabul qiladi (stringda NUMBER EMAS!) , shu ikta kun orasida nechchi soat bor ekanini qaytaradi.
// Example: function("25-october", "oktyabrning 27chisi") => "25-october" va "oktyabrning 27chisi" orasida 48 soat vaqt bor.  function ichiga qiymat hohlagan ko'rinishda string tarzda beriladi exampledagidek!!!
