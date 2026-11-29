import { languages } from './languages';

test('ships Vietnamese budget and currency labels with the app', async () => {
  const translations = await languages['/locale/vi.json']();

  expect(translations).toHaveProperty(['default', 'Budget'], 'Ngân sách');
  expect(translations).toHaveProperty(
    ['default', 'Vietnamese Dong'],
    'Đồng Việt Nam',
  );
});
