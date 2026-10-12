import { DatabaseSync } from 'node:sqlite';
export interface Customer { id: number; email: string; name: string; }
export const db: DatabaseSync;
export function register(email: string, password: string, name?: string): Promise<Customer>;
export function login(email: string, password: string): Promise<Customer | null>;
export function createSession(userId: number, duration?: number): string;
export function getSession(token?: string): Customer | null;
export function revokeSession(token?: string): void;
export function allowAttempt(key: string): boolean;
