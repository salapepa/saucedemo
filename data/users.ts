/**
 * Public demo accounts, listed on the Sauce Demo login page.
 * In a real project the password would come from a CI secret.
 */
export const PASSWORD = "secret_sauce";

export const users = {
  standard: "standard_user",
  lockedOut: "locked_out_user",
  problem: "problem_user",
} as const;
