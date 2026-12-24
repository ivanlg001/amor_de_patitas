import { ApplicationError } from '../domain/errors.js';

export async function safely<T>(operation: () => Promise<T>): Promise<T> {
  try {
    return await operation();
  } catch (error: unknown) {
    if (error instanceof ApplicationError) {
      throw new Error(error.publicMessage);
    }

    console.error(JSON.stringify({ event: 'backend_operation_failed', code: 'INTERNAL' }));
    throw new Error('The operation could not be completed.');
  }
}
