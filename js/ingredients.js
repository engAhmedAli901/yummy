let ing_data
let mealing
let country_data
async function get_ingData(){
  let response = await fetch(`https://www.themealdb.com/api/json/v1/1/list.php?i=list`)
  ing_data = await response.json()
  console.log(ing_data);
  ing_meals()
}

function ing_meals(){
    let cartona =``
    for(let i =0 ; i<ing_data.meals.length ; i++){
        if(ing_data.meals[i].strDescription==null){
            ing_data.meals[i].strDescription="No Description Found"
        }
        cartona += `<div style="cursor: pointer;" class="col-md-3 p-3" onclick="ingredients('${ing_data.meals[i].strIngredient}')">
                    <div class=" d-flex justify-content-center"> <i class="fa-solid fa-drumstick-bite fa-4x text-white"></i></div>
                     <h1 class="text-white text-center">${ing_data.meals[i].strIngredient}</h1>
                     <p class="text-white text-center">${ing_data.meals[i].strDescription.split(" ").slice(0,20).join(" ")}</p>
                    </div>`
    }
    document.getElementById("ingRow").innerHTML = cartona
}
get_ingData()


async function ingredients(mealing){
  let response = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?i=${mealing}`)
  ing_data = await response.json()
  console.log(ing_data);
  ingredients_meals()
  document.getElementById("ingred").classList.add("d-none")
  document.getElementById("secdet").classList.remove("d-none")
}

function ingredients_meals(){
    let cartona =``
    for(let i =0 ; i<ing_data.meals.length ; i++){
        cartona += `<div class="col-md-3 p-3" onclick="details(${ing_data.meals[i].idMeal})">
                <div class="innerimg position-relative">
                    <img class="w-100 rounded-3" src="${ing_data.meals[i].strMealThumb}" alt="">
                    <div class="desc d-flex align-items-center"><h3 class="ms-2">${ing_data.meals[i].strMeal}</h3></div>
                </div>
            </div>`
    }
    document.getElementById("ingredientsrow").innerHTML = cartona
}