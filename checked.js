const myCheckBox = document.getElementById("myCheckBox");
const visaBtn = document.getElementById("visaBtn");
const MasterCardBtn = document.getElementById("MasterCardBtn");
const payPalBtn = document.getElementById("payPalBtn");
const mySubmit = document.getElementById("mySubmit");
const subResult = document.getElementById("subResult");
const paymentResult = document.getElementById("paymentResult");

mySubmit.onclick = function(){

    if(myCheckBox.checked){
        subResult.textContent = ('you are subscribe');
    }
    else{
        subResult.textContent = ('You are Not Subscibed');
    }

    if(visaBtn.checked){
        paymentResult.textContent = ('you are paying with visa');

    }
    else if(MasterCardBtn.checked){
        paymentResult.textContent = ('you are paying with MasterCard');

    }
    else if(payPalBtn){
        paymentResult.textContent = ('you are paying with paypal');

    }
    else{
        paymentResult.textContent = ('you must select a payment type');
    }

}