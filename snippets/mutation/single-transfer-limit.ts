// The fixed version of the code from pull request 9: `<=`, because exactly €2,000.00 is allowed.
export const MAX_SINGLE_TRANSFER_CENTS = 200_000;

export type SingleTransferCheck =
  | { allowed: true }
  | { allowed: false; reason: 'SINGLE_TRANSFER_LIMIT'; message: string };

export function checkSingleTransfer(amountCents: number): SingleTransferCheck {
  if (amountCents <= MAX_SINGLE_TRANSFER_CENTS) {
    return { allowed: true };
  }
  return { allowed: false, reason: 'SINGLE_TRANSFER_LIMIT', message: 'A single transfer can be at most €2,000.00.' };
}
