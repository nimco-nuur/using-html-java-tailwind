let icon = document.querySelector(".btn_menu")
let navbar = document.querySelector(".navbar")
icon.addEventListener("click" ,menufunction)
function menufunction() {
    navbar.classList.toggle("hidden")
    
}

let Audio_car = document.querySelector(".Audio_car")
let rangerover_car = document.querySelector(".rangerover_car")
let tesla_car = document.querySelector(".tesla_car")
let BYD_car = document.querySelector(".BYD_car")


// after event
let audio = document.querySelector(".audio")
let rangerover = document.querySelector(".rangerover")
let tesla = document.querySelector(".tesla")
let BYD = document.querySelector(".BYD")

Audio_car.addEventListener("click",display_Audio_car)
function display_Audio_car() {
    audio.classList.remove("hidden")
    rangerover.classList.add("hidden")
    tesla.classList.add("hidden")
    BYD.classList.add("hidden")
}
rangerover_car.addEventListener("click",display_rangerover_car)

function display_rangerover_car() {
    rangerover.classList.remove("hidden")
    audio.classList.add("hidden")
    tesla.classList.add("hidden")
    BYD.classList.add("hidden")
}
tesla_car.addEventListener("click",display_tesla_car)
function display_tesla_car() {
    tesla.classList.remove("hidden")
    audio.classList.add("hidden")
    rangerover.classList.add("hidden")
    BYD.classList.add("hidden")
}
BYD_car.addEventListener("click", display_BYD_car)
function display_BYD_car() {
    BYD.classList.remove("hidden")
    audio.classList.add("hidden")
    rangerover.classList.add("hidden")
    tesla.classList.add("hidden")
}








    
    



