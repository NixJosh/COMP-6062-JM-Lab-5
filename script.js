"use strict";

// 1) Get references to the elements
const deliveryTypeSelect = document.getElementById("deliveryType");
const extraOptionWrap = document.getElementById("extraOptionWrap");
const textInput = document.getElementById("textInput");

// 2) Add event handler to the <select> for when value changes
deliveryTypeSelect.addEventListener("change", function () {
  // "Particular option" chosen: we'll use value === "delivery"
  if (deliveryTypeSelect.value === "delivery") {
    // show checkbox + label
    extraOptionWrap.classList.remove("hidden");
  } else {
    // hide checkbox + label
    extraOptionWrap.classList.add("hidden");
  }
});

// 3) Add keydown handler to the text input
textInput.addEventListener("keydown", function (event) {
  // If the user pressed Enter
  if (event.key === "Enter") {
    // prevent form submit refresh
    event.preventDefault();

    // show alert as required
    alert("Enter key was pressed!");
  }
});
