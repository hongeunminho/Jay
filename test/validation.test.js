const test = require('node:test');
const assert = require('node:assert/strict');
const { isValidEmail, getEmailError, getPasswordError } = require('../validation.js');

const validEmails = [
  'name@example.com',
  'first.last@example.com',
  'user+tag@example.co.kr',
  'user_123@my-site.io',
  `${'a'.repeat(64)}@example.com`,
];

const invalidEmails = [
  '',
  'name',
  'name@',
  '@example.com',
  'name@example',
  'name@@example.com',
  'na me@example.com',
  '.name@example.com',
  'name.@example.com',
  'first..last@example.com',
  'name@example..com',
  'name@.com',
  'name@-example.com',
  'name@example-.com',
  'name@example.c',
  '홍길동@example.com',
  `${'a'.repeat(65)}@example.com`,
];

for (const email of validEmails) {
  test(`올바른 이메일: ${email}`, () => assert.equal(isValidEmail(email), true));
}

for (const email of invalidEmails) {
  test(`잘못된 이메일: "${email}"`, () => assert.equal(isValidEmail(email), false));
}

test('이메일 안내 문구', () => {
  assert.match(getEmailError('   '), /입력해 주세요/);
  assert.match(getEmailError('name@'), /형식이 올바르지 않습니다/);
  assert.equal(getEmailError('  name@example.com  '), '');
});

test('비밀번호는 8자 이상', () => {
  assert.match(getPasswordError(''), /입력해 주세요/);
  assert.match(getPasswordError('1234567'), /8자 이상/);
  assert.equal(getPasswordError('12345678'), '');
});
