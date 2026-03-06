// HTMl id's
let results = document.getElementById("results");
let html = "";

// Current Dates
/* 
let currentYear = currentDate.getFullYear();
let currentMonth = currentDate.getMonth();
console.log(currentMonth);
let currentDay = currentDate.getDay();
console.log(currentDay); */

function calculateAge() {
  // Inputted Dates
  let inputtedDate = document.getElementById("dateInput").value; //2026/01/01
  const birthDate = new Date(inputtedDate + "T12:00:00");
  let currentDate = new Date();

  let years = currentDate.getFullYear() - birthDate.getFullYear();
  console.log(years);
  let months = currentDate.getMonth() - birthDate.getMonth();
  console.log(months);
  let day = currentDate.getDate() - birthDate.getDate();
  console.log(day);

  if (day < 0) {
    months--;
    const lastMonth = new Date(
      currentDate.getFullYear(),
      currentDate.getMonth(),
      0,
    );
    day += lastMonth.getDate();
  }
  if (months < 0) {
    years--;
    months += 12;
  }
  const options = {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  };
  const formattedBirthdate = birthDate.toLocaleDateString("en-US", options);
  html = `
        <p id = "resultTitle"><strong> Your Birthdate: </strong> ${formattedBirthdate}</p>
        <p class = "resultNumber">${years}</p>
        <p> Years </p>
        <div class = "secondResult">
            <p class = "resultNumber">${months}</p>
            <p> Months </p>
            <p class = "resultNumber">${day}
            <p> Days </p>
        </div>
    `;
  results.innerHTML = html;
}
