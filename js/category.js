let cat_data
async function get_category(){
  let response = await fetch(`https://www.themealdb.com/api/json/v1/1/categories.php`)
  cat_data = await response.json()
  console.log(cat_data);
  display_meals()
}
function display_meals(){
    let cartona =``
    for(let i =0 ; i<cat_data.categories.length ; i++){
        cartona += `<div class="col-md-3 p-3" onclick="cat_details('${cat_data.categories[i].strCategory}')">
                <div class="innerimg position-relative">
                    <img class="w-100 rounded-3" src="${cat_data.categories[i].strCategoryThumb}" alt="">
                    <div class="desc d-flex flex-column text-center align-items-center"><h3 class="ms-2">${cat_data.categories[i].strCategory}</h3>
                    <p>${cat_data.categories[i].strCategoryDescription.split(" ").slice(0,20).join(" ")}</p>
                    </div>
                    </div>
            </div>`
    }
    document.getElementById("CatRow").innerHTML = cartona
}
get_category()
let cat_type
async function cat_details(cat_type){
    let response = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${cat_type}`)
  cat_detailsdata = await response.json()
  console.log(cat_detailsdata);
  display_cat_details()
  document.getElementById("cat").classList.add("d-none")
  document.getElementById("secdet").classList.remove("d-none")
}

function display_cat_details(){
    let cartona =``
    for(let i =0 ; i<cat_detailsdata.meals.length ; i++){
        cartona += `<div class="col-md-3 p-3" onclick="details(${cat_detailsdata.meals[i].idMeal})">
                <div class="innerimg position-relative">
                    <img class="w-100 rounded-3" src="${cat_detailsdata.meals[i].strMealThumb}" alt="">
                    <div class="desc d-flex align-items-center"><h3 class="ms-2">${cat_detailsdata.meals[i].strMeal}</h3></div>
                </div>
            </div>`
    }
    document.getElementById("CatdetailsRow").innerHTML = cartona
}

