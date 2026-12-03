function calculateBMI() {

    let weight = document.getElementById("weight").value;
    let height = document.getElementById("height").value;

    if (weight <= 0 || height <= 0 || weight == "" || height == "") {
        alert("Please enter valid weight and height");
        return;
    }

    // Convert height into meters
    height = height / 100;

    // Calculate BMI
    let bmi = weight / (height * height);

    document.getElementById("result").innerHTML =
        "Your BMI is: " + bmi.toFixed(2);

    let category = "";

    if (bmi < 18.5) {
        category = "Underweight";
    }
    else if (bmi < 25) {
        category = "Normal Weight";
    }
    else if (bmi < 30) {
        category = "Overweight";
    }
    else {
        category = "Obese";
    }

    document.getElementById("category").innerHTML =
        "Category: " + category;
}