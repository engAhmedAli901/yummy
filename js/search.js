let NameInput = document.getElementById("nameinput")
let LetterInput = document.getElementById("letterinput")

NameInput.addEventListener("input",function(){
    let x = NameInput.value
    name_meals(x)
})
LetterInput.addEventListener("input",function(){
    let y = LetterInput.value
    letter_meals(y)

})

async function name_meals(name){
    let response = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${name}`)
     data = await response.json()
    console.log(data);
    display_NameSearch()
}
function display_NameSearch(){
     let cartona =``
      if(data.meals==null){
            cartona = ``
          document.getElementById("search_data").innerHTML = cartona  
     }
    for(let i =0 ; i<data.meals.length ; i++){
        cartona += `<div class="col-md-3 p-3" onclick="details(${data.meals[i].idMeal})" >
                <div class="innerimg position-relative">
                    <img class="w-100 rounded-3" src="${data.meals[i].strMealThumb}" alt="">
                    <div class="desc d-flex align-items-center"><h3 class="ms-2">${data.meals[i].strMeal}</h3></div>
                </div>
            </div>`
    }
    document.getElementById("search_data").innerHTML = cartona
}

async function letter_meals(letter){
    let response = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?f=${letter}`)
     data = await response.json()
    console.log(data);
    display_letterSearch()
}
function display_letterSearch(){
     let cartona =``
      if(data.meals==null){
            cartona = ``
          document.getElementById("search_data").innerHTML = cartona  
     }
    for(let i =0 ; i<data.meals.length ; i++){
        cartona += `<div class="col-md-3 p-3" onclick="details(${data.meals[i].idMeal})">
                <div class="innerimg position-relative">
                    <img class="w-100 rounded-3" src="${data.meals[i].strMealThumb}" alt="">
                    <div class="desc d-flex align-items-center"><h3 class="ms-2">${data.meals[i].strMeal}</h3></div>
                </div>
            </div>`
    }
    document.getElementById("search_data").innerHTML = cartona
}