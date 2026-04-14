var image = document.getElementById("meal-image");

var meals = [
  {
    Name: "Beef Tacos",
    desc: "Flavorful Mexican tacos with seasoned ground beef",
    image: "images/beef-tacos.avif",
    difficulty: "easy",
    country: "American",
    prepTime: 15,
    cookTime: 20,
    servings: 4,
    rating: 4.6,
    reviews: "(278 reviews)",
    ingredients: [
      "500g ground beef",
      "8 taco shells",
      "1 onion, diced",
      "2 tablespoons taco seasoning",
      "Shredded lettuce",
      "Diced tomatoes",
      "Shredded cheddar cheese",
      "Sour cream",
      "Salsa",
    ],
    instructions: [
      "Heat a large skillet over medium-high heat. Cook ground beef until browned.",
      "Add diced onion and cook until softened, about 5 minutes.",
      "Stir in taco seasoning and 1/2 cup water. Simmer for 10 minutes.",
      "Warm taco shells according to package directions.",
      "Fill each shell with seasoned beef.",
      //   "Top with lettuce, tomatoes, cheese, sour cream, and salsa. Serve immediately.",
    ],
    nutrition: {
      calories: 420,
      carbs: 32,
      fiber: 4,
      protein: 26,
      fat: 20,
      sodium: 780,
    },

    tips: [
      "Drain excess fat from beef for healthier tacos",
      "Warm shells in oven for better texture",
      "Prepare all toppings before cooking beef",
      "Use ground turkey for a lighter option",
    ],
  },

  {
    Name: "Caesar Salad",
    desc: "Classic salad with crispy romaine and creamy dressing",
    image: "images/casar-salad.avif",
    difficulty: "easy",
    country: "Mediterranean",
    prepTime: 15,
    cookTime: 0,
    servings: 2,
    rating: 4.4,
    reviews: "(250 reviews)",
    ingredients: [
      "1 large romaine lettuce",
      "1/2 cup Caesar dressing",
      "1/2 cup parmesan cheese, shaved",
      "1 cup croutons",
      "2 anchovy fillets (optional)",
      "Lemon wedges",
      "Black pepper",
    ],
    instructions: [
      "Wash and dry romaine lettuce thoroughly. Tear into bite-sized pieces.",
      "Place lettuce in a large salad bowl.",
      "Add Caesar dressing and toss until evenly coated.",
      "Add croutons and half the parmesan cheese. Toss gently.",
      "Top with remaining parmesan shavings and anchovies if using.",
      "Serve immediately with lemon wedges and fresh black pepper.",
    ],
    nutrition: {
      calories: 320,
      carbs: 18,
      fiber: 3,
      protein: 12,
      fat: 22,
      sodium: 680,
    },

    tips: [
      "Use cold, crisp lettuce for best texture",
      "Make homemade croutons for better flavor",
      "Add grilled chicken for a complete meal",
      "Don't dress salad until ready to serve",
    ],
  },

  {
    Name: "Mediterranean Quinoa Bowl",
    desc: "Healthy bowl with quinoa, vegetables, and tahini dressing",
    image: "images/Quinoa-Bowl.avif",
    difficulty: "easy",
    country: "Mediterranean",
    prepTime: 20,
    cookTime: 35,
    servings: 2,
    rating: 4.5,
    reviews: "(280 reviews)",
    ingredients: [
      "1 cup quinoa",
      "Cherry tomatoes, halved",
      "Cucumber, diced",
      "Red onion, sliced",
      "Kalamata olives",
      "Feta cheese",
      "Fresh parsley",
      "Tahini dressing",
    ],

    instructions: [
      "Rinse quinoa thoroughly. Cook according to package directions, usually 15 minutes.",
      "While quinoa cooks, prepare all vegetables and set aside.",
      "For tahini dressing: mix tahini, lemon juice, garlic, and water until smooth.",
      "Fluff cooked quinoa with a fork and let cool slightly.",
      "Arrange quinoa in bowls. Top with tomatoes, cucumber, onion, and olives.",
      "Sprinkle with feta cheese and fresh parsley. Drizzle with tahini dressing.",
    ],

    nutrition: {
      calories: 480,
      carbs: 58,
      fiber: 10,
      protein: 18,
      fat: 20,
      sodium: 540,
    },

    tips: [
      "Rinse quinoa well to remove bitter coating",
      "Let quinoa cool before adding fresh ingredients",
      "Make extra tahini dressing - it keeps well in the fridge",
      "Add grilled chicken or chickpeas for extra protein",
    ],
  },

  {
    Name: "Teriyaki Chicken Bowl",
    desc: "Sweet and savory chicken over rice with vegetables",
    image: "images/Chicken-Bowl.avif",
    difficulty: "easy",
    country: "Asian",
    prepTime: 15,
    cookTime: 20,
    servings: 2,
    rating: 4.7,
    reviews: "(250 reviews)",
    ingredients: [
      "400g chicken thighs, sliced",
      "1/2 cup teriyaki sauce",
      "1 cups cooked pasta",
      "2 cups cooked rice",
      "1 broccoli head, florets",
      "1 carrot, julienned",
      "Sesame seeds",
      "Green onions, sliced",
      "1 tablespoon sesame oil",
    ],

    instructions: [
      "Heat sesame oil in a pan. Cook chicken until browned on all sides.",
      "Add teriyaki sauce to chicken, simmer for 5 minutes until sauce thickens.",
      "Meanwhile, steam broccoli and carrots until tender-crisp.",
      "Divide rice between bowls.",
      "Top with teriyaki chicken and steamed vegetables.",
      "Garnish with sesame seeds and green onions. Serve hot.",
    ],
    nutrition: {
      calories: 540,
      carbs: 58,
      fiber: 4,
      protein: 42,
      fat: 14,
      sodium: 1240,
    },

    tips: [
      "Use chicken thighs for juicier meat",
      "Make homemade teriyaki sauce for better flavor control",
      "Add edamame for extra protein",
      "Meal prep by cooking rice and chicken ahead",
    ],
  },

  {
    Name: "Lasagna Bolognese",
    desc: "Layered Italian pasta with rich meat sauce and béchamel",
    image: "images/Lasagna-Bolognese.avif",
    difficulty: "Intermediate",
    country: "Italian",
    prepTime: 30,
    cookTime: 90,
    servings: 4,
    rating: 4.9,
    reviews: "(250 reviews)",
    ingredients: [
      "12 lasagna sheets",
      "500g ground beef",
      "400g canned tomatoes",
      "1 onion, diced",
      "2 carrots, diced",
      "500ml béchamel sauce",
      "200g mozzarella, grated",
      "100g parmesan cheese",
      "Fresh basil",
    ],

    instructions: [
      "Cook ground beef with onion and carrots until browned. Add tomatoes and simmer for 30 minutes.",
      "Cook lasagna sheets according to package directions. Drain and set aside.",
      "Preheat oven to 180°C (350°F).",
      "In a baking dish, layer: meat sauce, lasagna sheets, béchamel sauce. Repeat 3-4 times.",
      "Top final layer with béchamel, mozzarella, and parmesan cheese.",
      "Bake for 45 minutes until golden and bubbly. Let rest 10 minutes before serving.",
    ],

    nutrition: {
      calories: 680,
      carbs: 58,
      fiber: 6,
      protein: 42,
      fat: 28,
      sodium: 920,
    },

    tips: [
      "Make bolognese sauce a day ahead for better flavor",
      "Don't skip the resting time after baking",
      "Use fresh pasta sheets for best texture",
      "Freeze leftovers in individual portions",
    ],
  },
];

function change() {
  var i = Math.floor(Math.random() * meals.length);
  var randomMeals = meals[i];

  image.src = randomMeals.image;

  document.getElementById("difficulty").innerHTML = randomMeals.difficulty;
  document.getElementById("country").innerHTML = randomMeals.country;
  document.getElementById("meal-name").innerHTML = randomMeals.Name;
  document.getElementById("meal-desc").innerHTML = randomMeals.desc;

  var zero = document.getElementById("ingredients-list");
  zero.innerHTML = "";
  for (var x = 0; x < randomMeals.ingredients.length; x++) {
    zero.innerHTML += ` <li>
                            <span
                              class="list-of-recipe rounded-circle text-white"
                              >${x + 1} </span
                            > ${randomMeals.ingredients[x]}
                      </li>`;
  }


  var one = document.getElementById("pills-profile")
  one.innerHTML = "";
  for (var y = 0; y < randomMeals.instructions.length; y++){
    one.innerHTML+=`  <div class="d-flex align-items-start mb-2">
                        <div
                          class="instructions rounded-4 text-white me-2 fw-bold"
                        >
                          ${y+1}
                        </div>
                        <div class="text-muted">
                      ${randomMeals.instructions[y]}
                        </div>
                      </div>`
  }

  document.getElementById("calories").innerHTML = randomMeals.nutrition.calories + " kcal"
  document.getElementById("Carbohydrates").innerHTML = randomMeals.nutrition.carbs + "g"
  document.getElementById("fiber").innerHTML = randomMeals.nutrition.fiber + "g"
  document.getElementById("Protein").innerHTML = randomMeals.nutrition.protein + "g"
  document.getElementById("fat").innerHTML = randomMeals.nutrition.fat + "g"
  document.getElementById("sodium").innerHTML = randomMeals.nutrition.sodium + "mg"
  

  var two = document.getElementById("pills-tips")
  two.innerHTML = "";
  for (var z = 0; z < randomMeals.tips.length; z++){
    two.innerHTML += `
         <div>
                        <div class="light-yellow mb-3 rounded-4 p-4 tip">
                          <i class="fa-solid orange fa-circle-check"></i>
                          <span class="text-muted tips"
                            >${randomMeals.tips[z]}</span
                          >
                        </div>
                   
                      </div>
    
    
    `
    
  }



  var prepTime = document.getElementById("warning")
  prepTime.innerHTML=""
  if (randomMeals.prepTime > 15) {
    prepTime.innerHTML+=`<div class=" p-3 d-flex rounded-3 mt-4  warning" id="warning">
<span class="align-self-center me-2"><i class="fa-solid text-danger  fs-4 fa-triangle-exclamation"></i></span>
<div>
  <p class="m-0 text-danger-emphasis align-self-center ">Extended Preparation Time</p>
<p class="m-0 text-danger">This recipe requires more than 45 minutes to prepare. Plan accordingly!</p>
</div>
</div>`
    
}

  
  
  document.getElementById("rating").innerHTML = randomMeals.rating
  document.getElementById("reviews").innerHTML = randomMeals.reviews
  document.getElementById("prep-time").innerHTML = randomMeals.prepTime + " min"
  document.getElementById("cook-time").innerHTML = randomMeals.cookTime + " min"
  document.getElementById("people").innerHTML = randomMeals.servings + " people"
  
  
  

}
change();
