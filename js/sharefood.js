populateSharefoodCitiesNew();
var allCities;
getCityData();
document.getElementById("shareFoodMessage").style.display = "none";
document.getElementById("shareFoodMessage2").style.display = "none";
document.getElementById("shareFoodErrorMessage").style.display = "none";
document.getElementById("formbutton").disabled = true;
var count = 0;
var surplusFood;
function surplusFoodDropdown(value) {
  surplusFood = value;
  count = count + 1;
  if (count === 2) {
    document.getElementById("formbutton").disabled = false;
  }
  document.getElementById("shareFoodMessage").style.display = "none";
}

function shareFoodSubmit() {
  var fullName,
    mobileNo,
    email,
    city,
    pickUpAddress,
    mealQuantity,
    source,
    reqEmail;
  var checkbox1 = document.getElementById("checkbox1").value;
  var validFlag = false;
  var termsflag = false;
  var surplusFlag = false;
  console.log(surplusFood);
  console.log(surplusFlag);
  if (surplusFood === undefined || surplusFood === "") {
    toastr.error("Select the surplus food option*");
  } else {
    var obj = {};
    if (checkbox1.length === 0) {
      termsflag = true;
      toastr.error("select the checkbox");
    }

    if (termsflag === false) {
      fullName = document.getElementById("fname").value;
      mobileNo = document.getElementById("Mobilenumber").value;
      email = document.getElementById("email").value;
      city = document.getElementById("city").value;
      pickUpAddress = document.getElementById("pickupAddress").value;
      mealQuantity = document.getElementById("meal").value;
      source = "website";
    }

    if (
      fullName === "" ||
      mobileNo === "" ||
      pickUpAddress === "" ||
      mealQuantity === "" ||
      mealQuantity === undefined ||
      mealQuantity === "Meal Quantity*" ||
      city === "" ||
      city === undefined ||
      city === "Select City*" ||
      email === ""
    ) {
      validFlag = true;
      toastr.error("form field cannot be empty");
    }

    (obj["fullName"] = fullName),
      (obj["mobileNo"] = mobileNo),
      (obj["email"] = email),
      (obj["city"] = city),
      (obj["pickUpAddress"] = pickUpAddress),
      (obj["mealQuantity"] = mealQuantity),
      (obj["surplusFood"] = surplusFood);
    obj["source"] = source;

    var cityObj = allCities.find((obj) => {
      return obj.cityName === city;
    });
    if (cityObj != null && cityObj != undefined) {
      whatsappLink = cityObj.shareFoodLink;
      reqEmail = cityObj.cityEmail;
    }
    obj["sharefoodLink"] = whatsappLink;
    obj["cityEmail"] = reqEmail;
  }

  if (validFlag === false && termsflag === false) {
    document.getElementById("formbutton").disabled = true;
    $.ajax({
      url: "https://robinhoodarmy.com/joinnowmail/shareFood",
      type: "POST",
      data: obj,
      dataType: "json",
      success: function () {
        document.getElementById("submitButton").style.display = "none";
        document.getElementById("formbutton").disabled = true;
        document.getElementById("shareFoodMessage").style.display = "block";

        if (whatsappLink != undefined || whatsappLink != "") {
          window.open(whatsappLink);
        }

        toastr.success("Email Sent");
        count = 0;
        formreset();
      },
      error: function (error) {
        document.getElementById("submitButton").style.display = "none";
        document.getElementById("formbutton").disabled = true;
        toastr.error(error.message);
        //   formreset();
      },
    });
  }
}

function checkboxtest() {
  var checkbox1 = document.getElementById("checkbox1").checked;

  if (checkbox1 === true) {
    count = count + 1;
    if (count === 2) {
      document.getElementById("formbutton").disabled = false;
    }
  } else {
    if (count != 0) {
      count = count - 1;
    } else {
      count = 0;
    }
    document.getElementById("formbutton").disabled = true;
  }
}

function formreset() {
  document.getElementById("checkbox1").checked = false;
  document.getElementById("surplus").value = "";
  document.getElementById("fname").value = "";
  document.getElementById("Mobilenumber").value = "";
  document.getElementById("email").value = "";
  document.getElementById("pickupAddress").value = "";
  document.getElementById("city").value = "";
  document.getElementById("meal").value = "";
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

function formresetWedding() {
  document.getElementById("fullName").value = "";
  document.getElementById("contact").value = "";
  document.getElementById("email").value = "";
  document.getElementById("venue").value = "";
  document.getElementById("dateofwedding").value = "";
  document.getElementById("city").value = "";
  document.getElementById("meal").value = "";
  document.getElementById("numberofguest").value = "";
  document.getElementById("pickuptime").value = "";
}

function shareWeddingFoodSubmit() {
  var fullName, mobileNo, email, city, pickUpAddress, mealQuantity, source;

  var obj = {};

  fullName = document.getElementById("fullName").value;
  mobileNo = document.getElementById("contact").value;
  email = document.getElementById("email").value;
  city = document.getElementById("city").value;
  pickUpAddress = document.getElementById("venue").value;
  mealQuantity = document.getElementById("meal").value;
  source = "website";
  updatedatetime = "12:00";
  var surplusFood = "Yes";

  if (
    fullName === "" ||
    mobileNo === "" ||
    pickUpAddress === "" ||
    mealQuantity === "" ||
    mealQuantity === undefined ||
    mealQuantity === "Meal Quantity*" ||
    city === "" ||
    city === undefined ||
    city === "Select City*" ||
    email === ""
  ) {
    validFlag = true;
    toastr.error("form field cannot be empty");
  }

  (obj["fullName"] = fullName),
    (obj["mobileNo"] = mobileNo),
    (obj["email"] = email),
    (obj["city"] = city),
    (obj["pickUpAddress"] = pickUpAddress),
    (obj["mealQuantity"] = mealQuantity),
    (obj["surplusFood"] = surplusFood);
  obj["source"] = source;

  var cityObj = allCities.find((obj) => {
    return obj.city === city;
  });
  if (cityObj != null && cityObj != undefined) {
    whatsappLink = cityObj.sharefoodLink;
    //alert('wa link'+whatsappLink);
  }

  document.getElementById("formbutton").disabled = false;
  $.ajax({
    url: "https://robinhoodarmy.com/joinnowmail/shareFood",
    type: "POST",
    data: obj,
    dataType: "json",
    success: function () {
      //document.getElementById('submitButton').style.display = 'none'
      document.getElementById("formbutton").disabled = false;
      $("#shareFoodErrorMessage").hide();
      $("#shareFoodMessage2").show();
      document.getElementById("shareFoodMessage2").style.display = "block";
      if (whatsappLink != undefined || whatsappLink != "") {
        window.open(whatsappLink);
      }

      toastr.success("Email Sent");

      count = 0;
      formresetWedding();
    },
    error: function (error) {
      //document.getElementById('submitButton').style.display = 'none';
      document.getElementById("formbutton").disabled = false;
      $("#shareFoodErrorMessage").show();
      $("#shareFoodMessage2").hide();
      document.getElementById("shareFoodErrorMessage").style.display = "block";
      //window.location.href='https://www.google.com';
      //window.open(whatsappLink);
      toastr.error(error.message);
      //   formreset();
    },
  });
}

function inviteExtendedGuestSubmit() {
  var fullName,
    mobileNo,
    email,
    city,
    venue,
    numberofguest,
    dateofwedding,
    pickuptime;

  var obj = {};

  fullName = document.getElementById("fullName").value;
  mobileNo = document.getElementById("contact").value;
  email = document.getElementById("email").value;
  city = document.getElementById("city").value;
  venue = document.getElementById("venue").value;
  numberofguest = document.getElementById("numberofguest").value;
  dateofwedding = document.getElementById("dateofwedding").value;
  pickuptime = document.getElementById("pickuptime").value;


  if (
    fullName === "" ||
    mobileNo === "" ||
    venue === "" ||
    numberofguest === "" ||
    numberofguest === undefined ||
    pickuptime === "" ||
    city === "" ||
    city === undefined ||
    city === "Select City*" ||
    email === ""
  ) {
    validFlag = true;
    toastr.error("form field cannot be empty");
  }

  (obj["name"] = fullName),
    (obj["mobile_number"] = mobileNo),
    (obj["email"] = email),
    (obj["city"] = city),
    (obj["venue"] = venue),
    (obj["number_of_guests"] = numberofguest),
    (obj["date_of_wedding"] = dateofwedding);
  obj["time"] = pickuptime;

  document.getElementById("extendedguestsubmit").disabled = false;
  $.ajax({
    url: "https://robinhoodarmy.com/joinnowmail/extendedGuestInvite",
    type: "POST",
    data: obj,
    dataType: "json",
    success: function () {
      //document.getElementById('submitButton').style.display = 'none'
      document.getElementById("extendedguestsubmit").disabled = false;
      $("#shareFoodErrorMessage").hide();
      $("#inviteGuestMessage").show();
      document.getElementById("inviteGuestMessage").style.display = "block";

      toastr.success("Email Sent");

      count = 0;
      formresetWedding();
    },
    error: function (error) {
      document.getElementById("extendedguestsubmit").disabled = false;
      $("#shareFoodErrorMessage").show();
      $("#inviteGuestMessage").hide();
      document.getElementById("shareFoodErrorMessage").style.display = "block";

      toastr.error(error.message);
    },
  });
}
