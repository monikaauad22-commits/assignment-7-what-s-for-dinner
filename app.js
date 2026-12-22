const recipes = [
  {
    id: "classic-smash-burger",
    title: "Classic Smash Burger",
    category: "Fast Food",
    difficulty: "Easy",
    rating: 4.9,
    reviews: 342,
    prepTime: 10,
    cookTime: 12,
    servings: 2,
    image: "./images/burger.jpg",
    description: "Juicy smashed beef patties with melted cheddar, caramelized onions, pickles, and signature burger sauce on toasted brioche buns.",
    ingredients: [
      "400g ground beef (80/20 blend)",
      "2 brioche burger buns",
      "4 slices cheddar cheese",
      "1 small onion, thinly sliced",
      "Dill pickle slices",
      "2 tbsp mayonnaise",
      "1 tbsp ketchup & 1 tsp mustard",
      "Salt and black pepper"
    ],
    instructions: [
      "Mix mayonnaise, ketchup, and mustard in a small bowl to make the sauce.",
      "Divide ground beef into 4 loose balls and season generously with salt and pepper.",
      "Heat a cast-iron skillet until smoking hot, place the beef balls, and smash them flat with a spatula.",
      "Cook for 2 minutes until crispy edges form, flip, add cheddar cheese, and cook 1 more minute.",
      "Toast the brioche buns, spread the sauce, and stack with patties, onions, and pickles."
    ],
    nutrition: {
      calories: "680 kcal",
      protein: "38g",
      carbs: "42g",
      fat: "39g",
      fiber: "2g",
      sodium: "980mg"
    },
    tips: [
      "Don't press the patty after flipping so you keep all the juices inside.",
      "Use cold beef straight from the fridge for a better crust when smashing."
    ]
  },
  {
    id: "margherita-pizza",
    title: "Margherita Pizza",
    category: "Italian",
    difficulty: "Medium",
    rating: 4.8,
    reviews: 289,
    prepTime: 20,
    cookTime: 15,
    servings: 4,
    image: "./images/pizza.jpg",
    description: "Crispy golden pizza crust topped with crushed San Marzano tomato sauce, fresh mozzarella, fragrant basil leaves, and extra virgin olive oil.",
    ingredients: [
      "1 pizza dough ball (400g)",
      "1/2 cup crushed tomato sauce",
      "200g fresh mozzarella, sliced",
      "Fresh basil leaves",
      "2 tbsp extra virgin olive oil",
      "1/2 tsp dried oregano",
      "Pinch of salt"
    ],
    instructions: [
      "Preheat your oven to the highest setting (240°C) with a baking tray inside.",
      "Stretch the pizza dough gently on a floured surface into a thin 12-inch circle.",
      "Spread the crushed tomato sauce evenly, leaving a small border for the crust.",
      "Arrange fresh mozzarella slices on top and drizzle with olive oil.",
      "Bake for 12 to 15 minutes until the crust is golden and cheese bubbles, then garnish with fresh basil."
    ],
    nutrition: {
      calories: "540 kcal",
      protein: "22g",
      carbs: "64g",
      fat: "21g",
      fiber: "4g",
      sodium: "760mg"
    },
    tips: [
      "Pat fresh mozzarella dry with a paper towel so the pizza doesn't get soggy.",
      "Add fresh basil leaves after baking to keep their bright color and aroma."
    ]
  },
  {
    id: "crispy-fried-chicken",
    title: "Crispy Fried Chicken",
    category: "Comfort Food",
    difficulty: "Medium",
    rating: 4.9,
    reviews: 418,
    prepTime: 25,
    cookTime: 25,
    servings: 4,
    image: "./images/fried-chicken.jpg",
    description: "Ultra-crunchy, golden-brown spiced fried chicken with tender, juicy meat marinated in buttermilk and herbs.",
    ingredients: [
      "1 kg chicken pieces (drumsticks & thighs)",
      "2 cups buttermilk",
      "2 cups all-purpose flour",
      "1/2 cup cornstarch",
      "1 tbsp paprika",
      "1 tsp garlic powder & 1 tsp onion powder",
      "1/2 tsp cayenne pepper",
      "Oil for deep frying"
    ],
    instructions: [
      "Marinate the chicken pieces in buttermilk, salt, and pepper for at least 1 hour.",
      "Whisk flour, cornstarch, paprika, garlic powder, onion powder, and cayenne in a large bowl.",
      "Remove chicken from buttermilk, dredge thoroughly in the seasoned flour mixture, and press to coat.",
      "Heat oil to 175°C and fry chicken in batches for 12 to 15 minutes until deep golden brown.",
      "Drain on a wire rack for 5 minutes before serving hot."
    ],
    nutrition: {
      calories: "620 kcal",
      protein: "41g",
      carbs: "34g",
      fat: "35g",
      fiber: "2g",
      sodium: "890mg"
    },
    tips: [
      "Adding cornstarch to the flour makes the coating extra crispy and light.",
      "Drain fried chicken on a wire rack instead of paper towels to prevent steaming."
    ]
  },
  {
    id: "molokhia-with-chicken",
    title: "Molokhia with Chicken",
    category: "Egyptian",
    difficulty: "Easy",
    rating: 5.0,
    reviews: 510,
    prepTime: 15,
    cookTime: 35,
    servings: 4,
    image: "./images/molokhia.jpg",
    description: "Traditional Egyptian green molokhia stew simmered in rich chicken broth and topped with sizzling garlic and coriander ta'sheya.",
    ingredients: [
      "400g minced molokhia leaves",
      "4 cups rich chicken broth",
      "1 whole roasted chicken, cut into pieces",
      "2 tbsp ghee or butter",
      "10 cloves garlic, minced",
      "1.5 tbsp ground dry coriander",
      "Salt and black pepper",
      "Steamed Egyptian rice for serving"
    ],
    instructions: [
      "Bring the chicken broth to a gentle simmer in a medium pot and adjust salt.",
      "Add the minced molokhia and stir smoothly until completely dissolved without boiling hard.",
      "In a separate small skillet, melt the ghee and sauté minced garlic with ground coriander until golden.",
      "Pour the sizzling garlic-coriander ta'sheya directly over the molokhia.",
      "Serve immediately alongside roasted chicken and warm Egyptian rice."
    ],
    nutrition: {
      calories: "460 kcal",
      protein: "39g",
      carbs: "28g",
      fat: "21g",
      fiber: "5g",
      sodium: "720mg"
    },
    tips: [
      "Never let molokhia boil rapidly or cover the pot while hot so it stays vibrant green.",
      "Keep the ta'sheya garlic golden, not dark brown, to avoid bitterness."
    ]
  },
  {
    id: "creamy-pasta-alfredo",
    title: "Creamy Pasta Alfredo",
    category: "Italian",
    difficulty: "Easy",
    rating: 4.8,
    reviews: 276,
    prepTime: 10,
    cookTime: 18,
    servings: 3,
    image: "./images/pasta-alfredo.jpg",
    description: "Silky fettuccine pasta tossed in a rich parmesan and garlic cream sauce topped with seared chicken strips.",
    ingredients: [
      "350g fettuccine pasta",
      "2 chicken breasts, sliced",
      "1.5 cups heavy cooking cream",
      "3 tbsp butter",
      "3 cloves garlic, minced",
      "1 cup grated parmesan cheese",
      "Fresh parsley, chopped"
    ],
    instructions: [
      "Boil fettuccine in salted water until al dente, reserving 1/2 cup of pasta water.",
      "Sear seasoned chicken slices in a skillet until golden, then set aside.",
      "In the same pan, melt butter and sauté garlic for 30 seconds.",
      "Pour in heavy cream, simmer gently, and whisk in parmesan cheese until smooth.",
      "Toss pasta and chicken in the sauce, thinning with pasta water if needed, and top with parsley."
    ],
    nutrition: {
      calories: "640 kcal",
      protein: "34g",
      carbs: "56g",
      fat: "31g",
      fiber: "3g",
      sodium: "690mg"
    },
    tips: [
      "Always use freshly grated parmesan so it melts smoothly into the sauce.",
      "Reserve starchy pasta water to help the sauce cling perfectly to the noodles."
    ]
  },
  {
    id: "grilled-chicken-bowl",
    title: "Grilled Chicken Bowl",
    category: "Healthy",
    difficulty: "Easy",
    rating: 4.7,
    reviews: 193,
    prepTime: 15,
    cookTime: 20,
    servings: 2,
    image: "./images/chicken-bowl.jpg",
    description: "Balanced high-protein bowl featuring lemon-herb grilled chicken over fluffy rice with fresh cucumber, tomatoes, and creamy tahini drizzle.",
    ingredients: [
      "2 chicken breasts",
      "1.5 cups cooked basmati rice",
      "1 cup cherry tomatoes, halved",
      "1 cucumber, diced",
      "1/2 avocado, sliced",
      "2 tbsp olive oil & juice of 1 lemon",
      "1 tsp dried oregano & garlic powder"
    ],
    instructions: [
      "Coat chicken breasts in olive oil, lemon juice, oregano, garlic powder, salt, and pepper.",
      "Grill on medium-high heat for 6 minutes per side until cooked through and charred.",
      "Let chicken rest for 5 minutes, then slice into even strips.",
      "Divide rice into bowls and arrange chicken, tomatoes, cucumber, and avocado on top.",
      "Finish with a drizzle of olive oil or tahini dressing."
    ],
    nutrition: {
      calories: "495 kcal",
      protein: "42g",
      carbs: "44g",
      fat: "16g",
      fiber: "7g",
      sodium: "480mg"
    },
    tips: [
      "Pound the chicken to even thickness so it grills evenly without drying out.",
      "Swap basmati rice with quinoa for extra fiber and protein."
    ]
  },
  {
    id: "beef-tacos",
    title: "Beef Tacos",
    category: "Mexican",
    difficulty: "Easy",
    rating: 4.7,
    reviews: 169,
    prepTime: 10,
    cookTime: 15,
    servings: 4,
    image: "./images/beef-tacos.jpg",
    description: "Seasoned ground beef tucked into warm corn tortillas with fresh salsa, shredded lettuce, cilantro, and lime.",
    ingredients: [
      "500g lean ground beef",
      "8 small corn tortillas",
      "1 tsp ground cumin",
      "1 tsp chili powder",
      "1/2 cup diced tomatoes",
      "1 cup shredded lettuce",
      "Fresh cilantro & lime wedges"
    ],
    instructions: [
      "Brown the ground beef in a skillet over medium-high heat and drain excess fat.",
      "Stir in cumin, chili powder, salt, and a splash of water, simmering for 3 minutes.",
      "Warm the tortillas in a dry pan for 30 seconds per side.",
      "Assemble with beef, lettuce, tomatoes, cilantro, and a squeeze of fresh lime."
    ],
    nutrition: {
      calories: "465 kcal",
      protein: "29g",
      carbs: "36g",
      fat: "22g",
      fiber: "5g",
      sodium: "620mg"
    },
    tips: [
      "Double-stack tortillas if loading with extra toppings and salsa.",
      "Add pickled red onions for extra crunch and tangy flavor."
    ]
  },
  {
    id: "honey-garlic-salmon",
    title: "Honey Garlic Salmon",
    category: "Seafood",
    difficulty: "Easy",
    rating: 4.9,
    reviews: 295,
    prepTime: 10,
    cookTime: 14,
    servings: 2,
    image: "./images/salmon.jpg",
    description: "Pan-seared salmon fillets caramelized in a sticky honey, soy, and garlic reduction with sesame seeds.",
    ingredients: [
      "2 salmon fillets",
      "2 tbsp honey",
      "2 tbsp soy sauce",
      "3 cloves garlic, minced",
      "1 tbsp butter",
      "1 tbsp lemon juice",
      "Sesame seeds & green onions"
    ],
    instructions: [
      "Pat salmon dry, season lightly, and sear skin-side down in a hot pan for 4 minutes.",
      "Flip the fillets and add butter, minced garlic, honey, soy sauce, and lemon juice.",
      "Spoon the bubbling glaze over the salmon until cooked through and glossy.",
      "Garnish with sesame seeds and sliced green onions before serving."
    ],
    nutrition: {
      calories: "490 kcal",
      protein: "36g",
      carbs: "22g",
      fat: "27g",
      fiber: "1g",
      sodium: "840mg"
    },
    tips: [
      "Pat salmon completely dry before searing to achieve a crisp golden crust.",
      "Serve alongside steamed broccoli or jasmine rice to soak up the glaze."
    ]
  },
  {
    id: "vegetable-curry",
    title: "Vegetable Curry",
    category: "Vegetarian",
    difficulty: "Easy",
    rating: 4.8,
    reviews: 214,
    prepTime: 20,
    cookTime: 30,
    servings: 4,
    image: "./images/vegetable-curry.jpg",
    description: "Warming spiced coconut curry loaded with tender potatoes, carrots, chickpeas, spinach, and aromatic garam masala.",
    ingredients: [
      "2 tbsp olive oil",
      "1 large onion, finely chopped",
      "3 cloves garlic, minced",
      "2 tbsp curry powder",
      "1 can (400ml) coconut milk",
      "2 cups chickpeas, drained",
      "2 cups diced potatoes & carrots",
      "2 cups fresh baby spinach"
    ],
    instructions: [
      "Heat olive oil in a deep pot and sauté the onion for 5 minutes until translucent.",
      "Add garlic and curry powder, stirring for 1 minute until fragrant.",
      "Add potatoes, carrots, chickpeas, and coconut milk, then simmer for 20 minutes until tender.",
      "Fold in baby spinach until wilted and serve warm with rice or naan."
    ],
    nutrition: {
      calories: "430 kcal",
      protein: "14g",
      carbs: "52g",
      fat: "19g",
      fiber: "9g",
      sodium: "510mg"
    },
    tips: [
      "Toast the spices briefly before adding liquids for a deeper aroma.",
      "Finish with a squeeze of fresh lemon juice to brighten the rich coconut sauce."
    ]
  },
  {
    id: "chicken-shawarma-rice-bowl",
    title: "Chicken Shawarma Rice Bowl",
    category: "Middle Eastern",
    difficulty: "Medium",
    rating: 4.9,
    reviews: 327,
    prepTime: 20,
    cookTime: 30,
    servings: 4,
    image: "./images/shawarma-bowl.jpg",
    description: "Spiced Middle Eastern chicken shawarma served over turmeric yellow rice with crunchy salad and creamy garlic sauce.",
    ingredients: [
      "600g boneless chicken thighs, sliced",
      "2 cups basmati rice",
      "1 tsp turmeric",
      "1 tbsp shawarma spice blend",
      "2 tbsp plain yogurt",
      "1 tbsp lemon juice",
      "Garlic sauce (toum) & pickles"
    ],
    instructions: [
      "Toss sliced chicken with yogurt, lemon juice, shawarma spices, salt, and olive oil.",
      "Cook basmati rice with turmeric and a pinch of salt until fluffy.",
      "Sear marinated chicken in a hot skillet until edges are lightly charred and cooked through.",
      "Layer yellow rice in bowls, top with shawarma chicken, pickles, and fresh veggies.",
      "Drizzle generously with garlic sauce before serving."
    ],
    nutrition: {
      calories: "560 kcal",
      protein: "37g",
      carbs: "54g",
      fat: "21g",
      fiber: "4g",
      sodium: "780mg"
    },
    tips: [
      "Chicken thighs stay much juicier than breasts when cooking shawarma.",
      "Marinate the chicken for at least 30 minutes for the best flavor."
    ]
  }
];

const PREP_ALERT_THRESHOLD = 45;

let currentIndex = -1;
const savedIds = new Set();

const tryAnotherBtn = document.getElementById("tryAnotherBtn");
const tryAnotherHeaderIcon = document.getElementById("tryAnotherHeaderIcon");
const saveRecipeBtn = document.getElementById("saveRecipeBtn");
const shareRecipeBtn = document.getElementById("shareRecipeBtn");
const recipeImage = document.getElementById("recipeImage");
const recipeCategory = document.getElementById("recipeCategory");
const recipeDifficulty = document.getElementById("recipeDifficulty");
const recipeRating = document.getElementById("recipeRating");
const recipeReviews = document.getElementById("recipeReviews");
const recipeTitle = document.getElementById("recipeTitle");
const recipeDescription = document.getElementById("recipeDescription");
const prepTime = document.getElementById("prepTime");
const cookTime = document.getElementById("cookTime");
const servingsCount = document.getElementById("servingsCount");
const prepAlert = document.getElementById("prepAlert");
const prepAlertText = document.getElementById("prepAlertText");
const ingredientsList = document.getElementById("ingredientsList");
const instructionsList = document.getElementById("instructionsList");
const nutritionGrid = document.getElementById("nutritionGrid");
const tipsList = document.getElementById("tipsList");
const tabItems = document.querySelectorAll(".tab-item");
const tabPanes = document.querySelectorAll(".tab-pane");

function getRandomRecipeIndex() {
  if (recipes.length === 1) {
    return 0;
  }
  let nextIndex = Math.floor(Math.random() * recipes.length);
  while (nextIndex === currentIndex) {
    nextIndex = Math.floor(Math.random() * recipes.length);
  }
  return nextIndex;
}

function renderIngredients(items) {
  ingredientsList.innerHTML = "";
  items.forEach((item, index) => {
    const li = document.createElement("li");
    li.className = "ing-row";
    li.innerHTML = `<span class="ing-num">${index + 1}</span><span>${item}</span>`;
    ingredientsList.appendChild(li);
  });
}

function renderInstructions(items) {
  instructionsList.innerHTML = "";
  items.forEach((step, index) => {
    const row = document.createElement("div");
    row.className = "step-row";
    row.innerHTML = `<span class="step-badge">${index + 1}</span><p>${step}</p>`;
    instructionsList.appendChild(row);
  });
}

function renderNutrition(nutrition) {
  const items = [
    { label: "Calories", value: nutrition.calories, icon: "fa-fire", bg: "#ffedd5", color: "#ea580c" },
    { label: "Protein", value: nutrition.protein, icon: "fa-dumbbell", bg: "#dbeafe", color: "#2563eb" },
    { label: "Carbohydrates", value: nutrition.carbs, icon: "fa-wheat-awn", bg: "#fef3c7", color: "#d97706" },
    { label: "Fat", value: nutrition.fat, icon: "fa-droplet", bg: "#f3e8ff", color: "#9333ea" },
    { label: "Fiber", value: nutrition.fiber, icon: "fa-seedling", bg: "#dcfce7", color: "#16a34a" },
    { label: "Sodium", value: nutrition.sodium, icon: "fa-cube", bg: "#fee2e2", color: "#dc2626" }
  ];

  nutritionGrid.innerHTML = "";
  items.forEach((item) => {
    const box = document.createElement("div");
    box.className = "nutri-box";
    box.innerHTML = `
      <div class="nutri-left">
        <span class="nutri-icon" style="background:${item.bg};color:${item.color}">
          <i class="fa-solid ${item.icon}"></i>
        </span>
        <span class="nutri-label">${item.label}</span>
      </div>
      <strong class="nutri-val">${item.value}</strong>
    `;
    nutritionGrid.appendChild(box);
  });
}

function renderTips(tips) {
  tipsList.innerHTML = "";
  tips.forEach((tip) => {
    const row = document.createElement("div");
    row.className = "tip-row";
    row.innerHTML = `<i class="fa-solid fa-circle-check"></i><p>${tip}</p>`;
    tipsList.appendChild(row);
  });
}

function syncSaveState(recipeId) {
  const isSaved = savedIds.has(recipeId);
  saveRecipeBtn.classList.toggle("is-saved", isSaved);
  saveRecipeBtn.innerHTML = isSaved
    ? '<i class="fa-solid fa-bookmark"></i>'
    : '<i class="fa-regular fa-bookmark"></i>';
}

function setActiveTab(tabName) {
  tabItems.forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.tab === tabName);
  });
  tabPanes.forEach((pane) => {
    pane.classList.toggle("is-active", pane.id === `panel-${tabName}`);
  });
}

function renderRecipe(recipe) {
  recipeImage.src = recipe.image;
  recipeImage.alt = recipe.title;
  recipeRating.textContent = recipe.rating.toFixed(1);
  recipeReviews.textContent = `(${recipe.reviews} reviews)`;
  prepTime.textContent = `${recipe.prepTime} min`;
  cookTime.textContent = `${recipe.cookTime} min`;
  servingsCount.textContent = `${recipe.servings} people`;

  recipeDifficulty.textContent = recipe.difficulty;
  recipeDifficulty.classList.toggle("is-medium", recipe.difficulty.toLowerCase() === "medium");
  recipeCategory.textContent = recipe.category;

  recipeTitle.textContent = recipe.title;
  recipeDescription.textContent = recipe.description;

  const totalTime = recipe.prepTime + recipe.cookTime;
  if (totalTime > PREP_ALERT_THRESHOLD || recipe.cookTime > PREP_ALERT_THRESHOLD) {
    prepAlert.hidden = false;
    prepAlertText.textContent = `This recipe requires more than 45 minutes to prepare. Plan accordingly!`;
  } else {
    prepAlert.hidden = true;
    prepAlertText.textContent = "";
  }

  renderIngredients(recipe.ingredients);
  renderInstructions(recipe.instructions);
  renderNutrition(recipe.nutrition);
  renderTips(recipe.tips);
  syncSaveState(recipe.id);
  setActiveTab("ingredients");
}

function pickRandomRecipe() {
  currentIndex = getRandomRecipeIndex();
  renderRecipe(recipes[currentIndex]);
}

tabItems.forEach((btn) => {
  btn.addEventListener("click", () => {
    setActiveTab(btn.dataset.tab);
  });
});

saveRecipeBtn.addEventListener("click", () => {
  const recipe = recipes[currentIndex];
  if (!recipe) {
    return;
  }
  if (savedIds.has(recipe.id)) {
    savedIds.delete(recipe.id);
  } else {
    savedIds.add(recipe.id);
  }
  syncSaveState(recipe.id);
});

shareRecipeBtn.addEventListener("click", () => {
  const recipe = recipes[currentIndex];
  if (!recipe) {
    return;
  }
  if (navigator.clipboard) {
    navigator.clipboard.writeText(`${recipe.title} - ${recipe.description}`);
  }
});

tryAnotherBtn.addEventListener("click", pickRandomRecipe);
tryAnotherHeaderIcon.addEventListener("click", pickRandomRecipe);

pickRandomRecipe();