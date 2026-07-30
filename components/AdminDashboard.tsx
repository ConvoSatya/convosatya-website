"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import { useRouter } from "next/navigation";
import { Search, X } from "lucide-react";

type AdminAccountStats = {
  account_count: number;
  active_count: number;
  inactive_count: number;
  faust_access_count: number;
  messages_used: number;
  verifier_credits_used: number;
};

const ADMIN_PAGE_SIZE = 25;
const ADMIN_SEARCH_DELAY_MS = 300;

type DemoAccount = {
  username: string;
  display_name: string | null;
  email: string | null;
  active: boolean;
  faust_access: boolean;

  messages_limit: number;
  messages_used: number;

  verifier_credits_limit: number;
  verifier_credits_used: number;

  url_checks_limit: number;
  url_checks_used: number;

  contact_checks_limit: number;
  contact_checks_used: number;

  notes: string | null;
  created_at: string;
  updated_at: string;
};

type AccountFilter =
  | "all"
  | "active"
  | "inactive"
  | "faust";

const accountFilterOptions: {
  value: AccountFilter;
  label: string;
}[] = [
  {
    value: "all",
    label: "All",
  },
  {
    value: "active",
    label: "Active",
  },
  {
    value: "inactive",
    label: "Inactive",
  },
  {
    value: "faust",
    label: "FAUST access",
  },
];

export default function AdminDashboard() {
  const router = useRouter();

  const [accounts, setAccounts] =
    useState<DemoAccount[]>([]);

  const [stats, setStats] =
    useState<AdminAccountStats | null>(
      null
    );

  const [searchQuery, setSearchQuery] =
    useState("");

  const [
    debouncedSearchQuery,
    setDebouncedSearchQuery,
  ] = useState("");

  const [
    accountFilter,
    setAccountFilter,
  ] = useState<AccountFilter>("all");

  const [
    selectedUsername,
    setSelectedUsername,
  ] = useState<string | null>(null);

  const [editDrafts, setEditDrafts] =
    useState<
      Record<
        string,
        Partial<DemoAccount>
      >
    >({});

  const [currentCursor, setCurrentCursor] =
    useState<string | null>(null);

  const [nextCursor, setNextCursor] =
    useState<string | null>(null);

  const [
    cursorHistory,
    setCursorHistory,
  ] = useState<Array<string | null>>([]);

  const [hasMore, setHasMore] =
    useState(false);

  const [isLoading, setIsLoading] =
    useState(true);

  const [
    isLoadingStats,
    setIsLoadingStats,
  ] = useState(true);

  const [
    statusMessage,
    setStatusMessage,
  ] = useState("");

  const [
    errorMessage,
    setErrorMessage,
  ] = useState("");

  const accountsAbortRef =
    useRef<AbortController | null>(null);

  const selectedAccount = useMemo(() => {
    if (!selectedUsername) {
      return null;
    }

    return (
      accounts.find(
        (account) =>
          account.username ===
          selectedUsername
      ) || null
    );
  }, [accounts, selectedUsername]);


  const loadAccounts = useCallback(
    async ({
      cursor,
      query,
      filter,
      preferredUsername,
    }: {
      cursor: string | null;
      query: string;
      filter: AccountFilter;
      preferredUsername?: string | null;
    }) => {
      accountsAbortRef.current?.abort();

      const controller =
        new AbortController();

      accountsAbortRef.current =
        controller;

      setIsLoading(true);
      setErrorMessage("");

      try {
        const parameters =
          new URLSearchParams();

        parameters.set(
          "limit",
          String(ADMIN_PAGE_SIZE)
        );

        parameters.set("filter", filter);

        if (query) {
          parameters.set("query", query);
        }

        if (cursor) {
          parameters.set("cursor", cursor);
        }

        const response = await fetch(
          `/api/admin/accounts?${parameters.toString()}`,
          {
            cache: "no-store",
            signal: controller.signal,
          }
        );

        const data = await response.json();

        if (!response.ok || !data?.ok) {
          throw new Error(
            data?.detail ||
              data?.message ||
              "Failed to load accounts."
          );
        }

        const loadedAccounts:
          DemoAccount[] = Array.isArray(
            data.accounts
          )
            ? data.accounts
            : [];

        setAccounts(loadedAccounts);
        setCurrentCursor(cursor);
        setNextCursor(
          data.next_cursor || null
        );
        setHasMore(Boolean(data.has_more));

        const nextSelectedUsername =
          preferredUsername &&
          loadedAccounts.some(
            (account) =>
              account.username ===
              preferredUsername
          )
            ? preferredUsername
            : loadedAccounts[0]?.username ||
              null;

        setSelectedUsername(
          nextSelectedUsername
        );
      } catch (error) {
        if (
          error instanceof DOMException &&
          error.name === "AbortError"
        ) {
          return;
        }

        setErrorMessage(
          error instanceof Error
            ? error.message
            : "Failed to load accounts."
        );
      } finally {
        if (
          accountsAbortRef.current ===
          controller
        ) {
          setIsLoading(false);
        }
      }
    },
    []
  );


  const loadStats = useCallback(
    async () => {
      setIsLoadingStats(true);

      try {
        const response = await fetch(
          "/api/admin/accounts/stats",
          {
            cache: "no-store",
          }
        );

        const data = await response.json();

        if (!response.ok || !data?.ok) {
          throw new Error(
            data?.message ||
              "Failed to load statistics."
          );
        }

        setStats(data.stats);
      } catch (error) {
        setErrorMessage(
          error instanceof Error
            ? error.message
            : "Failed to load statistics."
        );
      } finally {
        setIsLoadingStats(false);
      }
    },
    []
  );


  useEffect(() => {
    const timer = window.setTimeout(
      () => {
        setDebouncedSearchQuery(
          searchQuery.trim()
        );
      },
      ADMIN_SEARCH_DELAY_MS
    );

    return () => {
      window.clearTimeout(timer);
    };
  }, [searchQuery]);


  useEffect(() => {
    const query =
      debouncedSearchQuery.trim();

    // Avoid broad, expensive one-character substring searches.
    if (query.length === 1) {
      return;
    }

    setCursorHistory([]);

    void loadAccounts({
      cursor: null,
      query,
      filter: accountFilter,
    });
  }, [
    debouncedSearchQuery,
    accountFilter,
    loadAccounts,
  ]);


  useEffect(() => {
    void loadStats();

    return () => {
      accountsAbortRef.current?.abort();
    };
  }, [loadStats]);


  async function reloadCurrentPage(
    preferredUsername?: string | null
  ) {
    await loadAccounts({
      cursor: currentCursor,
      query:
        debouncedSearchQuery.trim(),
      filter: accountFilter,
      preferredUsername,
    });
  }


  async function refreshDashboard() {
    await Promise.all([
      reloadCurrentPage(
        selectedUsername
      ),
      loadStats(),
    ]);
  }


  function handleNextPage() {
    if (!nextCursor || isLoading) {
      return;
    }

    setCursorHistory((current) => [
      ...current,
      currentCursor,
    ]);

    void loadAccounts({
      cursor: nextCursor,
      query:
        debouncedSearchQuery.trim(),
      filter: accountFilter,
    });
  }


  function handlePreviousPage() {
    if (
      cursorHistory.length === 0 ||
      isLoading
    ) {
      return;
    }

    const previousCursor =
      cursorHistory[
        cursorHistory.length - 1
      ] ?? null;

    setCursorHistory((current) =>
      current.slice(0, -1)
    );

    void loadAccounts({
      cursor: previousCursor,
      query:
        debouncedSearchQuery.trim(),
      filter: accountFilter,
    });
  }

  async function handleLogout() {
    await fetch("/api/admin/logout", {
      method: "POST",
    });

    router.push("/");
    router.refresh();
  }

  async function handleSaveAccount(username: string) {
    const draft = editDrafts[username] || {};
    const current = accounts.find((account) => account.username === username);

    if (!current) return;

    setErrorMessage("");
    setStatusMessage("");

    try {
      const response = await fetch(
        `/api/admin/accounts/${encodeURIComponent(username)}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            active:
              typeof draft.active === "boolean" ? draft.active : current.active,
            faust_access:
              typeof draft.faust_access === "boolean"
                ? draft.faust_access
                : current.faust_access,
            messages_limit: Number(
              draft.messages_limit ?? current.messages_limit
            ),
            verifier_credits_limit: Number(
              draft.verifier_credits_limit ?? current.verifier_credits_limit
            ),
            url_checks_limit: Number(
              draft.url_checks_limit ?? current.url_checks_limit
            ),
            contact_checks_limit: Number(
              draft.contact_checks_limit ?? current.contact_checks_limit
            ),
            notes:
              typeof draft.notes === "string" ? draft.notes : current.notes || "",
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data?.detail || data?.message || "Failed to update account.");
      }

      setStatusMessage(`Updated account: ${username}`);

      setEditDrafts((prev) => {
        const copy = { ...prev };
        delete copy[username];
        return copy;
      });

      await reloadCurrentPage(username);
      void loadStats();
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : "Failed to update account."
      );
    }
  }

  async function handleResetUsage(username: string) {
    const confirmed = window.confirm(
      `Reset all usage counters for ${username}? This cannot be undone.`
    );

    if (!confirmed) return;

    setErrorMessage("");
    setStatusMessage("");

    try {
      const response = await fetch(
        `/api/admin/accounts/${encodeURIComponent(username)}/reset`,
        {
          method: "POST",
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data?.detail || data?.message || "Failed to reset usage.");
      }

      setStatusMessage(`Reset usage for: ${username}`);
      await reloadCurrentPage(username);
      void loadStats();
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : "Failed to reset usage."
      );
    }
  }

  async function handleDeleteAccount(username: string) {
    const confirmed = window.confirm(
        `Delete account ${username}? This will permanently remove the stakeholder credential and usage record.`
    );

    if (!confirmed) return;

    const secondConfirmed = window.confirm(
        `Are you absolutely sure you want to delete ${username}?`
    );

    if (!secondConfirmed) return;

    setErrorMessage("");
    setStatusMessage("");

    try {
        const response = await fetch(
        `/api/admin/accounts/${encodeURIComponent(username)}`,
        {
            method: "DELETE",
        }
        );

        const data = await response.json();

        if (!response.ok) {
        throw new Error(data?.detail || data?.message || "Failed to delete account.");
        }

        setStatusMessage(`Deleted account: ${username}`);

        setSelectedUsername(null);

        if (
          accounts.length === 1 &&
          cursorHistory.length > 0
        ) {
          const previousCursor =
            cursorHistory[
              cursorHistory.length - 1
            ] ?? null;

          setCursorHistory((current) =>
            current.slice(0, -1)
          );

          await loadAccounts({
            cursor: previousCursor,
            query:
              debouncedSearchQuery.trim(),
            filter: accountFilter,
          });
        } else {
          await reloadCurrentPage();
        }

        void loadStats();

    } catch (error) {
        setErrorMessage(
        error instanceof Error ? error.message : "Failed to delete account."
        );
    }
    }

  function updateDraft(username: string, patch: Partial<DemoAccount>) {
    setEditDrafts((prev) => ({
      ...prev,
      [username]: {
        ...prev[username],
        ...patch,
      },
    }));
  }

  function getDraftValue<K extends keyof DemoAccount>(
    account: DemoAccount,
    key: K
  ): DemoAccount[K] {
    const draft = editDrafts[account.username];
    if (draft && key in draft) {
      return draft[key] as DemoAccount[K];
    }
    return account[key];
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 rounded-3xl border border-white/10 bg-white/[0.03] p-6 shadow-2xl shadow-black/30 backdrop-blur md:flex-row md:items-center md:justify-between">
        <div>
          <div className="mb-4 inline-flex rounded-full border border-[#2EC4B6]/30 bg-[#2EC4B6]/10 px-4 py-2 text-sm font-medium text-[#2EC4B6]">
            Admin Dashboard
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Demo Access Manager
          </h1>

          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-400">
            Manage user access, adjust quota limits, activate or deactivate accounts,
            and reset usage counters.
          </p>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          className="rounded-full border border-white/10 bg-white/5 px-5 py-2.5 text-sm font-semibold text-slate-200 transition hover:border-red-400/40 hover:bg-red-500/10 hover:text-red-200"
        >
          Admin logout
        </button>
      </div>

      {(statusMessage || errorMessage) && (
        <div
          className={`rounded-2xl border p-4 text-sm ${
            errorMessage
              ? "border-red-400/40 bg-red-500/10 text-red-100"
              : "border-[#2EC4B6]/40 bg-[#2EC4B6]/10 text-[#8BE3DA]"
          }`}
        >
          {errorMessage || statusMessage}
        </div>
      )}

      <div className="grid gap-4 md:grid-cols-3">
        <MetricCard
          label="Accounts"
          value={
            isLoadingStats
              ? "—"
              : formatNumber(
                  stats?.account_count || 0
                )
          }
          sub={
            isLoadingStats
              ? "Loading..."
              : `${formatNumber(
                  stats?.active_count || 0
                )} active · ${formatNumber(
                  stats?.faust_access_count || 0
                )} with FAUST`
          }
        />

        <MetricCard
          label="Messages used"
          value={
            isLoadingStats
              ? "—"
              : formatNumber(
                  stats?.messages_used || 0
                )
          }
          sub="Across all users"
        />

        <MetricCard
          label="Verifier credits used"
          value={
            isLoadingStats
              ? "—"
              : formatNumber(
                  stats?.verifier_credits_used ||
                    0
                )
          }
          sub="Across all users"
        />
      </div>

        <section className="rounded-3xl border border-white/10 bg-white/[0.03] p-5 shadow-2xl shadow-black/30 backdrop-blur">
          <div className="mb-5 flex flex-col gap-3 border-b border-white/10 pb-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-lg font-semibold text-white">
                User accounts
              </h2>
              <p className="mt-1 text-sm text-slate-400">
                Select an account to manage access, usage limits, or account status.
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                void refreshDashboard();
              }}
              className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-slate-200 transition hover:bg-white/10"
            >
              Refresh
            </button>
          </div>

          <div className="mb-5 space-y-3">
            <div className="relative">
              <Search
                size={18}
                aria-hidden="true"
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
              />

              <input
                type="search"
                value={searchQuery}
                onChange={(event) =>
                  setSearchQuery(event.target.value)
                }
                placeholder="Search username, email, display name, or notes"
                autoComplete="off"
                aria-label="Search user accounts"
                className="w-full rounded-2xl border border-white/10 bg-black/30 py-3 pl-11 pr-11 text-sm text-white outline-none placeholder:text-slate-500 transition focus:border-[#2EC4B6]/60"
              />

              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear account search"
                  className="absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-slate-500 transition hover:bg-white/10 hover:text-white"
                >
                  <X size={16} />
                </button>
              )}
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap gap-2">
                {accountFilterOptions.map((option) => {
                  const isSelected =
                    accountFilter === option.value;

                  return (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() =>
                        setAccountFilter(option.value)
                      }
                      aria-pressed={isSelected}
                      className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                        isSelected
                          ? "border-[#2EC4B6]/50 bg-[#2EC4B6]/15 text-[#8BE3DA]"
                          : "border-white/10 bg-white/[0.03] text-slate-400 hover:bg-white/[0.07] hover:text-white"
                      }`}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>

              <p className="shrink-0 text-xs text-slate-500">
                Showing {accounts.length} on page{" "}
                {cursorHistory.length + 1}
              </p>
            </div>
          </div>

          {isLoading ? (
            <div className="rounded-2xl border border-white/10 bg-black/20 p-6 text-sm text-slate-400">
              Loading accounts...
            </div>
          ) : accounts.length === 0 ? (
            <div className="rounded-2xl border border-white/10 bg-black/20 p-6 text-sm text-slate-400">
              No user accounts have been created yet.
            </div>
          ) : accounts.length === 0 ? (
            <div className="rounded-2xl border border-white/10 bg-black/20 p-8 text-center">
              <p className="font-medium text-slate-200">
                No matching accounts
              </p>

              <p className="mt-2 text-sm text-slate-500">
                Try another username, email,
                display name, note, or filter.
              </p>

              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setDebouncedSearchQuery("");
                  setAccountFilter("all");
                  setCursorHistory([]);
                }}
                className="mt-4 rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-slate-200 transition hover:bg-white/10"
              >
                Clear search and filters
              </button>
            </div>
          ) : (
            <>
              <div className="grid gap-4 xl:grid-cols-[280px_1fr]">
              <div className="max-h-[640px] space-y-2 overflow-y-auto pr-1">
                {accounts.map((account) => (
                  <button
                    key={account.username}
                    type="button"
                    onClick={() => setSelectedUsername(account.username)}
                    className={`w-full rounded-2xl border p-4 text-left transition ${
                      selectedUsername === account.username
                        ? "border-[#2EC4B6]/50 bg-[#2EC4B6]/10"
                        : "border-white/10 bg-black/20 hover:bg-white/5"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <p className="min-w-0 truncate font-semibold text-white">
                        {account.username}
                      </p>

                      <div className="flex flex-wrap items-center justify-end gap-1.5">
                        {account.faust_access && (
                          <span className="rounded-full bg-[#2EC4B6]/10 px-2 py-1 text-[10px] font-semibold text-[#8BE3DA]">
                            FAUST
                          </span>
                        )}

                        <span
                          className={`rounded-full px-2 py-1 text-[10px] font-semibold ${
                            account.active
                              ? "bg-emerald-400/10 text-emerald-300"
                              : "bg-red-400/10 text-red-300"
                          }`}
                        >
                          {account.active ? "Active" : "Inactive"}
                        </span>
                      </div>
                    </div>

                    <div className="mt-1 space-y-0.5">
                      <p className="truncate text-xs text-slate-400">
                        {account.display_name ||
                          "No display name"}
                      </p>

                      <p className="truncate text-xs text-slate-500">
                        {account.email || "No email"}
                      </p>
                    </div>

                    <div className="mt-3 space-y-1 text-xs text-slate-400">
                      <p>
                        Messages: {account.messages_used} /{" "}
                        {account.messages_limit}
                      </p>
                      <p>
                        Verifier: {account.verifier_credits_used} /{" "}
                        {account.verifier_credits_limit}
                      </p>
                    </div>
                  </button>
                ))}
              </div>

              {selectedAccount ? (
                  <AccountEditor
                    account={selectedAccount}
                    getDraftValue={getDraftValue}
                    updateDraft={updateDraft}
                    onSave={handleSaveAccount}
                    onReset={handleResetUsage}
                    onDelete={handleDeleteAccount}
                  />
                ) : (
                  <div className="rounded-2xl border border-white/10 bg-black/20 p-6 text-sm text-slate-400">
                    Select an account.
                  </div>
                )}
              </div>

              <div className="mt-5 flex flex-col gap-3 border-t border-white/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs text-slate-500">
                  Page {cursorHistory.length + 1}
                  {hasMore
                    ? " · More results available"
                    : ""}
                </p>

                <div className="flex gap-2">
                  <button
                    type="button"
                    disabled={
                      cursorHistory.length === 0 ||
                      isLoading
                    }
                    onClick={handlePreviousPage}
                    className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-slate-200 transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Previous
                  </button>

                  <button
                    type="button"
                    disabled={
                      !hasMore ||
                      !nextCursor ||
                      isLoading
                    }
                    onClick={handleNextPage}
                    className="rounded-xl bg-[#2EC4B6] px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-[#5bd8cd] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Next
                  </button>
                </div>
              </div>
            </>
          )}
        </section>
    </div>
  );
}

function AccountEditor({
  account,
  getDraftValue,
  updateDraft,
  onSave,
  onReset,
  onDelete,
}: {
  account: DemoAccount;
  getDraftValue: <K extends keyof DemoAccount>(
    account: DemoAccount,
    key: K
  ) => DemoAccount[K];
  updateDraft: (username: string, patch: Partial<DemoAccount>) => void;
  onSave: (username: string) => void;
  onReset: (username: string) => void;
  onDelete: (username: string) => void;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-black/20 p-5">
      <div className="mb-5 flex flex-col gap-3 border-b border-white/10 pb-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h3 className="text-xl font-semibold text-white">
            {account.username}
          </h3>
          <p className="mt-1 text-sm text-slate-500">
            Created {formatDate(account.created_at)}
          </p>
        </div>

        <label className="flex items-center gap-2 text-sm text-slate-300">
          <input
            type="checkbox"
            checked={Boolean(getDraftValue(account, "active"))}
            onChange={(event) =>
              updateDraft(account.username, {
                active: event.target.checked,
              })
            }
            className="h-4 w-4 accent-[#2EC4B6]"
          />
          Active
        </label>

        <label className="flex items-center gap-2 text-sm text-slate-300">
          <input
            type="checkbox"
            checked={Boolean(getDraftValue(account, "faust_access"))}
            onChange={(event) =>
              updateDraft(account.username, {
                faust_access: event.target.checked,
              })
            }
            className="h-4 w-4 accent-[#2EC4B6]"
          />
          FAUST access
        </label>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <ReadOnlyField label="Display name" value={account.display_name || "-"} />
        <ReadOnlyField label="Email" value={account.email || "-"} />
      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-2">
        <EditableLimit
          label="Message limit"
          used={account.messages_used}
          value={Number(getDraftValue(account, "messages_limit"))}
          onChange={(value) =>
            updateDraft(account.username, { messages_limit: value })
          }
        />

        <EditableLimit
          label="Verifier credit limit"
          used={account.verifier_credits_used}
          value={Number(getDraftValue(account, "verifier_credits_limit"))}
          onChange={(value) =>
            updateDraft(account.username, {
              verifier_credits_limit: value,
            })
          }
        />

        <EditableLimit
          label="URL check limit"
          used={account.url_checks_used}
          value={Number(getDraftValue(account, "url_checks_limit"))}
          onChange={(value) =>
            updateDraft(account.username, { url_checks_limit: value })
          }
        />

        <EditableLimit
          label="Contact check limit"
          used={account.contact_checks_used}
          value={Number(getDraftValue(account, "contact_checks_limit"))}
          onChange={(value) =>
            updateDraft(account.username, { contact_checks_limit: value })
          }
        />
      </div>

      <div className="mt-5">
        <label className="mb-2 block text-sm font-medium text-slate-300">
          Internal notes
        </label>
        <textarea
          value={String(getDraftValue(account, "notes") || "")}
          onChange={(event) =>
            updateDraft(account.username, { notes: event.target.value })
          }
          className="h-24 w-full resize-none rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-500 focus:border-[#2EC4B6]/60"
        />
      </div>

      <div className="mt-5 flex flex-col gap-3 sm:flex-row">
        <button
          type="button"
          onClick={() => onSave(account.username)}
          className="flex-1 rounded-xl bg-[#2EC4B6] px-4 py-3 text-sm font-semibold text-slate-950 transition hover:bg-[#5bd8cd]"
        >
          Save changes
        </button>

        <button
          type="button"
          onClick={() => onReset(account.username)}
          className="flex-1 rounded-xl border border-yellow-400/30 bg-yellow-500/10 px-4 py-3 text-sm font-semibold text-yellow-100 transition hover:bg-yellow-500/20"
        >
          Reset usage
        </button>

        <button
            type="button"
            onClick={() => onDelete(account.username)}
            className="rounded-xl border border-red-400/40 bg-red-500/10 px-4 py-3 text-sm font-semibold text-red-100 transition hover:bg-red-500/20"
        >
            Delete account
        </button>
      </div>
    </div>
  );
}

function MetricCard({
  label,
  value,
  sub,
}: {
  label: string;
  value: string;
  sub: string;
}) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-5 shadow-2xl shadow-black/30 backdrop-blur">
      <p className="text-sm text-slate-400">{label}</p>
      <p className="mt-2 text-3xl font-bold text-white">{value}</p>
      <p className="mt-1 text-xs text-slate-500">{sub}</p>
    </div>
  );
}

function TextInput({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  required = false,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-slate-300">
        {label}
      </label>
      <input
        type={type}
        required={required}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-500 focus:border-[#2EC4B6]/60"
      />
    </div>
  );
}

function NumberInput({
  label,
  value,
  onChange,
}: {
  label: string;
  value: number;
  onChange: (value: number) => void;
}) {
  return (
    <div>
      <label className="mb-2 block text-xs font-medium text-slate-300">
        {label}
      </label>
      <input
        type="number"
        min={0}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        className="w-full rounded-2xl border border-white/10 bg-black/30 px-3 py-2.5 text-sm text-white outline-none focus:border-[#2EC4B6]/60"
      />
    </div>
  );
}

function EditableLimit({
  label,
  used,
  value,
  onChange,
}: {
  label: string;
  used: number;
  value: number;
  onChange: (value: number) => void;
}) {
  const percent = value > 0 ? Math.min(100, Math.round((used / value) * 100)) : 0;

  return (
    <div className="rounded-2xl border border-white/10 bg-black/30 p-4">
      <div className="mb-2 flex items-center justify-between gap-3">
        <label className="text-sm font-medium text-slate-300">{label}</label>
        <span className="text-xs text-slate-500">
          Used {used} / {value}
        </span>
      </div>

      <input
        type="number"
        min={0}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        className="w-full rounded-xl border border-white/10 bg-black/30 px-3 py-2 text-sm text-white outline-none focus:border-[#2EC4B6]/60"
      />

      <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10">
        <div
          className="h-full rounded-full bg-[#2EC4B6]"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}

function ReadOnlyField({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-black/30 p-4">
      <p className="text-xs text-slate-500">{label}</p>
      <p className="mt-1 text-sm font-medium text-slate-200">{value}</p>
    </div>
  );
}

function formatNumber(value: number) {
  return new Intl.NumberFormat(
    "en-US"
  ).format(value);
}

function formatDate(value: string) {
  if (!value || value === "None") return "-";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;

  return date.toLocaleString();
}