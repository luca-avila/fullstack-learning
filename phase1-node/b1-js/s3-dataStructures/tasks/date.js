// https://javascript.info/task/new-date

let date1 = new Date(2012, 2, 20, 3, 12);
console.log(date1);

// https://javascript.info/task/get-week-day

function getWeekDay(day) {
  const days =  {
    0: "SU",
    1: "MO",
    2: "TU",
    3: "WE",
    4: "TH",
    5: "FR",
    6: "SA"
  };

  return days[day.getDay()];

}

let date2 = new Date(2012, 0, 3);
console.log(getWeekDay(date2));

// https://javascript.info/task/weekday

function getLocalDay(date) {
  if (date.getDay() === 0) {
    return 7
  }

  return date.getDay();
}

console.log(getLocalDay(date2));
