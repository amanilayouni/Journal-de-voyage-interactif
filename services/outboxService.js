import AsyncStorage from '@react-native-async-storage/async-storage';

const OUTBOX_KEY = '@travel_journal_outbox';

const readOutbox = async () => {
  const raw = await AsyncStorage.getItem(OUTBOX_KEY);
  return raw ? JSON.parse(raw) : [];
};

const writeOutbox = async (items) => {
  await AsyncStorage.setItem(OUTBOX_KEY, JSON.stringify(items));
};

export const getOutbox = async () => {
  return await readOutbox();
};

export const replaceOutbox = async (items) => {
  await writeOutbox(items);
};

export const enqueueOutboxAction = async ({ type, payload }) => {
  const current = await readOutbox();

  const item = {
    outboxId: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    type,
    payload,
    createdAt: new Date().toISOString(),
  };

  const next = [...current, item];
  await writeOutbox(next);
  return item;
};

export const clearOutbox = async () => {
  await AsyncStorage.removeItem(OUTBOX_KEY);
};