import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

import { API_BASE_URL } from '@/shared/config/api';

import { GamesResponse } from '../model/types';

export const gamesApi = createApi({
  reducerPath: 'gamesApi',

  baseQuery: fetchBaseQuery({
    baseUrl: API_BASE_URL,
  }),

  endpoints: (builder) => ({
    getGames: builder.query<GamesResponse, void>({
      query: () => 'game/list?partner_name=belparyaj',
    }),
  }),
});

export const { useGetGamesQuery } = gamesApi;
