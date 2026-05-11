function startCheckout(plan) {
 const output = document.getElementById('checkout-message');
 if (output) {
  output.textContent = `Bestellung: Der Subscription ${plan} wurde ausgewählt. Sie werden zum Checkout weitergeleitet.`;
 }
}

function submitContact(event) {
 event.preventDefault();
 const output = document.getElementById('contact-message');
 if (output) {
  output.textContent = 'Danke! Ihre Nachricht wurde erfolgreich übermittelt.';
 }
 event.target.reset();
}


function setFieldError(fieldId, message) {
 const error = document.getElementById(fieldId + '-error') || document.getElementById(fieldId);
 if (error) {
  error.textContent = message;
 }
}

function clearCheckoutErrors() {
 const errors = document.querySelectorAll('.field-error');
 errors.forEach((error) => {
  error.textContent = '';
 });
 const invalidFields = document.querySelectorAll('[aria-invalid="true"]');
 invalidFields.forEach((field) => {
  field.removeAttribute('aria-invalid');
 });
}

function markInvalid(element, errorId, message) {
 element.setAttribute('aria-invalid', 'true');
 const error = document.getElementById(errorId);
 if (error) {
  error.textContent = message;
 }
 return false;
}

function submitCheckoutForm(event) {
 event.preventDefault();
 clearCheckoutErrors();

 const form = event.target;
 const plan = form.elements['plan'];
 const company = form.elements['company'];
 const fullname = form.elements['fullname'];
 const email = form.elements['email'];
 const billingStreet = form.elements['billing-street'];
 const billingPostal = form.elements['billing-postal'];
 const billingCity = form.elements['billing-city'];
 const billingCountry = form.elements['billing-country'];
 const payment = form.querySelector('input[name="payment"]:checked');
 const cardholder = form.elements['cardholder'];
 const cardNumber = form.elements['card-number'];
 const cardExpiry = form.elements['card-expiry'];
 const cardCvc = form.elements['card-cvc'];
 const terms = form.elements['terms'];
 const status = document.getElementById('checkout-form-message');

 let valid = true;
 let firstInvalid = null;

 if (!plan.value) {
  valid = markInvalid(plan, 'plan-error', 'Bitte wählen Sie eine Subscription aus.');
  firstInvalid = firstInvalid || plan;
 }

 if (!company.value.trim()) {
  valid = markInvalid(company, 'company-error', 'Bitte geben Sie den Firmennamen ein.');
  firstInvalid = firstInvalid || company;
 }

 if (!fullname.value.trim()) {
  valid = markInvalid(fullname, 'fullname-error', 'Bitte geben Sie eine Ansprechperson ein.');
  firstInvalid = firstInvalid || fullname;
 }

 if (!email.value.trim()) {
  valid = markInvalid(email, 'checkout-email-error', 'Bitte geben Sie eine E-Mail-Adresse ein.');
  firstInvalid = firstInvalid || email;
 } else if (!email.checkValidity()) {
  valid = markInvalid(email, 'checkout-email-error', 'Bitte geben Sie eine gültige E-Mail-Adresse ein.');
  firstInvalid = firstInvalid || email;
 }

 if (!billingStreet.value.trim()) {
  valid = markInvalid(billingStreet, 'billing-street-error', 'Bitte geben Sie Straße und Hausnummer ein.');
  firstInvalid = firstInvalid || billingStreet;
 }

 if (!billingPostal.value.trim()) {
  valid = markInvalid(billingPostal, 'billing-postal-error', 'Bitte geben Sie die Postleitzahl ein.');
  firstInvalid = firstInvalid || billingPostal;
 }

 if (!billingCity.value.trim()) {
  valid = markInvalid(billingCity, 'billing-city-error', 'Bitte geben Sie den Ort ein.');
  firstInvalid = firstInvalid || billingCity;
 }

 if (!billingCountry.value) {
  valid = markInvalid(billingCountry, 'billing-country-error', 'Bitte wählen Sie ein Land aus.');
  firstInvalid = firstInvalid || billingCountry;
 }

 if (!payment) {
  const paymentError = document.getElementById('payment-error');
  if (paymentError) {
   paymentError.textContent = 'Bitte wählen Sie eine Zahlungsart aus.';
  }
  const firstPayment = form.querySelector('input[name="payment"]');
  firstInvalid = firstInvalid || firstPayment;
  valid = false;
 }

 if (payment && payment.value === 'card') {
  if (!cardholder.value.trim()) {
   valid = markInvalid(cardholder, 'cardholder-error', 'Bitte geben Sie den Namen des Karteninhabers ein.');
   firstInvalid = firstInvalid || cardholder;
  }

  if (!cardNumber.value.trim()) {
   valid = markInvalid(cardNumber, 'card-number-error', 'Bitte geben Sie die Kartennummer ein.');
   firstInvalid = firstInvalid || cardNumber;
  }

  if (!cardExpiry.value.trim()) {
   valid = markInvalid(cardExpiry, 'card-expiry-error', 'Bitte geben Sie das Ablaufdatum ein.');
   firstInvalid = firstInvalid || cardExpiry;
  }

  if (!cardCvc.value.trim()) {
   valid = markInvalid(cardCvc, 'card-cvc-error', 'Bitte geben Sie den Sicherheitscode ein.');
   firstInvalid = firstInvalid || cardCvc;
  }
 }

 if (!terms.checked) {
  valid = markInvalid(terms, 'terms-error', 'Bitte bestätigen Sie die Lizenzbedingungen und Datenschutzhinweise.');
  firstInvalid = firstInvalid || terms;
 }

 if (!valid) {
  if (status) {
   status.textContent = 'Das Formular enthält Fehler. Bitte prüfen Sie die markierten Felder.';
  }
  if (firstInvalid) {
   firstInvalid.focus();
  }
  return;
 }

 if (status) {
  status.textContent = `Danke! Ihre Bestellung für die Subscription ${plan.value} wurde erfolgreich übermittelt.`;
 }
 form.reset();
}

function preselectCheckoutPlan() {
 const planSelect = document.getElementById('plan');
 if (!planSelect) {
  return;
 }
 const params = new URLSearchParams(window.location.search);
 const selectedPlan = params.get('plan');
 if (selectedPlan) {
  const matchingOption = Array.from(planSelect.options).find((option) => option.value === selectedPlan);
  if (matchingOption) {
   planSelect.value = selectedPlan;
  }
 }
}

document.addEventListener('DOMContentLoaded', preselectCheckoutPlan);
