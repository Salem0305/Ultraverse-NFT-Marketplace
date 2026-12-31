import axios from "axios";

const API_BASE =
  "https://us-central1-nft-cloud-functions.cloudfunctions.net";

export const fetchHotCollections = () =>
  axios.get(`${API_BASE}/hotCollections`);

export const fetchNewItems = () => axios.get(`${API_BASE}/newItems`);

export const fetchTopSellers = () => axios.get(`${API_BASE}/topSellers`);

export const fetchExplore = (filter) =>
  axios.get(`${API_BASE}/explore`, {
    params: filter ? { filter } : undefined,
  });

export const fetchItemDetails = (nftId) =>
  axios.get(`${API_BASE}/itemDetails`, {
    params: { nftId },
  });

export const fetchAuthor = (authorId) =>
  axios.get(`${API_BASE}/authors`, {
    params: { author: authorId },
  });
