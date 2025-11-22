let Row = document.getElementById("row_data")
let data
async function get_meals(){
    let response = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=`)
     data = await response.json()
    console.log(data);
    display_meals()
}

function display_meals(){
    let cartona =``
    for(let i =0 ; i<data.meals.length ; i++){
        cartona += `<div class="col-md-3 p-3" onclick="details(${data.meals[i].idMeal})">
                <div class="innerimg position-relative">
                    <img class="w-100 rounded-3" src="${data.meals[i].strMealThumb}" alt="">
                    <div class="desc d-flex align-items-center"><h3 class="ms-2">${data.meals[i].strMeal}</h3></div>
                </div>
            </div>`
    }
    Row.innerHTML = cartona
}
get_meals()





