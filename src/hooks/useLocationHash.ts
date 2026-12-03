import { useSyncExternalStore } from 'react'
import { HASH_CHANGE_EVENT } from '@/lib/scroll'

const events = ['hashchange', 'popstate', HASH_CHANGE_EVENT]

function subscribe(onChange: () => void) {
  events.forEach((name) => window.addEventListener(name, onChange))
  return () => events.forEach((name) => window.removeEventListener(name, onChange))
}

/** The current #hash in the address bar, kept up to date (including setHash). */
export function useLocationHash() {
  return useSyncExternalStore(
    subscribe,
    () => window.location.hash,
    () => '',
  )
}
