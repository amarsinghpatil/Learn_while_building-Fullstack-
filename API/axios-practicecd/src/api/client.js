// src/api/client.js
import axios from "axios";

const api = axios.create({
  // We'll use a public test API since you might not have a local server yet
  baseURL: "https://jsonplaceholder.typicode.com", 
  timeout: 10000,
  headers: { "Content-Type": "application/json" },
});

export default api;