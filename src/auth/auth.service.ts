import { Injectable, UnauthorizedException } from '@nestjs/common';

@Injectable()
export class AuthService {
  private users: any[] = [
    { id: '1', nom: 'Test', email: 'test@test.com', password: '1234' },
  ];

  register(body: any) {
    const user = {
      id: String(this.users.length + 1),
      nom: body.nom,
      email: body.email,
      password: body.password,
    };
    this.users.push(user);
    return { message: 'Inscription OK', user: { id: user.id, nom: user.nom, email: user.email } };
  }

  login(body: any) {
    const user = this.users.find(
      (u) => u.email === body.email && u.password === body.password,
    );
    if (!user) {
      throw new UnauthorizedException('Email ou mot de passe incorrect');
    }
    return {
      message: 'Connexion OK',
      token: 'fake-token-' + user.id,
      user: { id: user.id, nom: user.nom, email: user.email },
    };
  }
}