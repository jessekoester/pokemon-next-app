
import type { TypedDocumentNode } from '@graphql-typed-document-node/core';
import { print } from 'graphql';

export async function gql<TData, TVars>(doc: TypedDocumentNode<TData, TVars>, variables?: TVars) {
  const res = await fetch(process.env.NEXT_PUBLIC_POKEAPI_GRAPHQL_URL!, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({query:  print(doc), variables }),
  });

  const json = await res.json();
  if (json.errors?.length) throw new Error(json.errors[0].message);
  return json.data as TData;
}