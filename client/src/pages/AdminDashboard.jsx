import { useCallback, useEffect, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  CircleAlert,
  Clock3,
  Eye,
  Filter,
  LoaderCircle,
  LogOut,
  Search,
  Trash2,
  UserCheck,
  Users,
  X,
  XCircle,
} from "lucide-react";
import Logo from "../components/Logo.jsx";
import Toast from "../components/Toast.jsx";
import VolunteerDetailsModal from "../components/VolunteerDetailsModal.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import api from "../lib/api.js";

const interests = [
  "Education",
  "Fundraising",
  "Social Media",
  "Event Management",
  "Content Writing",
  "Technical Support",
];
const availabilities = ["Weekdays", "Weekends", "Flexible"];
const statuses = ["Pending", "Selected", "Rejected"];
const statusStyle = {
  Pending: "bg-amber-50 text-amber-700 border-amber-100",
  Selected: "bg-emerald-50 text-emerald-700 border-emerald-100",
  Rejected: "bg-red-50 text-red-700 border-red-100",
};

export default function AdminDashboard() {
  const { admin, logout } = useAuth();
  const [volunteers, setVolunteers] = useState([]);
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    selected: 0,
    rejected: 0,
  });
  const [filters, setFilters] = useState({
    search: "",
    interest: "",
    availability: "",
    status: "",
  });
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [pagination, setPagination] = useState({ page: 1, pages: 1, total: 0 });
  const [loading, setLoading] = useState(true);
  const [actionId, setActionId] = useState("");
  const [selected, setSelected] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [toast, setToast] = useState(null);
  const [mobileFilters, setMobileFilters] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(filters.search);
      setPagination((current) => ({ ...current, page: 1 }));
    }, 350);
    return () => clearTimeout(timer);
  }, [filters.search]);

  const fetchVolunteers = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await api.get("/volunteers", {
        params: {
          search: debouncedSearch,
          interest: filters.interest,
          availability: filters.availability,
          status: filters.status,
          page: pagination.page,
          limit: 20,
        },
      });
      setVolunteers(data.volunteers);
      setStats(data.stats);
      setPagination(data.pagination);
    } catch (error) {
      setToast({
        type: "error",
        message:
          error.response?.data?.message || "Could not load volunteer records.",
      });
    } finally {
      setLoading(false);
    }
  }, [
    debouncedSearch,
    filters.interest,
    filters.availability,
    filters.status,
    pagination.page,
  ]);

  useEffect(() => {
    fetchVolunteers();
  }, [fetchVolunteers]);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => setToast(null), 4000);
    return () => clearTimeout(timer);
  }, [toast]);

  const setFilter = (name, value) => {
    setFilters((current) => ({ ...current, [name]: value }));
    if (name !== "search") {
      setPagination((current) => ({ ...current, page: 1 }));
    }
  };

  const updateStatus = async (id, status) => {
    setActionId(id);
    try {
      await api.patch(`/volunteers/${id}/status`, { status });
      setToast({ type: "success", message: `Status changed to ${status}.` });
      await fetchVolunteers();
    } catch (error) {
      setToast({
        type: "error",
        message: error.response?.data?.message || "Could not update status.",
      });
    } finally {
      setActionId("");
    }
  };

  const deleteVolunteer = async () => {
    if (!deleteTarget) return;
    setActionId(deleteTarget._id);
    try {
      await api.delete(`/volunteers/${deleteTarget._id}`);
      setDeleteTarget(null);
      setToast({ type: "success", message: "Volunteer record deleted." });
      await fetchVolunteers();
    } catch (error) {
      setToast({
        type: "error",
        message: error.response?.data?.message || "Could not delete record.",
      });
    } finally {
      setActionId("");
    }
  };

  const statCards = [
    ["Total volunteers", stats.total, Users, "bg-brand-50 text-brand-600"],
    ["Pending", stats.pending, Clock3, "bg-amber-50 text-amber-600"],
    ["Selected", stats.selected, UserCheck, "bg-emerald-50 text-emerald-600"],
    ["Rejected", stats.rejected, XCircle, "bg-red-50 text-red-600"],
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      <Toast toast={toast} onClose={() => setToast(null)} />
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex h-20 max-w-[1500px] items-center justify-between px-5 sm:px-8">
          <Logo />
          <div className="flex items-center gap-3">
            <div className="hidden text-right sm:block">
              <p className="text-xs text-slate-400">Signed in as</p>
              <p className="text-sm font-semibold text-slate-700">{admin?.email}</p>
            </div>
            <button
              type="button"
              onClick={logout}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2.5 text-sm font-semibold text-slate-600 transition hover:border-red-200 hover:bg-red-50 hover:text-red-700 sm:px-4"
            >
              <LogOut size={17} />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1500px] px-5 py-8 sm:px-8 sm:py-10">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-bold text-brand-700">Admin dashboard</p>
            <h1 className="mt-1 text-3xl font-extrabold sm:text-4xl">
              Volunteer applications
            </h1>
          </div>
          <p className="text-sm text-slate-500">
            Review and manage every application in one place.
          </p>
        </div>

        <section className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {statCards.map(([label, value, Icon, color]) => (
            <article
              key={label}
              className="flex items-center gap-4 rounded-2xl border border-slate-100 bg-white p-5 shadow-card"
            >
              <span className={`grid h-12 w-12 place-items-center rounded-xl ${color}`}>
                <Icon size={22} />
              </span>
              <div>
                <p className="font-display text-2xl font-extrabold text-ink">
                  {value}
                </p>
                <p className="text-xs font-medium text-slate-500">{label}</p>
              </div>
            </article>
          ))}
        </section>

        <section className="mt-7 overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-card">
          <div className="border-b border-slate-100 p-5 sm:p-6">
            <div className="flex gap-3">
              <div className="relative flex-1">
                <Search
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  size={18}
                />
                <input
                  value={filters.search}
                  onChange={(event) => setFilter("search", event.target.value)}
                  className="field-input pl-11"
                  placeholder="Search by name, city, or interest..."
                />
              </div>
              <button
                type="button"
                onClick={() => setMobileFilters((open) => !open)}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 text-sm font-semibold text-slate-600 lg:hidden"
              >
                {mobileFilters ? <X size={18} /> : <Filter size={18} />}
                <span className="hidden sm:inline">Filters</span>
              </button>
            </div>
            <div
              className={`${mobileFilters ? "grid" : "hidden"} mt-4 gap-3 sm:grid-cols-3 lg:grid`}
            >
              <select
                value={filters.interest}
                onChange={(event) => setFilter("interest", event.target.value)}
                className="field-input"
              >
                <option value="">All interests</option>
                {interests.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
              <select
                value={filters.availability}
                onChange={(event) =>
                  setFilter("availability", event.target.value)
                }
                className="field-input"
              >
                <option value="">All availability</option>
                {availabilities.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
              <select
                value={filters.status}
                onChange={(event) => setFilter("status", event.target.value)}
                className="field-input"
              >
                <option value="">All statuses</option>
                {statuses.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </div>
          </div>

          {loading ? (
            <div className="grid min-h-80 place-items-center">
              <div className="text-center">
                <LoaderCircle
                  className="mx-auto animate-spin text-brand-600"
                  size={32}
                />
                <p className="mt-3 text-sm">Loading applications...</p>
              </div>
            </div>
          ) : volunteers.length === 0 ? (
            <div className="grid min-h-80 place-items-center p-8 text-center">
              <div>
                <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-slate-100 text-slate-400">
                  <Users size={25} />
                </span>
                <h3 className="mt-4 text-lg font-bold">No volunteers found</h3>
                <p className="mt-2 text-sm">
                  Try changing your search or filter choices.
                </p>
              </div>
            </div>
          ) : (
            <>
              <div className="hidden overflow-x-auto lg:block">
                <table className="w-full text-left">
                  <thead className="bg-slate-50/80 text-xs uppercase tracking-wider text-slate-400">
                    <tr>
                      <th className="px-6 py-4 font-semibold">Volunteer</th>
                      <th className="px-6 py-4 font-semibold">City</th>
                      <th className="px-6 py-4 font-semibold">Interest</th>
                      <th className="px-6 py-4 font-semibold">Availability</th>
                      <th className="px-6 py-4 font-semibold">Status</th>
                      <th className="px-6 py-4 text-right font-semibold">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {volunteers.map((volunteer) => (
                      <tr key={volunteer._id} className="transition hover:bg-slate-50/60">
                        <td className="px-6 py-4">
                          <p className="text-sm font-bold text-slate-800">
                            {volunteer.name}
                          </p>
                          <p className="mt-1 text-xs text-slate-400">
                            {volunteer.email}
                          </p>
                        </td>
                        <td className="px-6 py-4 text-sm">{volunteer.city}</td>
                        <td className="px-6 py-4 text-sm">{volunteer.interest}</td>
                        <td className="px-6 py-4 text-sm">
                          {volunteer.availability}
                        </td>
                        <td className="px-6 py-4">
                          <select
                            value={volunteer.status}
                            disabled={actionId === volunteer._id}
                            onChange={(event) =>
                              updateStatus(volunteer._id, event.target.value)
                            }
                            className={`rounded-full border px-3 py-1.5 text-xs font-bold outline-none ${statusStyle[volunteer.status]}`}
                          >
                            {statuses.map((status) => (
                              <option key={status}>{status}</option>
                            ))}
                          </select>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex justify-end gap-1">
                            <button
                              type="button"
                              onClick={() => setSelected(volunteer)}
                              className="rounded-lg p-2 text-slate-400 transition hover:bg-brand-50 hover:text-brand-700"
                              aria-label={`View ${volunteer.name}`}
                            >
                              <Eye size={17} />
                            </button>
                            <button
                              type="button"
                              onClick={() => setDeleteTarget(volunteer)}
                              className="rounded-lg p-2 text-slate-400 transition hover:bg-red-50 hover:text-red-700"
                              aria-label={`Delete ${volunteer.name}`}
                            >
                              <Trash2 size={17} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="divide-y divide-slate-100 lg:hidden">
                {volunteers.map((volunteer) => (
                  <article key={volunteer._id} className="p-5">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="text-base font-bold">{volunteer.name}</h3>
                        <p className="mt-1 text-xs">{volunteer.email}</p>
                      </div>
                      <span
                        className={`rounded-full border px-2.5 py-1 text-[11px] font-bold ${statusStyle[volunteer.status]}`}
                      >
                        {volunteer.status}
                      </span>
                    </div>
                    <div className="mt-4 grid grid-cols-2 gap-3 text-xs">
                      <div>
                        <p className="text-slate-400">City</p>
                        <p className="mt-1 font-semibold text-slate-700">
                          {volunteer.city}
                        </p>
                      </div>
                      <div>
                        <p className="text-slate-400">Interest</p>
                        <p className="mt-1 font-semibold text-slate-700">
                          {volunteer.interest}
                        </p>
                      </div>
                    </div>
                    <div className="mt-4 flex gap-2">
                      <select
                        value={volunteer.status}
                        disabled={actionId === volunteer._id}
                        onChange={(event) =>
                          updateStatus(volunteer._id, event.target.value)
                        }
                        className="min-w-0 flex-1 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold outline-none"
                      >
                        {statuses.map((status) => (
                          <option key={status}>{status}</option>
                        ))}
                      </select>
                      <button
                        type="button"
                        onClick={() => setSelected(volunteer)}
                        className="rounded-lg border border-slate-200 p-2.5 text-slate-500"
                      >
                        <Eye size={16} />
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleteTarget(volunteer)}
                        className="rounded-lg border border-red-100 p-2.5 text-red-600"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </>
          )}

          {!loading && pagination.pages > 1 && (
            <div className="flex items-center justify-between border-t border-slate-100 px-5 py-4 sm:px-6">
              <p className="text-xs text-slate-500">
                Page {pagination.page} of {pagination.pages}
              </p>
              <div className="flex gap-2">
                <button
                  type="button"
                  disabled={pagination.page === 1}
                  onClick={() =>
                    setPagination((current) => ({
                      ...current,
                      page: current.page - 1,
                    }))
                  }
                  className="rounded-lg border border-slate-200 p-2 disabled:opacity-40"
                >
                  <ChevronLeft size={17} />
                </button>
                <button
                  type="button"
                  disabled={pagination.page === pagination.pages}
                  onClick={() =>
                    setPagination((current) => ({
                      ...current,
                      page: current.page + 1,
                    }))
                  }
                  className="rounded-lg border border-slate-200 p-2 disabled:opacity-40"
                >
                  <ChevronRight size={17} />
                </button>
              </div>
            </div>
          )}
        </section>
      </main>

      <VolunteerDetailsModal
        volunteer={selected}
        onClose={() => setSelected(null)}
      />

      {deleteTarget && (
        <div className="fixed inset-0 z-[100] grid place-items-center bg-ink/60 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-3xl bg-white p-7 shadow-2xl">
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-red-50 text-red-600">
              <CircleAlert size={23} />
            </span>
            <h2 className="mt-5 text-xl font-extrabold">Delete this record?</h2>
            <p className="mt-2 text-sm leading-6">
              {deleteTarget.name}&apos;s application will be permanently
              removed. This action cannot be undone.
            </p>
            <div className="mt-7 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-bold text-slate-600"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={deleteVolunteer}
                disabled={actionId === deleteTarget._id}
                className="inline-flex items-center gap-2 rounded-xl bg-red-600 px-4 py-2.5 text-sm font-bold text-white disabled:opacity-60"
              >
                {actionId === deleteTarget._id ? (
                  <LoaderCircle className="animate-spin" size={17} />
                ) : (
                  <Trash2 size={17} />
                )}
                Delete record
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
