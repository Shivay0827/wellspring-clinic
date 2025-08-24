// BMI Calculator
function calculateBMI() {
  const height = document.getElementById("height").value / 100;
  const weight = document.getElementById("weight").value;
  const result = document.getElementById("bmi-result");

  if (height > 0 && weight > 0) {
    const bmi = (weight / (height * height)).toFixed(1);
    let category = "";
    if (bmi < 18.5) category = "Underweight";
    else if (bmi < 25) category = "Normal";
    else if (bmi < 30) category = "Overweight";
    else category = "Obese";

    result.innerText = `Your BMI is ${bmi} — ${category}`;
  } else {
    result.innerText = "⚠ Please enter valid values!";
  }
}

// Appointment Form
document.getElementById("appointmentForm")?.addEventListener("submit", function(e) {
  e.preventDefault();
  document.getElementById("appointment-result").innerText = "✅ Your appointment request has been submitted!";
});

// Contact Form
document.getElementById("contactForm")?.addEventListener("submit", function(e) {
  e.preventDefault();
  document.getElementById("contact-result").innerText = "✅ Your message has been sent successfully!";
});
