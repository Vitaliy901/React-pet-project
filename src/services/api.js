const API_KEY = "YOUR_API_KEY";
const BASE_URL = "https://api.example.com";

export const GetStoreSet = async (query) => {
    const responce = await fetch(`${BASE_URL}/store?query=${query}&api_key=${API_KEY}`);
    const data = await responce.json();
    return data.results;
}

export const SearchStore = async (query) => {
    const responce = await fetch(`${BASE_URL}/search/store?query=${encodeURIComponent(query)}&api_key=${API_KEY}`);
    const data = await responce.json();
    return data.results;
}