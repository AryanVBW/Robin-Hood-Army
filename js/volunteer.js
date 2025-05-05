populateFoodCitiesNew();
var allCities, allAcadCities;
getAcadCityData();
getCityData();
document.getElementById("formbutton").disabled = true;
document.getElementById("volunter-box").style.display = "none";
document.getElementById("donor-box").style.display = "none";
document.getElementById("donor-link-box").style.display = "none";
document.getElementById("teach-box").style.display = "none";
document.getElementById("teachRemainingcities-box").style.display = "none";

function interestDropdown(value) {
    if (value === "Teach") {
        populateAcademyCitiesNew();
    } else {
        populateFoodCitiesNew();
    }
}

// mail send method
function submitvalue() {
    var volunterregistration = false;
    var teacherregistration = false;
    var donorregistration = false;
    var role = "Volunteer time";
    var fullName = "";
    var mobileNo = "";
    var dob = "";
    var email = "";
    var link = "";
    var city = "";
    var locality = "";
    var thought = "";
    var source = "website";
    var teachSpecialCity = false;
    var foodLinkCity = false;
    var whatsappLink;
    var cadetWhatsappLink;
    var foodWhatsappLink;
	var reqWhatsappLink, reqFacebookLink, reqEmail;
    obj = {};
    var validFlag = false;
    var termsflag = false;
    var checkbox1 = document.getElementById("checkbox1").value;
    if (checkbox1.length === 0) {
        console.log("enter");
        termsflag = true;
        toastr.error("select the checkbox");
    }

    if (termsflag === false) {
        role = document.getElementById("role").value;
        fullName = document.getElementById("fname").value.trim();
        mobileNo = document.getElementById("Mobilenumber").value;
        dob = document.getElementById("DOB").value;
        email = document.getElementById("email").value.trim();
        link = document.getElementById("link").value.trim();
        city = document.getElementById("city").value;
        locality = document.getElementById("locality").value;
        thought = document.getElementById("thought").value.trim();

        if (link === "Facebook Profile Link") {
            link = "";
        }

        var reg = /^([A-Za-z0-9_\-\.])+\@([A-Za-z0-9_\-\.])+\.([A-Za-z]{2,4})$/;
        if (role === "" || city === "Select City*" || city === "" || mobileNo === "" || fullName === "" || email === "") {
            validFlag = true;
            toastr.error("Form field cannot be empty");
        } else if (reg.test(email) == false){
          validFlag = true;
          toastr.error("Invalid Email Address");
        }


        if (role === "Volunteer time") {
            volunterregistration = true;
            if (city === "Other") {
                obj["mailId"] = 4;
            } else {
                obj["mailId"] = 1;
                var foodCityObj = allCities.find((obj) => {
                    return obj.cityName === city;
                });
                if (foodCityObj != null && foodCityObj != undefined) {
                    cadetWhatsappLink = foodCityObj.foodCadetsLink;
					reqWhatsappLink = foodCityObj.foodCadetsLink;
					reqFacebookLink = foodCityObj.facebookLink;
					reqEmail = foodCityObj.cityEmail;
                }
            }
            console.log(cadetWhatsappLink);
        } else if (role === "Become a Restaurant partner") {
            donorregistration = true;
            if (city === "Other") {
                obj["mailId"] = 4;
            } else {
                obj["mailId"] = 2;
                var foodCityObj = allCities.find((obj) => {
                    return obj.cityName === city;
                });
                if (foodCityObj != null && foodCityObj != undefined && foodCityObj.shareFoodLink != null && foodCityObj.shareFoodLink != undefined && foodCityObj.shareFoodLink != "") {
                    foodLinkCity = true;
                    foodWhatsappLink = foodCityObj.shareFoodLink;
                }
            }
        } else if (role === "Teach") {
            teacherregistration = true;
            obj["mailId"] = 3;
            var cityObj = allAcadCities.find((obj) => {
                return obj.cityName === city;
            });
            if (cityObj != null && cityObj != undefined && cityObj.teachCadetsLink != null && cityObj.teachCadetsLink != undefined && cityObj.teachCadetsLink != "") {
                teachSpecialCity = true;
                whatsappLink = cityObj.teachCadetsLink;
				
				reqWhatsappLink = cityObj.teachCadetsLink;
				reqFacebookLink = cityObj.facebookLink;
				reqEmail = cityObj.cityEmail;
            }
        }

        var mydate = new Date(dob);
        obj["page"] = "joinform";
        obj["interest"] = role;
        obj["fullName"] = fullName;
        obj["mobileNo"] = mobileNo;
        obj["dob"] = dob;
        obj["email"] = email;
        obj["link"] = link;
        obj["city"] = city;
        obj["locality"] = locality;
        obj["thought"] = thought;
        obj["source"] = source;
        obj["whatsappLink"] = reqWhatsappLink;
        obj["facebookLink"] = reqFacebookLink;
        obj["cityEmail"] = reqEmail;

        if (validFlag === false) {
            document.getElementById("submitButton").style.display = "inline-block";
            document.getElementById("formbutton").disabled = true;

            var joinNowRequest = $.ajax({
                url: "https://robinhoodarmy.com/joinnowmail/",
                type: "POST",
                data: obj,
                dataType: "json",
            });
            joinNowRequest.done(function (response) {
                document.getElementById("submitButton").style.display = "none";
                document.getElementById("formbutton").disabled = true;
                if (volunterregistration === true) {
                    document.getElementById("volunter-box").style.display = "block";
                    document.getElementById("donor-box").style.display = "none";
                    document.getElementById("donor-link-box").style.display = "none";
                    document.getElementById("teach-box").style.display = "none";
                    document.getElementById("teachRemainingcities-box").style.display = "none";
                    if (cadetWhatsappLink != null && cadetWhatsappLink != undefined) {
                        window.open(cadetWhatsappLink);
                    }
                } else if (teacherregistration === true) {
                    if (teachSpecialCity === true) {
                        document.getElementById("teach-box").style.display = "block";
                        document.getElementById("volunter-box").style.display = "none";
                        document.getElementById("donor-box").style.display = "none";
                        document.getElementById("donor-link-box").style.display = "none";
                        document.getElementById("teachRemainingcities-box").style.display = "none";
                        window.open(whatsappLink);
                    } else {
                        document.getElementById("teachRemainingcities-box").style.display = "block";
                        document.getElementById("volunter-box").style.display = "none";
                        document.getElementById("donor-box").style.display = "none";
                        document.getElementById("donor-link-box").style.display = "none";
                        document.getElementById("teach-box").style.display = "none";
                    }
                } else if (donorregistration === true) {
                    document.getElementById("volunter-box").style.display = "none";
                    document.getElementById("teach-box").style.display = "none";
                    document.getElementById("teachRemainingcities-box").style.display = "none";

                    if (foodLinkCity === true && foodWhatsappLink != null && foodWhatsappLink != undefined) {
                        document.getElementById("donor-link-box").style.display = "block";
                        window.open(foodWhatsappLink);
                    } else {
                        document.getElementById("donor-box").style.display = "block";
                    }
                }

                toastr.success("Email Sent");
                clevertap.onUserLogin.push({
                    Site: {
                        Name: fullName,
                        Email: email,
                        DOB: mydate,
                    },
                });
                clevertap.event.push("Signup from Join Now", {
                    status: "success",
                    "page name": "volunteer-sign-up",
                    "page url": "https://robinhoodarmy.com/volunteer-sign-up",
                    Interest: role,
                    Name: fullName,
                    "Mobile Number": mobileNo,
                    "user email": email,
                    city: city,
                    locality: locality,
                });
                clevertap.profile.push({
                    Site: {
                        Interest: role,
                        "Full Name": fullName,
                        "Mobile No": mobileNo,
                        DOB: mydate,
                        Email: email,
                        City: city,
                        Locality: locality,
                    },
                });
                formreset();
            });
            joinNowRequest.fail(function (response) {
                document.getElementById("submitButton").style.display = "none";
                document.getElementById("formbutton").disabled = true;
                toastr.error("unable to send Email");
                formreset();
            });
        }
    }
}

// function for checkbox
function checkboxtest() {
    var checkbox1 = document.getElementById("checkbox1").checked;

    if (checkbox1 === true) {
        document.getElementById("formbutton").disabled = false;
    } else {
        document.getElementById("formbutton").disabled = true;
    }
}

function formreset() {
    document.getElementById("checkbox1").checked = false;
    document.getElementById("role").value = "";
    document.getElementById("fname").value = "";
    document.getElementById("Mobilenumber").value = "";
    document.getElementById("DOB").value = "";
    document.getElementById("email").value = "";
    document.getElementById("link").value = "";
    document.getElementById("city").value = "Select City*";
    document.getElementById("locality").value = "";
    document.getElementById("thought").value = "";
}

function getCityData() {
    var cityDataRequest = $.ajax({
        url: "https://robinhoodarmy.com/city/list/food",
        type: "get",
    });
    cityDataRequest.done(function (response) {
		allCities = response;
    });
}

function getAcadCityData() {
    var academyDataRequest = $.ajax({
        url: "https://robinhoodarmy.com/city/list/academy",
        type: "get",
    });
    academyDataRequest.done(function (response) {
		allAcadCities = response;
    });
}
