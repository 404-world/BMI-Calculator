function calculateBMI() {
  const weight = parseFloat(document.getElementById("weight").value);
  let height = parseFloat(document.getElementById("height").value);
  const unit = document.getElementById("unit").value;
  const age = document.getElementById("age").value;
  const resultDiv = document.getElementById("result");

  if (!weight || !height) {
    resultDiv.innerHTML = "<p>Please enter valid weight and height.</p>";
    return;
  }

  // Convert height to meters
  if (unit === "cm") height = height / 100;
  else if (unit === "inch") height = height * 0.0254;
  else if (unit === "ft") height = height * 0.3048;

  const bmi = (weight / (height * height)).toFixed(1);
  let condition = "";
  let suggestion = "";
  let cssClass = "";

  if (bmi < 18.5) {
    condition = "Malnutrition / Underweight";
    cssClass = "malnutrition";
    suggestion = `
      • Eat more calorie-dense foods (rice, nuts, avocados, milk, eggs).<br>
      • Include protein-rich meals (paneer, lentils, fish).<br>
      • Avoid skipping meals and drink healthy smoothies.
    `;
  } else if (bmi >= 18.5 && bmi < 25) {
    condition = "Fit / Healthy";
    cssClass = "fit";
    suggestion = `
      • Maintain a balanced diet with fruits, vegetables & proteins.<br>
      • Stay hydrated and exercise regularly.<br>
      • Avoid junk food and get 7–8 hours of sleep.
    `;
  } else if (bmi >= 25 && bmi < 30) {
    condition = "Overweight";
    cssClass = "overweight";
    suggestion = `
      • Cut down on fried and sugary foods.<br>
      • Eat high-fiber meals and drink plenty of water.<br>
      • Try brisk walking or yoga daily.
    `;
  } else {
    condition = "Obese";
    cssClass = "obese";
    suggestion = `
      • Reduce calorie intake and avoid junk foods.<br>
      • Eat vegetables, lean proteins, and fruits.<br>
      • Consult a nutritionist for a customized plan.
    `;
  }

  resultDiv.innerHTML = `
    <h3>Your BMI: ${bmi}</h3>
    <p class="${cssClass}"><strong>Condition:</strong> ${condition}</p>
    <p><strong>Age:</strong> ${age ? age : "N/A"}</p>
    <p><strong>Food & Lifestyle Tips:</strong><br>${suggestion}</p>
  `;
}
