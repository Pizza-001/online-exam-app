import axios from 'axios';
import { Toast } from 'react-vant';

// 创建 axios 实例
const service = axios.create({
  baseURL: 'http://localhost:3000', // 后端 API 地址
  timeout: 10000, // 请求超时时间
});

// 响应拦截器
service.interceptors.response.use(
  (response) => {
    const res = response.data;
    // 后端约定的成功 code 是 200
    if (res.code !== 200) {
      Toast.info(res.msg || '请求出错');
      return Promise.reject(new Error(res.msg || 'Error'));
    }
    return res.data;
  },
  (error) => {
    console.error('API Error:', error);
    Toast.info(error.message || '网络错误');
    return Promise.reject(error);
  }
);

export default service;
