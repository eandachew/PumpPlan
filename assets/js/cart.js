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