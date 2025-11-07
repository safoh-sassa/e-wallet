export default {
  schema: './src/database/schema.ts',
  out: './src/database/migrations',
  dialect: 'sqlite',
  driver: 'expo',
  dbCredentials: {
    url: 'wallet_cards.db',
  },
};