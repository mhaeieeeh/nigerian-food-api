const apiurl='https://mongotest2026.vercel.app/api/foods'
let favoritesOnly = false
let allFoods = []
let favorites = JSON.parse(localStorage.getItem('favorites')) || []
let display=document.getElementById('display')
// console.log(newresponse);

let foodimages={

    'Egusi Soup':'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTM8LhBxnRVqLY7a-5b4U10T3TETd0xyxXB-rqEIhyxBg&s=10',
    'Jollof Rice':'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTFyPeyjUUkCZccEQ1lkZZ9DS4ACZgdjqjLsU_9lyz5Eg&s=10',
    'Moi Moi':'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT4Qf3Cw2QyJYQinXjX2H_H6L4N-xGt1PybiSLRJh3vZQ&s=10',
    'Puff Puff':'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRcpsGf8b0HCr6GrpLsWe0-ViV2IzB2FvNFvePaUz9C4w&s=10',
    'Suya':'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR0GmBR7S7LCFvvPANYqLedEalJ1EBqC87mmdlpr2SPtw&s=10',
    'Pounded Yam':'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTIG81DNm7LriJUDFio6OtbnuoCeu3kOISGB0CqCtXsrA&s=10',
    'Akara':'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSDXbofYEfYBoozndLXfOzn-cR21IYdTuyAtz4g7MFJHgHS3x_A_1yfuF8&s=10',
    'Fried Rice':'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRr4KA26v28FJOmOWBaeoxlPtVOaG9tttshUnV-b4rpLA&s=10',
    'Pepper Soup':'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQvEUOMoqclUS3wSnEoF7D3rNDfBzxVFAiKTeivTQps6w&s=10',
'Amala':'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTlVPKaI-u5NE1m_Rc5AqYyU_2Ik8SOPbunljFbMfqKIQ&s=10',
'Boli (Roasted Plantain)':'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRrXHj6B9ck9zSV_fR7KF-LLSPH5nRDsD8xZxQ9VRKBeMRgHGCppcuYG8ma&s=10',
'Ofada Rice':'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ6lvYeliNZ0JTTDc0zDmy-7O8x0N-I_IWhlCFGmxsWY985jwbJ97Ibk5I&s=10',
'Edikang Ikong':'https://cookingwithclaudy.com/wp-content/uploads/2023/05/20230503_115113.jpg',
'Oha Soup':'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxGgEa6LGBQV6SpIWClPABSfqkvQ72tACzE7eSIAiJwQ&s=10',
'Chin Chin':'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRU7buymLwcNgqeNfl-8NxVQ_rqx2-5j4vj58JBVvxy4A&s=10',
'Tuwo Shinkafa':'https://www.myactivekitchen.com/wp-content/uploads/2015/10/tuwo.jpg',
'Efo Riro':'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSIdPBpMfbUdwDUxlqiUKyMd27801aqcVGXBfLj3aa6RQ&s=10',
'Afang Soup':'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQIT7QCClTcEKs15LDpkJmpAaxrVW9Y5HcffA-ONwkb2K-AilMJR6D9keYO&s=10',
'Nkwobi':'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR8BKOHwkgxZ2P6HozvqEj-82WRpEKGtj78qlufXWVSZ0ZNyU57xUBewPk&s=10',
'Ewa Agoyin':'https://www.myactivekitchen.com/wp-content/uploads/2015/04/ewa-agoyin-1024x682.jpg',
'Gizdodo':'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSi5YMReGL31Po_gLK33aXIsAmr6E0n8lToVTX0w0nuFg&s=10',
'Okro Soup':'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQszZlgKrX7TgowUk8bwz575_ccfae3w-hKPkg_WkJFaw&s=10',
'Banga Soup':'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRRTHJJA5jCoQwFT2KltygpLP-xHNERLB-fy9aWmidEpw&s=10',
'Masa':'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRHL65UtcAfHozCFCzfNqAxtzfQywbzBKDym9BAmDv11-YW7_Y-Wvvmpx-t&s=10',
'Abacha (African Salad)':'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS6ykx730TFKElBibFHzjLvRZWjX9FrfUCkK3O5od49ww&s=10',
'Miyan Kuka':'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTKz1FUB5rwB4ydK0hToUtvVsw-nHFKvQpUg-PWGJEropeG4zo_4OwHWEI&s=10',
'Yamarita (Egg-coated Yam)':'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8T0vHXb2_bubLtgnO2sVyccLRkEuJHxWZa9oKOGNd-zuxFlknv_hFft4&s=10',
'Asaro (Yam Porridge)':'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT4Zy_vlDZoZ5H05zIOvpLXIRLStwrfvuHPXH9X_WwhvCo1nK2wIq5Ez7qh&s=10',
'Ofensala (White Soup)':'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTLW65ew22pjeqxqrOP2kga3k01eUR0Os_iCXkFkItCJYuGPxQwesj4_dk&s=10',
'Dodo (Fried Plantain)':'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSMCAuNXtJz4e_xTLP4a3kE9ymszXVt7y6aaaI9k6exYFOTScFlh3I3YSo&s=10',

}

 

const displayfood = (foods) => {
    display.innerHTML = '';
    foods.forEach((info, index) => {
        let images = foodimages[info.name] || 
        'https://placehold.co/400x250?text=Food';
        display.innerHTML += `
        <div class="col-12 col-sm-6 col-lg-4 col-xl-3">
            <div class="card food-card h-100 shadow-sm">
                <img src="${images}" 
                class="card-img-top food-image" 
                alt="${info.name}">
                <div class="card-body d-flex flex-column">
                    <h5 class="card-title fw-bold">
                        ${info.name}
                    </h5>
                    <p class="card-text text-muted">
                        ${info.description}
                    </p>
                    <h5 class="text-danger fw-bold">
                        ₦${info.price}
                    </h5>
                    <div id="more${index}" class="d-none">
                        <p><strong>Calories:</strong> ${info.calories}</p>
                        <p><strong>Category:</strong> ${info.category}</p>
                        <p><strong>Ingredients:</strong> ${info.ingredients}</p>
                        <p><strong>Spicy:</strong> ${info.isSpicy ? 'Yes 🌶️' : 'No'}</p>
                        <p><strong>Preparation:</strong> ${info.preparationTime}</p>
                        <p><strong>Region:</strong> ${info.region}</p>
                        <p>
                            ${info.isVegetarian ? '🥬 Vegetarian' : ''}
                            ${info.isSpicy ? '🌶️ Spicy' : ''}
                        </p>
                    </div>
                    <button class="btn btn-outline-secondary mb-2"
                    onclick="showmore(${index}, this)">
                        Show More
                    </button>
                    <button class="btn btn-outline-danger favorite-btn mt-auto"
                    data-name="${encodeURIComponent(info.name)}">
                        ${favorites.includes(info.name) ? '❤️ Saved' : '♡ Add to Favorites'}
                    </button>
                </div>
            </div>
        </div>
        `;
    });
};



let savedfoods = JSON.parse(localStorage.getItem('foods'))

const getinfo = async () => {
    document.getElementById('loading').classList.remove('d-none')
    document.getElementById('error').classList.add('d-none')
    
    try {
        const response = await fetch(apiurl)
        
        if (!response.ok) {
            throw new Error('Failed to fetch foods')
        }
        
        const newresponse = await response.json()
        
        allFoods = newresponse.data
        
        localStorage.setItem('foods', JSON.stringify(newresponse))
        
        createFilters()
        applyFilters()
        
    } catch (error) {
        document.getElementById('error').classList.remove('d-none')
        console.log(error)
        
    } finally {
        document.getElementById('loading').classList.add('d-none')
    }
}

const createFilters = () => {
    
    let categories = [...new Set(allFoods.map(food => food.category))]
    let regions = [...new Set(allFoods.map(food => food.region))]
    
    let category = document.getElementById('category')
    let region = document.getElementById('region')
    
    categories.forEach(item => {
        category.innerHTML += `<option value="${item}">${item}</option>`
    })

    regions.forEach(item => {
        region.innerHTML += `<option value="${item}">${item}</option>`
    })
}

const applyFilters = () => {
    
    let search = document.getElementById('search').value.toLowerCase()
    let category = document.getElementById('category').value
    let region = document.getElementById('region').value
    let vegetarian = document.getElementById('vegetarian').checked
    let spicy = document.getElementById('spicy').checked
    
    let filtered = allFoods.filter(food => {
        
        let matchesSearch =
            food.name.toLowerCase().includes(search) ||
            food.description.toLowerCase().includes(search)

        let matchesCategory = !category || food.category === category
        let matchesRegion = !region || food.region === region
        let matchesVegetarian = !vegetarian || food.isVegetarian === true
        let matchesSpicy = !spicy || food.isSpicy === true
        
        return matchesSearch &&
        matchesCategory &&
        matchesRegion &&
        matchesVegetarian &&
        matchesSpicy
    })
    
    if (favoritesOnly) {
        filtered = filtered.filter(food => favorites.includes(food.name))
    }

    displayfood(filtered)
}

display.addEventListener('click', (event) => {
    
    let button = event.target.closest('.favorite-btn')
    
    if (!button) return
    
    let name = decodeURIComponent(button.dataset.name)
    
    if (favorites.includes(name)) {
        favorites = favorites.filter(item => item !== name)
    } else {
        favorites.push(name)
    }
    
    localStorage.setItem('favorites', JSON.stringify(favorites))
    
    applyFilters()
})
getinfo()

function showFavorites() {
    favoritesOnly = !favoritesOnly
    applyFilters()
}

function clearFilters() {
    document.getElementById('search').value = ''
    document.getElementById('category').value = ''
    document.getElementById('region').value = ''
    document.getElementById('vegetarian').checked = false
    document.getElementById('spicy').checked = false

    favoritesOnly = false

    applyFilters()
}

document.getElementById('search').addEventListener('input', applyFilters)

document.getElementById('category').addEventListener('change', applyFilters)

document.getElementById('region').addEventListener('change', applyFilters)
category.innerHTML = '<option value="">All Categories</option>'
region.innerHTML = '<option value="">All Regions</option>'

document.getElementById('vegetarian').addEventListener('change', applyFilters)

document.getElementById('spicy').addEventListener('change', applyFilters)


const showmore = (index, button) => {

    let more = document.getElementById(`more${index}`);

    if (more.classList.contains('d-none')) {

        more.classList.remove('d-none');

        button.innerText = 'Show Less';

    } else {

        more.classList.add('d-none');

        button.innerText = 'Show More';

    }

};
