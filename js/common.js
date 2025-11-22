document.getElementById("toggle").addEventListener("click", function () {
    document.getElementById("toggle").classList.add("disabled")
    let items = document.querySelectorAll(".navbar-nav li")
    document.querySelector(".navbar").style.transform = "translateX(428%)"
    items.forEach(li => {
        li.classList.add("opacity-100");
        li.style.transform = "translateY(-50%)"
    })
})
document.getElementById("closebtn").addEventListener("click", function () {
    document.getElementById("toggle").classList.remove("disabled")
    let items = document.querySelectorAll(".navbar-nav li")
    document.querySelector(".navbar").style.transform = "translateX(0%)"
    items.forEach(li => {
        li.classList.remove("opacity-100");
        li.style.transform = "translateY(50%)"
    })
})


async function details(id){
    let response = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`)
     data = await response.json()
    console.log(data);
    display_details()
    let meal = document.getElementById("secdet")
    let detailsSection = document.getElementById("det")
    meal.classList.add("d-none")
    detailsSection.classList.remove("d-none")
}
function showIngredients(){
  let arr = []
  for(let i = 1 ; i<20 ; i++){
    if(data.meals[0][`strIngredient${i}`]== ""){
      break;
    }
    else{
      arr.push(` <h5 class="fw-light text-black mt-2 p-1 rounded-3" style="background-color: #CFF4FC;">${data.meals[0][`strIngredient${i}`]}</h5>`)
    }
  }
  return arr.join(" ")
}
function display_details(){
    let i = 0
    let cartona = `<div class="col-md-4">
            <img class="w-100 rounded-4" src="${data.meals[0].strMealThumb}" alt="${data.meals[0].strMeal}" />
            <h2 class="text-white mt-1">${data.meals[0].strMeal}</h2>
          </div>
          <div class="col-md-8 text-white">
            <h1>Instructions</h1>
            <p>${data.meals[0].strInstructions}</p>
            <h3>Area : ${data.meals[0].strArea}</h3>
            <h3>Category : ${data.meals[0].strCategory}</h3>
            <h3>Recipes :</h3>
            <div class="d-flex gap-2 flex-wrap ms-3">
             ${showIngredients()}
            </div>
            <h3>Tags :</h3>
            <div class="mt-4 ms-2">
              <button class="btn btn-success"><a class="text-decoration-none text-white" href="${data.meals[0].strSource}">Source</a></button>
              <button class="btn btn-danger ms-1"><a class="text-decoration-none text-white" href="${data.meals[0].strYoutube}">Youtube</a></button>
            </div>
          </div>`
          document.getElementById("detrow").innerHTML = cartona
}