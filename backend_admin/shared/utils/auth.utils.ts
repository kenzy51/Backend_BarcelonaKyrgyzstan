import * as bcrypt from 'bcrypt';
import * as uuid from 'uuid';

export function generateHash(string: string): Promise<string> {
  return bcrypt.hash(string, 10);
}

export function compareHash(string: string, hash: string): Promise<boolean> {
  return bcrypt.compare(string, hash);
}

export function generateUUID(): string {
  return uuid.v4();
}
