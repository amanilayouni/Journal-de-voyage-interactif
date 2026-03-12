import React, { createContext, useContext, useEffect, useReducer, useRef } from 'react';
import NetInfo from '@react-native-community/netinfo';
import {
  clearAllPhotos,
  createPhoto,
  deletePhotoById,
  getPhotos,
  updatePhotoById,
} from '../services/photoService';
import { enqueueOutboxAction, getOutbox } from '../services/outboxService';
import { syncOutbox } from '../services/syncService';

const PhotoContext = createContext(null);

const initialState = {
  photos: [],
  loading: true,
  selectedDate: '',
  syncStatus: 'idle',
  syncError: '',
  lastSyncAt: '',
  isOnline: false,
  outboxCount: 0,
};

const reducer = (state, action) => {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, loading: action.payload };

    case 'SET_PHOTOS':
      return { ...state, photos: action.payload };

    case 'ADD_PHOTO':
      return { ...state, photos: [action.payload, ...state.photos] };

    case 'UPDATE_PHOTO':
      return {
        ...state,
        photos: state.photos.map((photo) =>
          photo.id === action.payload.id ? action.payload : photo
        ),
      };

    case 'DELETE_PHOTO':
      return {
        ...state,
        photos: state.photos.filter((photo) => photo.id !== action.payload),
      };

    case 'SET_SELECTED_DATE':
      return { ...state, selectedDate: action.payload };

    case 'SET_SYNC_STATUS':
      return { ...state, syncStatus: action.payload };

    case 'SET_SYNC_ERROR':
      return { ...state, syncError: action.payload };

    case 'SET_LAST_SYNC_AT':
      return { ...state, lastSyncAt: action.payload };

    case 'SET_ONLINE':
      return { ...state, isOnline: action.payload };

    case 'SET_OUTBOX_COUNT':
      return { ...state, outboxCount: action.payload };

    case 'CLEAR_ALL':
      return {
        ...state,
        photos: [],
        selectedDate: '',
      };

    default:
      return state;
  }
};

export const PhotoProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);
  const syncingRef = useRef(false);

  const reloadPhotos = async () => {
    dispatch({ type: 'SET_LOADING', payload: true });
    const photos = await getPhotos();
    dispatch({ type: 'SET_PHOTOS', payload: photos });
    dispatch({ type: 'SET_LOADING', payload: false });
  };

  const refreshOutboxCount = async () => {
    const outbox = await getOutbox();
    dispatch({ type: 'SET_OUTBOX_COUNT', payload: outbox.length });
  };

  const syncNow = async ({ silent = false } = {}) => {
    if (syncingRef.current) return null;

    syncingRef.current = true;
    dispatch({ type: 'SET_SYNC_STATUS', payload: 'syncing' });
    dispatch({ type: 'SET_SYNC_ERROR', payload: '' });

    const result = await syncOutbox();
    await refreshOutboxCount();

    if (result.error) {
      dispatch({ type: 'SET_SYNC_STATUS', payload: 'error' });
      dispatch({
        type: 'SET_SYNC_ERROR',
        payload: result.error.message || 'Erreur de synchronisation.',
      });
      syncingRef.current = false;
      return result;
    }

    if (!silent || result.processedCount > 0) {
      dispatch({
        type: 'SET_LAST_SYNC_AT',
        payload: new Date().toISOString(),
      });
    }

    dispatch({ type: 'SET_SYNC_STATUS', payload: 'success' });
    syncingRef.current = false;
    return result;
  };

  const trySyncIfOnline = async () => {
    const net = await NetInfo.fetch();
    const online = Boolean(net.isConnected) && net.isInternetReachable !== false;
    dispatch({ type: 'SET_ONLINE', payload: online });

    if (online) {
      await syncNow({ silent: true });
    }
  };

  useEffect(() => {
    reloadPhotos();
    refreshOutboxCount();

    const unsubscribe = NetInfo.addEventListener((net) => {
      const online = Boolean(net.isConnected) && net.isInternetReachable !== false;
      dispatch({ type: 'SET_ONLINE', payload: online });

      if (online) {
        syncNow({ silent: true });
      }
    });

    return unsubscribe;
  }, []);

  const addPhoto = async (photo) => {
    const saved = await createPhoto(photo);
    dispatch({ type: 'ADD_PHOTO', payload: saved });

    await enqueueOutboxAction({
      type: 'create',
      payload: saved,
    });

    await refreshOutboxCount();
    await trySyncIfOnline();
    return saved;
  };

  const updatePhoto = async (id, updates) => {
    const updated = await updatePhotoById(id, updates);

    if (updated) {
      dispatch({ type: 'UPDATE_PHOTO', payload: updated });

      await enqueueOutboxAction({
        type: 'update',
        payload: updated,
      });

      await refreshOutboxCount();
      await trySyncIfOnline();
    }

    return updated;
  };

  const removePhoto = async (id) => {
    await deletePhotoById(id);
    dispatch({ type: 'DELETE_PHOTO', payload: id });

    await enqueueOutboxAction({
      type: 'delete',
      payload: { id },
    });

    await refreshOutboxCount();
    await trySyncIfOnline();
  };

  const setSelectedDate = (date) => {
    dispatch({ type: 'SET_SELECTED_DATE', payload: date });
  };

  const clearAll = async () => {
    const ids = state.photos.map((photo) => photo.id);

    for (const id of ids) {
      await enqueueOutboxAction({
        type: 'delete',
        payload: { id },
      });
    }

    await clearAllPhotos();
    dispatch({ type: 'CLEAR_ALL' });

    await refreshOutboxCount();
    await trySyncIfOnline();
  };

  return (
    <PhotoContext.Provider
      value={{
        ...state,
        reloadPhotos,
        addPhoto,
        updatePhoto,
        removePhoto,
        setSelectedDate,
        clearAll,
        syncNow,
      }}
    >
      {children}
    </PhotoContext.Provider>
  );
};

export const usePhotos = () => {
  const context = useContext(PhotoContext);

  if (!context) {
    throw new Error('usePhotos doit être utilisé dans PhotoProvider.');
  }

  return context;
};