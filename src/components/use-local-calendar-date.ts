"use client";

import { useSyncExternalStore } from "react";
import { getLocalToday, type CalendarDate } from "@/lib/age";

const subscribe = () => () => {};
const getServerSnapshot = () => "";

function getClientSnapshot(): string {
  const { year, month, day } = getLocalToday();
  return `${year}-${month}-${day}`;
}

export function useLocalCalendarDate(): CalendarDate | null {
  const date = useSyncExternalStore(
    subscribe,
    getClientSnapshot,
    getServerSnapshot,
  );

  if (!date) {
    return null;
  }

  const [year, month, day] = date.split("-").map(Number);
  return { year, month, day };
}
