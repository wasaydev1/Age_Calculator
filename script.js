let userInput = document.getElementById("input")
let form = document.getElementById("form")
let showAge = document.getElementById("showAge")

form.addEventListener("submit",(e)=>{
    e.preventDefault()
    let bornAge = new Date(userInput.value);
    let nowDate = new Date();
    let res = (nowDate - bornAge ) / (1000 * 60 * 60 * 24 * 365.25);
    let response = Math.floor(res)
    console.log(bornAge);
    console.log(nowDate);
    console.log(response);
    
showAge.innerText = `your age is ${response}`

})


