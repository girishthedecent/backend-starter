import { AsyncLocalStorage } from 'async_hooks';

type RequestStore = {
  correlationId: string;
};

export const asyncLocalStorage = new AsyncLocalStorage<RequestStore>();

export const getCorrelationId = () => {
  const store = asyncLocalStorage.getStore();
  return store?.correlationId ?? 'unknown-correlation-id';
};
