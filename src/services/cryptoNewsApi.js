import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const cryptoNewsHeaders = {
  'X-Api-Key': 'ffa82d5e56d53de3aa5dac169ef17f8c'
};

const baseUrl = 'https://gnews.io/api/v4';

const createRequest = (url) => ({ url, headers: cryptoNewsHeaders });

export const cryptoNewsApi = createApi({
  reducerPath: 'cryptoNewsApi',
  baseQuery: fetchBaseQuery({ baseUrl }),
  endpoints: (builder) => ({
    getCryptoNews: builder.query({
      query: ({ newsCategory, count }) =>
        createRequest(`/search?q=${encodeURIComponent(newsCategory)}&lang=en&max=${count}`),
    })
  })
});

export const { useGetCryptoNewsQuery } = cryptoNewsApi;