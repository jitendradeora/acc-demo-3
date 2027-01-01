"use client";

import { useSyncExternalStore } from "react";

/**
 * Reading history and saved stories. The site has no visitor accounts, so both
 * lists live in this browser only and are never sent to the server.
 */
export interface ReadingItem {
  url: string;
  title: string;
  image?: string;
  category?: string;
  date?: string;
  /** When it was read or saved (ms) */
  at?: number;
}

type ListName = "history" | "saved";

const MAX_ITEMS = 40;
const HISTORY_DAYS = 30;
const EMPTY: ReadingItem[] = [];

const listeners = new Set<() => void>();
const snapshots: Partial<Record<ListName, { raw: string | null; items: ReadingItem[] }>> = {};

const storageKey = (list: ListName) => `shjarabclub:${list}`;

function read(list: ListName): ReadingItem[] {
  let raw: string | null = null;
  try {
    raw = localStorage.getItem(storageKey(list));
  } catch {
    return EMPTY; // storage blocked
  }

  // Same reference until the stored text changes, as useSyncExternalStore needs
  const cached = snapshots[list];
  if (cached && cached.raw === raw) return cached.items;

  let items = EMPTY;
  try {
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    if (Array.isArray(parsed)) {
      items = parsed.filter(
        (item): item is ReadingItem =>
          typeof item?.url === "string" && item.url.startsWith("/") && typeof item.title === "string",
      );
    }
  } catch {
    // Unreadable data counts as an empty list
  }
  snapshots[list] = { raw, items };
  return items;
}

function write(list: ListName, items: ReadingItem[]) {
  try {
    localStorage.setItem(storageKey(list), JSON.stringify(items.slice(0, MAX_ITEMS)));
  } catch {
    return;
  }
  listeners.forEach((notify) => notify());
}

function subscribe(notify: () => void) {
  listeners.add(notify);
  window.addEventListener("storage", notify); // changes made in other tabs
  return () => {
    listeners.delete(notify);
    window.removeEventListener("storage", notify);
  };
}

export function useReadingList(list: ListName): ReadingItem[] {
  return useSyncExternalStore(subscribe, () => read(list), () => EMPTY);
}

export function addToHistory(item: ReadingItem) {
  const oldest = Date.now() - HISTORY_DAYS * 24 * 60 * 60 * 1000;
  const others = read("history").filter((i) => i.url !== item.url && (i.at ?? 0) > oldest);
  write("history", [{ ...item, at: Date.now() }, ...others]);
}

export function toggleSaved(item: ReadingItem) {
  const saved = read("saved");
  const others = saved.filter((i) => i.url !== item.url);
  write("saved", others.length < saved.length ? others : [{ ...item, at: Date.now() }, ...saved]);
}

export function clearList(list: ListName) {
  write(list, []);
}
