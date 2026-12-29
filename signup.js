const form = document.getElementById('signup-form');
const result = document.getElementById('result');

const fields = [
  { input: document.getElementById('email'), getError: getEmailError },
  { input: document.getElementById('password'), getError: getPasswordError },
];

function validateField({ input, getError }) {
  const message = getError(input.value);
  document.getElementById(`${input.id}-error`).textContent = message;
  input.setAttribute('aria-invalid', String(Boolean(message)));
  return !message;
}

for (const field of fields) {
  // 입력칸을 벗어날 때 검사하고, 오류가 표시된 뒤에는 고치는 즉시 다시 검사합니다.
  field.input.addEventListener('blur', () => {
    if (field.input.value) validateField(field);
  });
  field.input.addEventListener('input', () => {
    result.textContent = '';
    if (field.input.getAttribute('aria-invalid') === 'true') validateField(field);
  });
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  result.textContent = '';

  const invalid = fields.filter((field) => !validateField(field));
  if (invalid.length > 0) {
    invalid[0].input.focus();
    return;
  }
  result.textContent = '입력 확인 완료! (연습용이라 실제로 가입되지는 않습니다.)';
});
