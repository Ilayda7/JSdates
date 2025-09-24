// Date objects = objects that contain values that represent dates and times 
//                These data object can be changed and formatted

// date(year, month, day, houe, minute, second, ms)

//const date = new Date(2025, 8, 24, 2, 3, 4, 5);

// const date = new Date("2025-01-02T12:00:00Z";) // another format for date


const date = new Date();

const year = date.getFullYear();
const month = date.getMonth();
const day = date.getDate();
const hour = date.getHours();
const minutes = date.getMinutes();
const seconds = date.getSeconds();
const dayOfWeek = date.getDay();

console.log(dayOfWeek);

date.setFullYear(2025);
date.setMonth(8);
date.setDate(24);
date.setHours(3);
date.setMinutes(4);
date.setSeconds(5);
date.setMilliseconds(6);

console.log(date);

const date1 = new Date("2023-12-31");
const date2 = new Date("2024-01-01");

if(date2 > date1){
    console.log("HAPPY NEW YEAR!");
}