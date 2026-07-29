/**
 * Stand-in transport for the cart/wishlist writes that will eventually hit
 * Firestore. The stores apply every change to local state first and then call
 * this; if it rejects, they roll the snapshot back and the caller surfaces an
 * error. That means the optimistic machinery — immediate paint, in-flight
 * accounting, rollback — is real today and only the endpoint is missing.
 *
 * Set NEXT_PUBLIC_SYNC_FAILURE_RATE (0–1) to exercise the rollback paths.
 */

const FAILURE_RATE = Number(process.env.NEXT_PUBLIC_SYNC_FAILURE_RATE ?? 0);
const MIN_LATENCY_MS = 180;
const JITTER_MS = 220;

export class SyncError extends Error {
  constructor(public operation: string) {
    super(`Could not sync "${operation}". Please try again.`);
    this.name = 'SyncError';
  }
}

export function syncToServer(operation: string): Promise<void> {
  return new Promise((resolve, reject) => {
    setTimeout(
      () => {
        if (FAILURE_RATE > 0 && Math.random() < FAILURE_RATE) reject(new SyncError(operation));
        else resolve();
      },
      MIN_LATENCY_MS + Math.random() * JITTER_MS
    );
  });
}
