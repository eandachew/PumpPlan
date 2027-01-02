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

//Web Storage helpers adapted from W3Schools HTML Web Storage API https://www.w3schools.com/html/html5_webstorage.asp
//and W3Schools JSON.parse / JSON.stringify https://www.w3schools.com/js/js_json_parse.asp
function getCart() {
	var savedCart = localStorage.getItem("pumpPlanCart");
	if (savedCart) {
		return JSON.parse(savedCart);
	}
	return [];
}

function saveCart(cart) {
	localStorage.setItem("pumpPlanCart", JSON.stringify(cart));
}

function updateCartLink() {
	var cartLink = document.getElementById("cart-count-link");
	var cart = getCart();
	var totalItems = cart.length;

	if (totalItems === 1) {
		cartLink.textContent = "Cart (1 plan)";
	} else {
		cartLink.textContent = "Cart (" + totalItems + " plans)";
	}
}

//Add to Cart button adapted from W3Schools Toggle Class https://www.w3schools.com/howto/howto_js_toggle_class.asp
function addToCart(button) {
	var card = button.parentElement.parentElement;
	var name = card.getElementsByClassName("card-title")[0].textContent;
	var trainer = card.getElementsByClassName("card-trainer")[0].textContent.replace("Trainer: ", "");
	var duration = card.getElementsByClassName("duration")[0].textContent.replace("Duration: ", "");
	var priceText = card.getElementsByClassName("card-price-tag")[0].textContent;
	var price = Number(priceText.replace("€", ""));

	var cart = getCart();
	var found = false;

	//Check if this workout plan is already in the cart
	for (var i = 0; i < cart.length; i++) {
		if (cart[i].name === name) {
			found = true;
			break;
		}
	}

	if (found === true) {
		button.textContent = "Already in Cart";

		setTimeout(function() {
			button.textContent = "Add to Cart";
		}, 1200);
		return;
	}

	cart.push({
		name: name,
		trainer: trainer,
		duration: duration,
		price: price
	});

	saveCart(cart);
	updateCartLink();
    
    //Brief visual confirmation using W3Schools setTimeout https://www.w3schools.com/jsref/met_win_settimeout.asp
	button.textContent = "Added!";
	button.classList.add("added");

	setTimeout(function() {
		button.textContent = "Add to Cart";
		button.classList.remove("added");
	}, 1200);
}

//Update cart counter when the page loads
updateCartLink();