import axios from 'axios';

const key = import.meta.env.VITE_APP_PIXABAY_API_KEY;

export const hasPixabayKey = Boolean(key);

export default axios.create({
  baseURL: 'https://pixabay.com/api/',
  params: { key },
});
