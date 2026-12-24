import { Amplify } from 'aws-amplify';
import { generateClient } from 'aws-amplify/data';
import { getAmplifyDataClientConfig } from '@aws-amplify/backend/function/runtime';
import type { Schema } from '../../../data/resource.js';

export type DataClientEnv = Parameters<typeof getAmplifyDataClientConfig>[0];
export type AmplifyDataClient = ReturnType<typeof generateClient<Pick<Schema, 'Profile' | 'MatchResult'>>>;

export async function createAmplifyDataClient(env: DataClientEnv) {
  const { resourceConfig, libraryOptions } = await getAmplifyDataClientConfig(env);
  Amplify.configure(resourceConfig, libraryOptions);
  return generateClient<Pick<Schema, 'Profile' | 'MatchResult'>>();
}
