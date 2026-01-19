/**
 * NutriPlan - Main Entry Point
 *
 * This is the main entry point for the application.
 * Import your modules and initialize the app here.
 */

import { Api } from "./api.js";
import { Meals } from "./meals.js";
import { Products } from "./products.js";
import { FoodLog } from "./foodLog.js";

const headerMenuBtn = document.getElementById("header-menu-btn");
const sidebar = document.getElementById("sidebar");
const sidebarCloseBtn = document.getElementById("sidebar-close-btn");
const mealsAndRecipes = document.getElementById("meals-and-recipes");
const productScanner = document.getElementById("product-scanner");
const foodLog = document.getElementById("food-log");

const headerTitle = document.getElementById("header-title");
const searchFiltersSection = document.getElementById("search-filters-section");
const mealCategoriesSection = document.getElementById("meal-categories-section");
const allRecipesSection = document.getElementById("all-recipes-section");
const mealDetails = document.getElementById("meal-details");
const productsSection = document.getElementById("products-section");
const foodlogSection = document.getElementById("foodlog-section");

const gridViewBtn = document.getElementById("grid-view-btn");
const listViewBtn = document.getElementById("list-view-btn");

const areas = document.getElementById("area");
const categoriesGrid = document.getElementById("categories-grid");
const recipes = document.getElementById("recipes-grid");
const recipesCount = document.getElementById("recipes-count");
const searchInput = document.getElementById("search-input");

const appLoadingOverlay = document.getElementById("app-loading-overlay");

const productsGrid = document.getElementById("products-grid");
const productsCount = document.getElementById("products-count");
const productSearchInput = document.getElementById("product-search-input");
const searchProductBtn = document.getElementById("search-product-btn");
const barcodeInput = document.getElementById("barcode-input");
const lookupBarcodeBtn = document.getElementById("lookup-barcode-btn");
const categoriesButtons = document.querySelectorAll(".product-category-btn");
const nutriScoreFilter = document.querySelectorAll(".nutri-score-filter");

const loggedItemsList = document.getElementById("logged-items-list");
const progressBars = document.getElementById("progress-bars");

const loading = loadingSpinnerDesign;
const empty = emptyStateDesign;

showLoading();

let api = new Api();

let areaApi = await api.getArea();
let categoryApi = await api.getCategory();
let mealsApi = await api.getMeals();

let log = new FoodLog(loggedItemsList, progressBars);
log.displayFoodLog();

let meals = new Meals(api, areaApi, categoryApi, mealsApi, areas, categoriesGrid, recipes, recipesCount, searchInput, loading, empty, log);
meals.displayMeal();

let products = new Products(api, productsGrid, productsCount, productSearchInput, searchProductBtn, barcodeInput, lookupBarcodeBtn, categoriesButtons, nutriScoreFilter, loading, empty, log);
products.displayProducts();

hideLoading();

// **************************** Sidebar ******************************
headerMenuBtn.addEventListener("click", () => {
  sidebar.style.transform = "translate(0)";
});

sidebarCloseBtn.addEventListener("click", () => {
  sidebar.style.transform = "translate(-100%)";
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 1024) {
    sidebar.style.transform = "translate(0)";
  } else {
    sidebar.style.transform = "translate(-100%)";
  }
});

mealsAndRecipes.addEventListener("click", () => {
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

productScanner.addEventListener("click", () => {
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
});

foodLog.addEventListener("click", () => {
  searchFiltersSection.style.display = "none";
  mealCategoriesSection.style.display = "none";
  allRecipesSection.style.display = "none";
  productsSection.style.display = "none";
  foodlogSection.style.display = "block";
  mealDetails.style.display = "none";

  headerTitle.innerHTML = `
    <h1 class="text-2xl font-bold text-gray-900">
        Food Log
    </h1>
    <p class="text-sm text-gray-500 mt-1">
        Track your daily nutrition and food intake
    </p>
  `;
});

// **************************** Grid cards ******************************
gridViewBtn.addEventListener("click", () => {
  gridViewBtn.classList.add("bg-white", "rounded-md", "shadow-sm");
  listViewBtn.classList.remove("bg-white", "rounded-md", "shadow-sm");

  recipes.classList.add("grid-cols-4", "gap-5");
  recipes.classList.remove("grid-cols-2", "gap-4");

  document.querySelectorAll(".recipe-card").forEach((card) => {
    card.classList.remove("flex", "flex-row", "h-40");
  });

  document.querySelectorAll(".image").forEach((div) => {
    div.classList.add("h-48");
    div.classList.remove("w-48", "h-full");
  });

  document.querySelectorAll(".spans").forEach((div) => {
    div.classList.remove("hidden");
  });
});

listViewBtn.addEventListener("click", () => {
  gridViewBtn.classList.remove("bg-white", "rounded-md", "shadow-sm");
  listViewBtn.classList.add("bg-white", "rounded-md", "shadow-sm");

  recipes.classList.remove("grid-cols-4", "gap-5");
  recipes.classList.add("grid-cols-2", "gap-4");

  document.querySelectorAll(".recipe-card").forEach((card) => {
    card.classList.add("flex", "flex-row", "h-40");
  });

  document.querySelectorAll(".image").forEach((div) => {
    div.classList.remove("h-48");
    div.classList.add("w-48", "h-full", "flex-shrink-0");
  });

  document.querySelectorAll(".spans").forEach((div) => {
    div.classList.add("hidden");
  });
});

// **************************** Loading ******************************
function showLoading() {
  appLoadingOverlay.style.display = "flex";
}

function hideLoading() {
  appLoadingOverlay.style.display = "none";
}

function loadingSpinnerDesign(space) {
  space.innerHTML = `<div class="flex items-center justify-center py-12">
  <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
  </div>`;
}

// **************************** Empty ******************************
function emptyStateDesign(space) {
  space.innerHTML = `
  <div class="flex flex-col items-center justify-center py-12 text-center">
  <div class="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
  <i class="fa-solid fa-search text-gray-400 text-2xl"></i>
  </div>
  <p class="text-gray-500 text-lg">No recipes found</p>
  <p class="text-gray-400 text-sm mt-2">Try searching for something else</p>
  </div>`;
}
