 const courseCodeInput = document.getElementById("courseCode");
  const courseUnitInput = document.getElementById("courseUnit");
  const courseGradeSelect = document.getElementById("courseGrade");
  const addBtn = document.getElementById("addBtn"); 
  const resetBtn = document.getElementById("resetBtn"); 
  const courseList = document.getElementById("courseList");
  const gpaResult = document.getElementById("gpaResult"); 

   let totalUnits = 0; 
   let totalPoints = 0; 
   const gradeScale = {
    A: 5, 
    B: 4, 
    C: 3, 
    D: 2, 
    E: 1, 
    F: 0
   }; 
      
    function updateCGPA() {
      const classDisplay = document.getElementById("classDisplay"); 

       if (totalUnits === 0 ) {
        gpaResult.textContent = "0.00"; 
        classDisplay.textContent = ""; 
       } else {
        const cgpa = totalPoints / totalUnits; 
        gpaResult.textContent = cgpa.toFixed(2); 

        if (cgpa >= 4.50) {
          classDisplay.textContent = "First Class Honours"; 
          classDisplay.style.color = "#0f5132"; 
        } else if (cgpa >= 3.50) {
          classDisplay.textContent = "Second Class Upper (2: 1)"; 
          classDisplay.style.color = "#1d4ed8"
        } else if (cgpa >= 2.40) {
          classDisplay.textContent = "Second Class Lower (2:2)"; 
          classDisplay.style.color = "#b45309"; 
        } else if (cgpa >= 1.50) {
          classDisplay.textContent = "Third Class"; 
          classDisplay.style.color = "#c2410c"; 
        } else {
           classDisplay.textContent = "Pass / Probation"; 
          classDisplay.style.color = "#b91c1c"; 
        }
       }
    }
   //4. Listen for button click
   addBtn. addEventListener("click", function () {
     const code = courseCodeInput.value.trim(); 
     const unit = Number(courseUnitInput.value);
     const grade = courseGradeSelect.value; 

       // Basic validation: stop if imputs are empty or valid 
    if (code === "" || unit <= 0) {
      alert("please enter a valid course code and unit."); 
      return; 
    }
    // Calculate grade points and update totals 
    const point = gradeScale[grade] * unit; 
    totalUnits += unit; 
    totalPoints += point; 
   // Add the course to the liston the page
   const li = document.createElement("li"); 
   li.textContent = `${code} - ${unit} Unit(s) - Grade: ${grade}`; 

     const removeBtn = document.createElement("button")
     removeBtn.textContent = "Remove"; 
     removeBtn.addEventListener("click", function() {
      totalUnits -= unit; 
      totalPoints -= point; 
      li.remove(); 
      updateCGPA(); 
     })
   li.appendChild(removeBtn); 
   courseList.appendChild(li); 

    updateCGPA(); 
   // Calculate and display Updated GPA/CGPA
    const cgpa = (totalPoints / totalUnits)
    gpaResult.textContent = cgpa.toFixed(2); 
    // Clear inputs for the next course
     courseCodeInput.value = ""; 
     courseUnitInput.value = ""; 
   }); 
       resetBtn.addEventListener("click", function() {
        totalUnits = 0; 
        totalPoints = 0; 
        courseList.innerHTML = ""; 
        updateCGPA(); 
       })

   
     