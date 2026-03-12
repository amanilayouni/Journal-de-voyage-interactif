import {
  createRemotePhoto,
  deleteRemotePhoto,
  listRemotePhotos,
  updateRemotePhoto,
} from './api';
import { getOutbox, replaceOutbox } from './outboxService';

export const syncOutbox = async () => {
  const queue = await getOutbox();

  if (!queue.length) {
    return {
      processedCount: 0,
      remainingCount: 0,
      error: null,
      failedAction: null,
    };
  }

  const remaining = [...queue];
  let processedCount = 0;

  while (remaining.length > 0) {
    const action = remaining[0];

    try {
      if (action.type === 'create') {
        await createRemotePhoto(action.payload);
      } else if (action.type === 'update') {
        await updateRemotePhoto(action.payload);
      } else if (action.type === 'delete') {
        await deleteRemotePhoto(action.payload.id);
      }

      remaining.shift();
      processedCount += 1;
      await replaceOutbox(remaining);
    } catch (error) {
      return {
        processedCount,
        remainingCount: remaining.length,
        error,
        failedAction: action,
      };
    }
  }

  return {
    processedCount,
    remainingCount: 0,
    error: null,
    failedAction: null,
  };
};

export const fetchRemotePhotos = async () => {
  return await listRemotePhotos();
};