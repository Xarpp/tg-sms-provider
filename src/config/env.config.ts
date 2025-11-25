export default () => ({
  port: parseInt(process.env.PORT) || 3000,
  nodeEnv: process.env.NODE_ENV || 'development',

  // Allowed API key
  allowedApiKeys: process.env.ALLOWED_API_KEYS?.split(',').map(k => k.trim()) || [],

  // CORS allowed origins
  allowedOrigins: process.env.ALLOWED_ORIGINS?.split(',').map(o => o.trim()) || [],

  // Rate limiting
  throttle: {
    ttl: parseInt(process.env.THROTTLE_TTL) || 60000,
    limit: parseInt(process.env.THROTTLE_LIMIT) || 10,
  },

  // Http timeout for requests
  http: {
    timeout: parseInt(process.env.HTTP_TIMEOUT) || 10000,
  },

  // Telegram Gateway
  telegram: {
    apiToken: process.env.TELEGRAM_GATEWAY_TOKEN,
    apiUrl: process.env.TELEGRAM_GATEWAY_URL || 'https://gatewayapi.telegram.org',
    ttl: process.env.TELEGRAM_GATEWAY_TTL || 300,
  },

  // RedSMS
  redSms: {
    login: process.env.REDSMS_LOGIN,
    apiKey: process.env.REDSMS_API_KEY,
    apiUrl: process.env.REDSMS_URL || 'https://cp.redsms.ru',
    from: process.env.REDSMS_FROM || 'SMS',
  },

  // SMS Template
  smsTemplate: process.env.SMS_TEMPLATE || 'Ваш код: {code}',
});
