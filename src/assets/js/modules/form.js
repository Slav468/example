const nameInputs = Array.from(document.querySelectorAll('input[name="name"]'));
function handleInputText(e) {
  if (e.target.value.length > 1) {
    e.target.classList.add('valid');
    e.target.classList.remove('invalid');
    e.target?.nextElementSibling.classList.remove('error-msg');
  } else if (e.target.value.length < 1) {
    e.target.classList.remove('valid');
    e.target.classList.remove('invalid');
    e.target?.nextElementSibling.classList.remove('error-msg');
  } else {
    e.target.classList.remove('valid');
    e.target.classList.add('invalid');
    e.target?.nextElementSibling.classList.add('error-msg');
  }
}
nameInputs.forEach((inputName) => {
  inputName.addEventListener(
    'input',
    debounce(handleInputText, 400)
  );
});



const phoneInputs = document.querySelectorAll('input[type="tel"]');
const phoneRegex = /(\+7) \(\d{3}\) \d{3}-\d{2}-\d{2}/;
const phoneRegex2 = /(8) \(\d{3}\) \d{3}-\d{2}-\d{2}/;

function isPhoneValide(phone) {
  return phone.match(phoneRegex) ||
    phone.match(phoneRegex2) ||
    phone.replace(/[^0-9]/g, '').length > 10;
}

function handleInputPhone(e) {
  onPhoneInput(e);
  if (isPhoneValide(e.target.value)) {
    e.target.classList.add('valid');
    e.target.classList.remove('invalid');
    e.target?.nextElementSibling.classList.remove('error-msg');
  } else {
    if (e.target.value.length < 1) {
      e.target.classList.remove('valid');
      e.target.classList.remove('invalid');
      e.target?.nextElementSibling.classList.remove('error-msg');
      return;
    }
    e.target.classList.remove('valid');
    e.target.classList.add('invalid');
    e.target?.nextElementSibling.classList.add('error-msg');
  }
}
phoneInputs.forEach((inputPhone) => {
  inputPhone.addEventListener(
    'keydown',
    onPhoneKeyDown
  );
  inputPhone.addEventListener(
    'input',
    handleInputPhone
  );
  inputPhone.addEventListener('paste', onPhonePaste);
});



const form = document.querySelectorAll('.form__form');
const thanksDialog = document.querySelector('#thanks');
function handleSubmitContactForm(e, index) {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(e.target));
  let validation = true;
  Object.keys(data).forEach((key, idx) => {
    if (key === "name" && data[key]?.length < 1 ||
      key === "phone" && !isPhoneValide(data[key])
    ) {
      e.target[idx]?.classList.add('invalid');
      validation = false;
    }
  });
  if (validation) {
    console.log(data);
    dialogs?.forEach((dialog) => {
      dialog.close();
    });
    thanksDialog?.showModal();
  }
}
form?.forEach((item, index) => {
  item.addEventListener('submit', (e) => handleSubmitContactForm(e, index));
});
