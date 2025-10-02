import { GetPokemonDocument, type GetPokemonQuery, type GetPokemonQueryVariables } from "@/__generated__/graphql";
import { gql } from "@/lib/gql-client";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface RootState {
  loading: boolean,
  error?: string,
  pokemon: Pokemon[]
}

export interface Pokemon {
  name: string
  height: string
  weight: string
  id: number
  flavorText: string[] | undefined
  animatedSprite: string | undefined
  image: {
    frontDefault ?: string | undefined
  }
}

const initialState: RootState = {
  loading: false,
  pokemon: []
};

export const queryParams: GetPokemonQueryVariables = {
  limit: 1000,
  offset: 0,
  language: "en"
}

const pokemon = createSlice(
  {
    name: 'pokemon',
    initialState,
    reducers: {
      fetchPokemonStart: (state: RootState, action: PayloadAction<GetPokemonQueryVariables>) => {
        (async () => {
          await gql(GetPokemonDocument, queryParams)
        }) 
        state = {
          loading: true,
          pokemon: []
        }
      },
      fetchPokemonSuccess: (state: RootState, action: PayloadAction)
    }
  }
)