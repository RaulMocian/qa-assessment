import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(__dirname, '../.env') }); 

export type UserType =
  | 'standard_user'
  | 'problem_user'
  | 'performance_glitch_user'
  | 'locked_out_user';

export interface Credentials {
  username: string;
  password: string;
}

const users: Record<UserType, Credentials> = {
  standard_user: {
    username: process.env.STANDARD_USER || '',
    password: process.env.STANDARD_PASSWORD || '',
  },
  problem_user: {
    username: process.env.PROBLEM_USER || '',
    password: process.env.STANDARD_PASSWORD || '',
  },
  performance_glitch_user: {
    username: process.env.PERFORMANCE_GLITCH_USER || '',
    password: process.env.STANDARD_PASSWORD || '',
  },
  locked_out_user: {
    username: process.env.LOCKED_OUT_USER || '',
    password: process.env.STANDARD_PASSWORD || '',
  },
};  

export function getUserTypeCredentials(userType: UserType) {
    const creds = users[userType];
    if (!creds.username || !creds.password) {
    throw new Error(`Missing credentials for ${userType}`);
  }
  return creds;
}