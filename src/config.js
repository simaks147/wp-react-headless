const config = {
  apiUrl: import.meta.env.VITE_API_URL,
  apiUsername: import.meta.env.VITE_API_USERNAME,
  apiPassword: import.meta.env.VITE_API_PASSWORD,
  authKey: btoa(`${import.meta.env.VITE_API_USERNAME}:${import.meta.env.VITE_API_PASSWORD}`),
};

export default config;