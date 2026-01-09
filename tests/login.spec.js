import { test, expect } from '@playwright/test';
import { AuthService } from '../services/auth.service';

test.describe('API - Login', () => {

  test('Deve realizar login com sucesso', async ({ request }) => {
    const authService = new AuthService(request);

    const response = await authService.login(
      'fulano@qa.com',
      'teste'
    );

    expect(response.status()).toBe(200);

    const body = await response.json();

    expect(body).toHaveProperty('authorization');
    expect(body.message).toBe('Login realizado com sucesso');
  });

});
