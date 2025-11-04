"use client";

import { AuthProvider } from '@/context/auth-context';
import { CartProvider } from '@/context/cart-context';
import React from 'react';

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <CartProvider>
        {children}
      </CartProvider>
    </AuthProvider>
  );
}
