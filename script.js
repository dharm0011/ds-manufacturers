// =============================
// DS Manufacturers
// Premium JavaScript
// =============================

// Sticky Header

window.addEventListener("scroll", function(){

const header = document.querySelector("header");

if(window.scrollY > 50){

header.classList.add("sticky");

}else{

header.classList.remove("sticky");

}

});

// Smooth Scroll

document.querySelectorAll('a[href^="#"]').forEach(anchor=>{

anchor.addEventListener("click",function(e){

e.preventDefault();

document.querySelector(this.getAttribute("href")).scrollIntoView({

behavior:"smooth"

});

});

});

// Product Search

const search = document.getElementById("search");

if(search){

search.addEventListener("keyup",function(){

let value = search.value.toLowerCase();

let cards = document.querySelectorAll(".product-card");

cards.forEach(card=>{

let text = card.innerText.toLowerCase();

card.style.display = text.includes(value) ? "block":"none";

});

});

}
// Fade Animation

const cards=document.querySelectorAll(".product-card,.feature-box,.category-card");

const observer=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

});

cards.forEach(card=>observer.observe(card));

// Back To Top

const topBtn=document.createElement("button");

topBtn.innerHTML="â";

topBtn.id="topBtn";

document.body.appendChild(topBtn);

window.addEventListener("scroll",()=>{

if(window.scrollY>400){

topBtn.style.display="block";

}else{

topBtn.style.display="none";

}

});

topBtn.onclick=()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

};
// Image Slider

let slideIndex=0;

const slides=document.querySelectorAll(".slide");

function showSlides(){

slides.forEach(slide=>{

slide.style.display="none";

});

slideIndex++;

if(slideIndex>slides.length){

slideIndex=1;

}

if(slides.length>0){

slides[slideIndex-1].style.display="block";

}

setTimeout(showSlides,3000);

}

showSlides();

// Console

console.log("DS Manufacturers Website Loaded Successfully");
