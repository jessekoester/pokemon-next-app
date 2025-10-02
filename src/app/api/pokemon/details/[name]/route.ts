import { GetPokemonWithSpritesDocument, type GetPokemonWithSpritesQuery, type GetPokemonWithSpritesQueryVariables } from "@/__generated__/graphql";
import { gql } from "@/lib/gql-client";
import { NextRequest, NextResponse } from "next/server";

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ name: string }> }
) {
  // Main key with file structure based routing is the params comes from the [name] param that is wired up by the router
  // Must be at the specific route structure as: src/app/api/pokemon/details/[name]/route.ts
  const { name } = await context.params; 
  
  try {
      // Await the results and set them to state or throw an error
      // The PokeAPI doesn't play well with casing so we set the name to lowercase to ensure that it doesn't fail based on that.
    const pokemonResults = await gql<GetPokemonWithSpritesQuery, GetPokemonWithSpritesQueryVariables>(GetPokemonWithSpritesDocument, { name: name })
      //await fetchPokemonFromGraphQL(query, { name: name.toLowerCase() });

      // Setup the Response to return the name and the flavorText
    return NextResponse.json<GetPokemonWithSpritesQuery>(
        pokemonResults,
        {
          status: 200
        }
      )
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      } catch(e: any ) {
        // Catch any errors and throw
        e.errors.map((error: { message: unknown; }) => {
          throw new Error(`Could Not Retrieve Pokemon. Error: ${error.message}`)
        }
      )
    }
  }