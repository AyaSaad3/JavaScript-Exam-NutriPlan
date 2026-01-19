export class MealsDetails {
  constructor(mealId , api, foodLog) {
    this.mealId = mealId;
    this.api = api;
    this.foodLog = foodLog;
  }

  async showMealDetails() {
    const meal = await this.api.filterById(this.mealId);

    const ingredientsApi = meal.ingredients.map(
      (item) => `${item.measure} ${item.ingredient}`
    );

    const nutrition = await this.api.getNutrition(meal.name, ingredientsApi);

    document.getElementById("hero-section").innerHTML = `
    <div class="relative h-80 md:h-96">
              <img
                src="${meal.thumbnail}"
                alt="${meal.name}"
                class="w-full h-full object-cover"
              />
              <div
                class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"
              ></div>
              <div class="absolute bottom-0 left-0 right-0 p-8">
                <div class="flex items-center gap-3 mb-3">
                  <span
                    class="px-3 py-1 bg-emerald-500 text-white text-sm font-semibold rounded-full"
                    >${meal.category}</span
                  >
                  <span
                    class="px-3 py-1 bg-blue-500 text-white text-sm font-semibold rounded-full"
                    >${meal.area}</span
                  >
                  ${
                    meal.tags.length > 0
                      ? `<span class="px-3 py-1 bg-purple-500 text-white text-sm font-semibold rounded-full">
                        ${meal.tags}</span>`
                      : ""
                  }
                </div>
                <h1 class="text-3xl md:text-4xl font-bold text-white mb-2">
                  ${meal.name}
                </h1>
                <div class="flex items-center gap-6 text-white/90">
                  <span class="flex items-center gap-2">
                    <i class="fa-solid fa-clock"></i>
                    <span>30 min</span>
                  </span>
                  <span class="flex items-center gap-2">
                    <i class="fa-solid fa-utensils"></i>
                    <span id="hero-servings">${nutrition.servings} servings</span>
                  </span>
                  <span class="flex items-center gap-2">
                    <i class="fa-solid fa-fire"></i>
                    <span id="hero-calories">${nutrition.perServing.calories} cal/serving</span>
                  </span>
                </div>
              </div>
            </div>
    `;

    document.getElementById("ingredients").innerHTML = `
    <h2 class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
        <i class="fa-solid fa-list-check text-emerald-600"></i>
          Ingredients
        <span class="text-sm font-normal text-gray-500 ml-auto">${meal.ingredients.length} items</span>
      </h2>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
          ${meal.ingredients
            .map((m) => {
              return `
                <div class="flex items-center gap-3 p-3 bg-gray-50 rounded-xl hover:bg-emerald-50 transition-colors">
                    <input type="checkbox" class="ingredient-checkbox w-5 h-5 text-emerald-600 rounded border-gray-300" />
                    <span class="text-gray-700">
                    <span class="font-medium text-gray-900">${m.measure} </span>${m.ingredient}</span>
                </div>
              `;
            })
            .join("")}
      </div>
    `;

    document.getElementById("instructions").innerHTML = meal.instructions
      .map((m, index) => {
        return `
          <div class="flex gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors">
            <div class="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold shrink-0">
              ${index + 1}
            </div>
            <p class="text-gray-700 leading-relaxed pt-2">
              ${m}
            </p>
          </div>
          `;
      })
      .join("");

    let videoId = meal.youtube.split("v=")[1];
    let url = `https://www.youtube.com/embed/${videoId}`;

    document.getElementById("meal-video").innerHTML = `
      <iframe src="${url}" class="absolute inset-0 w-full h-full"
        frameborder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowfullscreen>
      </iframe>
    `;

    document.getElementById("nutrition-facts-container").innerHTML = `
                <p class="text-sm text-gray-500 mb-4">Per serving</p>

                <div class="text-center py-4 mb-4 bg-linear-to-br from-emerald-50 to-teal-50 rounded-xl">
                  <p class="text-sm text-gray-600">Calories per serving</p>
                  <p class="text-4xl font-bold text-emerald-600">${nutrition.perServing.calories}</p>
                  <p class="text-xs text-gray-500 mt-1">Total: ${nutrition.totals.calories} cal</p>
                </div>

                <div class="space-y-4">
                  <div class="flex items-center justify-between">
                    <div class="flex items-center gap-2">
                      <div class="w-3 h-3 rounded-full bg-emerald-500"></div>
                      <span class="text-gray-700">Protein</span>
                    </div>
                    <span class="font-bold text-gray-900">${nutrition.perServing.protein}g</span>
                  </div>
                  <div class="w-full bg-gray-100 rounded-full h-2">
                    <div class="bg-emerald-500 h-2 rounded-full" style="width: ${nutrition.perServing.protein > 100 ? "100" : nutrition.perServing.protein}%"></div>
                  </div>

                  <div class="flex items-center justify-between">
                    <div class="flex items-center gap-2">
                      <div class="w-3 h-3 rounded-full bg-blue-500"></div>
                      <span class="text-gray-700">Carbs</span>
                    </div>
                    <span class="font-bold text-gray-900">${nutrition.perServing.carbs}g</span>
                  </div>
                  <div class="w-full bg-gray-100 rounded-full h-2">
                    <div class="bg-blue-500 h-2 rounded-full" style="width: ${nutrition.perServing.carbs > 100 ? "100" : nutrition.perServing.carbs}%"></div>
                  </div>

                  <div class="flex items-center justify-between">
                    <div class="flex items-center gap-2">
                      <div class="w-3 h-3 rounded-full bg-purple-500"></div>
                      <span class="text-gray-700">Fat</span>
                    </div>
                    <span class="font-bold text-gray-900">${nutrition.perServing.fat}g</span>
                  </div>
                  <div class="w-full bg-gray-100 rounded-full h-2">
                    <div class="bg-purple-500 h-2 rounded-full" style="width: ${nutrition.perServing.fat > 100 ? "100" : nutrition.perServing.fat}%"></div>
                  </div>

                  <div class="flex items-center justify-between">
                    <div class="flex items-center gap-2">
                      <div class="w-3 h-3 rounded-full bg-orange-500"></div>
                      <span class="text-gray-700">Fiber</span>
                    </div>
                    <span class="font-bold text-gray-900">${nutrition.perServing.fiber}g</span>
                  </div>
                  <div class="w-full bg-gray-100 rounded-full h-2">
                    <div class="bg-orange-500 h-2 rounded-full" style="width: ${nutrition.perServing.fiber > 100 ? "100" : nutrition.perServing.fiber}%"></div>
                  </div>

                  <div class="flex items-center justify-between">
                    <div class="flex items-center gap-2">
                      <div class="w-3 h-3 rounded-full bg-pink-500"></div>
                      <span class="text-gray-700">Sugar</span>
                    </div>
                    <span class="font-bold text-gray-900">${nutrition.perServing.sugar}g</span>
                  </div>
                  <div class="w-full bg-gray-100 rounded-full h-2">
                    <div class="bg-pink-500 h-2 rounded-full" style="width: ${nutrition.perServing.sugar > 100 ? "100" : nutrition.perServing.sugar}%"></div>
                  </div>

                  <div class="flex items-center justify-between">
                    <div class="flex items-center gap-2">
                      <div class="w-3 h-3 rounded-full bg-red-500"></div>
                      <span class="text-gray-700">Saturated Fat</span>
                    </div>
                    <span class="font-bold text-gray-900">${nutrition.perServing.saturatedFat}g</span>
                  </div>
                  <div class="w-full bg-gray-100 rounded-full h-2">
                    <div class="bg-red-500 h-2 rounded-full" style="width: ${nutrition.perServing.saturatedFat > 100 ? "100" : nutrition.perServing.SaturatedFat}%"></div>
                  </div>
                </div>

                <div class="mt-6 pt-6 border-t border-gray-100">
                  <h3 class="text-sm font-semibold text-gray-900 mb-3">
                    Others
                  </h3>
                  <div class="grid grid-cols-2 gap-3 text-sm">
                    <div class="flex justify-between">
                      <span class="text-gray-600">Cholesterol</span>
                      <span class="font-medium">${nutrition.perServing.cholesterol}mg</span>
                    </div>
                    <div class="flex justify-between">
                      <span class="text-gray-600">Sodium</span>
                      <span class="font-medium">${nutrition.perServing.sodium}mg</span>
                    </div>
                  </div>
                </div>
    `

    document.getElementById("log-meal-btn").addEventListener("click", async () => {
      this.openLogMealModal(meal , nutrition);
    });
  }

  openLogMealModal(meal, nutrition) {
    const logMealModal = document.getElementById("log-meal-modal")

    logMealModal.innerHTML = `
      <div class="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
        <div class="bg-white rounded-2xl p-6 max-w-md w-full mx-4">
          <div class="flex items-center gap-4 mb-6">
            <img src="https://www.themealdb.com/images/media/meals/wyxwsp1486979827.jpg" alt="Chicken Handi"
              class="w-16 h-16 rounded-xl object-cover">
            <div>
              <h3 class="text-xl font-bold text-gray-900">Log This Meal</h3>
              <p class="text-gray-500 text-sm">${meal.name}</p>
            </div>
          </div>

          <div class="mb-6">
            <label class="block text-sm font-semibold text-gray-700 mb-2">Number of Servings</label>
            <div class="flex items-center gap-3">
              <button id="decrease-servings"
                class="w-10 h-10 rounded-lg bg-gray-100 hover:bg-gray-200 flex items-center justify-center"
                fdprocessedid="1pb2gu">
                <i class="text-gray-600" data-fa-i2svg=""><svg class="svg-inline--fa fa-minus" data-prefix="fas"
                    data-icon="minus" role="img" viewBox="0 0 448 512" aria-hidden="true" data-fa-i2svg="">
                    <path fill="currentColor"
                      d="M0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32z">
                    </path>
                  </svg></i>
              </button>
              <input type="number" id="meal-servings" value="1" min="0.5" max="10" step="0.5"
                class="w-20 text-center text-xl font-bold border-2 border-gray-200 rounded-lg py-2" fdprocessedid="568ly4">
              <button id="increase-servings"
                class="w-10 h-10 rounded-lg bg-gray-100 hover:bg-gray-200 flex items-center justify-center"
                fdprocessedid="1e7hrm">
                <i class="text-gray-600" data-fa-i2svg=""><svg class="svg-inline--fa fa-plus" data-prefix="fas"
                    data-icon="plus" role="img" viewBox="0 0 448 512" aria-hidden="true" data-fa-i2svg="">
                    <path fill="currentColor"
                      d="M256 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 160-160 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0 0 160c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160 160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-160 0 0-160z">
                    </path>
                  </svg></i>
              </button>
            </div>
          </div>


          <div class="bg-emerald-50 rounded-xl p-4 mb-6">
            <p class="text-sm text-gray-600 mb-2">Estimated nutrition per serving:</p>
            <div class="grid grid-cols-4 gap-2 text-center">
              <div>
                <p class="text-lg font-bold text-emerald-600" id="modal-calories">${nutrition.perServing.calories}</p>
                <p class="text-xs text-gray-500">Calories</p>
              </div>
              <div>
                <p class="text-lg font-bold text-blue-600" id="modal-protein">${nutrition.perServing.protein}g</p>
                <p class="text-xs text-gray-500">Protein</p>
              </div>
              <div>
                <p class="text-lg font-bold text-amber-600" id="modal-carbs">${nutrition.perServing.carbs}g</p>
                <p class="text-xs text-gray-500">Carbs</p>
              </div>
              <div>
                <p class="text-lg font-bold text-purple-600" id="modal-fat">${nutrition.perServing.fat}g</p>
                <p class="text-xs text-gray-500">Fat</p>
              </div>
            </div>
          </div>


          <div class="flex gap-3">
            <button id="cancel-log-meal"
              class="flex-1 py-3 bg-gray-100 text-gray-700 rounded-xl font-semibold hover:bg-gray-200 transition-all"
              fdprocessedid="esrhnj">
              Cancel
            </button>
            <button id="confirm-log-meal"
              class="flex-1 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-all"
              fdprocessedid="4rm5qo">
              <i class="mr-2" data-fa-i2svg=""><svg class="svg-inline--fa fa-clipboard-list" data-prefix="fas"
                  data-icon="clipboard-list" role="img" viewBox="0 0 384 512" aria-hidden="true" data-fa-i2svg="">
                  <path fill="currentColor"
                    d="M311.4 32l8.6 0c35.3 0 64 28.7 64 64l0 352c0 35.3-28.7 64-64 64L64 512c-35.3 0-64-28.7-64-64L0 96C0 60.7 28.7 32 64 32l8.6 0C83.6 12.9 104.3 0 128 0L256 0c23.7 0 44.4 12.9 55.4 32zM248 112c13.3 0 24-10.7 24-24s-10.7-24-24-24L136 64c-13.3 0-24 10.7-24 24s10.7 24 24 24l112 0zM128 256a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm32 0c0 13.3 10.7 24 24 24l112 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-112 0c-13.3 0-24 10.7-24 24zm0 128c0 13.3 10.7 24 24 24l112 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-112 0c-13.3 0-24 10.7-24 24zM96 416a32 32 0 1 0 0-64 32 32 0 1 0 0 64z">
                  </path>
                </svg></i>
              Log Meal
            </button>
          </div>
        </div>
      </div>
    `;

    const servingsInput = document.getElementById("meal-servings");
    document.getElementById("decrease-servings").addEventListener("click", () => {
      let current = parseFloat(servingsInput.value)
      let step = parseFloat(servingsInput.step)
      let min = parseFloat(servingsInput.min) 

      if (current - step >= min) {
        servingsInput.value = current - step;
      } else {
        servingsInput.value = min;
      }
    })

    document.getElementById("increase-servings").addEventListener("click", () => {
      let current = parseFloat(servingsInput.value);
      let step = parseFloat(servingsInput.step);
      let max = parseFloat(servingsInput.max);
      if (current + step <= max) {
        servingsInput.value = current + step;
      } else {
        servingsInput.value = max;
      }
    });

    const confirmLogMeal = document.getElementById("confirm-log-meal");

    confirmLogMeal.addEventListener("click", () => {
      const servings = parseFloat(servingsInput.value);

      this.foodLog.addItem({
        id: meal.id,
        name: meal.name,
        thumbnail: meal.thumbnail,
        servings,
        calories: nutrition.perServing.calories,
        protein: nutrition.perServing.protein,
        carbs: nutrition.perServing.carbs,
        fat: nutrition.perServing.fat,
        time: new Date().toLocaleTimeString(),
        type: "Recipe",
      });

      logMealModal.innerHTML = "";

      Swal.fire({
        icon: "success",
        title: "Meal Logged!",
        text: `${meal.name} (${servings} serving) has been added to your daily log`,
        footer: `+${nutrition.perServing.calories} calories`,
        showConfirmButton: false,
        timer: 1500
      });
    })

    document.getElementById("cancel-log-meal").addEventListener("click", () => {
      logMealModal.innerHTML = "";
    });
  }
}
