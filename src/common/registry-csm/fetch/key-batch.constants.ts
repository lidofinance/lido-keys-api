/**
 * keys 96 = 48byte
 * signatures 192 = 96byte
 * https://github.com/lidofinance/lido-dao/blob/539a0faf33807d04444047d0905dce2b45260dfa/contracts/0.4.24/lib/SigningKeys.sol#L213-L238
 */
export const KEYS_LENGTH = 96;
export const SIGNATURE_LENGTH = 192;
// Same as the curated registry default, since KEYS_FETCH_BATCH_SIZE sets both. CSM needs ~11.6K gas
// per key, so it fits ~1400 keys under the 2^24 eth_call cap that Nethermind and Besu apply since Glamsterdam.
export const KEYS_BATCH_SIZE = 500;
