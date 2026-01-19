export class Api {
  async getArea() {
    let response = await fetch(
      "https://nutriplan-api.vercel.app/api/meals/areas",
    );
    let data = await response.json();
    return data.results;
  }

  async getCategory() {
    let response = await fetch(
      "https://nutriplan-api.vercel.app/api/meals/categories",
    );
    let data = await response.json();
    return data.results;
  }

  async getMeals() {
    let response = await fetch(
      "https://nutriplan-api.vercel.app/api/meals/search?q=chicken&page=1&limit=25",
    );
    let data = await response.json();
    return data.results;
  }

  async filterByArea(areaName) {
    let response = await fetch(
      `https://nutriplan-api.vercel.app/api/meals/filter?area=${areaName}`,
    );
    let data = await response.json();

    return data.results;
  }

  async filterByCategory(categoryName) {
    let response = await fetch(
      `https://nutriplan-api.vercel.app/api/meals/filter?category=${categoryName}`,
    );
    let data = await response.json();

    return data.results;
  }

  async filterById(id) {
    let response = await fetch(
      `https://nutriplan-api.vercel.app/api/meals/${id}`,
    );
    let data = await response.json();
    return data.result;
  }

  async getProductByCategory(categoryName) {
    let response = await fetch(
      `https://nutriplan-api.vercel.app/api/products/category/${categoryName}`
    );
    let data = await response.json();
    return data.results;
  }

  async getProductByBarcode(barcode) {
    let response = await fetch(
      `https://nutriplan-api.vercel.app/api/products/barcode/${barcode}`
    );
    let data = await response.json();
    return data.result;
  }

  async getProductByNutritionGrade(grade) {
    let response = await fetch(
      "https://nutriplan-api.vercel.app/api/products/search?q=&page=1&limit=50"
    );
    let NutritionGradedata = await response.json();
    let data = NutritionGradedata.results.filter(product => product.nutritionGrade.toUpperCase() === grade.toUpperCase())
    return data;
  }

  async searchProducts(name) {
    const response = await fetch(
        `https://nutriplan-api.vercel.app/api/products/search?q=${name}&page=1&limit=24`
    );
    const data = await response.json();
    return data.results;
  }

  async getNutrition(recipeName, ingredients) {
    const response = await fetch("https://nutriplan-api.vercel.app/api/nutrition/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": "GQvclnNUB9A1f2e4yxd4PlaAu7deVM0v3FnhURbz",
        },
        body: JSON.stringify({recipeName,ingredients}),
      });

      const data = await response.json();
      return data.data;
  }
}