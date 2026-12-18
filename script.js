const apiurl='https://mongotest2026.vercel.app/api/foods'
let display=document.getElementById('display')
// console.log(newresponse);

const displayfood=(foods)=>{
      display.innerHTML=''
    foods.forEach((info,index)=>{
        let foodimages='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTM8LhBxnRVqLY7a-5b4U10T3TETd0xyxXB-rqEIhyxBg&s=10'
        
        // let images=foodimages[info.name]
        display.innerHTML+=`
        <div class="card">
        <img src="${foodimages}" class="img-fluid rounded-top w-100" alt=""/>
        <div class="card-body">
        <h4 class="card-title">${info.name}</h4>
        <h4 class="card-title">${info.description}</h4> 
        <h4 class="card-title">${info.calories}</h4>
        <h4 class="card-title">${info.category}</h4>
        <p class="card-text">${info.ingredients}</p>
        <p class="card-text">${info.isSpicy}</p>
        <p class="card-text">${info.preparationTime}</p>
        <p class="card-text">${info.region}</p>
        <p class="card-text">${info.price}</p>
        </div>
        </div>
        `
        
    })
    // <h4 class="card-title">${index+1}</h4>
}

        // let foods= JSON.parse(localStorage.getItem('foods')) ||[]
const getinfo=async ()=>{
    const response=await fetch(apiurl)
    const newresponse=await response.json()
     localStorage.setItem('foods', JSON.stringify(newresponse))
    displayfood(newresponse.data)
}
getinfo()
    
let savedfoods = JSON.parse(localStorage.getItem('foods'))



