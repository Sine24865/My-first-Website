function DateDisplay(){
      const today = new Date();
      //const year = today.getFullYear();

      //create a date object for janaury 1st of this year
      //const StartOfYear = new Date(year , 0 ,1);

      //calculate the difference in milliseconds
     // const diffrenceInMs = today - StartOfYear;

      //convert milliseconds into days (1 day = 1000ms*60s*60m*24h)
      //const daysPassed = Math.floor(diffrenceInMs / (1000 * 60 * 60 *24));

    const year = today.getFullYear();
    const hour = today.getHours();
    const minutes = today.getMinutes();
    const seconds = today.getSeconds();

    const message=` ${year} : ${hour}: ${minutes} : ${seconds}`;
    document.getElementById("date").innerHTML=message;


}

window.onload = function(){

DateDisplay();
setInterval(DateDisplay , 1000);
}