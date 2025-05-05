function populateSharefoodCities() {
	var ajaxRequest,
	cityData;
	ajaxRequest = $.ajax({
			url: "https://robinhoodarmy.com/joinnowmail/getCityData/food",
			type: "get"
		});
	ajaxRequest.done(function (response) {

		cityData = response;

		var indCities = cityData.indCities;
		indCities.sort(cityListSort);

		var cityList = document.getElementById('city');
		for (var i = 0; i < indCities.length; i++) {
			o = indCities[i];
			if (o.sharefoodLink != null && o.sharefoodLink != undefined && o.sharefoodLink != "") {
				cityList.appendChild(makeOption(o.city));
			}
		}
	});

}

function populateCities() {

	var ajaxRequest,
	cityData;
	ajaxRequest = $.ajax({
			url: "https://robinhoodarmy.com/joinnowmail/getCityData/food",
			type: "get"
		});
	ajaxRequest.done(function (response) {

		cityData = response;

		var bahrainCities = cityData.bahrainCities;
		var bangladeshCities = cityData.bangladeshCities;
		var botswanaCities = cityData.botswanaCities;
		var malaysiaCities = cityData.malaysiaCities;
		var nepalCities = cityData.nepalCities;
		var nigeriaCities = cityData.nigeriaCities;
		var pakistanCities = cityData.pakistanCities;
		var sriLankaCities = cityData.sriLankaCities;
		var ugandaCities = cityData.ugandaCities;
		var indCities = cityData.indCities;
		var zambiaCities = cityData.zambiaCities;
		var guineaCities = cityData.guineaCities;
		var indonesiaCities = cityData.indonesiaCities;

		console.log(guineaCities);
		console.log(indonesiaCities);

		//sorting city lists
		bahrainCities.sort(cityListSort);
		bangladeshCities.sort(cityListSort);
		botswanaCities.sort(cityListSort);
		malaysiaCities.sort(cityListSort);
		nepalCities.sort(cityListSort);
		nigeriaCities.sort(cityListSort);
		pakistanCities.sort(cityListSort);
		sriLankaCities.sort(cityListSort);
		ugandaCities.sort(cityListSort);
		indCities.sort(cityListSort);
		zambiaCities.sort(cityListSort);
		guineaCities.sort(cityListSort);
		indonesiaCities.sort(cityListSort);

		var allCities = bahrainCities.concat(bangladeshCities, botswanaCities, guineaCities, indonesiaCities, malaysiaCities, nepalCities, nigeriaCities, pakistanCities, sriLankaCities, ugandaCities, indCities, zambiaCities);

		var bahrainGroup = document.getElementById('Bahrain');
		var bangladeshGroup = document.getElementById('Bangladesh');
		var botswanaGroup = document.getElementById('Botswana');
		var indiaGroup = document.getElementById('India');
		var malaysiaGroup = document.getElementById('Malaysia');
		var nepalGroup = document.getElementById('Nepal');
		var nigeriaGroup = document.getElementById('Nigeria');
		var pakistanGroup = document.getElementById('Pakistan');
		var sriLankaGroup = document.getElementById('Srilanka');
		var ugandaGroup = document.getElementById('Uganda');
		var zambiaGroup = document.getElementById('Zambia');
		var indonesiaGroup = document.getElementById('Indonesia');
		var guineaGroup = document.getElementById('Guinea');



		//show extra coutries
		bahrainGroup.style.display = 'block';
		bangladeshGroup.style.display = 'block';
		botswanaGroup.style.display = 'block';
		malaysiaGroup.style.display = 'block';
		nigeriaGroup.style.display = 'block';
		sriLankaGroup.style.display = 'block';
		ugandaGroup.style.display = 'block';
		zambiaGroup.style.display = 'block';
		indonesiaGroup.style.display = 'block';
		guineaGroup.style.display = 'block';

		//removing existing city list
		while (bahrainGroup.hasChildNodes()) {
			bahrainGroup.removeChild(bahrainGroup.firstChild);
		}
		while (bangladeshGroup.hasChildNodes()) {
			bangladeshGroup.removeChild(bangladeshGroup.firstChild);
		}
		while (botswanaGroup.hasChildNodes()) {
			botswanaGroup.removeChild(botswanaGroup.firstChild);
		}
		while(guineaGroup.hasChildNodes()){
			guineaGroup.removeChild(guineaGroup.firstChild);
		}
		while (indiaGroup.hasChildNodes()) {
			indiaGroup.removeChild(indiaGroup.firstChild);
		}
		while(indonesiaGroup.hasChildNodes()){
			indonesiaGroup.removeChild(indonesiaGroup.firstChild);
		}
		while (malaysiaGroup.hasChildNodes()) {
			malaysiaGroup.removeChild(malaysiaGroup.firstChild);
		}
		while (nepalGroup.hasChildNodes()) {
			nepalGroup.removeChild(nepalGroup.firstChild);
		}
		while (nigeriaGroup.hasChildNodes()) {
			nigeriaGroup.removeChild(nigeriaGroup.firstChild);
		}
		while (pakistanGroup.hasChildNodes()) {
			pakistanGroup.removeChild(pakistanGroup.firstChild);
		}
		while (sriLankaGroup.hasChildNodes()) {
			sriLankaGroup.removeChild(sriLankaGroup.firstChild);
		}
		while (ugandaGroup.hasChildNodes()) {
			ugandaGroup.removeChild(ugandaGroup.firstChild);
		}
		while (zambiaGroup.hasChildNodes()) {
			zambiaGroup.removeChild(zambiaGroup.firstChild);
		}

		//iterating over cities list
		for (var i = 0; i < bahrainCities.length; i++) {
			o = bahrainCities[i];
			bahrainGroup.appendChild(makeOption(o.city));
		}
		for (var i = 0; i < bangladeshCities.length; i++) {
			o = bangladeshCities[i];
			bangladeshGroup.appendChild(makeOption(o.city));
		}
		for (var i = 0; i < botswanaCities.length; i++) {
			o = botswanaCities[i];
			botswanaGroup.appendChild(makeOption(o.city));
		}
		for(var i = 0; i < guineaCities.length; i++){
			o = guineaCities[i];
			guineaGroup.appendChild(makeOption(o.city));
		}
		for(var i = 0; i < indonesiaCities.length; i++){
			o = indonesiaCities[i];
			indonesiaGroup.appendChild(makeOption(o.city));
		}
		for (var i = 0; i < malaysiaCities.length; i++) {
			o = malaysiaCities[i];
			malaysiaGroup.appendChild(makeOption(o.city));
		}
		for (var i = 0; i < nepalCities.length; i++) {
			o = nepalCities[i];
			nepalGroup.appendChild(makeOption(o.city));
		}
		for (var i = 0; i < nigeriaCities.length; i++) {
			o = nigeriaCities[i];
			nigeriaGroup.appendChild(makeOption(o.city));
		}
		for (var i = 0; i < pakistanCities.length; i++) {
			o = pakistanCities[i];
			pakistanGroup.appendChild(makeOption(o.city));
		}
		for (var i = 0; i < sriLankaCities.length; i++) {
			o = sriLankaCities[i];
			sriLankaGroup.appendChild(makeOption(o.city));
		}
		for (var i = 0; i < ugandaCities.length; i++) {
			o = ugandaCities[i];
			ugandaGroup.appendChild(makeOption(o.city));
		}
		for (var i = 0; i < indCities.length; i++) {
			o = indCities[i];
			indiaGroup.appendChild(makeOption(o.city));
		}
		for (var i = 0; i < zambiaCities.length; i++) {
			o = zambiaCities[i];
			zambiaGroup.appendChild(makeOption(o.city));
		}
	});

}

function populateAcademyCities() {

	var ajaxRequest,
	acadCityData;
	ajaxRequest = $.ajax({
			url: "https://robinhoodarmy.com/joinnowmail/getCityData/teach",
			type: "get"
		});
	ajaxRequest.done(function (response) {

		acadCityData = response;
		var nepalAcadCities = acadCityData.nepalAcadCities
			var pakistanAcadCities = acadCityData.pakistanAcadCities
			var indAcadCities = acadCityData.indAcadCities

			//sorting city lists
			nepalAcadCities.sort(cityListSort);
		pakistanAcadCities.sort(cityListSort);
		indAcadCities.sort(cityListSort);
		var allAcadCities = nepalAcadCities.concat(pakistanAcadCities, indAcadCities);

		var bahrainGroup = document.getElementById('Bahrain');
		var bangladeshGroup = document.getElementById('Bangladesh');
		var botswanaGroup = document.getElementById('Botswana');
		var indiaGroup = document.getElementById('India');
		var malaysiaGroup = document.getElementById('Malaysia');
		var nepalGroup = document.getElementById('Nepal');
		var nigeriaGroup = document.getElementById('Nigeria');
		var pakistanGroup = document.getElementById('Pakistan');
		var sriLankaGroup = document.getElementById('Srilanka');
		var ugandaGroup = document.getElementById('Uganda');
		var zambiaGroup = document.getElementById('Zambia');
		var indonesiaGroup = document.getElementById('Indonesia');
		var guineaGroup = document.getElementById('Guinea');

		//removing existing city list
		while (indiaGroup.hasChildNodes()) {
			indiaGroup.removeChild(indiaGroup.firstChild);
		}
		while (nepalGroup.hasChildNodes()) {
			nepalGroup.removeChild(nepalGroup.firstChild);
		}
		while (pakistanGroup.hasChildNodes()) {
			pakistanGroup.removeChild(pakistanGroup.firstChild);
		}

		//hide extra coutries
		bahrainGroup.style.display = 'none';
		bangladeshGroup.style.display = 'none';
		botswanaGroup.style.display = 'none';
		malaysiaGroup.style.display = 'none';
		nigeriaGroup.style.display = 'none';
		sriLankaGroup.style.display = 'none';
		ugandaGroup.style.display = 'none';
		zambiaGroup.style.display = 'none';
		indonesiaGroup.style.display = 'none';
		guineaGroup.style.display = 'none';

		//iterating over cities list
		for (var i = 0; i < nepalAcadCities.length; i++) {
			o = nepalAcadCities[i];
			nepalGroup.appendChild(makeOption(o.city));
		}
		for (var i = 0; i < pakistanAcadCities.length; i++) {
			o = pakistanAcadCities[i];
			pakistanGroup.appendChild(makeOption(o.city));
		}
		for (var i = 0; i < indAcadCities.length; i++) {
			o = indAcadCities[i];
			indiaGroup.appendChild(makeOption(o.city));
		}
	});

}

function cityListSort(a, b) {
	var x = a.city.toLowerCase();
	var y = b.city.toLowerCase();
	if (x < y) {
		return -1;
	}
	if (x > y) {
		return 1;
	}
	return 0;
}

function makeOption(cityName, cityId) {
	var cityOption = document.createElement('option');
	cityOption.setAttribute("id", cityName);
	cityOption.appendChild(document.createTextNode(cityName));
	cityOption.dataset.cityId = cityId;
	return cityOption;
}


// New methods for New APIs
function populateFoodCitiesNew() {
	populateCitiesNew("food")
}

function populateAcademyCitiesNew() {
	populateCitiesNew("academy")
}

function populateAllCitiesNew() {
	populateCitiesNew("all")
}


function populateCitiesNew(type) {

	var ajaxRequest,
	cityData;
	ajaxRequest = $.ajax({
			url: "https://robinhoodarmy.com/city/list/"+type,
			type: "get"
		});
	ajaxRequest.done(function (response) {

		cityData = response;
		console.log(cityData.length)
		const countries = new Set();
		for (var i = 0; i < cityData.length; i++) {
			countries.add(cityData[i].country)
		}
		const sortedCountries = Array.from(countries).sort();
		
		var parentNode = document.getElementById("city");
		
		//remove all existing options
		while (parentNode.childElementCount > 1) { // leave the select city option
			parentNode.removeChild(parentNode.lastElementChild);
		}
		console.log("Removed parent node children")
		sortedCountries.forEach (function(country) {
			console.log("Processing country: "+country)
			var cityList = getCitiesOfCountry(country, cityData);// get list of cities for this country
			console.log(cityList.length)
			console.log(cityList)
			cityList.sort(cityListSortNew);
			
			//create optgroup element
			parentNode.appendChild(makeOptgroup(country));
			var countryGroup = document.getElementById(country);
			countryGroup.style.display = 'block';
			for (var j = 0; j < cityList.length; j++) {
				o = cityList[j];
				countryGroup.appendChild(makeOption(o.cityName, o.cityId));
			}
		});
	});

}

function getCitiesOfCountry(countryName, cityData) {
	const cities = [];
	for (var i = 0; i < cityData.length; i++) {
		if(cityData[i].country === countryName){
			cities.push(cityData[i])
		}			
	}
	return cities;
}

function makeOptgroup(countryName) {
	var countryOption = document.createElement('optgroup');
	countryOption.setAttribute("id", countryName);
	countryOption.setAttribute("label", countryName);	
	return countryOption;
}

function cityListSortNew(a, b) {
	var x = a.cityName.toLowerCase();
	var y = b.cityName.toLowerCase();
	if (x < y) {
		return -1;
	}
	if (x > y) {
		return 1;
	}
	return 0;
}

function populateSharefoodCitiesNew() {

	var ajaxRequest,
	cityData;
	ajaxRequest = $.ajax({
			url: "https://robinhoodarmy.com/city/list/food",
			type: "get"
		});
	ajaxRequest.done(function (response) {

		cityData = response;
		console.log(cityData.length)
		const countries = new Set();
		for (var i = 0; i < cityData.length; i++) {
			if(cityData[i].shareFoodLink != null && cityData[i].shareFoodLink != undefined){
				countries.add(cityData[i].country)
			}
		}
		const sortedCountries = Array.from(countries).sort();
		console.log(sortedCountries.length);
		var parentNode = document.getElementById("city");
		
		//remove all existing options
		while (parentNode.childElementCount > 1) { // leave the select city option
			parentNode.removeChild(parentNode.lastElementChild);
		}
		console.log("Removed parent node children")
		sortedCountries.forEach (function(country) {
			console.log("Processing country: "+country)
			var cityList = getSharefoodCitiesOfCountry(country, cityData);// get list of cities for this country
			console.log(cityList.length)
			console.log(cityList)
			cityList.sort(cityListSortNew);
			
			//create optgroup element
			parentNode.appendChild(makeOptgroup(country));
			var countryGroup = document.getElementById(country);
			countryGroup.style.display = 'block';
			for (var j = 0; j < cityList.length; j++) {
				o = cityList[j];
				countryGroup.appendChild(makeOption(o.cityName));
			}
		});
	});

}

function getSharefoodCitiesOfCountry(countryName, cityData) {
	const cities = [];
	for (var i = 0; i < cityData.length; i++) {
		if(cityData[i].country === countryName && cityData[i].shareFoodLink != null && cityData[i].shareFoodLink != undefined){
			cities.push(cityData[i])
		}			
	}
	return cities;
}

