function checkEligibility(event) {
  event.preventDefault(); // stop form from refreshing page

  let name = document.getElementById("name").value;
  let age = parseInt(document.getElementById("age").value);

  if (age >= 18) {
    alert("Hollaaaa " + name + "! 🎉 You are eligible to vote. Use your right wisely!");
} else {
    alert("Sorry " + name + "! ❌ You are not eligible to vote yet. Please wait until you are 18.");
}

  console.log("User: " + name + " | Age: " + age);
}