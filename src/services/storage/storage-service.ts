import { browser } from 'wxt/browser';

import { STORAGE_KEYS } from '@/constants/app';

type StorageKey = (typeof STORAGE_KEYS)[keyof typeof STORAGE_KEYS];

export async function getStorageItem<T>(key: StorageKey): Promise<T | null> {
  const result = await browser.storage.local.get(key);

  const value = result[key] as T | undefined;

  return value ?? null;
}

export async function setStorageItem<T>(
  key: StorageKey,
  value: T,
): Promise<void> {
  await browser.storage.local.set({ [key]: value });
}

export async function removeStorageItem(key: StorageKey): Promise<void> {
  await browser.storage.local.remove(key);
}

export async function clearStorage(): Promise<void> {
  await browser.storage.local.clear();
}
