function Livestock(){

    const date = new Date();

    const hour = date.getHours();
    const minutes = date.getMinutes();
    const seconds = date.getSeconds();

    const message = `${hour} : ${minutes} : ${seconds}` ;
    document.getElementById("date").innerHTML= message;
}

window.onload= function() {

setInterval(Livestock , 1000);
Livestock();

}