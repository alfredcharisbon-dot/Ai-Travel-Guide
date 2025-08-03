
// This file is intentionally left blank as authentication has been removed.
// It is kept to prevent breaking existing imports, but it provides no functionality.

"use client";

import React, { type ReactNode } from 'react';

// Mock AuthProvider that does nothing.
export const AuthProvider = ({ children }: { children: ReactNode }) => {
  return <>{children}</>;
};

// Mock useAuth hook that returns null values.
export const useAuth = () => {
  return {
    user: null,
    loading: false,
    login: async () => {},
    signup: async () => {},
    logout: async () => {},
  };
};
