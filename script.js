const modeBtn = document.getElementById("modeBtn");

modeBtn.onclick = function () {

document.body.classList.toggle("dark");

if(document.body.classList.contains("dark")){
modeBtn.innerHTML="☀";
}
else{
modeBtn.innerHTML="🌙";
}

}

const form=document.querySelector("form");

form.addEventListener("submit",function(e){

e.preventDefault();

alert("Thank you! Your message has been received.");

form.reset();

});