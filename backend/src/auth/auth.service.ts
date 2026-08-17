import { Injectable, UnauthorizedException } from '@nestjs/common';
import * as bcrypt from 'bcryptjs';

export type Role = 'citizen' | 'agent' | 'admin';

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: Role;
}

interface RegisterDto {
  name: string;
  email: string;
  password: string;
  role?: Role;
}

interface LoginDto {
  email: string;
  password: string;
}

const users: Array<AuthUser & { passwordHash: string }> = [
  {
    id: 'u-001',
    name: 'Awa Diop',
    email: 'citizen@sunu.eco',
    role: 'citizen',
    passwordHash: bcrypt.hashSync('123456', 10),
  },
  {
    id: 'u-002',
    name: 'Mamadou Niane',
    email: 'agent@sunu.eco',
    role: 'agent',
    passwordHash: bcrypt.hashSync('123456', 10),
  },
  {
    id: 'u-003',
    name: 'Seynabou Fall',
    email: 'admin@sunu.eco',
    role: 'admin',
    passwordHash: bcrypt.hashSync('123456', 10),
  },
];

@Injectable()
export class AuthService {
  async register({ name, email, password, role = 'citizen' }: RegisterDto) {
    const existing = users.find((user) => user.email === email.toLowerCase());
    if (existing) {
      throw new UnauthorizedException('Ce compte existe déjà.');
    }

    const user: AuthUser & { passwordHash: string } = {
      id: `u-${Date.now()}`,
      name,
      email: email.toLowerCase(),
      role,
      passwordHash: await bcrypt.hash(password, 10),
    };

    users.push(user);

    return {
      user: { id: user.id, name: user.name, email: user.email, role: user.role },
      token: `demo-jwt-${user.id}`,
    };
  }

  async login({ email, password }: LoginDto) {
    const user = users.find((entry) => entry.email === email.toLowerCase());
    if (!user) {
      throw new UnauthorizedException('Identifiants invalides');
    }

    const isValid = await bcrypt.compare(password, user.passwordHash);
    if (!isValid) {
      throw new UnauthorizedException('Identifiants invalides');
    }

    return {
      user: { id: user.id, name: user.name, email: user.email, role: user.role },
      token: `demo-jwt-${user.id}`,
    };
  }

  getDemoUsers() {
    return users.map(({ id, name, email, role }) => ({ id, name, email, role }));
  }
}
