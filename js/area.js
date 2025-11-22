let area_data
let mealcountry
let country_data
async function get_AreaData(){
  let response = await fetch(`https://www.themealdb.com/api/json/v1/1/list.php?a=list`)
  area_data = await response.json()
  console.log(area_data);
  area_meals()
}

function area_meals(){
    let cartona =``
    for(let i =0 ; i<area_data.meals.length ; i++){
        cartona += `<div style="cursor: pointer;" class="col-md-3 p-3" onclick="country('${area_data.meals[i].strArea}')">
                    <div class=" d-flex justify-content-center"> <i class="fa-solid fa-house-laptop fa-4x text-white"></i></div>
                     <h1 class="text-white text-center">${area_data.meals[i].strArea}</h1>
                    </div>`
    }
    document.getElementById("areaRow").innerHTML = cartona
}
get_AreaData()


async function country(mealcountry){
  let response = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?a=${mealcountry}`)
  country_data = await response.json()
  console.log(country_data);
  country_meals()
  document.getElementById("area").classList.add("d-none")
  document.getElementById("secdet").classList.remove("d-none")
}

function country_meals(){
    let cartona =``
    for(let i =0 ; i<country_data.meals.length ; i++){
        cartona += `<div class="col-md-3 p-3" onclick="details(${country_data.meals[i].idMeal})">
                <div class="innerimg position-relative">
                    <img class="w-100 rounded-3" src="${country_data.meals[i].strMealThumb}" alt="">
                    <div class="desc d-flex align-items-center"><h3 class="ms-2">${country_data.meals[i].strMeal}</h3></div>
                </div>
            </div>`
    }
    document.getElementById("areadetailsRow").innerHTML = cartona
}