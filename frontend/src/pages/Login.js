export function initLoginPage({
  onOpenRegistration,
  onSuperAdminLogin,
  onClinicAdminLogin,
  onReceptionistLogin = () => {},
  onDoctorLogin = () => false
}) {
  const adminTypeSelect = document.getElementById("adminType");
  const registerSection = document.getElementById("registerSection");
  const registerLink = document.getElementById("registerLink");
  const registerMessage = document.getElementById("registerMessage");

  const loginView = document.getElementById("loginView");
  const otpView = document.getElementById("otpView");
  const loginForm = document.getElementById("loginForm");
  const otpForm = document.getElementById("otpForm");

  const countryCodeSelect = document.getElementById("countryCode");
  const mobileInput = document.getElementById("mobileNumber");
  const phoneGroup = document.getElementById("phoneGroup");
  const mobileError = document.getElementById("mobileError");

  const displayMobileNumber = document.getElementById("displayMobileNumber");
  const otpInputs = Array.from(document.querySelectorAll(".otp-input"));
  const otpMessage = document.getElementById("otpMessage");
  const resendOtpBtn = document.getElementById("resendOtpBtn");
  const changeNumberBtn = document.getElementById("changeNumberBtn");

  function updateRegisterVisibility() {
    const isClinicAdmin = adminTypeSelect.value === "Clinic Admin";
    registerSection.hidden = !isClinicAdmin;
    registerMessage.textContent = "";
    registerMessage.classList.remove("is-visible");
  }

  function showMobileError(message) {
    mobileError.textContent = message;
    mobileError.classList.add("is-visible");
    phoneGroup.classList.add("is-invalid");
  }

  function clearMobileError() {
    mobileError.textContent = "";
    mobileError.classList.remove("is-visible");
    phoneGroup.classList.remove("is-invalid");
  }

  function showOtpMessage(message, isSuccess) {
    otpMessage.textContent = message;
    otpMessage.classList.add("is-visible");
    otpMessage.classList.toggle("is-success", Boolean(isSuccess));
  }

  function clearOtpMessage() {
    otpMessage.textContent = "";
    otpMessage.classList.remove("is-visible", "is-success");
  }

  function getOtpValue() {
    return otpInputs.map((input) => input.value.trim()).join("");
  }

  function resetOtpInputs() {
    otpInputs.forEach((input) => {
      input.value = "";
    });
  }

  function resetToLoginCard() {
    resetOtpInputs();
    clearOtpMessage();
    otpView.hidden = true;
    loginView.hidden = false;
  }

  adminTypeSelect.addEventListener("change", updateRegisterVisibility);

  mobileInput.addEventListener("input", () => {
    mobileInput.value = mobileInput.value.replace(/\D/g, "").slice(0, 10);
    if (mobileError.classList.contains("is-visible")) {
      clearMobileError();
    }
  });

  registerLink.addEventListener("click", (event) => {
    event.preventDefault();
    onOpenRegistration();
  });

  loginForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const digits = mobileInput.value.replace(/\D/g, "");

    if (digits.length === 0) {
      showMobileError("Please enter your 10-digit mobile number.");
      mobileInput.focus();
      return;
    }

    if (digits.length !== 10) {
      showMobileError("Mobile number must be exactly 10 digits.");
      mobileInput.focus();
      return;
    }

    clearMobileError();
    displayMobileNumber.textContent = `${countryCodeSelect.value} ${digits}`;
    resetOtpInputs();
    clearOtpMessage();
    loginView.hidden = true;
    otpView.hidden = false;
    otpInputs[0].focus();
  });

  otpInputs.forEach((input, index) => {
    input.addEventListener("input", () => {
      input.value = input.value.replace(/\D/g, "").slice(0, 1);
      clearOtpMessage();
      if (input.value && index < otpInputs.length - 1) {
        otpInputs[index + 1].focus();
      }
    });

    input.addEventListener("keydown", (event) => {
      if (event.key === "Backspace" && !input.value && index > 0) {
        otpInputs[index - 1].focus();
      }
    });

    input.addEventListener("paste", (event) => {
      event.preventDefault();
      const pasted = (event.clipboardData || window.clipboardData)
        .getData("text")
        .replace(/\D/g, "")
        .slice(0, 4);

      if (!pasted) {
        return;
      }

      pasted.split("").forEach((digit, offset) => {
        if (otpInputs[offset]) {
          otpInputs[offset].value = digit;
        }
      });

      const nextIndex = Math.min(pasted.length, otpInputs.length - 1);
      otpInputs[nextIndex].focus();
      clearOtpMessage();
    });
  });

  otpForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const otp = getOtpValue();

    if (otp.length !== 4) {
      showOtpMessage("Please enter all 4 digits of the OTP.", false);
      const firstEmpty = otpInputs.find((input) => !input.value);
      if (firstEmpty) {
        firstEmpty.focus();
      }
      return;
    }

    if (adminTypeSelect.value === "Super Admin") {
  onSuperAdminLogin();
  return;
}

if (adminTypeSelect.value === "Clinic Admin") {
  onClinicAdminLogin();
  return;
}

if (adminTypeSelect.value === "Receptionist") {
  onReceptionistLogin();
  showOtpMessage("Demo OTP verification successful for Receptionist.", true);
  return;
}

if (adminTypeSelect.value === "Doctor") {
  const isLoggedIn = onDoctorLogin({
    mobileNumber: mobileInput.value.replace(/\D/g, ""),
    countryCode: countryCodeSelect.value
  });
  if (!isLoggedIn) {
    showOtpMessage("No Doctor account is registered with this mobile number.", false);
  }
  return;
}

showOtpMessage(
  `Demo verification submitted for ${adminTypeSelect.value}. No backend authentication is connected.`,
  true
);
  });

  resendOtpBtn.addEventListener("click", () => {
    resetOtpInputs();
    showOtpMessage("Demo OTP reset. No real SMS has been sent.", true);
    otpInputs[0].focus();
  });

  changeNumberBtn.addEventListener("click", () => {
    clearOtpMessage();
    resetOtpInputs();
    otpView.hidden = true;
    loginView.hidden = false;
    mobileInput.focus();
  });

  updateRegisterVisibility();

  return { resetToLoginCard };
}
