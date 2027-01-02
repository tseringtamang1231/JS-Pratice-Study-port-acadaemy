  // student management system: 
  // 1. Add a new student.
  // 2. Display all students.
  // 3. Search for a student by ID.   
  // 4. Update student marks.
  // 5. Calculate total marks and percentage.
  // 6. Determine pass or fail.
  // 7. Assign grades.
  // 8. Display the student with the highest percentage.
  // 9. Count how many students passed and failed.
  // 10. Display a summary report.

  let students = {
  //   101: {
  //     name: "Ram",
  //     age: 19,
  //     marks: {
  //       Englsih: 75,
  //       Nepali: 60,
  //       Computer: 90,
  //     },
  //   },
  //   102: {
  //     name: "Sita",
  //     age: 20,
  //     marks: {
  //       Englsih: 55,
  //       Nepali: 80,
  //       Computer: 89,
  //     },
  //   },
  //   103: {
  //     name: "hari",
  //     age: 21,
  //     marks: {
  //       Englsih: 75,
  //       Nepali: 50,
  //       Computer: 47,
  //     },
  //   },
  };

  //total marks
  function total_marks(student) {
    let total = 0;
    for (let subject in student.marks) {
      total += student.marks[subject];
    }
    return total;
  }
  // percentage
  function calculatePercentage(student) {
    let total = total_marks(student);
    let totalSubject = Object.keys(student).length;
    let totalMarks = totalSubject * 100;
    return (total / totalMarks) * 100;
  }

  // pass or fail
  function checkResult(student) {
    for (let subject in student.marks) {
      if (student.marks[subject] < 40) {
        return "fail";
      }
    }
    return "pass";
  }

  // calculate grade

  function calculateGrade(student) {
    let percentage = calculatePercentage(student);
    if (checkResult(student) === "fail") {
      return "F";
    }

    if (percentage >= 90) {
      return "A+";
    } else if (percentage >= 80) {
      return "A";
    } else if (percentage >= 70) {
      return "B";
    } else if (percentage >= 60) {
      return "C";
    } else if (percentage >= 50) {
      return "D";
    } else if (percentage >= 40) {
      return "E";
    } else {
      return "F";
    }
  }
  // console.log(calculateGrade(students[101]));

  // add student ;
  function addstudent() {
    let id = prompt("Enter student id:");
    if (id === null || id.trim() === "") {
      console.log("Invalid students id ");
      return;
    }
    let name = prompt("Enter student name:");
    let age = Number(prompt("Enter student age:"));
    if (name === null || name.trim() === "" || age <= 0 ||!Number.isInteger(age)) {
      console.log("Invalid student information");
      return;
    }
    let english = Number(prompt("Enter marks in English:"));
    let nepali = Number(prompt("Enter marks in Nepali:"));
    let computer = Number(prompt("Enter marks in Computer:"));
    students[id] = {
      name: name,
      age: age,
      marks: {
        English: english,
        Nepali: nepali,
        Computer: computer,
      },
    }
    console.log("Students added succesfully ");
    
  }
  // if id xa vane paila dheki already exist vane 

  // display student name
  function displayStudent() {
      console.log("all students:");
      if (Object.keys(students).length === 0) {
          console.log("No students found.");
          return;
      }
      for (let id in students) { 
          let student = students[id];
          console.log("-------------------------------");
          console.log("id" , id);
          console.log("Name",student.name);
          console.log("Age",student.age);
          console.log("Marks",student.marks);
          console.log("totalMarks", total_marks(student));
          console.log("Percentage", calculatePercentage(student).toFixed(0),"%");
          console.log("Result", checkResult(student));
          console.log("Grade", calculateGrade(student));
          
          
      }
      
  }
  displayStudent();