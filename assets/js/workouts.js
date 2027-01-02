//Workouts page filter adapted from W3Schools Filter Elements https://www.w3schools.com/howto/howto_js_filter_elements.asp
var categoryFilter = document.getElementById("category");
var priceFilter = document.getElementById("price-filter");
var resultsCount = document.getElementById("results-count");
var cards = document.getElementsByClassName("workout-card");

function updateWorkouts() {
	var category = categoryFilter.value;
	var priceRange = priceFilter.value;
	var visibleCount = 0;

	for (var i = 0; i < cards.length; i++) {
		var card = cards[i];

		//Check if workout column class matches the category
		var matchesCat = category === "all" || card.className.includes(category);

		//Reads the price of the workout plan and converts it to a number
		var priceText = card.getElementsByClassName("card-price-tag")[0].textContent;
		var cardPrice = Number(priceText.replace("€", ""));

		var matchesPrice = true;
		if (priceRange === "under-30") {
			matchesPrice = cardPrice < 30;
		} else if (priceRange === "30-50") {
			matchesPrice = cardPrice >= 30 && cardPrice <= 50;
		} else if (priceRange === "over-50") {
			matchesPrice = cardPrice > 50;
		}

		if (matchesCat && matchesPrice) {
			card.style.display = "block";
			visibleCount++;
		} else {
			card.style.display = "none";
		}
	}

	resultsCount.textContent = "Showing " + visibleCount + " of " + cards.length + " workout plans";
}