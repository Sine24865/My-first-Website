function mySubmit(){


    const name = document.getElementById("name").value;
    const membership = document.getElementById("membership").value;
    const email = document.getElementById("email").value;
    const faculty = document.getElementById("faculty").value;



    document.getElementById("output").innerHTML =
    "Dear" + name + "<br>" +

    "As a" + membership + "of our" + "<br>" +
    
    "Fitness club with" + email +

    "The" + faculty + "has been booked for you."
} 

