import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const apiKey = 'ffa82d5e56d53de3aa5dac169ef17f8c';
const baseUrl = 'https://gnews.io/api/v4';

export const cryptoNewsApi = createApi({
  reducerPath: 'cryptoNewsApi',
  baseQuery: fetchBaseQuery({ baseUrl }),
  endpoints: (builder) => ({
    getCryptoNews: builder.query({
      query: ({ newsCategory, count }) =>
        `/search?q=${encodeURIComponent(newsCategory)}&lang=en&max=${count}&apikey=${apiKey}`,
    })
  })
});

export const { useGetCryptoNewsQuery } = cryptoNewsApi;
