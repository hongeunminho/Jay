const form = document.getElementById('signup-form');
const result = document.getElementById('result');
const passwordInput = document.getElementById('password');

const confirmField = {
  input: document.getElementById('password-confirm'),
  getError: (value) => getPasswordConfirmError(passwordInput.value, value),
};

const fields = [
  { input: document.getElementById('email'), getError: getEmailError },
  { input: passwordInput, getError: getPasswordError },
  confirmField,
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

// 확인 칸을 채운 뒤 비밀번호를 바꾸면 일치 여부도 다시 검사합니다.
passwordInput.addEventListener('input', () => {
  if (confirmField.input.value) validateField(confirmField);
});

for (const button of document.querySelectorAll('.toggle')) {
  button.addEventListener('click', () => {
    const input = document.getElementById(button.dataset.target);
    const show = input.type === 'password';
    input.type = show ? 'text' : 'password';
    button.textContent = show ? '숨기기' : '보기';
    button.setAttribute('aria-label', `${button.dataset.label} ${button.textContent}`);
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
