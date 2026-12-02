const loadButton = document.getElementById("loadBtn");
const restaurantList = document.getElementById("restaurantList");
const statusMessage = document.getElementById("statusMessage");
const restaurantCount = document.getElementById("restaurantCount");

const categoryIcons = {
  "South Indian": "🥘", "North Indian": "🍛", "Fast Food": "🍕",
  "Chinese": "🥡", "Vegetarian": "🥗"
};

async function loadRestaurants() {
  loadButton.disabled = true;
  loadButton.innerHTML = "<span>Loading...</span><span aria-hidden=\"true\">…</span>";
  statusMessage.classList.remove("error-message");
  statusMessage.textContent = "Fetching restaurant details...";
  restaurantList.innerHTML = "";
  restaurantCount.textContent = "Loading";

  try {
    const response = await fetch("restaurants.json");
    if (!response.ok) throw new Error(`Unable to load restaurant data (HTTP ${response.status}).`);
    const restaurants = await response.json();
    if (!Array.isArray(restaurants) || restaurants.length === 0) {
      throw new Error("No restaurant records were found.");
    }

    restaurants.forEach((restaurant, index) => {
      const card = document.createElement("article");
      card.className = "restaurant-card";
      const top = document.createElement("div");
      top.className = "card-top";
      const icon = document.createElement("span");
      icon.className = "restaurant-icon";
      icon.textContent = categoryIcons[restaurant.category] || "🍴";
      const number = document.createElement("span");
      number.className = "card-index";
      number.textContent = `RESTAURANT ${String(index + 1).padStart(2, "0")}`;
      const name = document.createElement("h3");
      name.textContent = restaurant.name;
      const category = document.createElement("p");
      category.className = "category";
      category.textContent = restaurant.category;
      const location = document.createElement("div");
      location.className = "location";
      const pin = document.createElement("span");
      pin.setAttribute("aria-hidden", "true");
      pin.textContent = "⌖";
      const city = document.createElement("span");
      city.textContent = restaurant.location;
      location.append(pin, city);
      top.append(icon, number);
      card.append(top, name, category, location);
      restaurantList.appendChild(card);
    });

    statusMessage.textContent = "Here are the restaurants available in our directory.";
    restaurantCount.textContent = `${restaurants.length} restaurants`;
  } catch (error) {
    console.error("Restaurant retrieval failed:", error);
    statusMessage.textContent = `Sorry, restaurant details could not be loaded. ${error.message}`;
    statusMessage.classList.add("error-message");
    restaurantCount.textContent = "Load failed";
  } finally {
    loadButton.disabled = false;
    loadButton.innerHTML = "<span>Load Restaurants</span><span aria-hidden=\"true\">↗</span>";
  }
}
loadButton.addEventListener("click", loadRestaurants);
