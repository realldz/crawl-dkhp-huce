import axios from "axios";

const axiosClient = axios.create({
    baseURL: 'https://sinhvien.huce.edu.vn',
    headers: {
        'Content-Type': 'application/x-www-form-urlencoded;',
    }
});

axiosClient.interceptors.request.use((config) => {
    if (!process.env.COOKIE) {
        throw new Error('COOKIE is not defined');
    }
    config.headers['Cookie'] = process.env.COOKIE;
    return config;
});

axiosClient.interceptors.response.use(
    (response) => {
        return response.data;
    },
    (error) => {
        return Promise.reject(error);
    }
);


export default axiosClient;
