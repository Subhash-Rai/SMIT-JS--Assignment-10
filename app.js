///..... for loops.....///
//.....Chapter-18.....//

var primerycolor = [
  "red",
  "green",
  "blue",
  "yellow",
  "white",
];

var colorFromUser = prompt("Check, Is it Primary color ?");
var isNotFound = true;

for (var i = 0; i <= primerycolor.length - 1; i++) {
  var rank = i + 1;
  if (colorFromUser === primerycolor[i]) {
    var rank = i + 1;
    isNotFound = false;

    alert(
      colorFromUser + " It is Primerycolor " +
      rank
    );
  }
}

if (isNotFound) {
  alert(colorFromUser + " it is no Primerycolor ");
}


///..... for loops : Flags, Booleans, array length,and loopus interruptus.....///
//......Chapter-19.....//

function searchInArray(arr, target) {
  let found = false;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) {
      console.log(`Target ${target} found at index  ${i}.`);
      found = true;
      break;
    }
  }
  if (!found) {
    console.log(`Target ${target} not found in the array.`);
  }
}

const numbers = [10, 20, 30, 40, 50];
searchInArray(numbers, 30);
searchInArray(numbers, 60);
function processItems(items) {
  let processEven = true;
  for (let i = 0; i < items.length; i++) {
    if (processEven && items[i] % 2 === 0) {
      console.log(`even item: ${items[i]}`);
    } else if (!processEven && items[i] % 2 !== 0) {
      console.log(`odd item: ${items[i]}`);
    }
  }
}

const data = [1, 2, 3, 4, 5, 6];
console.log("\neven numbers:");
processItems(data);

console.log("\n odd numbers:");
processItems(data.map(item => item + 1));



///.....for loops nested.....///
//.....Chapter-20.....//


console.log("-- Multiplication Table (2-to-4) --");

for (let i = 2; i <= 4; i++) {

  for (let j = 1; j <= 10; j++) {
    const product = i * j;

    console.log(`${i} x ${j} = ${product}`);
  }

  console.log("_____________");
}

// second code of nested loops//

const mainName = "Ayesha";
const otherNames = ["Sadqiue", "Rehman", "Qureshi", "Khan", "Akram", "Ayan"];

for (let i = 0; i < 1; i++) {
  for (let j = 0; j < otherNames.length; j++) {
    console.log(mainName + " " + otherNames[j]);
  }
}


// third code of nested loops//

const firstNames = [
  "Aslam",
  "Ayan",
  "Akram",
  "Asgar",
  "Ayaz",
  "Faraz",
  "Fahran",
];

const lastNames = [
  "Faqeer",
  "Atif",
  "Qureshi",
  "Khan",
  "Farquee",
  "Shareef",
  "Ahamad",
];

for (var i = 1; i < firstNames.length; i++) {
  console.log("firstName's no.", i);
  for (var j = 1; j < lastNames.length; j++) {
    console.log("lastName's no.", j);
    console.log(firstNames[i] + " " + lastNames[j]);

  }
  console.log("_________________ ");
}
console.log("______________________________________________________________");



const subjects = [
  "English",
  "Physics",
  "Chemistry",
  "Biology",
  "Ethics",
];

const teachers = [
  "Aslam",
  "Rahul",
  "Ali",

];

for (var i = 1; i < subjects.length; i++) {
  console.log("Day - Monday and Saturday")
  console.log("Subjects No. ", i);
  for (var j = 1; j < teachers.length; j++) {
    console.log("Teachers No. ", j);

    console.log(subjects[i] + ":" + teachers[j]);
  }

  console.log("___________________")
}
console.log("______________________________________________________________");


const names = [
  "Atif",
  "Assad",
  "Subhash",
  "Aslam",
  "Gani",
];

const province = [
  "Sindhi",
];


for (var i = 0; i < names.length; i++) {
  console.log("Name", "--", i);
  for (var j = 0; j < province.length; j++) {
    console.log("Province", "--", j);

    console.log(names[i] + " " + province[j]);
  }

  console.log("___________________");
}
console.log("______________________________________________________________");

