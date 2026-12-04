function username_validation() {
  var username = document.registerform.username.value.trim();
  var error = document.getElementById('usernameerror');

  if (username === "") {
    error.innerText = "Username is required";
    error.style.color = "red";
    return false;
  }

  if (username.length < 4) {
    error.innerText = "Username must be at least 4 characters";
    error.style.color = "red";
    return false;
  }
 
  if (!username.match(/^[a-zA-Z0-9_]+$/)) {
    error.innerText = "Use only letters, numbers and underscore";
    error.style.color = "red";
    return false;
  }

  error.innerText = "Valid username";
  error.style.color = "green";
  return true;
}

function password_validation() {
  var password = document.registerform.password.value.trim();
  var error = document.getElementById('passworderror');

  if (password === "") {
    error.innerText = "Password is required";
    error.style.color = "red";
    return false;
  }

  if (password.length < 6) {
    error.innerText = "Password must be at least 6 characters";
    error.style.color = "red";
    return false;
  }

  error.innerText = "Valid password";
  error.style.color = "green";
  return true;
}

function fullname_validation() {
  var fullname = document.registerform.fullname.value.trim();
  var error = document.getElementById('fullnameerror');

  if (fullname === "") {
    error.innerText = "Full name is required";
    error.style.color = "red";
    return false;
  }

  if (!fullname.match(/^[a-zA-Z .]+$/)) {
    error.innerText = "Full name can only contain letters, spaces and dots";
    error.style.color = "red";
    return false;
  }

  error.innerText = "Valid full name";
  error.style.color = "green";
  return true;
}

function nic_validation() {
  var nic = document.registerform.nic.value.trim();
  var error = document.getElementById('nicerror');

  if (nic === "") {
    error.innerText = "NIC is required";
    error.style.color = "red";
    return false;
  }

  if (!nic.match(/^([0-9]{9}[vVxX]|[0-9]{12})$/)) {
    error.innerText = "Enter a valid NIC number";
    error.style.color = "red";
    return false;
  }

  error.innerText = "Valid NIC";
  error.style.color = "green";
  return true;
}

function email_validation() {
  var email = document.registerform.email.value.trim();
  var error = document.getElementById('emailerror');

  if (email === "") {
    error.innerText = "Email is required";
    error.style.color = "red";
    return false;
  }

  if (!email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
    error.innerText = "Enter a valid email address";
    error.style.color = "red";
    return false;
  }

  error.innerText = "Valid email";
  error.style.color = "green";
  return true;
}

function address_validation() {
  var address = document.registerform.address.value.trim();
  var error = document.getElementById('addresserror');

  if (address === "") {
    error.innerText = "Address is required";
    error.style.color = "red";
    return false;
  }

  error.innerText = "Valid address";
  error.style.color = "green";
  return true;
}

function city_validation() {
  var city = document.registerform.city.value.trim();
  var error = document.getElementById('cityerror');

  if (city === "") {
    error.innerText = "City is required";
    error.style.color = "red";
    return false;
  }

  if (!city.match(/^[a-zA-Z ]+$/)) {
    error.innerText = "City can only contain letters and spaces";
    error.style.color = "red";
    return false;
  }

  error.innerText = "Valid city";
  error.style.color = "green";
  return true;
}

function state_validation() {
  var state = document.registerform.state.value.trim();
  var error = document.getElementById('stateerror');

  if (state === "") {
    error.innerText = "Please select a district";
    error.style.color = "red";
    return false;
  }

  error.innerText = "Valid district";
  error.style.color = "green";
  return true;
}

function zip_validation() {
  var zip = document.registerform.zip.value.trim();
  var error = document.getElementById('ziperror');

  if (zip === "") {
    error.innerText = "Zip code is required";
    error.style.color = "red";
    return false;
  }

  if (!zip.match(/^[0-9]{5}$/)) {
    error.innerText = "Zip code must be 5 digits";
    error.style.color = "red";
    return false;
  }

  error.innerText = "Valid zip code";
  error.style.color = "green";
  return true;
}

window.onload = function () {
  document.registerform.username.focus();

  document.registerform.onsubmit = function () {
    return (
      username_validation() &&
      password_validation() &&
      fullname_validation() &&
      nic_validation() &&
      email_validation() &&
      address_validation() &&
      city_validation() &&
      state_validation() &&
      zip_validation()
    );
  };
};
