export function useRegisterSW() {
  const noop = () => {};
  return {
    offlineReady: [false, noop] as [boolean, (val: boolean) => void],
    needRefresh: [false, noop] as [boolean, (val: boolean) => void],
    updateServiceWorker: async (_reloadPage?: boolean) => {},
  };
}
