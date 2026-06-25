// Hamburger Menu

const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");

hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});


// Dark Mode

const themeBtn = document.getElementById("themeBtn");

if(localStorage.getItem("theme") === "dark"){
    document.body.classList.add("dark");
}

themeBtn.onclick = () => {
    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){
        localStorage.setItem("theme","dark");
    }
    else{
        localStorage.setItem("theme","light");
    }
};


// Modal

const modal = document.getElementById("modal");

document.getElementById("openModal").onclick = () => {
    modal.style.display = "block";
};

document.getElementById("close").onclick = () => {
    modal.style.display = "none";
};

window.onclick = (e) => {
    if(e.target == modal){
        modal.style.display = "none";
    }
};


// Image Slider

const images = [
    "https://picsum.photos/id/1015/700/350",
    "https://picsum.photos/id/1016/700/350",
    "https://picsum.photos/id/1018/700/350"
];

let index = 0;

document.getElementById("next").onclick = () => {
    index = (index + 1) % images.length;
    document.getElementById("slide").src = images[index];
};

document.getElementById("prev").onclick = () => {
    index = (index - 1 + images.length) % images.length;
    document.getElementById("slide").src = images[index];
};

setInterval(() => {
    index = (index + 1) % images.length;
    document.getElementById("slide").src = images[index];
},3000);


// Form Validation

document.getElementById("myForm").addEventListener("submit",function(e){

    e.preventDefault();

    let valid = true;

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let phone = document.getElementById("phone").value;

    if(name.length < 3){
        document.getElementById("nameError").innerText =
        "Enter valid name";
        valid = false;
    }

    if(!email.includes("@")){
        document.getElementById("emailError").innerText =
        "Invalid Email";
        valid = false;
    }

    if(phone.length != 10){
        document.getElementById("phoneError").innerText =
        "Invalid Phone";
        valid = false;
    }

    if(valid){
        alert("Form Submitted Successfully");
    }

});


// Back To Top

const topBtn = document.getElementById("topBtn");

window.onscroll = () => {

    if(document.documentElement.scrollTop > 300){
        topBtn.style.display = "block";
    }
    else{
        topBtn.style.display = "none";
    }
};

topBtn.onclick = () => {
    window.scrollTo({
        top:0,
        behavior:"smooth"
    });
};


// Smooth Scroll

document.querySelectorAll('a[href^="#"]').forEach(link=>{
    link.addEventListener("click",function(e){
        e.preventDefault();

        document.querySelector(this.getAttribute("href"))
        .scrollIntoView({
            behavior:"smooth"
        });
    });
});


// Animated Counter

const counters = document.querySelectorAll(".counter");

counters.forEach(counter=>{

    const update = () => {

        let target = +counter.getAttribute("data-target");
        let count = +counter.innerText;

        let increment = target / 100;

        if(count < target){
            counter.innerText = Math.ceil(count + increment);
            setTimeout(update,30);
        }
        else{
            counter.innerText = target;
        }
    };

    update();
});