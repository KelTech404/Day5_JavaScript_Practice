const { testerName } = require("./testerName");

//Day 5 PRACTICE: Variables and DataTypes in JavaScript
const courseName = "30 Days of Automation";
let isEnrolled = true;
let tools =["Git", "VS Code", "Playwright"];
let profile = [{
    Name: testerName,
    course: courseName, 
    favoriteTool: tools,
}];
console.log('Welcome ' + testerName + ' to ' + courseName);
console.log('Enrolled:', isEnrolled);
console.log('Tools:', tools);
console.log('Profile:', profile);
