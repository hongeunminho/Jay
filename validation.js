// 브라우저(<script>)와 Node 테스트(require)에서 함께 쓰는 입력 검사 함수입니다.

// 형식만 확인합니다. 실제로 존재하는 주소인지는 인증 메일로만 알 수 있습니다.
const EMAIL_LOCAL = /^[A-Za-z0-9!#$%&'*+/=?^_`{|}~-]+(\.[A-Za-z0-9!#$%&'*+/=?^_`{|}~-]+)*$/;
const DOMAIN_LABEL = /^[A-Za-z0-9]([A-Za-z0-9-]{0,61}[A-Za-z0-9])?$/;
const MIN_PASSWORD_LENGTH = 8;

function isValidEmail(email) {
  const parts = email.split('@');
  if (email.length > 254 || parts.length !== 2) return false;

  const [local, domain] = parts;
  if (local.length > 64 || !EMAIL_LOCAL.test(local)) return false;

  const labels = domain.split('.');
  return labels.length >= 2
    && labels.every((label) => DOMAIN_LABEL.test(label))
    && labels[labels.length - 1].length >= 2;
}

// 문제가 있으면 안내 문구를, 없으면 빈 문자열을 돌려줍니다.
function getEmailError(value) {
  const email = value.trim();
  if (!email) return '이메일을 입력해 주세요.';
  if (!isValidEmail(email)) return '이메일 형식이 올바르지 않습니다. 예: name@example.com';
  return '';
}

function getPasswordError(password) {
  if (!password) return '비밀번호를 입력해 주세요.';
  if (password.length < MIN_PASSWORD_LENGTH) {
    return `비밀번호는 ${MIN_PASSWORD_LENGTH}자 이상이어야 합니다.`;
  }
  return '';
}

function getPasswordConfirmError(password, confirmation) {
  if (!confirmation) return '비밀번호를 한 번 더 입력해 주세요.';
  if (password !== confirmation) return '비밀번호가 일치하지 않습니다.';
  return '';
}

if (typeof module !== 'undefined') {
  module.exports = { isValidEmail, getEmailError, getPasswordError, getPasswordConfirmError };
}
