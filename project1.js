function learnMore(){
    alert("Thank you for your interest in Emirates Airlines.\n visit our official website for detailed information \n www.emirates.com");
}

//  book a flight

function Done(){
    const departure = document.getElementById("departure").value;
    const arrival = document.getElementById("arrival").value;
    const departing = document.getElementById("departing").value;
    const returning = document.getElementById("returning").value;
    const passengers = document.getElementById("passengers").value;
    const travelclass = document.getElementById("class").value;

    if(!departure || !arrival || !departing){
        alert("Please fill in all required fields.");
        return;
    }
    alert("Your Ticket is Confirmed. \n Thank You! Have a Nice DAY!!");
}

// oneway

document.getElementById("oneway").addEventListener("change", function Done(){
    document.getElementById("returning").disabled = true;
    document.getElementById("returning").value = "";
});

document.getElementById("return").addEventListener("change",function Done(){
    document.getElementById("returning").disabled = false;
});