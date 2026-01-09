function hitungBMI() {
if (bmi < 18.5) kategori = "Kurus";
else if (bmi < 25) kategori = "Normal";
else if (bmi < 30) kategori = "Gemuk";
else kategori = "Obesitas";


document.getElementById("hasil").innerText =
`BMI: ${bmi} (${kategori})`;
}

function calculateBMI() {
const weightInput = document.getElementById("weight");
const heightInput = document.getElementById("height");
const result = document.getElementById("result");


const weight = parseFloat(weightInput.value);
const height = parseFloat(heightInput.value);


// Validasi input
if (!weight || !height) {
result.style.color = "red";
result.innerHTML = "Harap isi berat dan tinggi badan dengan benar";
return;
}


const heightMeter = height / 100;
const bmi = (weight / (heightMeter * heightMeter)).toFixed(1);


let category = "";


if (bmi < 18.5) {
category = "Kurus";
} else if (bmi < 25) {
category = "Normal";
} else if (bmi < 30) {
category = "Kelebihan Berat Badan";
} else {
category = "Obesitas";
}


result.style.color = "#333";
result.innerHTML = `
BMI Anda: <span>${bmi}</span><br />
Kategori: <span>${category}</span>
`;
}