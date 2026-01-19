export class FoodLog {
  constructor(loggedItemsList, progressBars) {
    this.loggedItemsList = loggedItemsList;
    this.progressBars = progressBars;
  }

  getItems() {
    return JSON.parse(localStorage.getItem("item")) ?? [];
  }

  saveItems(items) {
    localStorage.setItem("item", JSON.stringify(items));
  }

  addItem(item) {
    const items = this.getItems();
    items.push(item);
    this.saveItems(items);
    this.displayFoodLog();
  }

  deleteItem(index) {
    const items = this.getItems();
    items.splice(index, 1);
    this.saveItems(items);
    this.displayFoodLog();
  }

  deleteAllItems() {
    this.saveItems([]); 
    this.displayFoodLog(); 
  }

  displayFoodLog() {
    const items = this.getItems();
    
    this.loggedItemsList.innerHTML = ""

   if(items.length == 0){
    this.loggedItemsList.innerHTML = `
              <div id="No-meals" class="text-center py-8 text-gray-500">
                <i class="fa-solid fa-utensils text-4xl mb-3 text-gray-300"></i>
                <p class="font-medium">No meals logged today</p>
                <p class="text-sm">
                  Add meals from the Meals page or scan products
                </p>
              </div>
    `
    }
    else{
        items.forEach((item ,index) => {
            this.loggedItemsList.innerHTML += `
                    <div class="flex items-center justify-between bg-gray-50 rounded-xl p-4 hover:bg-gray-100 transition-all">
                        <div class="flex items-center gap-4">
                            ${item.thumbnail ? `<img src="${item.thumbnail}" alt="${item.name}" class="w-14 h-14 rounded-xl object-cover">` 
                            : `<i class="text-blue-600 text-xl" data-fa-i2svg=""><svg class="svg-inline--fa fa-box" data-prefix="fas" data-icon="box" role="img" viewBox="0 0 448 512" aria-hidden="true" data-fa-i2svg=""><path fill="currentColor" d="M369.4 128l-34.3-48-222.1 0-34.3 48 290.7 0zM0 148.5c0-13.3 4.2-26.3 11.9-37.2L60.9 42.8C72.9 26 92.3 16 112.9 16l222.1 0c20.7 0 40.1 10 52.1 26.8l48.9 68.5c7.8 10.9 11.9 23.9 11.9 37.2L448 416c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 148.5z"></path></svg></i>`}
                            <div>
                                <p class="font-semibold text-gray-900">${item.name}</p>
                                <p class="text-sm text-gray-500">${item.servings 
                                    ? `${item.servings} serving` : `${item.brand}`}
                                    <span class="mx-1">•</span>
                                    <span class="text-emerald-600">${item.type}</span>
                                </p>
                                <p class="text-xs text-gray-400 mt-1">${item.time}</p>
                            </div>
                        </div>
                        <div class="flex items-center gap-4">
                            <div class="text-right">
                                <p class="text-lg font-bold text-emerald-600">${item.calories}</p>
                                <p class="text-xs text-gray-500">kcal</p>
                            </div>
                            <div class="hidden md:flex gap-2 text-xs text-gray-500">
                                <span class="px-2 py-1 bg-blue-50 rounded">${item.protein}g P</span>
                                <span class="px-2 py-1 bg-amber-50 rounded">${item.carbs}g C</span>
                                <span class="px-2 py-1 bg-purple-50 rounded">${item.fat}g F</span>
                            </div>
                            <button class="remove-foodlog-item text-gray-400 hover:text-red-500 transition-all p-2" data-index="${index}">
                                <i data-fa-i2svg=""><svg class="svg-inline--fa fa-trash-can" data-prefix="fas" data-icon="trash-can" role="img" viewBox="0 0 448 512" aria-hidden="true" data-fa-i2svg=""><path fill="currentColor" d="M136.7 5.9C141.1-7.2 153.3-16 167.1-16l113.9 0c13.8 0 26 8.8 30.4 21.9L320 32 416 32c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 96C14.3 96 0 81.7 0 64S14.3 32 32 32l96 0 8.7-26.1zM32 144l384 0 0 304c0 35.3-28.7 64-64 64L96 512c-35.3 0-64-28.7-64-64l0-304zm88 64c-13.3 0-24 10.7-24 24l0 192c0 13.3 10.7 24 24 24s24-10.7 24-24l0-192c0-13.3-10.7-24-24-24zm104 0c-13.3 0-24 10.7-24 24l0 192c0 13.3 10.7 24 24 24s24-10.7 24-24l0-192c0-13.3-10.7-24-24-24zm104 0c-13.3 0-24 10.7-24 24l0 192c0 13.3 10.7 24 24 24s24-10.7 24-24l0-192c0-13.3-10.7-24-24-24z"></path></svg></i>
                            </button>
                        </div>
                    </div>
            `;

            document.querySelectorAll(".remove-foodlog-item").forEach((btn) => {
                btn.addEventListener("click", (e) => {
                    const index = e.currentTarget.dataset.index;
                    this.deleteItem(index);

                    const messageModal = document.getElementById("message-modal");

                    const top = window.scrollY + window.innerHeight - messageModal.offsetHeight - 70;
                    messageModal.style.top = `${top}px`
                    messageModal.style.display = "block";

                    setTimeout(() => {
                        messageModal.classList.remove("animate__slideInUp");
                        messageModal.classList.add("animate__slideOutDown");

                        setTimeout(() => {
                            messageModal.style.display = "none";
                            messageModal.classList.remove("animate__slideInUp", "animate__slideOutDown");
                        }, 500);
                    }, 2000)
                });
            });

        });
    }

    let totalCalories = 0;
    let totalProtein = 0;
    let totalCarbs = 0;
    let totalFat = 0;

    items.forEach(item => {
        totalCalories += item.calories;
        totalProtein += item.protein;
        totalCarbs += item.carbs;
        totalFat += item.fat;
    });

    this.progressBars.innerHTML = `
            <!-- Calories Progress -->
            <div class="bg-emerald-50 rounded-xl p-4">
              <div class="flex items-center justify-between mb-2">
                <span class="text-sm font-semibold text-gray-700">Calories</span>
                <span class="text-sm text-gray-500">${totalCalories} / 2000 kcal</span>
              </div>
              <div class="w-full bg-gray-200 rounded-full h-2.5">
                <div class="bg-emerald-500 h-2.5 rounded-full" style="width: ${Math.min((totalCalories / 2000) * 100, 100)}%"></div>
              </div>
            </div>
            <!-- Protein Progress -->
            <div class="bg-blue-50 rounded-xl p-4">
              <div class="flex items-center justify-between mb-2">
                <span class="text-sm font-semibold text-gray-700">Protein</span>
                <span class="text-sm text-gray-500">${totalProtein} / 50 g</span>
              </div>
              <div class="w-full bg-gray-200 rounded-full h-2.5">
                <div class="bg-blue-500 h-2.5 rounded-full" style="width: ${Math.min((totalProtein / 50) * 100, 100)}%"></div>
              </div>
            </div>
            <!-- Carbs Progress -->
            <div class="bg-amber-50 rounded-xl p-4">
              <div class="flex items-center justify-between mb-2">
                <span class="text-sm font-semibold text-gray-700">Carbs</span>
                <span class="text-sm text-gray-500">${totalCarbs} / 250 g</span>
              </div>
              <div class="w-full bg-gray-200 rounded-full h-2.5">
                <div class="bg-amber-500 h-2.5 rounded-full" style="width: ${Math.min((totalCarbs / 250) * 100 , 100)}%"></div>
              </div>
            </div>
            <!-- Fat Progress -->
            <div class="bg-purple-50 rounded-xl p-4">
              <div class="flex items-center justify-between mb-2">
                <span class="text-sm font-semibold text-gray-700">Fat</span>
                <span class="text-sm text-gray-500">${totalFat} / 65 g</span>
              </div>
              <div class="w-full bg-gray-200 rounded-full h-2.5">
                <div class="bg-purple-500 h-2.5 rounded-full" style="width: ${Math.min((totalFat / 65) * 100, 100)}%"></div>
              </div>
            </div>
    `

    document.getElementById("Logged-items-header").innerHTML = `
              <h4 class="text-sm font-semibold text-gray-700">
                Logged Items (${items.length})
              </h4>
              <button id="clear-foodlog" class="text-red-500 hover:text-red-600 text-sm font-medium"
                style="display: ${items.length > 0 ? "block" : "none"}">
                <i class="fa-solid fa-trash mr-1"></i>Clear All
              </button>
    `

    document.getElementById("clear-foodlog").addEventListener("click", () => {
        this.deleteAllItems();
    })

    document.getElementById("weekly-chart").innerHTML = `
             <div class="grid grid-cols-7 gap-2">

              <div class="text-center ">
                <p class="text-xs text-gray-500 mb-1">Tue</p>
                <p class="text-sm font-medium text-gray-900">13</p>
                <div class="mt-2 text-gray-300">
                  <p class="text-lg font-bold">0</p>
                  <p class="text-xs">kcal</p>
                </div>

              </div>

              <div class="text-center ">
                <p class="text-xs text-gray-500 mb-1">Wed</p>
                <p class="text-sm font-medium text-gray-900">14</p>
                <div class="mt-2 text-gray-300">
                  <p class="text-lg font-bold">0</p>
                  <p class="text-xs">kcal</p>
                </div>

              </div>

              <div class="text-center ">
                <p class="text-xs text-gray-500 mb-1">Thu</p>
                <p class="text-sm font-medium text-gray-900">15</p>
                <div class="mt-2 text-gray-300">
                  <p class="text-lg font-bold">0</p>
                  <p class="text-xs">kcal</p>
                </div>

              </div>

              <div class="text-center ">
                <p class="text-xs text-gray-500 mb-1">Fri</p>
                <p class="text-sm font-medium text-gray-900">16</p>
                <div class="mt-2 text-gray-300">
                  <p class="text-lg font-bold">0</p>
                  <p class="text-xs">kcal</p>
                </div>

              </div>

              <div class="text-center ">
                <p class="text-xs text-gray-500 mb-1">Sat</p>
                <p class="text-sm font-medium text-gray-900">17</p>
                <div class="mt-2 text-gray-300">
                  <p class="text-lg font-bold">0</p>
                  <p class="text-xs">kcal</p>
                </div>

              </div>

              <div class="text-center ">
                <p class="text-xs text-gray-500 mb-1">Sun</p>
                <p class="text-sm font-medium text-gray-900">18</p>
                <div class="mt-2 text-emerald-600">
                  <p class="text-lg font-bold">2514</p>
                  <p class="text-xs">kcal</p>
                </div>
                <p class="text-xs text-gray-400 mt-1">2 items</p>
              </div>

              <div class="text-center bg-indigo-100 rounded-xl">
                <p class="text-xs text-gray-500 mb-1">Mon</p>
                <p class="text-sm font-medium text-gray-900">19</p>
                <div class="mt-2 text-emerald-600">
                  <p class="text-lg font-bold">3014</p>
                  <p class="text-xs">kcal</p>
                </div>
                <p class="text-xs text-gray-400 mt-1">7 items</p>
              </div>

            </div>
    `
  }
}
