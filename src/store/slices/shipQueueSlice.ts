import type { StateCreator } from 'zustand';
import { makeId } from '../../lib/ids';
import type { ShipQueueState } from '../../types';

/**
 * Ship Queue slice — CLAUDE.md anti-click-and-leave mechanism #2.
 *
 * A `THIS CLICKED` toggle in the calibration session enqueues an exercise
 * here; the Dashboard surfaces each queued item with a `[SHIP]` button that
 * opens the Ship Composer. `markShipped` closes a queue item once the operator
 * pastes the post URL back. Do not weaken this — it is the product.
 */
export interface ShipQueueSlice {
  shipQueue: ShipQueueState;
  /** Enqueue an exercise. No-op if it is already (unshipped) in the queue. */
  enqueueShip: (exerciseId: string, chapterId: string) => void;
  /** Remove an exercise from the queue (e.g. `THIS CLICKED` toggled back off). */
  dequeueShip: (exerciseId: string) => void;
  /** Mark a queue item shipped with an optional post URL. */
  markShipped: (itemId: string, postUrl?: string) => void;
}

export const createShipQueueSlice: StateCreator<ShipQueueSlice> = (set) => ({
  shipQueue: {
    items: [],
  },

  enqueueShip: (exerciseId, chapterId) =>
    set((s) => {
      const exists = s.shipQueue.items.some(
        (it) => it.exerciseId === exerciseId && !it.shipped,
      );
      if (exists) return s;
      return {
        shipQueue: {
          items: [
            ...s.shipQueue.items,
            {
              id: makeId('ship'),
              exerciseId,
              chapterId,
              capturedAt: new Date().toISOString(),
            },
          ],
        },
      };
    }),

  dequeueShip: (exerciseId) =>
    set((s) => ({
      shipQueue: {
        items: s.shipQueue.items.filter(
          (it) => !(it.exerciseId === exerciseId && !it.shipped),
        ),
      },
    })),

  markShipped: (itemId, postUrl) =>
    set((s) => ({
      shipQueue: {
        items: s.shipQueue.items.map((it) =>
          it.id === itemId
            ? {
                ...it,
                shipped: {
                  at: new Date().toISOString(),
                  ...(postUrl?.trim() ? { postUrl: postUrl.trim() } : {}),
                },
              }
            : it,
        ),
      },
    })),
});
