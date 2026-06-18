import { useSyncExternalStore } from "react";

export function useClientMount() {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
}
