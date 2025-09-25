

let students = [];
let grades = [];

// This code is ADD studdent
function addStut (name, grade) {
    if (grade < 0 || grade > 100) {
        console.log(`You enter wrong grade for ${name}, You must be enter range of 0 to 100`);
        return; // This code is just stop the wrong input you are enter
    }

    if (students.includes(name)) {
        console.log(`This student name is ${name} registered!`);
        return;
    }
    students.push(name);
    grades.push(grade);
}

// This code is calculate the average of the students
function printAvg(){
    let stuTotal = 0;
    for (let i of grades) {
        stuTotal = stuTotal + i;
    }

    let avg = (stuTotal / grades.length).toFixed(2);
    console.log(`The average grade for the class is ${avg}`);

}

// This code I use it to identify the student with the top
function topStu() {
    let top = Math.max(...grades);
    let gradeNo = grades.indexOf(top);
    console.log(`The student in the top in class is ${students[gradeNo]} | ${top}`);

}

// This code I use it to identify the student with the bottom

function botStu(){
    let lower = Math.min(...grades);
    let gradeNo = grades.indexOf(lower);
    console.log(`The student in the bottom in class is ${students[gradeNo]} | ${lower}`);
}

// This code is use for categorizer of grade
// (score >= 80 || score == 89)
function gradeCat(score){
    if (score >= 70 && score <= 100) {
        return "A";
    } else if (score >= 60 && score <= 69) {
        return "B";
    } else if (score >= 50 && score <= 59) {
        return "C";
    } else if (score >= 45 && score <= 49) {
        return "D";
    } else {
        return "F";
    }
    
}

// Report Generator

function repGen(){
    if (students.length === 0 ) {
        console.log("Number of stusents in the system");
        return;
    }

    let showMe = students.map((key, value) => ({
        name: key,
        grade: grades[value],
        gradeCategory: gradeCat(grades[value])
    }));

    showMe.sort((x, y) => x.grade - y.grade);

    console.log("\n Summary of my Class Report");
    console.log("")
    console.log("Name\t\t\t\tGrade\tGrade Category");


    for (let gradeItem of showMe) {
        console.log(`${gradeItem.name}\t | ${gradeItem.grade} \t | ${gradeItem.gradeCategory}`);
    }

    console.log("");

    printAvg();
    topStu();
    botStu();
}


addStut("Abdullahi Badrudeen", 100);
addStut("Saka Idris", 67);
addStut("Bagbomse Janet", 53);
addStut("Animashanu Sefiu", 40);

repGen()