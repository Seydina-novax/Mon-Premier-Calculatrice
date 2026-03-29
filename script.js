//Récupération
let nombre1 = document.getElementById("nombre1")
let nombre2 = document.getElementById("nombre2")
let btnadd = document.getElementById("btn-add")
let btnsus = document.getElementById("btn-sus")
let btnmul = document.getElementById("btn-mul")
let btndiv = document.getElementById("btn-div")
let resultat = document.getElementById("resultat")


//calcule
function addition(a, b) {
    return a + b
}
function soustraction(a, b) {
    return a - b
}
function multiplication(a, b) {
    return a * b
}
function division(a, b) {
    if (b === 0) {
        return "impossible (division par 0)"
    } else if (b === "") {
        return "entre un 2e nombre"
    }  return a / b
}


//Action 
btnadd.addEventListener("click", function () {
    let a = Number(nombre1.value)
    let b = Number(nombre2.value)
    resultat.textContent= "Résultat : " + addition(a, b)
})
btnsus.addEventListener("click", function () {
    let a = Number(nombre1.value)
    let b = Number(nombre2.value)
    resultat.textContent = "Résultat : " + soustraction(a, b)
})
btnmul.addEventListener("click", function () {
    let a = Number(nombre1.value)
    let b = Number(nombre2.value)
    resultat.textContent = "Résultat : " + multiplication(a, b)
})
btndiv.addEventListener("click", function () {
    let a = Number(nombre1.value)
    let b = Number(nombre2.value)
    resultat.textContent = "Résultat : " + division(a, b)
})