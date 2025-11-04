import { NextResponse } from 'next/server';
import { users } from '@/lib/mock-data';
import { encrypt } from '@/lib/auth';
import type { User, UserJwtPayload } from '@/lib/types';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email, password } = body;

    if (!email || !password) {
      return NextResponse.json({ message: 'Email and password are required' }, { status: 400 });
    }

    const user = users.find(u => u.email === email);

    if (!user || user.password !== password) {
      return NextResponse.json({ message: 'Invalid credentials' }, { status: 401 });
    }

    // Don't include password in the JWT or response
    const { password: _, ...userWithoutPassword } = user;

    const payload: UserJwtPayload = {
        id: user.id,
        email: user.email,
        isAdmin: user.isAdmin,
    };

    const token = await encrypt(payload);

    return NextResponse.json({ message: 'Login successful', token, user: userWithoutPassword });
  } catch (error) {
    return NextResponse.json({ message: 'An unexpected error occurred' }, { status: 500 });
  }
}
