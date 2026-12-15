// The state every screen shares: the address (screen, filters, search, selection), the spoiler
// switch and whether the page is in its phone layout.

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";

import type { AppWork } from "../data/app-data.ts";
import { CODE_GROUP, knownFilters, WORK, WORKS } from "../data/store.ts";
import { HTML_LANG } from "../i18n.ts";
import { formatAddress, parseAddress, type Address, type Filters } from "./address.ts";
import { passes } from "./filters.ts";

type Update = Partial<Address> | ((a: Address) => Address);

type AppState = {
  addr: Address;
  /** Moves to a new state; `replace` keeps the history entry (typing, filters). */
  go: (update: Update, options?: { replace?: boolean }) => void;
  /** The address of a new state, for links. */
  href: (update: Update) => string;
  /** The selected work, when its id leads to one. */
  selected: AppWork | null;
  /** The works that pass the filters, by year. */
  passing: AppWork[];
  spoilers: boolean;
  setSpoilers: (shown: boolean) => void;
  phone: boolean;
  /** The work panel, when open, covers the whole screen: on the phone and below 1,100 px. */
  covered: boolean;
};

const Context = createContext<AppState | null>(null);

export function useApp(): AppState {
  const state = useContext(Context);
  if (!state) throw new Error("useApp outside AppStateProvider");
  return state;
}

function useMedia(query: string): boolean {
  const [match, setMatch] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const list = window.matchMedia(query);
    const onChange = () => setMatch(list.matches);
    list.addEventListener("change", onChange);
    return () => list.removeEventListener("change", onChange);
  }, [query]);
  return match;
}

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [hash, setHash] = useState(() => window.location.hash);
  useEffect(() => {
    const onHash = () => setHash(window.location.hash);
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);
  // The filters keep their identity while they stay the same, so a selection or a change of screen
  // does not filter the works again.
  const lastFilters = useRef<{ key: string; filters: Filters } | null>(null);
  const addr = useMemo(() => {
    const a = parseAddress(hash);
    const filters = knownFilters(a.filters);
    const key = JSON.stringify(filters);
    if (lastFilters.current?.key !== key) lastFilters.current = { key, filters };
    return { ...a, filters: lastFilters.current.filters };
  }, [hash]);
  const [spoilers, setSpoilers] = useState(false);
  const phone = useMedia("(max-width: 759px)");
  const covered = useMedia("(max-width: 1099px)");

  const apply = (base: Address, update: Update) => (typeof update === "function" ? update(base) : { ...base, ...update });
  const href = useCallback((update: Update) => formatAddress(apply(addr, update)), [addr]);
  // From the address as it is now, which may be ahead of the last render.
  const go = useCallback((update: Update, options?: { replace?: boolean }) => {
    const current = parseAddress(window.location.hash);
    const next = formatAddress(apply({ ...current, filters: knownFilters(current.filters) }, update));
    if (next === window.location.hash) return;
    setHash(next);
    // Both work from file://, where history.pushState may not.
    if (options?.replace) window.location.replace(`${window.location.href.split("#")[0]}${next}`);
    else window.location.hash = next;
  }, []);

  const passing = useMemo(() => WORKS.filter((w) => passes(w, addr.filters, CODE_GROUP)), [addr.filters]);
  const selected = (addr.sel && WORK.get(addr.sel)) || null;

  useEffect(() => {
    document.documentElement.lang = HTML_LANG[addr.lang];
  }, [addr.lang]);

  const value = useMemo(
    () => ({ addr, go, href, selected, passing, spoilers, setSpoilers, phone, covered }),
    [addr, go, href, selected, passing, spoilers, phone, covered],
  );
  return <Context.Provider value={value}>{children}</Context.Provider>;
}
