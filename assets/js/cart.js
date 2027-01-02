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

//Display saved workout plans in the Cart table
function displayCart() {
	var cartItems = document.getElementById("cart-items");
	var cartContent = document.getElementById("cart-content");
	var emptyCart = document.getElementById("empty-cart");
	var cartTotal = document.getElementById("cart-total");

	var cart = getCart();
	cartItems.innerHTML = "";

	if (cart.length === 0) {
		cartContent.style.display = "none";
		emptyCart.style.display = "block";
		return;
	}

	cartContent.style.display = "block";
	emptyCart.style.display = "none";

	var total = 0;

	for (var i = 0; i < cart.length; i++) {
		total += cart[i].price;

		cartItems.innerHTML +=
			"<tr>" +
				"<td>" + cart[i].name + "</td>" +
				"<td>" + cart[i].trainer + "</td>" +
				"<td>" + cart[i].duration + "</td>" +
				"<td>€" + cart[i].price + "</td>" +
				"<td><button type='button' class='btn remove-btn' onclick='removeItem(" + i + ")'>Remove</button></td>" +
			"</tr>";
	}

	cartTotal.textContent = "€" + total;
}

function removeItem(index) {
	var cart = getCart();
	cart.splice(index, 1);
	saveCart(cart);
	displayCart();
}

function clearCart() {
	localStorage.removeItem("pumpPlanCart");
	displayCart();
}

function checkoutCart() {
	var cart = getCart();
	if (cart.length === 0) {
		alert("Your cart is empty.");
		return;
	}

	alert("Thank you for your order! Your PumpPlan trainer will contact you soon with your workout plan.");
	localStorage.removeItem("pumpPlanCart");
	displayCart();
}

//Display cart items when the page loads
displayCart();