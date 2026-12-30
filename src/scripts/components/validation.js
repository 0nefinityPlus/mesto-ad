export const enableValidation = (settings) => {
  const forms = document.querySelectorAll(settings.formSelector);
  forms.forEach((form) => {
    setEventListeners(form, settings);
  });
};

export const clearValidation = (form, settings) => {
  const inputs = form.querySelectorAll(settings.inputSelector);
  inputs.forEach((input) => {
    hideInputError(form, input, settings);
  });
  const submitButton = form.querySelector(settings.submitButtonSelector);
  if (submitButton) {
    disableSubmitButton(submitButton, settings);
  }
};

const showInputError = (form, input, settings) => {
  const errorElement = form.querySelector(`.${input.id}-error`);
  input.classList.add(settings.inputErrorClass);
  if (errorElement) {
    errorElement.textContent = input.validationMessage;
    errorElement.classList.add(settings.errorClass);
  }
};

const hideInputError = (form, input, settings) => {
  const errorElement = form.querySelector(`.${input.id}-error`);
  input.classList.remove(settings.inputErrorClass);
  if (errorElement) {
    errorElement.textContent = '';
    errorElement.classList.remove(settings.errorClass);
  }
};

const checkInputValidity = (form, input, settings) => {
  if (input.dataset.errorMessage) {
    const regex = /^[a-zA-Zа-яА-ЯёЁ\s-]+$/;
    if (input.value && !regex.test(input.value)) {
      input.setCustomValidity(input.dataset.errorMessage);
    } else {
      input.setCustomValidity('');
    }
  }
  if (!input.validity.valid) {
    showInputError(form, input, settings);
  } else {
    hideInputError(form, input, settings);
  }
};

const hasInvalidInput = (inputList) => {
  return inputList.some((input) => !input.validity.valid);
};

const disableSubmitButton = (submitButton, settings) => {
  submitButton.classList.add(settings.inactiveButtonClass);
  submitButton.disabled = true;
};

const enableSubmitButton = (submitButton, settings) => {
  submitButton.classList.remove(settings.inactiveButtonClass);
  submitButton.disabled = false;
};

const toggleButtonState = (inputList, submitButton, settings) => {
  if (hasInvalidInput(inputList)) {
    disableSubmitButton(submitButton, settings);
  } else {
    enableSubmitButton(submitButton, settings);
  }
};

const setEventListeners = (form, settings) => {
  const inputList = Array.from(form.querySelectorAll(settings.inputSelector));
  const submitButton = form.querySelector(settings.submitButtonSelector);
  toggleButtonState(inputList, submitButton, settings);
  inputList.forEach((input) => {
    input.addEventListener('input', () => {
      checkInputValidity(form, input, settings);
      toggleButtonState(inputList, submitButton, settings);
    });
  });
};