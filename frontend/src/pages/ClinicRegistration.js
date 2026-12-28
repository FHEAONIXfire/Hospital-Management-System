import { EXTRA_DOCTOR_PRICE, PLANS } from "../scripts/demo-data.js";
import { doctorText, formatINR } from "../components/StatusBadge.js";

export function initClinicRegistration({ onReturnToLogin }) {
  const registrationState = {
    ownerName: "",
    phone: "",
    clinicName: "",
    city: "",
    area: "",
    planKey: "6m",
    extraDoctors: 0,
    paymentMethod: ""
  };

  const regTopLoginBtn = document.getElementById("regTopLoginBtn");
  const regInlineLoginBtn = document.getElementById("regInlineLoginBtn");
  const successBackToLoginBtn = document.getElementById("successBackToLoginBtn");

  const regStep1Card = document.getElementById("regStep1Card");
  const regStep2Card = document.getElementById("regStep2Card");
  const regStep3Card = document.getElementById("regStep3Card");
  const regSuccessCard = document.getElementById("regSuccessCard");

  const clinicDetailsForm = document.getElementById("clinicDetailsForm");
  const regOwnerName = document.getElementById("regOwnerName");
  const regPhone = document.getElementById("regPhone");
  const regClinicName = document.getElementById("regClinicName");
  const regCity = document.getElementById("regCity");
  const regArea = document.getElementById("regArea");

  const step1Fields = [
    { key: "ownerName", input: regOwnerName, wrap: document.getElementById("wrapOwnerName"), err: document.getElementById("errOwnerName"), label: "Name" },
    { key: "phone", input: regPhone, wrap: document.getElementById("wrapPhone"), err: document.getElementById("errPhone"), label: "Phone Number" },
    { key: "clinicName", input: regClinicName, wrap: document.getElementById("wrapClinicName"), err: document.getElementById("errClinicName"), label: "Clinic Name" },
    { key: "city", input: regCity, wrap: document.getElementById("wrapCity"), err: document.getElementById("errCity"), label: "City" },
    { key: "area", input: regArea, wrap: document.getElementById("wrapArea"), err: document.getElementById("errArea"), label: "Area" }
  ];

  const planCards = Array.from(document.querySelectorAll(".plan-card"));
  const decreaseDoctorBtn = document.getElementById("decreaseDoctorBtn");
  const increaseDoctorBtn = document.getElementById("increaseDoctorBtn");
  const extraDoctorCount = document.getElementById("extraDoctorCount");
  const extraDoctorPreview = document.getElementById("extraDoctorPreview");

  const summaryCapacityPill = document.getElementById("summaryCapacityPill");
  const summaryPlanLabel = document.getElementById("summaryPlanLabel");
  const summaryPlanPrice = document.getElementById("summaryPlanPrice");
  const summaryIncludedDoctors = document.getElementById("summaryIncludedDoctors");
  const summaryExtraDoctors = document.getElementById("summaryExtraDoctors");
  const summaryExtraCost = document.getElementById("summaryExtraCost");
  const summaryTotalCapacity = document.getElementById("summaryTotalCapacity");
  const summaryFinalAmount = document.getElementById("summaryFinalAmount");

  const backToStep1Btn = document.getElementById("backToStep1Btn");
  const proceedToPayBtn = document.getElementById("proceedToPayBtn");
  const backToStep2Btn = document.getElementById("backToStep2Btn");

  const paymentForm = document.getElementById("paymentForm");
  const paymentOptionCards = Array.from(document.querySelectorAll(".payment-option-card"));
  const paymentRadios = Array.from(document.querySelectorAll('input[name="paymentMethod"]'));
  const paymentPreviewPlaceholder = document.getElementById("paymentPreviewPlaceholder");
  const previewCreditCard = document.getElementById("previewCreditCard");
  const previewBank = document.getElementById("previewBank");
  const previewUpi = document.getElementById("previewUpi");
  const paymentError = document.getElementById("paymentError");

  const cardNumberInput = document.getElementById("cardNumberInput");
  const cardExpiryInput = document.getElementById("cardExpiryInput");
  const cardCvvInput = document.getElementById("cardCvvInput");
  const bankSelect = document.getElementById("bankSelect");
  const upiIdInput = document.getElementById("upiIdInput");

  const paySummaryPlan = document.getElementById("paySummaryPlan");
  const paySummaryDuration = document.getElementById("paySummaryDuration");
  const paySummaryIncluded = document.getElementById("paySummaryIncluded");
  const paySummaryExtra = document.getElementById("paySummaryExtra");
  const paySummaryMethod = document.getElementById("paySummaryMethod");
  const paySummaryTotal = document.getElementById("paySummaryTotal");

  function getTotals() {
    const plan = PLANS[registrationState.planKey];
    const extraCost = registrationState.extraDoctors * EXTRA_DOCTOR_PRICE;
    const totalDoctors = plan.includedDoctors + registrationState.extraDoctors;
    const totalAmount = plan.price + extraCost;
    return { plan, extraCost, totalDoctors, totalAmount };
  }

  function showRegStep(step) {
    regStep1Card.hidden = step !== 1;
    regStep2Card.hidden = step !== 2;
    regStep3Card.hidden = step !== 3;
    regSuccessCard.hidden = step !== 4;
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function syncStep1Inputs() {
    regOwnerName.value = registrationState.ownerName;
    regPhone.value = registrationState.phone;
    regClinicName.value = registrationState.clinicName;
    regCity.value = registrationState.city;
    regArea.value = registrationState.area;
  }

  function setFieldError(field, message) {
    field.err.textContent = message;
    field.err.classList.add("is-visible");
    field.wrap.classList.add("is-invalid");
  }

  function clearFieldError(field) {
    field.err.textContent = "";
    field.err.classList.remove("is-visible");
    field.wrap.classList.remove("is-invalid");
  }

  function updateSubscriptionUI() {
    const { plan, extraCost, totalDoctors, totalAmount } = getTotals();

    planCards.forEach((card) => {
      const isSelected = card.dataset.plan === registrationState.planKey;
      card.classList.toggle("is-selected", isSelected);
      card.setAttribute("aria-pressed", String(isSelected));
      const btn = card.querySelector(".plan-select-btn");
      btn.textContent = isSelected ? "Selected \u2713" : "Select Plan";
    });

    extraDoctorCount.textContent = String(registrationState.extraDoctors);
    decreaseDoctorBtn.disabled = registrationState.extraDoctors <= 0;
    extraDoctorPreview.textContent = `+ ${formatINR(extraCost)}`;

    summaryCapacityPill.textContent = `Total: ${doctorText(totalDoctors)}`;
    summaryPlanLabel.textContent = `Selected Plan (${plan.name})`;
    summaryPlanPrice.textContent = formatINR(plan.price);
    summaryIncludedDoctors.textContent = doctorText(plan.includedDoctors);
    summaryExtraDoctors.textContent = String(registrationState.extraDoctors);
    summaryExtraCost.textContent = formatINR(extraCost);
    summaryTotalCapacity.textContent = doctorText(totalDoctors);
    summaryFinalAmount.textContent = formatINR(totalAmount);

    paySummaryPlan.textContent = plan.name;
    paySummaryDuration.textContent = plan.duration;
    paySummaryIncluded.textContent = doctorText(plan.includedDoctors);
    paySummaryExtra.textContent = `${doctorText(registrationState.extraDoctors)} (${formatINR(extraCost)})`;
    paySummaryMethod.textContent = registrationState.paymentMethod || "Not selected";
    paySummaryTotal.textContent = formatINR(totalAmount);
  }

  function updatePaymentUI() {
    const selected = registrationState.paymentMethod;
    paymentOptionCards.forEach((card) => {
      const radio = card.querySelector('input[type="radio"]');
      const isSelected = radio.value === selected;
      radio.checked = isSelected;
      card.classList.toggle("is-selected", isSelected);
    });

    paymentPreviewPlaceholder.hidden = Boolean(selected);
    previewCreditCard.hidden = selected !== "Credit Card";
    previewBank.hidden = selected !== "Debit Card / Internet Banking";
    previewUpi.hidden = selected !== "UPI";
    paySummaryMethod.textContent = selected || "Not selected";
  }

  function showPaymentError(message) {
    paymentError.textContent = message;
    paymentError.classList.add("is-visible");
  }

  function clearPaymentError() {
    paymentError.textContent = "";
    paymentError.classList.remove("is-visible");
  }

  function resetRegistrationFlow() {
    registrationState.ownerName = "";
    registrationState.phone = "";
    registrationState.clinicName = "";
    registrationState.city = "";
    registrationState.area = "";
    registrationState.planKey = "6m";
    registrationState.extraDoctors = 0;
    registrationState.paymentMethod = "";
    syncStep1Inputs();
    step1Fields.forEach(clearFieldError);
    cardNumberInput.value = "";
    cardExpiryInput.value = "";
    cardCvvInput.value = "";
    bankSelect.value = "";
    upiIdInput.value = "";
    clearPaymentError();
    updateSubscriptionUI();
    updatePaymentUI();
  }

  function open() {
    syncStep1Inputs();
    updateSubscriptionUI();
    updatePaymentUI();
    showRegStep(1);
  }

  regTopLoginBtn.addEventListener("click", onReturnToLogin);
  regInlineLoginBtn.addEventListener("click", onReturnToLogin);
  successBackToLoginBtn.addEventListener("click", () => {
    resetRegistrationFlow();
    onReturnToLogin();
  });

  step1Fields.forEach((field) => {
    field.input.addEventListener("input", () => {
      if (field.key === "phone") {
        field.input.value = field.input.value.replace(/\D/g, "").slice(0, 10);
      }
      registrationState[field.key] = field.input.value;
      if (field.err.classList.contains("is-visible")) {
        clearFieldError(field);
      }
    });
  });

  clinicDetailsForm.addEventListener("submit", (event) => {
    event.preventDefault();
    let firstInvalid = null;

    step1Fields.forEach((field) => {
      const value = field.input.value.trim();
      registrationState[field.key] = value;

      if (!value) {
        setFieldError(field, `${field.label} is required.`);
        if (!firstInvalid) {
          firstInvalid = field.input;
        }
        return;
      }

      if (field.key === "phone" && !/^\d{10}$/.test(value)) {
        setFieldError(field, "Please enter a valid 10-digit phone number.");
        if (!firstInvalid) {
          firstInvalid = field.input;
        }
        return;
      }

      clearFieldError(field);
    });

    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    updateSubscriptionUI();
    showRegStep(2);
  });

  planCards.forEach((card) => {
    const selectThisPlan = () => {
      registrationState.planKey = card.dataset.plan;
      updateSubscriptionUI();
    };

    card.addEventListener("click", selectThisPlan);
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        selectThisPlan();
      }
    });
  });

  decreaseDoctorBtn.addEventListener("click", () => {
    if (registrationState.extraDoctors > 0) {
      registrationState.extraDoctors -= 1;
      updateSubscriptionUI();
    }
  });

  increaseDoctorBtn.addEventListener("click", () => {
    registrationState.extraDoctors += 1;
    updateSubscriptionUI();
  });

  backToStep1Btn.addEventListener("click", () => {
    syncStep1Inputs();
    showRegStep(1);
  });

  proceedToPayBtn.addEventListener("click", () => {
    updateSubscriptionUI();
    updatePaymentUI();
    clearPaymentError();
    showRegStep(3);
  });

  backToStep2Btn.addEventListener("click", () => {
    clearPaymentError();
    updateSubscriptionUI();
    showRegStep(2);
  });

  paymentRadios.forEach((radio) => {
    radio.addEventListener("change", () => {
      registrationState.paymentMethod = radio.value;
      clearPaymentError();
      updatePaymentUI();
    });
  });

  cardNumberInput.addEventListener("input", () => {
    const digits = cardNumberInput.value.replace(/\D/g, "").slice(0, 16);
    cardNumberInput.value = digits.replace(/(\d{4})(?=\d)/g, "$1 ");
    clearPaymentError();
  });

  cardExpiryInput.addEventListener("input", () => {
    const digits = cardExpiryInput.value.replace(/\D/g, "").slice(0, 4);
    if (digits.length > 2) {
      cardExpiryInput.value = `${digits.slice(0, 2)}/${digits.slice(2)}`;
    } else {
      cardExpiryInput.value = digits;
    }
    clearPaymentError();
  });

  cardCvvInput.addEventListener("input", () => {
    cardCvvInput.value = cardCvvInput.value.replace(/\D/g, "").slice(0, 4);
    clearPaymentError();
  });

  bankSelect.addEventListener("change", clearPaymentError);
  upiIdInput.addEventListener("input", clearPaymentError);

  paymentForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const method = registrationState.paymentMethod;

    if (!method) {
      showPaymentError("Please select a payment method to continue.");
      return;
    }

    if (method === "Credit Card") {
      const digits = cardNumberInput.value.replace(/\D/g, "");
      const expiry = cardExpiryInput.value.trim();
      const cvv = cardCvvInput.value.trim();

      if (digits.length !== 16) {
        showPaymentError("Please enter a valid 16-digit card number.");
        cardNumberInput.focus();
        return;
      }

      if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(expiry)) {
        showPaymentError("Please enter a valid expiry date in MM/YY format.");
        cardExpiryInput.focus();
        return;
      }

      if (!/^\d{3,4}$/.test(cvv)) {
        showPaymentError("Please enter a valid 3 or 4-digit CVV.");
        cardCvvInput.focus();
        return;
      }
    } else if (method === "Debit Card / Internet Banking") {
      if (!bankSelect.value) {
        showPaymentError("Please select your bank to continue.");
        bankSelect.focus();
        return;
      }
    } else if (method === "UPI") {
      const upi = upiIdInput.value.trim();
      if (!upi || !upi.includes("@") || upi.startsWith("@") || upi.endsWith("@")) {
        showPaymentError("Please enter a valid UPI ID (for example, name@upi).");
        upiIdInput.focus();
        return;
      }
    }

    clearPaymentError();
    const { plan, totalDoctors, totalAmount } = getTotals();

    document.getElementById("doneClinicName").textContent = registrationState.clinicName;
    document.getElementById("doneOwnerName").textContent = registrationState.ownerName;
    document.getElementById("donePhone").textContent = registrationState.phone;
    document.getElementById("doneLocation").textContent = `${registrationState.area}, ${registrationState.city}`;
    document.getElementById("donePlan").textContent = plan.name;
    document.getElementById("doneCapacity").textContent = doctorText(totalDoctors);
    document.getElementById("doneMethod").textContent = method === "Debit Card / Internet Banking"
      ? `${method} (${bankSelect.value})`
      : method;
    document.getElementById("doneTotal").textContent = formatINR(totalAmount);

    showRegStep(4);
  });

  updateSubscriptionUI();
  updatePaymentUI();

  return { open };
}
