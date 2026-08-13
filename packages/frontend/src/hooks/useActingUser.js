import { useState } from "react";

const STORAGE_KEY = "leavedesk:actingUser";
const DEFAULT_USER = "arjun@leavedesk.dev";

export function useActingUser() {
  const [actingUser, setActingUserState] = useState(
    () => localStorage.getItem(STORAGE_KEY) ?? DEFAULT_USER,
  );

  function setActingUser(email) {
    localStorage.setItem(STORAGE_KEY, email);
    setActingUserState(email);
  }

  return { actingUser, setActingUser };
}
