//declare variables

function displayCurrentDate(){
    const today = new Date();

    const days=["sunday", "monday" , "tuesday", "wednesday", "thursday", "friday", "saturday"];
    
    const months=[ "janaury" , "february" , "march" , "april", "May", "june", "August", "september", "october", "november", "december" ];

    const dayName=days[today.getDay(2)];
    const monthName=months[today.getMonth(3)];
    const day=today.getDate(9);
    const year=today.getFullYear(2026);

    const message=(`Today is ${dayName}, ${monthName}, ${day} , ${year}`);
    document.getElementById("date").innerHTML=message;
  

}
// use var instead of const


/*function displayCurrentDate(){
    
    var days = ["Monday" , "" , ""];
    var months = [];



}
*/