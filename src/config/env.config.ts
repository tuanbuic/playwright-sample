import * as dotenv from 'dotenv';
import * as path from 'path';

const env = process.env.ENV || process.env.npm_config_env || 'dev';
const envFile = path.resolve(process.cwd(), `.env.${env}`);
dotenv.config({ path: envFile });

export const Config = {
  env,
  baseUrl: process.env.BASE_URL || 'https://example.com',
  username: process.env.USERNAME || 'user',
  password: process.env.PASSWORD || 'pass'
};
