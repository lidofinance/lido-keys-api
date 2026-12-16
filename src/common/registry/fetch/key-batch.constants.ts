/**
 * keys 96 = 48byte
 * signatures 192 = 96byte
 * https://github.com/lidofinance/lido-dao/blob/539a0faf33807d04444047d0905dce2b45260dfa/contracts/0.4.24/lib/SigningKeys.sol#L213-L238
 */
export const KEYS_LENGTH = 96;
export const SIGNATURE_LENGTH = 192;
// One batch is one eth_call. Since Glamsterdam, Nethermind and Besu cap eth_call at the EIP-7825
// limit of 2^24 gas. getSigningKeys needs ~11.2M gas for 500 keys.
export const KEYS_BATCH_SIZE = 500;
