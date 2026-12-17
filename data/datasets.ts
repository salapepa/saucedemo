import { PASSWORD, users } from "./users";

const WRONG_CREDENTIALS = "Username and password do not match any user in this service";

export const invalidLogins = [
  { title: "wrong password", username: users.standard, password: "wrong", error: WRONG_CREDENTIALS },
  { title: "unknown user", username: "unknown_user", password: PASSWORD, error: WRONG_CREDENTIALS },
  { title: "empty username", username: "", password: PASSWORD, error: "Username is required" },
  { title: "empty password", username: users.standard, password: "", error: "Password is required" },
];

export const requiredCheckoutFields = [
  { field: "firstName", error: "First Name is required" },
  { field: "lastName", error: "Last Name is required" },
  { field: "postalCode", error: "Postal Code is required" },
] as const;
