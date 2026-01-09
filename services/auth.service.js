export class AuthService {
  constructor(request) {
    this.request = request;
  }

  async login(email, password) {
    return await this.request.post('/login', {
      data: {
        email,
        password
      }
    });
  }
}
