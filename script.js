const adviceElement = document.getElementById("advice");
const newTipBtn = document.getElementById("newTip");

async function loadAdvice() {

    try {

        const response =
        await fetch("https://api.adviceslip.com/advice");

        const data =
        await response.json();

        adviceElement.textContent =
        data.slip.advice;

    } catch {

        adviceElement.textContent =
        "Unable to load advice.";

    }
}

loadAdvice();

newTipBtn.addEventListener(
"click",
loadAdvice
);



const themeBtn =
document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

});



const colorInput =
document.getElementById("colorInput");

const customCard =
document.getElementById("customCard");

colorInput.addEventListener("input", () => {

    customCard.style.background =
    colorInput.value;

});



const form =
document.getElementById("clientForm");

const message =
document.getElementById("message");

form.addEventListener("submit", function(e){

    e.preventDefault();

    const name =
    document.getElementById("clientName")
    .value.trim();

    const email =
    document.getElementById("email")
    .value.trim()
    .toLowerCase();

    let description =
    document.getElementById("description")
    .value.trim();



    if(
        name === "" ||
        email === "" ||
        description === ""
    ){
        message.textContent =
        "Please fill all fields.";
        return;
    }



    if(
        !email.endsWith("@gmail.com") &&
        !email.endsWith("@yahoo.com")
    ){
        message.textContent =
        "Only Gmail or Yahoo emails allowed.";
        return;
    }



    if(description.includes("cheap")){

        description =
        description.replace(
            /cheap/gi,
            "****"
        );

    }



    message.innerHTML =
    `
    <strong>Form Submitted Successfully</strong><br><br>

    Name: ${name}<br>
    Email: ${email}<br>
    Description: ${description}
    `;

    form.reset();

});
const trailForm = document.getElementById("trailForm");
const registrationMessage =
document.getElementById("registrationMessage");

trailForm.addEventListener("submit", function(e){

    e.preventDefault();

    const fullName =
    document.getElementById("fullName").value.trim();

    const age =
    document.getElementById("age").value.trim();

    const phone =
    document.getElementById("phone").value.trim();

    const gender =
    document.getElementById("gender").value;

    const bloodGroup =
    document.getElementById("bloodGroup").value;

    const trail =
    document.getElementById("trailSelect").value;

    if(
        fullName === "" ||
        age === "" ||
        phone === "" ||
        gender === "" ||
        bloodGroup === "" ||
        emergencyContact === "" ||
        emergencyPhone === "" ||
        wilaya === "" ||
        trail === ""
    ){
        registrationMessage.innerHTML =
        "❌ Please complete all required fields.";
        return;
    }

    if(age < 10){
        registrationMessage.innerHTML =
        "❌ Minimum age required is 10 years.";
        return;
    }

    registrationMessage.innerHTML = `
        <div style="
            background:#e8fff7;
            padding:20px;
            border-radius:15px;
            margin-top:20px;
        ">
            <h3>✅ Registration Confirmed</h3>

            <p><strong>Name:</strong> ${fullName}</p>
            <p><strong>Age:</strong> ${age}</p>
            <p><strong>Phone:</strong> ${phone}</p>
            <p><strong>Gender:</strong> ${gender}</p>
            <p><strong>Blood Group:</strong> ${bloodGroup}</p>
            <p><strong>Selected Trail:</strong> ${trail}</p>
        </div>
    `;

    trailForm.reset();

});