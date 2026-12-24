import { defineStorage } from '@aws-amplify/backend';
export const storage = defineStorage({ name: 'smartMatchingFiles', access: (allow) => ({ 'profiles/{entity_id}/*': [allow.entity('identity').to(['read', 'write', 'delete'])] }) });
