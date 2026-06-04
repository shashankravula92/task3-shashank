const themeBtn =
document.getElementById("themeBtn");

themeBtn.addEventListener("click", () =>{
    document.body.classList.toggle("dark-mode");
} )

const bookBtn =
document.getElementById("bookBtn");

bookBtn.addEventListener("click" , ()=>{
    alert("Trip Booking Started!");
})

const changeBtn =
document.getElementById("changeText");

changeBtn.addEventListener("click" , () =>{

    document.getElementById("mainHeading").textContent=
    "Let's Explore New Adventures!";
});

const toggleBtn=
document.getElementById("togglePackages");

const packages=
document.querySelector(".packages");

toggleBtn.addEventListener("click", () =>{
    packages.classList.toggle("hidden");
});