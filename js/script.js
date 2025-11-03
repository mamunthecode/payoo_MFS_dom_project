// login button
document.getElementById("logginButton").addEventListener("click", function () {
  // expected credentials (for demo only — don't do this in production)
  const mobileNumber = "1704598036";
  const pinNumber = 1234;

  // read inputs
  const mobileNumberValue = document.getElementById("mobile_number").value.trim();
  const pinNumberValue = document.getElementById("pin_number").value.trim();

  // convert PIN to number safely
  const pinNumberValueConverted = parseInt(pinNumberValue, 10);

  // basic validation
  if (!mobileNumberValue) {
    alert("Please enter your mobile number.");
    return;
  }
  if (!pinNumberValue) {
    alert("Please enter your PIN.");
    return;
  }
  if (Number.isNaN(pinNumberValueConverted)) {
    alert("PIN must be a number.");
    return;
  }

  // check credentials
  if (mobileNumberValue === mobileNumber && pinNumberValueConverted === pinNumber) {
    // successful login (demo)
    window.location.href = "./home.html";
  } else {
    alert("Invalid credentials.");
  }
});
