const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { test, expect } = require('@playwright/test');

const pageUrl = pathToFileURL(path.join(__dirname, '..', 'index.html')).href;

const email = (page) => page.locator('#email');
const password = (page) => page.locator('#password');
const confirmation = (page) => page.locator('#password-confirm');
const result = (page) => page.locator('#result');
const submit = (page) => page.getByRole('button', { name: '가입하기' }).click();
const toggle = (page, name) => page.getByRole('button', { name, exact: true });

async function fillValid(page) {
  await email(page).fill('name@example.com');
  await password(page).fill('12345678');
  await confirmation(page).fill('12345678');
}

test.beforeEach(async ({ page }) => {
  await page.goto(pageUrl);
});

test('연습용 페이지라는 표시가 보인다', async ({ page }) => {
  await expect(page).toHaveTitle(/연습용/);
  await expect(page.getByRole('heading', { level: 1 })).toContainText('연습용');
  await expect(page.getByText('실제 가입 페이지가 아닙니다')).toBeVisible();
});

test('올바르게 입력하면 완료 문구가 나온다', async ({ page }) => {
  await fillValid(page);
  await submit(page);
  await expect(result(page)).toContainText('입력 확인 완료');
});

test('빈 칸으로 제출하면 모든 칸에 안내가 나오고 첫 칸으로 이동한다', async ({ page }) => {
  await submit(page);
  await expect(page.locator('#email-error')).toContainText('입력해 주세요');
  await expect(page.locator('#password-error')).toContainText('입력해 주세요');
  await expect(page.locator('#password-confirm-error')).toContainText('한 번 더 입력');
  await expect(email(page)).toBeFocused();
  await expect(result(page)).toBeEmpty();
});

test('이메일 칸을 벗어나면 검사하고, 고치면 안내가 사라진다', async ({ page }) => {
  await email(page).fill('name@example');
  await expect(page.locator('#email-error')).toBeEmpty();
  await email(page).blur();
  await expect(page.locator('#email-error')).toContainText('형식이 올바르지 않습니다');
  await email(page).fill('name@example.com');
  await expect(page.locator('#email-error')).toBeEmpty();
});

test('비밀번호가 서로 다르면 제출되지 않는다', async ({ page }) => {
  await fillValid(page);
  await confirmation(page).fill('12345679');
  await submit(page);
  await expect(page.locator('#password-confirm-error')).toContainText('일치하지 않습니다');
  await expect(result(page)).toBeEmpty();
});

test('확인 칸을 채운 뒤 비밀번호를 바꾸면 다시 검사한다', async ({ page }) => {
  await fillValid(page);
  await password(page).fill('abcdefgh');
  await expect(page.locator('#password-confirm-error')).toContainText('일치하지 않습니다');
  await password(page).fill('12345678');
  await expect(page.locator('#password-confirm-error')).toBeEmpty();
});

test('제출 후 내용을 바꾸면 완료 문구가 사라진다', async ({ page }) => {
  await fillValid(page);
  await submit(page);
  await expect(result(page)).toContainText('입력 확인 완료');
  await email(page).fill('other@example.com');
  await expect(result(page)).toBeEmpty();
});

test('보기/숨기기 버튼은 해당 칸만 바꾸고 입력값을 유지한다', async ({ page }) => {
  await fillValid(page);

  await toggle(page, '비밀번호 보기').click();
  await expect(password(page)).toHaveAttribute('type', 'text');
  await expect(confirmation(page)).toHaveAttribute('type', 'password');
  await expect(password(page)).toHaveValue('12345678');
  await expect(result(page)).toBeEmpty();

  await toggle(page, '비밀번호 숨기기').click();
  await expect(password(page)).toHaveAttribute('type', 'password');
});

test('비밀번호 확인 칸의 보기 버튼은 키보드로도 동작한다', async ({ page }) => {
  await toggle(page, '비밀번호 확인 보기').press('Enter');
  await expect(confirmation(page)).toHaveAttribute('type', 'text');
  await expect(password(page)).toHaveAttribute('type', 'password');
  await expect(toggle(page, '비밀번호 확인 숨기기')).toBeVisible();
});
