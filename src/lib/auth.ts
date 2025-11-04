import { SignJWT, jwtVerify } from 'jose';
import type { UserJwtPayload } from './types';

const secretKey = process.env.JWT_SECRET_KEY || 'a-secure-secret-key-for-development';
const key = new TextEncoder().encode(secretKey);

export async function encrypt(payload: UserJwtPayload) {
  return await new SignJWT(payload)
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('1h')
    .sign(key);
}

export async function decrypt(input: string): Promise<UserJwtPayload | null> {
  try {
    const { payload } = await jwtVerify(input, key, {
      algorithms: ['HS256'],
    });
    return payload as UserJwtPayload;
  } catch (error) {
    console.error('JWT verification failed:', error);
    return null;
  }
}
