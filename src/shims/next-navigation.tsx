export function useRouter() {
  return {
    push: (href: string) => {
      console.log('Router push:', href);
      const event = new CustomEvent('app-navigation', { detail: href });
      window.dispatchEvent(event);
    },
    replace: (href: string) => {
      console.log('Router replace:', href);
      const event = new CustomEvent('app-navigation', { detail: href });
      window.dispatchEvent(event);
    },
    back: () => {
      window.history.back();
    },
    forward: () => {
      window.history.forward();
    },
    prefetch: () => {},
  };
}

export function usePathname() {
  // Let the wrapper parse or simple query
  return window.location.pathname;
}
