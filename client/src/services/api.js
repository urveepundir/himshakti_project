import axios from "axios";

const API = axios.create({
  baseURL: "https://himshakti-project-1.onrender.com/api"
});

export default API;