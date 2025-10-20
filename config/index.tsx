const NETWORK_CONFIG = {
  API_URL: process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3001/api/v1',
  BASE_URL: process.env.NEXT_PUBLIC_BASE_URL ?? 'http://localhost:3000',
};

const GOOGLE_CONFIG = {
  GOOGLE_CLIENT_ID: process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID ?? '',
  GOOGLE_REDIRECT_URL: process.env.NEXT_PUBLIC_GOOGLE_REDIRECT_URL ?? '',
};

const PAGINATION_CONFIG = {
  PAGE_SIZE: 20,
};

export default {
  NETWORK_CONFIG,
  GOOGLE_CONFIG,
  PAGINATION_CONFIG,
};
