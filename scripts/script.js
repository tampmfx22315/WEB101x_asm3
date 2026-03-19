"use strict";

// Handle Submit Personal Info Form

const handleSubmitPersonalInfoForm = function (event) {
  event.preventDefault();
  const regex =
    /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
  let emailInputEl = document.getElementById("email-input");
  let email = emailInputEl.value;
  // Check valid email
  if (regex.test(email)) {
    // If email is valid: hide form and show info
    let personalInfoContentEl = document.getElementById(
      "personal-info-content",
    );
    let personalInfoFormEl = document.getElementById("personal-info-form");
    personalInfoContentEl.classList.remove("hide");
    personalInfoFormEl.classList.add("hide");
  } else {
    // If email is not valid: show error
    let personalInfoFormAlertEl = document.getElementById(
      "personal-info-form-alert",
    );
    personalInfoFormAlertEl.innerHTML = "Hãy nhập email hợp lệ";
    personalInfoFormAlertEl.classList.add("text-danger");
  }
};

// Handle Click View More Button

const handleClickViewMoreBtn = function (id) {
  // Show info and hide view more button
  let jobInfoItemDetailEl = document.getElementById(id);
  let viewMoreBtnEl = document.getElementById(id + "-view-more-btn");
  jobInfoItemDetailEl.classList.remove("hide");
  viewMoreBtnEl.classList.add("hide");
};

// Handle Click View Less Button

const handleClickViewLessBtn = function (id) {
  // Hide info and show view more button
  let jobInfoItemDetailEl = document.getElementById(id);
  let viewMoreBtnEl = document.getElementById(id + "-view-more-btn");
  jobInfoItemDetailEl.classList.add("hide");
  viewMoreBtnEl.classList.remove("hide");
};
