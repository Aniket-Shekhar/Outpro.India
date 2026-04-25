"use client";

import { useEffect, useMemo, useState } from "react";
import { fetchAdminLeads, fetchAdminStatus, fetchAdminSubscribers } from "@/lib/adminApi";

const STORAGE_KEY = "outpro_admin_key";

function formatDate(value) {
  if (!value) return "-";
  return new Date(value).toLocaleString();
}

function Pagination({ page, totalPages, onChange }) {
  return (
    <div className="mt-4 flex items-center justify-between">
      <button
        onClick={() => onChange(Math.max(page - 1, 1))}
        disabled={page <= 1}
        className="rounded-lg border border-slate-300 px-4 py-2 text-sm disabled:opacity-50"
      >
        Previous
      </button>
      <p className="text-sm text-slate-600">
        Page {page} of {totalPages}
      </p>
      <button
        onClick={() => onChange(Math.min(page + 1, totalPages))}
        disabled={page >= totalPages}
        className="rounded-lg border border-slate-300 px-4 py-2 text-sm disabled:opacity-50"
      >
        Next
      </button>
    </div>
  );
}

export default function AdminDashboard() {
  const [apiKey, setApiKey] = useState("");
  const [activeTab, setActiveTab] = useState("leads");
  const [status, setStatus] = useState(null);
  const [leads, setLeads] = useState([]);
  const [subscribers, setSubscribers] = useState([]);
  const [leadsPagination, setLeadsPagination] = useState({ page: 1, totalPages: 1, total: 0 });
  const [subscribersPagination, setSubscribersPagination] = useState({ page: 1, totalPages: 1, total: 0 });
  const [leadsSearch, setLeadsSearch] = useState("");
  const [subscribersSearch, setSubscribersSearch] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored) setApiKey(stored);
  }, []);

  async function loadStatus(key) {
    const response = await fetchAdminStatus(key);
    setStatus(response);
  }

  async function loadLeads(key, page = 1, search = leadsSearch) {
    const response = await fetchAdminLeads(key, page, 10, search);
    setLeads(response.data || []);
    setLeadsPagination(response.pagination || { page: 1, totalPages: 1, total: 0 });
  }

  async function loadSubscribers(key, page = 1, search = subscribersSearch) {
    const response = await fetchAdminSubscribers(key, page, 20, search);
    setSubscribers(response.data || []);
    setSubscribersPagination(response.pagination || { page: 1, totalPages: 1, total: 0 });
  }

  async function refreshAll(key) {
    if (!key) {
      setError("Enter admin API key first.");
      return;
    }

    setLoading(true);
    setError("");
    try {
      await Promise.all([loadStatus(key), loadLeads(key, 1, leadsSearch), loadSubscribers(key, 1, subscribersSearch)]);
      window.localStorage.setItem(STORAGE_KEY, key);
    } catch (loadError) {
      setError(loadError.message || "Failed to load admin data.");
    } finally {
      setLoading(false);
    }
  }

  const totalLeads = useMemo(() => leadsPagination.total || 0, [leadsPagination.total]);
  const totalSubscribers = useMemo(() => subscribersPagination.total || 0, [subscribersPagination.total]);

  return (
    <section className="section-padding">
      <div className="container-shell">
        <div className="rounded-2xl bg-white p-6 shadow-premium sm:p-8">
          <h1 className="text-3xl font-semibold text-brand-dark">Admin Dashboard</h1>
          <p className="mt-2 text-slate-600">Manage MongoDB leads/subscribers and monitor DB health in one view.</p>

          <div className="mt-6 grid gap-3 sm:grid-cols-[1fr_auto_auto]">
            <input
              value={apiKey}
              onChange={(event) => setApiKey(event.target.value)}
              type="password"
              placeholder="Enter ADMIN_API_KEY"
              className="rounded-xl border border-slate-300 px-4 py-3"
            />
            <button
              onClick={() => refreshAll(apiKey)}
              disabled={loading}
              className="rounded-xl bg-brand-primary px-5 py-3 font-semibold text-white disabled:opacity-70"
            >
              {loading ? "Loading..." : "Load Data"}
            </button>
            <button
              onClick={() => {
                window.localStorage.removeItem(STORAGE_KEY);
                setApiKey("");
              }}
              className="rounded-xl border border-slate-300 px-5 py-3 font-semibold"
            >
              Clear Key
            </button>
          </div>

          {error ? <p className="mt-4 text-sm font-medium text-red-600">{error}</p> : null}

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-sm text-slate-600">MongoDB State</p>
              <p className="mt-1 text-lg font-semibold text-brand-dark">{status?.mongodb?.state || "-"}</p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-sm text-slate-600">Total Leads</p>
              <p className="mt-1 text-lg font-semibold text-brand-dark">{status?.collections?.contactLeads ?? totalLeads}</p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-sm text-slate-600">Total Subscribers</p>
              <p className="mt-1 text-lg font-semibold text-brand-dark">
                {status?.collections?.newsletterSubscribers ?? totalSubscribers}
              </p>
            </div>
          </div>

          <div className="mt-8 flex gap-3">
            <button
              onClick={() => setActiveTab("leads")}
              className={`rounded-full px-5 py-2 text-sm font-semibold ${
                activeTab === "leads" ? "bg-brand-primary text-white" : "bg-slate-100 text-slate-700"
              }`}
            >
              Leads
            </button>
            <button
              onClick={() => setActiveTab("subscribers")}
              className={`rounded-full px-5 py-2 text-sm font-semibold ${
                activeTab === "subscribers" ? "bg-brand-primary text-white" : "bg-slate-100 text-slate-700"
              }`}
            >
              Subscribers
            </button>
          </div>

          {activeTab === "leads" ? (
            <div className="mt-6">
              <div className="flex flex-wrap gap-3">
                <input
                  value={leadsSearch}
                  onChange={(event) => setLeadsSearch(event.target.value)}
                  placeholder="Search name, email, message"
                  className="min-w-64 flex-1 rounded-xl border border-slate-300 px-4 py-3"
                />
                <button
                  onClick={() => loadLeads(apiKey, 1, leadsSearch)}
                  className="rounded-xl border border-slate-300 px-5 py-3 text-sm font-semibold"
                >
                  Search
                </button>
              </div>

              <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200">
                <table className="min-w-full text-sm">
                  <thead className="bg-slate-50 text-left">
                    <tr>
                      <th className="px-4 py-3">Name</th>
                      <th className="px-4 py-3">Email</th>
                      <th className="px-4 py-3">Message</th>
                      <th className="px-4 py-3">Created</th>
                    </tr>
                  </thead>
                  <tbody>
                    {leads.map((item) => (
                      <tr key={item._id} className="border-t border-slate-100">
                        <td className="px-4 py-3 font-medium">{item.name}</td>
                        <td className="px-4 py-3 text-slate-700">{item.email}</td>
                        <td className="max-w-xl truncate px-4 py-3 text-slate-600">{item.message}</td>
                        <td className="px-4 py-3 text-slate-500">{formatDate(item.createdAt)}</td>
                      </tr>
                    ))}
                    {leads.length === 0 ? (
                      <tr>
                        <td className="px-4 py-6 text-slate-500" colSpan={4}>
                          No leads found.
                        </td>
                      </tr>
                    ) : null}
                  </tbody>
                </table>
              </div>
              <Pagination
                page={leadsPagination.page || 1}
                totalPages={leadsPagination.totalPages || 1}
                onChange={(page) => loadLeads(apiKey, page, leadsSearch)}
              />
            </div>
          ) : (
            <div className="mt-6">
              <div className="flex flex-wrap gap-3">
                <input
                  value={subscribersSearch}
                  onChange={(event) => setSubscribersSearch(event.target.value)}
                  placeholder="Search email"
                  className="min-w-64 flex-1 rounded-xl border border-slate-300 px-4 py-3"
                />
                <button
                  onClick={() => loadSubscribers(apiKey, 1, subscribersSearch)}
                  className="rounded-xl border border-slate-300 px-5 py-3 text-sm font-semibold"
                >
                  Search
                </button>
              </div>

              <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200">
                <table className="min-w-full text-sm">
                  <thead className="bg-slate-50 text-left">
                    <tr>
                      <th className="px-4 py-3">Email</th>
                      <th className="px-4 py-3">Created</th>
                    </tr>
                  </thead>
                  <tbody>
                    {subscribers.map((item) => (
                      <tr key={item._id} className="border-t border-slate-100">
                        <td className="px-4 py-3 font-medium text-slate-700">{item.email}</td>
                        <td className="px-4 py-3 text-slate-500">{formatDate(item.createdAt)}</td>
                      </tr>
                    ))}
                    {subscribers.length === 0 ? (
                      <tr>
                        <td className="px-4 py-6 text-slate-500" colSpan={2}>
                          No subscribers found.
                        </td>
                      </tr>
                    ) : null}
                  </tbody>
                </table>
              </div>
              <Pagination
                page={subscribersPagination.page || 1}
                totalPages={subscribersPagination.totalPages || 1}
                onChange={(page) => loadSubscribers(apiKey, page, subscribersSearch)}
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
