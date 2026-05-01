import type { Core } from '@strapi/strapi';

const config = ({ env }: Core.Config.Shared.ConfigParams): Core.Config.Admin => ({
  auth: {
    secret: env('ADMIN_JWT_SECRET', 'adminJwtSecretFallback12345'),
  },
  apiToken: {
    salt: env('API_TOKEN_SALT', 'apiTokenSaltFallback12345'),
  },
  transfer: {
    token: {
      salt: env('TRANSFER_TOKEN_SALT', 'transferTokenSaltFallback12345'),
    },
  },
  secrets: {
    encryptionKey: env('ENCRYPTION_KEY', 'encryptionKeyFallback12345'),
  },
  flags: {
    nps: env.bool('FLAG_NPS', true),
    promoteEE: env.bool('FLAG_PROMOTE_EE', true),
  },
});

export default config;
