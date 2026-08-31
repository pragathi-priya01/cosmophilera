import axios from "axios";

const instance = axios.create({
  baseURL: "http://localhost:5000/api",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

// Temporary debug interceptors to log requests and responses
instance.interceptors.request.use(
  (config) => {
    try {
      const safeConfig = {
        method: config.method,
        url: config.baseURL ? `${config.baseURL}${config.url}` : config.url,
        params: config.params,
        data: config.data,
      };
      // Do not log Authorization header value
      if (config.headers) {
        const { Authorization, ...rest } = config.headers;
        // eslint-disable-next-line no-console
        console.debug("API Request:", safeConfig, { headers: rest });
      } else {
        // eslint-disable-next-line no-console
        console.debug("API Request:", safeConfig);
      }
    } catch (e) {
      // ignore logging errors
    }
    return config;
  },
  (error) => {
    // eslint-disable-next-line no-console
    console.error("API Request Error:", error);
    return Promise.reject(error);
  },
);

instance.interceptors.response.use(
  (response) => {
    try {
      // eslint-disable-next-line no-console
      console.debug("API Response:", {
        url: response.config?.url,
        status: response.status,
        data: response.data,
      });
    } catch (e) {
      // ignore
    }
    return response;
  },
  (error) => {
    // eslint-disable-next-line no-console
    console.error("API Response Error:", error?.response || error);
    return Promise.reject(error);
  },
);

export default instance;
