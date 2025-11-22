let regexname =/[A-Za-z]/
let regexmail = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9. _]+\.[A-Za-z]{2,}$/
let regexphone =/^[0-9]{10,12}$/
let regexage = /^[0-9]{1,3}$/ 
let regexpass = /^(?=.*[A-Za-z])(?=.*[0-9])[A-Za-z0-9]{8,}$/
let nameinput = document.getElementById("name")
let mailinput = document.getElementById("mail")
let phoneinput = document.getElementById("phone")
let ageinput = document.getElementById("age")
let passinput = document.getElementById("pass")
let repassinput = document.getElementById("repass")
document.getElementById("subbtn").addEventListener("click",function(){
    if(!regexname.test(nameinput.value)){
    document.getElementById("namealert").classList.remove("d-none")
}
else{
    document.getElementById("namealert").classList.add("d-none")
}

if(!regexmail.test(mailinput.value)){
    document.getElementById("mailalert").classList.remove("d-none")
}
else{
    document.getElementById("mailalert").classList.add("d-none")
}


if(!regexphone.test(phoneinput.value)){
    document.getElementById("phonealert").classList.remove("d-none")
}
else{
    document.getElementById("phonealert").classList.add("d-none")
}

if(!regexage.test(ageinput.value)){
    document.getElementById("agealert").classList.remove("d-none")
}
else{
    document.getElementById("agealert").classList.add("d-none")
}

if(!regexpass.test(passinput.value)){
    document.getElementById("passalert").classList.remove("d-none")
}
else{
    document.getElementById("passalert").classList.add("d-none")
}

if(repassinput.value!=passinput.value){
    document.getElementById("repassalert").classList.remove("d-none")
}
else{
    document.getElementById("repassalert").classList.add("d-none")
}
})
