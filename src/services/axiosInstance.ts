import axios, { AxiosError, AxiosRequestConfig, AxiosResponse } from 'axios';
import { toQueryParam } from '@/utils/queryParamSolve';
import Config from '../../config';
import Cookies from 'js-cookie';

function getCookie(key: string) {
  const match = document.cookie.match(new RegExp('(^| )' + key + '=([^;]+)'));
  return match ? decodeURIComponent(match[2]) : '';
}

const axiosInstance = axios.create({
  baseURL: Config.NETWORK_CONFIG.API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  paramsSerializer: (params) => toQueryParam(params),
});

axiosInstance.interceptors.request.use((config) => {
  const token = localStorage.getItem('accessToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  config.headers['ngrok-skip-browser-warning'] = 'true';
  return config;
});

axiosInstance.interceptors.response.use(
  (response: AxiosResponse) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as AxiosRequestConfig & {
      retry: boolean;
    };

    if (error.response?.status === 401 && !originalRequest.retry) {
      originalRequest.retry = true;
      try {
        const refreshToken = getCookie('refreshToken');
        const res = await axios.post(
          `${Config.NETWORK_CONFIG.API_URL}/auth/refresh-token`,
          {
            refreshToken,
          },
        );
        const newAccessToken = res.data.data.accessToken as string;
        localStorage.setItem('accessToken', newAccessToken);

        if (originalRequest.headers) {
          originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
        }

        return axiosInstance(originalRequest);
      } catch (err) {
        localStorage.removeItem('accessToken');
        localStorage.removeItem('authStore');
        Cookies.remove('refreshToken');
        return Promise.reject(err);
      }
    }
    return Promise.reject(error);
  },
);

export default axiosInstance;
