/**
 * Stable ids for the quality bank.
 *
 * The duel harnesses look up a known solution by question id (see
 * duel-solutions.mjs), so a fresh seed must not invent new ids: the bank
 * needs to keep the same identity across database rebuilds.
 *
 * Keys are slugs; values are the ids those questions have always had.
 */
export const QUESTION_IDS = {
  "sum-two-numbers": "18c08da6-a687-4949-a51a-eaf3de7a1b55",
  "array-sum": "dede78a9-5c1e-4583-8447-030d0f7bad9c",
  "count-target": "e1c396cc-90c7-42de-97a0-e5768ad0516d",
  "even-or-odd": "a3541476-7117-42f8-bdea-7d5b86572653",
  "factorial": "7d228300-b414-423f-99a0-6781c23bdb40",
  "gcd": "c7ca0bbd-69a6-4cdd-9c97-1fc28c8f3486",
  "is-sorted": "d25d79b6-0136-4de7-ba7d-6e1242468b4c",
  "largest-of-three": "24238e70-7983-4c14-bf21-f4cc1a93967f",
  "max-of-array": "9ea8dd84-175f-4d9c-8b0b-37ebc7e4a1f7",
  "reverse-string": "fdac5911-e921-4907-a675-66cb26a678a4",
  "max-profit": "e1bce1b7-f480-4110-8c5c-e379e8a76c52",
  "maximum-subarray": "fa941443-c8d8-4f6e-aed1-879723255c2b",
  "product-except-self": "a52e15ed-9070-4b50-9db2-de39e6c65eab",
  "sort-colors": "629dfb2f-699e-470e-8648-3150316ee8b5",
  "binary-search": "d563b23f-f2ca-46e6-b232-79dd0270297e",
  "first-unique-character": "b5401843-2456-4a03-be27-099d57bdac4a",
  "move-zeroes": "d2236e87-19b7-45ec-a529-4fcfb7e30ffb",
  "remove-duplicates": "d550d473-ffb7-47df-b968-6d1c68f59e76",
  "rotate-array": "6139b633-a516-438a-9022-4e0949285c46",
  "two-sum": "2aacf404-2e1f-42a8-9227-a2b1da5404d2",
  "valid-parentheses": "af4d00ed-a964-4b74-a3a8-2a523e427c6a",
};
