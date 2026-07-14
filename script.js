// DOM elements
const twelveHrFormat = document.getElementById("twelveHr");
const twentyFourHrFormat = document.getElementById("twentyFourHr");
let hour = document.getElementById("hour");
let min = document.getElementById("minute");
let sec = document.getElementById("second");
let type = document.querySelector(".type");
let date = document.getElementById("date");
let month = document.getElementById("month");
let year = document.getElementById("year");
let day = document.getElementById("day");
const toggleBtn = document.querySelector(".top-right");

let days = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];
let months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];
let isTwentyFourHourFormat = true;

function clock() {
  // time
  let now = new Date();
  let nowHour = now.getHours();
  let nowMin = now.getMinutes();
  let nowSec = now.getSeconds();
  let nowDate = now.getDate();
  let nowMonth = now.getMonth();
  let nowDay = now.getDay();
  let nowYear = now.getFullYear();

  let displayHour = nowHour;

  // AM & PM solution
  if (!isTwentyFourHourFormat) {
    if (displayHour >= 12) {
    type.textContent = "PM";
  } else {
    type.textContent = "AM";
  }
  } else {
    type.textContent = ''
  }

  // 24hr and 12hr format solution
  if (!isTwentyFourHourFormat) {
    if (displayHour === 0) {
      displayHour = 12;
    }
    if (displayHour > 12) {
      displayHour = displayHour - 12;
    }
  }

  hour.textContent = displayHour <= 9 ? '0'+displayHour : displayHour;
  min.textContent = nowMin <= 9 ? '0'+nowMin : nowMin;
  sec.textContent = nowSec <= 9 ? '0'+nowSec: nowSec;
  date.textContent = nowDate+',';
  month.textContent = months[nowMonth];
  day.textContent = days[nowDay];
  year.textContent = nowYear;
}

toggleBtn.addEventListener("click", ()=>{
  isTwentyFourHourFormat = !isTwentyFourHourFormat;

  if (isTwentyFourHourFormat) {
    twelveHrFormat.classList.remove("format-active")
    twentyFourHrFormat.classList.add("format-active")
  } else {
    twentyFourHrFormat.classList.remove("format-active")
    twelveHrFormat.classList.add("format-active")
  }
})

setInterval(clock, 1000);
