import 'dotenv/config';

export const config = {
  port: process.env.PORT || 8080,
  dbUrl: process.env.DATABASE_URL,
  jwtSecret: process.env.JWT_SECRET || 'change-me',
  bcryptRounds: parseInt(process.env.BCRYPT_SALT_ROUNDS || '10', 10),
};
