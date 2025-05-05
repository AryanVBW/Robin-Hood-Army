function updateFoodStats() {
	var stats;

	var foodStatsRequest = $.ajax({
			url: "https://robinhoodarmy.com/joinnowmail/getStats",
			type: "get"
		});
	foodStatsRequest.done(function (response) {

		stats = response;
		document.getElementById('meals-span').innerText = stats.food.meals;
		document.getElementById('meals-span').setAttribute("data-value", stats.food.meals.replaceAll(",", ""));
		document.getElementById('cities-span').innerText = stats.food.cities;
		document.getElementById('cities-span').setAttribute("data-value", stats.food.cities.replaceAll(",", ""));
		document.getElementById('robins-span').innerText = stats.food.robins;
		document.getElementById('robins-span').setAttribute("data-value", stats.food.robins.replaceAll(",", ""));

	});
}

function updateFoodStatsFaq() {
	var stats;

	var foodStatsRequest = $.ajax({
			url: "https://robinhoodarmy.com/joinnowmail/getStats",
			type: "get"
		});
	foodStatsRequest.done(function (response) {

		stats = response;
		document.getElementById('meals-span').innerText = stats.food.mealsFaq;
		document.getElementById('cities-span').innerText = stats.food.cities;
		document.getElementById('countries-span').innerText = stats.food.countries;
		
	});
}

function updateAcademyStats() {
	var stats;

	var acadStatsRequest = $.ajax({
			url: "https://robinhoodarmy.com/joinnowmail/getStats",
			type: "get"
		});
	acadStatsRequest.done(function (response) {

		stats = response;
		document.getElementById('students-span').innerText = stats.academy.students;
		document.getElementById('students-span').setAttribute("data-value", stats.academy.students.replaceAll(",", ""));
		document.getElementById('cities-span').innerText = stats.academy.cities;
		document.getElementById('cities-span').setAttribute("data-value", stats.academy.cities.replaceAll(",", ""));
		document.getElementById('graduates-span').innerText = stats.academy.graduates;
		document.getElementById('graduates-span').setAttribute("data-value", stats.academy.graduates.replaceAll(",", ""));

	});
}