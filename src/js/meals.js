import { MealsDetails } from "./mealsDetails.js";

export class Meals {
  constructor(
    api,
    areaApi,
    categoryApi,
    mealsApi,
    areas,
    categoriesGrid,
    recipes,
    recipesCount,
    searchInput,
    loading,
    empty,
    foodLog,
  ) {
    this.api = api;
    this.areaApi = areaApi;
    this.categoryApi = categoryApi;
    this.mealsApi = mealsApi;
    this.areas = areas;
    this.categoriesGrid = categoriesGrid;
    this.recipes = recipes;
    this.recipesCount = recipesCount;
    this.searchInput = searchInput;
    this.loading = loading;
    this.empty = empty;
    this.foodLog = foodLog;
  }

  loadAreas() {
    this.areas.innerHTML = `
        <button class="px-4 py-2 bg-emerald-600 text-white rounded-full font-medium text-sm whitespace-nowrap hover:bg-emerald-700 hover:text-white transition-all">
            All Cuisines </button>
            ${this.areaApi
              .slice(0, 10)
              .map((a) => {
                return `
                <button
                    class="px-4 py-2 bg-gray-100 text-gray-700 rounded-full font-medium text-sm whitespace-nowrap hover:bg-gray-200 transition-all"
                    >
                    ${a.name}
                    </button>
                `;
              })
              .join("")}
    `;

    const areaButtons = document.querySelectorAll("#area button");
    areaButtons.forEach((btn) => {
      btn.addEventListener("click", async () => {
        areaButtons.forEach((b) => {
          b.classList.remove("bg-emerald-600", "text-white");
          b.classList.add("bg-gray-100", "text-gray-700");
        });

        btn.classList.add("bg-emerald-600", "text-white");
        btn.classList.remove("bg-gray-100", "text-gray-700");

        const selected = btn.textContent.trim();

        this.loading(this.recipes);

        if (selected == "All Cuisines") {
          this.loadMeals(this.mealsApi);
        } else {
          const filteredMeals = await this.api.filterByArea(selected);
          this.loadMeals(filteredMeals);
        }
      });
    });
  }

  categoryStyles = {
    Beef: {
      icon: "fa-drumstick-bite",
      color: "from-red-400 to-rose-500",
      backgroundColor: "from-red-50 to-rose-50",
      border: "red",
    },
    Chicken: {
      icon: "fa-drumstick-bite",
      color: "from-amber-400 to-orange-500",
      backgroundColor: "from-amber-50 to-orange-50",
      border: "amber",
    },
    Dessert: {
      icon: "fa-cake-candles",
      color: "from-pink-400 to-rose-500",
      backgroundColor: "from-pink-50 to-rose-50",
      border: "pink",
    },
    Lamb: {
      icon: "fa-drumstick-bite",
      color: "from-orange-400 to-amber-500",
      backgroundColor: "from-orange-50 to-amber-50",
      border: "orange",
    },
    Miscellaneous: {
      icon: "fa-bowl-rice",
      color: "from-slate-400 to-gray-500",
      backgroundColor: "from-slate-50 to-gray-50",
      border: "slate",
    },
    Pasta: {
      icon: "fa-bowl-food",
      color: "from-yellow-400 to-amber-500",
      backgroundColor: "from-yellow-50 to-amber-50",
      border: "yellow",
    },
    Pork: {
      icon: "fa-bacon",
      color: "from-rose-400 to-red-500",
      backgroundColor: "from-rose-50 to-red-50",
      border: "rose",
    },
    Seafood: {
      icon: "fa-fish",
      color: "from-cyan-400 to-blue-500",
      backgroundColor: "from-cyan-50 to-blue-50",
      border: "cyan",
    },
    Side: {
      icon: "fa-plate-wheat",
      color: "from-green-400 to-emerald-500",
      backgroundColor: "from-green-50 to-emerald-50",
      border: "green",
    },
    Starter: {
      icon: "fa-utensils",
      color: "from-teal-400 to-cyan-500",
      backgroundColor: "from-teal-50 to-cyan-50",
      border: "teal",
    },
    Vegan: {
      icon: "fa-leaf",
      color: "from-emerald-400 to-green-500",
      backgroundColor: "from-emerald-50 to-green-50",
      border: "emerald",
    },
    Vegetarian: {
      icon: "fa-seedling",
      color: "from-lime-400 to-green-500",
      backgroundColor: "from-lime-50 to-green-50",
      border: "lime",
    },
  };

  loadCategories() {
    this.categoriesGrid.innerHTML = this.categoryApi
      .slice(0, 12)
      .map((c) => {
        const style = this.categoryStyles[c.name];
        return `
        <div
              class="category-card bg-gradient-to-br ${style.backgroundColor} rounded-xl p-3 border border-${style.border}-200 hover:border-${style.border}-400 hover:shadow-md cursor-pointer transition-all group"
              data-category="${c.name}"
            >
              <div class="flex items-center gap-2.5">
                <div
                  class="text-white w-9 h-9 bg-gradient-to-br ${style.color} rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm"
                >
                  <i class="fa-solid ${style.icon}"></i>
                </div>
                <div>
                  <h3 class="text-sm font-bold text-gray-900">${c.name}</h3>
                </div>
              </div>
            </div>
        `;
      })
      .join("");

    document.querySelectorAll(".category-card").forEach((card) => {
      card.addEventListener("click", async () => {
        const selected = card.dataset.category;

        this.loading(this.recipes);

        const filteredMeals = await this.api.filterByCategory(selected);
        this.loadMeals(filteredMeals);
      });
    });
  }

  loadMeals(data) {
    if (data.length == 0) {
      this.empty(this.recipes);
    } else {
      this.loading(this.recipes);

      this.recipes.innerHTML = data
        .map((meal) => {
          return `
          <div
              class="recipe-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
              data-meal-id="${meal.id}"
            >
              <div class="image relative h-48 overflow-hidden">
                <img
                  class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  src="${meal.thumbnail}"
                  alt="${meal.name}"
                  loading="lazy"
                />
                <div class="spans absolute bottom-3 left-3 flex gap-2">
                  <span
                    class="px-2 py-1 bg-white/90 backdrop-blur-sm text-xs font-semibold rounded-full text-gray-700"
                  >
                    ${meal.category}
                  </span>
                  <span
                    class="px-2 py-1 bg-emerald-500 text-xs font-semibold rounded-full text-white"
                  >
                    ${meal.area}
                  </span>
                </div>
              </div>
              <div class="p-4">
                <h3
                  class="text-base font-bold text-gray-900 mb-1 group-hover:text-emerald-600 transition-colors line-clamp-1"
                >
                  ${meal.name}
                </h3>
                <p class="text-xs text-gray-600 mb-3 line-clamp-2">
                  ${meal.instructions}
                </p>
                <div class="flex items-center justify-between text-xs">
                  <span class="font-semibold text-gray-900">
                    <i class="fa-solid fa-utensils text-emerald-600 mr-1"></i>
                    ${meal.category}
                  </span>
                  <span class="font-semibold text-gray-500">
                    <i class="fa-solid fa-globe text-blue-500 mr-1"></i>
                    ${meal.area}
                  </span>
                </div>
              </div>
            </div>
          `;
        })
        .join("");

      this.recipesCount.innerHTML = `Showing ${data.length} recipes`;
    }
  }

  search() {
    this.searchInput.addEventListener("input", () => {
      const term = this.searchInput.value.trim().toLowerCase();

      const filteredMeals = this.mealsApi.filter(
        (meal) =>
          meal.name.toLowerCase().includes(term) ||
          meal.area.toLowerCase().includes(term) ||
          meal.ingredients
            .map((i) => i.ingredient)
            .join(" ")
            .toLowerCase()
            .includes(term),
      );

      this.loadMeals(filteredMeals);
    });
  }

  MealsDetails() {
    const headerTitle = document.getElementById("header-title");
    const searchFiltersSection = document.getElementById(
      "search-filters-section",
    );
    const mealCategoriesSection = document.getElementById(
      "meal-categories-section",
    );
    const allRecipesSection = document.getElementById("all-recipes-section");
    const mealDetails = document.getElementById("meal-details");
    const productsSection = document.getElementById("products-section");
    const foodlogSection = document.getElementById("foodlog-section");
    const backToMealsBtn = document.getElementById("back-to-meals-btn");

    this.recipes.addEventListener("click", (e) => {
      const card = e.target.closest(".recipe-card");
      const mealId = card.dataset.mealId;

      const mealsDetails = new MealsDetails(mealId, this.api, this.foodLog);
      mealsDetails.showMealDetails();

      mealDetails.style.display = "block";
      searchFiltersSection.style.display = "none";
      mealCategoriesSection.style.display = "none";
      allRecipesSection.style.display = "none";
      productsSection.style.display = "none";
      foodlogSection.style.display = "none";

      headerTitle.innerHTML = `
        <h1 class="text-2xl font-bold text-gray-900">
        Recipe Details
        </h1>
        <p class="text-sm text-gray-500 mt-1">
        View full recipe information and nutrition facts
        </p>
      `;
    });

    backToMealsBtn.addEventListener("click", () => {
      searchFiltersSection.style.display = "block";
      mealCategoriesSection.style.display = "block";
      allRecipesSection.style.display = "block";
      productsSection.style.display = "none";
      foodlogSection.style.display = "none";
      mealDetails.style.display = "none";

      headerTitle.innerHTML = `
        <h1 class="text-2xl font-bold text-gray-900">
        Meals & Recipes
        </h1>
        <p class="text-sm text-gray-500 mt-1">
        Discover delicious and nutritious recipes tailored for you
        </p>
      `;
    });

    document.querySelector(".quick-log-btn-meal").addEventListener("click", () => {
      searchFiltersSection.style.display = "block";
      mealCategoriesSection.style.display = "block";
      allRecipesSection.style.display = "block";
      productsSection.style.display = "none";
      foodlogSection.style.display = "none";
      mealDetails.style.display = "none";

      headerTitle.innerHTML = `
        <h1 class="text-2xl font-bold text-gray-900">
            Meals & Recipes
        </h1>
        <p class="text-sm text-gray-500 mt-1">
            Discover delicious and nutritious recipes tailored for you
        </p>
      `;
    })

    document.querySelector(".quick-log-btn-product").addEventListener("click", () => {
      searchFiltersSection.style.display = "none";
      mealCategoriesSection.style.display = "none";
      allRecipesSection.style.display = "none";
      productsSection.style.display = "block";
      foodlogSection.style.display = "none";
      mealDetails.style.display = "none";

      headerTitle.innerHTML = `
        <h1 class="text-2xl font-bold text-gray-900">
            Product Scanner
        </h1>
        <p class="text-sm text-gray-500 mt-1">
            Search packaged foods by name or barcode
        </p>
      `;
    })
  }

  displayMeal() {
    this.loadAreas();
    this.loadCategories();
    this.loadMeals(this.mealsApi);
    this.search();
    this.MealsDetails();
  }
}
