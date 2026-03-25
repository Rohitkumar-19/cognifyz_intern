

var colorButton = document.getElementById("colorBtn");

colorButton.onclick = function () {
    colorButton.style.backgroundColor ="red";
};


var greetButton = document.getElementById("greetBtn");

greetButton.onclick = function () {

    var hour = new Date().getHours();
    var message;

    if(hour < 12){
        message = "Good Morning!";
    }
    else if(hour < 18){
        message = "Good Afternoon!";
    }
    else{
        message = "Good Evening!";
    }

    alert(message);
};


var addButton = document.getElementById("addBtn");

addButton.onclick = function () {

    var n1 = parseInt(document.getElementById("num1").value);
    var n2 = parseInt(document.getElementById("num2").value);

    var sum = n1 + n2;

    document.getElementById("result").innerHTML = "Result = " + sum;
};