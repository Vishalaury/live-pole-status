
// "use client";

// import { useEffect, useState } from "react";
// import { useParams } from "next/navigation";
// import {
//   BarChart, Bar, XAxis, YAxis, Tooltip,
//   ResponsiveContainer, LineChart, Line
// } from "recharts";

// export default function AnalyticsPage() {
//   const params = useParams();
//   const id = params.id as string;

//   const [data, setData] = useState<any>(null);
//   const [page, setPage] = useState(1);
//   const [from, setFrom] = useState("");
//   const [to, setTo] = useState("");

//   async function load() {
//     const query = new URLSearchParams();
//     if (from) query.set("from", from);
//     if (to) query.set("to", to);

//     const res = await fetch(`/api/polls/${id}/analytics?${query}`);
//     if (res.ok) setData(await res.json());
//   }

//   useEffect(() => {
//     load();
//   }, [id]);

//   if (!data) return <main className="p-10">Loading analytics...</main>;

//   const rows = data.responses.slice((page - 1) * 10, page * 10);

//   return (
//     <main className="min-h-screen bg-slate-100 p-6 md:p-10">
//       <div className="mx-auto max-w-6xl">
//         <div className="flex flex-wrap items-center justify-between gap-4">
//           <h1 className="text-3xl font-bold">Poll Analytics</h1>
//           <div className="flex gap-2">
//             <button onClick={load} className="rounded-lg bg-blue-600 px-4 py-2 text-white">
//               Refresh
//             </button>
//             <a href={`/api/polls/${id}/export`}
//               className="rounded-lg bg-slate-800 px-4 py-2 text-white">
//               Export CSV
//             </a>
//           </div>
//         </div>

//         <div className="my-6 flex flex-wrap gap-3">
//           <input type="date" className="field w-auto" value={from}
//             onChange={e => setFrom(e.target.value)} />
//           <input type="date" className="field w-auto" value={to}
//             onChange={e => setTo(e.target.value)} />
//           <button onClick={load} className="rounded-lg bg-white px-4 py-2">
//             Apply Filter
//           </button>
//         </div>

//         <div className="grid gap-4 md:grid-cols-3">
//           <div className="stat">
//             <p>Total Votes</p>
//             <h2>{data.total}</h2>
//           </div>
//           <div className="stat">
//             <p>Leading Choice</p>
//             <h2>{data.leading || "No votes"}</h2>
//           </div>
//           <div className="stat">
//             <p>Poll Status</p>
//             <h2>{data.status}</h2>
//           </div>
//         </div>

//         <div className="mt-6 grid gap-6 lg:grid-cols-2">
//           <section className="rounded-xl bg-white p-5">
//             <h2 className="mb-5 font-bold">Vote Distribution</h2>
//             <ResponsiveContainer width="100%" height={280}>
//               <BarChart data={data.distribution}>
//                 <XAxis dataKey="option" />
//                 <YAxis allowDecimals={false} />
//                 <Tooltip />
//                 <Bar dataKey="votes" fill="#2563eb" />
//               </BarChart>
//             </ResponsiveContainer>
//           </section>

//           <section className="rounded-xl bg-white p-5">
//             <h2 className="mb-5 font-bold">Voting Activity</h2>
//             <ResponsiveContainer width="100%" height={280}>
//               <LineChart data={data.activity}>
//                 <XAxis dataKey="date" />
//                 <YAxis allowDecimals={false} />
//                 <Tooltip />
//                 <Line dataKey="votes" stroke="#16a34a" />
//               </LineChart>
//             </ResponsiveContainer>
//           </section>
//         </div>

//         <section className="mt-6 overflow-x-auto rounded-xl bg-white p-5">
//           <h2 className="mb-5 text-xl font-bold">Recent Responses</h2>
//           <table className="w-full text-left text-sm">
//             <thead>
//               <tr className="border-b">
//                 <th className="p-3">Participant</th>
//                 <th className="p-3">Answer</th>
//                 <th className="p-3">Date</th>
//               </tr>
//             </thead>
//             <tbody>
//               {rows.map((v: any) => (
//                 <tr key={v.id} className="border-b">
//                   <td className="p-3">{v.participant}</td>
//                   <td className="p-3">{v.option}</td>
//                   <td className="p-3">{new Date(v.createdAt).toLocaleString()}</td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>

//           <div className="mt-4 flex items-center gap-4">
//             <button disabled={page === 1} onClick={() => setPage(p => p - 1)}
//               className="rounded bg-slate-200 px-4 py-2 disabled:opacity-30">
//               Previous
//             </button>
//             <span>Page {page}</span>
//             <button disabled={page * 10 >= data.responses.length}
//               onClick={() => setPage(p => p + 1)}
//               className="rounded bg-slate-200 px-4 py-2 disabled:opacity-30">
//               Next
//             </button>
//           </div>
//         </section>
//       </div>
//     </main>
//   );
// }



// "use client";

// import { useCallback, useEffect, useState } from "react";
// import {
//   BarChart,
//   Bar,
//   XAxis,
//   YAxis,
//   Tooltip,
//   CartesianGrid,
//   ResponsiveContainer,
//   LineChart,
//   Line,
// } from "recharts";

// type AnalyticsData = {
//   poll: {
//     question: string;
//     status: string;
//   };
//   totalVotes: number;
//   leadingOption: string | null;
//   distribution: {
//     option: string;
//     count: number;
//     percentage: number;
//   }[];
//   activity: {
//     date: string;
//     count: number;
//   }[];
//   responses: {
//     id: string;
//     participant: string | null;
//     option: string;
//     createdAt: string;
//   }[];
//   pagination: {
//     page: number;
//     totalPages: number;
//     total: number;
//   };
// };

// export default function AnalyticsPage({
//   params,
// }: {
//   params: { id: string };
// }) {
//   const [data, setData] = useState<AnalyticsData | null>(null);
//   const [from, setFrom] = useState("");
//   const [to, setTo] = useState("");
//   const [page, setPage] = useState(1);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   const loadAnalytics = useCallback(async () => {
//     setLoading(true);
//     setError("");

//     try {
//       const query = new URLSearchParams({
//         page: String(page),
//         limit: "10",
//       });

//       if (from) query.set("from", from);
//       if (to) query.set("to", to);

//       const response = await fetch(
//         `/api/polls/${params.id}/analytics?${query.toString()}`
//       );

//       if (!response.ok) throw new Error("Could not load analytics");

//       setData(await response.json());
//     } catch (err) {
//       setError(err instanceof Error ? err.message : "Something went wrong");
//     } finally {
//       setLoading(false);
//     }
//   }, [params.id, page, from, to]);

//   useEffect(() => {
//     loadAnalytics();
//   }, [loadAnalytics]);

//   function applyFilter() {
//     setPage(1);
//     // The effect will load the updated filter when state changes.
//   }

//   return (
//     <main className="min-h-screen bg-slate-100 p-5">
//       <div className="mx-auto max-w-6xl">
//         <header className="mb-6 flex flex-wrap items-center justify-between gap-3">
//           <div>
//             <h1 className="text-2xl font-bold">Poll Analytics</h1>
//             <p className="mt-1 text-slate-600">
//               {data?.poll.question || "Poll performance and responses"}
//             </p>
//           </div>

//           <div className="flex flex-wrap gap-2">
//             <button
//               onClick={loadAnalytics}
//               className="rounded-lg border bg-white px-4 py-2"
//             >
//               Refresh
//             </button>
//             <a
//               href={`/api/polls/${params.id}/export`}
//               className="rounded-lg bg-blue-600 px-4 py-2 text-white"
//             >
//               Export CSV
//             </a>
//           </div>
//         </header>

//         <section className="mb-5 flex flex-wrap items-end gap-3 rounded-xl bg-white p-4 shadow-sm">
//           <label className="text-sm">
//             From
//             <input
//               type="date"
//               value={from}
//               onChange={(e) => setFrom(e.target.value)}
//               className="mt-1 block rounded-lg border p-2"
//             />
//           </label>

//           <label className="text-sm">
//             To
//             <input
//               type="date"
//               value={to}
//               onChange={(e) => setTo(e.target.value)}
//               className="mt-1 block rounded-lg border p-2"
//             />
//           </label>

//           <button
//             onClick={applyFilter}
//             className="rounded-lg bg-slate-900 px-5 py-2 text-white"
//           >
//             Apply Filter
//           </button>

//           <button
//             onClick={() => {
//               setFrom("");
//               setTo("");
//               setPage(1);
//             }}
//             className="rounded-lg border px-4 py-2"
//           >
//             Clear
//           </button>
//         </section>

//         {error && (
//           <p className="mb-4 rounded-lg bg-red-100 p-3 text-red-700">
//             {error}
//           </p>
//         )}

//         {loading && <p className="mb-4">Loading analytics...</p>}

//         {data && (
//           <>
//             <section className="mb-6 grid gap-4 sm:grid-cols-3">
//               <div className="rounded-xl bg-white p-5 shadow-sm">
//                 <p className="text-sm text-slate-500">Total votes</p>
//                 <p className="mt-2 text-3xl font-bold">{data.totalVotes}</p>
//               </div>

//               <div className="rounded-xl bg-white p-5 shadow-sm">
//                 <p className="text-sm text-slate-500">Leading choice</p>
//                 <p className="mt-2 text-xl font-bold">
//                   {data.leadingOption || "No votes yet"}
//                 </p>
//               </div>

//               <div className="rounded-xl bg-white p-5 shadow-sm">
//                 <p className="text-sm text-slate-500">Poll status</p>
//                 <p className="mt-2 text-2xl font-bold">{data.poll.status}</p>
//               </div>
//             </section>

//             <section className="mb-6 grid gap-5 lg:grid-cols-2">
//               <div className="rounded-xl bg-white p-5 shadow-sm">
//                 <h2 className="mb-4 font-bold">Vote Distribution</h2>
//                 <div className="h-72">
//                   <ResponsiveContainer width="100%" height="100%">
//                     <BarChart data={data.distribution}>
//                       <CartesianGrid strokeDasharray="3 3" />
//                       <XAxis dataKey="option" />
//                       <YAxis allowDecimals={false} />
//                       <Tooltip />
//                       <Bar dataKey="count" fill="#2563eb" />
//                     </BarChart>
//                   </ResponsiveContainer>
//                 </div>
//               </div>

//               <div className="rounded-xl bg-white p-5 shadow-sm">
//                 <h2 className="mb-4 font-bold">Activity Over Time</h2>
//                 <div className="h-72">
//                   <ResponsiveContainer width="100%" height="100%">
//                     <LineChart data={data.activity}>
//                       <CartesianGrid strokeDasharray="3 3" />
//                       <XAxis dataKey="date" />
//                       <YAxis allowDecimals={false} />
//                       <Tooltip />
//                       <Line
//                         type="monotone"
//                         dataKey="count"
//                         stroke="#16a34a"
//                         strokeWidth={2}
//                       />
//                     </LineChart>
//                   </ResponsiveContainer>
//                 </div>
//               </div>
//             </section>

//             <section className="rounded-xl bg-white p-5 shadow-sm">
//               <h2 className="mb-4 font-bold">Recent Responses</h2>

//               <div className="overflow-x-auto">
//                 <table className="w-full text-left text-sm">
//                   <thead>
//                     <tr className="border-b text-slate-500">
//                       <th className="p-3">Participant</th>
//                       <th className="p-3">Selected option</th>
//                       <th className="p-3">Date</th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {data.responses.map((vote) => (
//                       <tr key={vote.id} className="border-b">
//                         <td className="p-3">
//                           {vote.participant || "Anonymous"}
//                         </td>
//                         <td className="p-3">{vote.option}</td>
//                         <td className="p-3">
//                           {new Date(vote.createdAt).toLocaleString()}
//                         </td>
//                       </tr>
//                     ))}
//                     {data.responses.length === 0 && (
//                       <tr>
//                         <td colSpan={3} className="p-5 text-center">
//                           No responses found.
//                         </td>
//                       </tr>
//                     )}
//                   </tbody>
//                 </table>
//               </div>

//               <div className="mt-5 flex items-center justify-between">
//                 <p className="text-sm text-slate-500">
//                   Page {data.pagination.page} of{" "}
//                   {Math.max(1, data.pagination.totalPages)}
//                 </p>
//                 <div className="flex gap-2">
//                   <button
//                     disabled={page <= 1}
//                     onClick={() => setPage((p) => p - 1)}
//                     className="rounded-lg border px-4 py-2 disabled:opacity-30"
//                   >
//                     Previous
//                   </button>
//                   <button
//                     disabled={page >= data.pagination.totalPages}
//                     onClick={() => setPage((p) => p + 1)}
//                     className="rounded-lg border px-4 py-2 disabled:opacity-30"
//                   >
//                     Next
//                   </button>
//                 </div>
//               </div>
//             </section>
//           </>
//         )}
//       </div>
//     </main>
//   );
// }



"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
  LineChart,
  Line,
} from "recharts";
import {
  Activity,
  ArrowLeft,
  Calendar,
  ChartColumn,
  Check,
  ChevronLeft,
  ChevronRight,
  CircleAlert,
  Copy,
  Download,
  ExternalLink,
  Pause,
  Pencil,
  Radio,
  RefreshCw,
  Trophy,
  Users,
  X,
} from "lucide-react";

type DistributionItem = {
  option: string;
  count: number;
  percentage: number;
  archived?: boolean;
};

type ActivityItem = {
  date: string;
  count: number;
};

type AnalyticsData = {
  poll: {
    id: string;
    question: string;
    status: "LIVE" | "PAUSED" | string;
    createdAt?: string;
  };
  totalVotes: number;
  leadingOption: string | null;
  leadingOptions?: string[];
  isTie?: boolean;
  leadingCount?: number;
  distribution: DistributionItem[];
  activity: ActivityItem[];
  responses: {
    id: string;
    participant: string | null;
    option: string;
    createdAt: string;
  }[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
};

function DistributionTooltip({
  active,
  payload,
}: {
  active?: boolean;
  payload?: Array<{ payload?: DistributionItem }>;
}) {
  if (!active || !payload?.length || !payload[0]?.payload) return null;
  const item = payload[0].payload;
  return (
    <div className="rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs shadow-lg">
      <p className="font-bold text-slate-900">
        {item.option}
        {item.archived ? " (removed)" : ""}
      </p>
      <p className="mt-1 text-slate-600">
        Votes: <span className="font-semibold text-slate-900">{item.count}</span>{" "}
        ({item.percentage}%)
      </p>
    </div>
  );
}

function ActivityTooltip({
  active,
  payload,
}: {
  active?: boolean;
  payload?: Array<{ payload?: ActivityItem }>;
}) {
  if (!active || !payload?.length || !payload[0]?.payload) return null;
  const item = payload[0].payload;
  return (
    <div className="rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs shadow-lg">
      <p className="font-bold text-slate-900">{item.date}</p>
      <p className="mt-1 text-slate-600">
        Responses:{" "}
        <span className="font-semibold text-emerald-700">{item.count}</span>
      </p>
    </div>
  );
}

export default function AnalyticsPage({
  params,
}: {
  params: { id: string };
}) {
  const [data, setData] = useState<AnalyticsData | null>(null);

  const [fromInput, setFromInput] = useState("");
  const [toInput, setToInput] = useState("");
  const [appliedFrom, setAppliedFrom] = useState("");
  const [appliedTo, setAppliedTo] = useState("");

  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const loadAnalytics = useCallback(
    async (isRefresh = false) => {
      if (isRefresh) setRefreshing(true);
      else setLoading(true);
      setError("");

      try {
        const query = new URLSearchParams({
          page: String(page),
          limit: "10",
        });

        if (appliedFrom) query.set("from", appliedFrom);
        if (appliedTo) query.set("to", appliedTo);

        const response = await fetch(
          `/api/polls/${params.id}/analytics?${query.toString()}`,
          { cache: "no-store" }
        );
        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.error || "Could not load analytics");
        }

        setData(result);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Something went wrong");
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [params.id, page, appliedFrom, appliedTo]
  );

  useEffect(() => {
    loadAnalytics(false);
  }, [loadAnalytics]);

  const hasActiveFilter = Boolean(appliedFrom || appliedTo);

  const exportUrl = useMemo(() => {
    const query = new URLSearchParams();
    if (appliedFrom) query.set("from", appliedFrom);
    if (appliedTo) query.set("to", appliedTo);
    const qs = query.toString();
    return `/api/polls/${params.id}/export${qs ? `?${qs}` : ""}`;
  }, [params.id, appliedFrom, appliedTo]);

  function handleApplyFilter() {
    if (fromInput && toInput && fromInput > toInput) {
      setError("'From' date cannot be after 'To' date.");
      return;
    }
    setError("");
    setPage(1);
    setAppliedFrom(fromInput);
    setAppliedTo(toInput);
  }

  function handleClearFilter() {
    setError("");
    setFromInput("");
    setToInput("");
    setAppliedFrom("");
    setAppliedTo("");
    setPage(1);
  }

  async function copyShareLink() {
    const url = `${window.location.origin}/poll/${params.id}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setError("Could not copy link automatically.");
    }
  }

  const archivedOptions = useMemo(
    () =>
      new Set(
        (data?.distribution || [])
          .filter((item) => item.archived)
          .map((item) => item.option)
      ),
    [data]
  );

  const startItem =
    data && data.totalVotes > 0
      ? (data.pagination.page - 1) * data.pagination.limit + 1
      : 0;
  const endItem =
    data && data.totalVotes > 0
      ? Math.min(
          data.pagination.page * data.pagination.limit,
          data.pagination.total
        )
      : 0;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Header */}
      <header className="sticky top-0 z-20 border-b border-slate-200/80 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <Link
              href="/"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
              aria-label="Back to dashboard"
            >
              <ArrowLeft className="h-4 w-4" />
            </Link>

            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Poll Analytics
                </span>
                {data && (
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                      data.poll.status === "LIVE"
                        ? "bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-200"
                        : "bg-amber-50 text-amber-800 ring-1 ring-inset ring-amber-200"
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        data.poll.status === "LIVE"
                          ? "animate-pulse bg-emerald-500"
                          : "bg-amber-500"
                      }`}
                    />
                    {data.poll.status}
                  </span>
                )}
              </div>
              <h1 className="truncate text-base font-bold tracking-tight text-slate-900 sm:text-lg">
                {data?.poll.question || "Performance & Responses"}
              </h1>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={copyShareLink}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition ${
                copied
                  ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                  : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
              }`}
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  Copy Link
                </>
              )}
            </button>

            <Link
              href={`/poll/${params.id}`}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              View
            </Link>

            <Link
              href={`/edit/${params.id}`}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              <Pencil className="h-3.5 w-3.5" />
              Edit
            </Link>

            <button
              type="button"
              onClick={() => loadAnalytics(true)}
              disabled={refreshing || loading}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-50"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${refreshing ? "animate-spin" : ""}`}
              />
              Refresh
            </button>

            <a
              href={exportUrl}
              className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-slate-800"
            >
              <Download className="h-3.5 w-3.5" />
              Export CSV
            </a>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
        {/* Date Filter */}
        <section className="mb-5 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="flex flex-wrap items-end gap-3">
              <div>
                <label
                  htmlFor="filter-from"
                  className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-slate-600"
                >
                  <Calendar className="h-3.5 w-3.5 text-slate-400" />
                  From date
                </label>
                <input
                  id="filter-from"
                  type="date"
                  value={fromInput}
                  onChange={(e) => setFromInput(e.target.value)}
                  className="rounded-xl border border-slate-200 bg-slate-50/50 px-3 py-2 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                />
              </div>

              <div>
                <label
                  htmlFor="filter-to"
                  className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-slate-600"
                >
                  <Calendar className="h-3.5 w-3.5 text-slate-400" />
                  To date
                </label>
                <input
                  id="filter-to"
                  type="date"
                  value={toInput}
                  onChange={(e) => setToInput(e.target.value)}
                  className="rounded-xl border border-slate-200 bg-slate-50/50 px-3 py-2 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                />
              </div>

              <button
                type="button"
                onClick={handleApplyFilter}
                className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
              >
                Apply Filter
              </button>

              {(hasActiveFilter || fromInput || toInput) && (
                <button
                  type="button"
                  onClick={handleClearFilter}
                  className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
                >
                  Clear
                </button>
              )}
            </div>

            {hasActiveFilter && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                Filtered: {appliedFrom || "Start"} → {appliedTo || "Today"}
              </span>
            )}
          </div>
        </section>

        {/* Error Banner */}
        {error && (
          <div className="mb-5 flex items-start justify-between gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
            <div className="flex items-start gap-2.5">
              <CircleAlert className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
              <span>{error}</span>
            </div>
            <button
              type="button"
              onClick={() => setError("")}
              className="rounded p-0.5 text-red-500 hover:bg-red-100 hover:text-red-700"
              aria-label="Dismiss error"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        )}

        {/* Loading Skeleton */}
        {loading && !data && (
          <div className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-3">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="h-28 animate-pulse rounded-2xl border border-slate-200 bg-white"
                />
              ))}
            </div>
            <div className="grid gap-5 lg:grid-cols-2">
              <div className="h-80 animate-pulse rounded-2xl border border-slate-200 bg-white" />
              <div className="h-80 animate-pulse rounded-2xl border border-slate-200 bg-white" />
            </div>
            <div className="h-64 animate-pulse rounded-2xl border border-slate-200 bg-white" />
          </div>
        )}

        {data && (
          <div className={refreshing ? "opacity-75 transition-opacity" : ""}>
            {/* Key Metrics */}
            <section className="mb-6 grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-slate-500">
                    Total votes
                  </p>
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <Users className="h-4 w-4" />
                  </span>
                </div>
                <p className="mt-3 text-3xl font-bold tracking-tight text-slate-900">
                  {data.totalVotes}
                </p>
                {hasActiveFilter && (
                  <p className="mt-1 text-xs text-slate-500">
                    Within selected date range
                  </p>
                )}
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-slate-500">
                    Leading choice
                  </p>
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                    <Trophy className="h-4 w-4" />
                  </span>
                </div>
                <p className="mt-3 truncate text-xl font-bold text-slate-900">
                  {data.leadingOption || "No votes yet"}
                </p>
                {data.leadingCount ? (
                  <p className="mt-1 text-xs text-slate-500">
                    {data.leadingCount}{" "}
                    {data.leadingCount === 1 ? "vote" : "votes"}
                    {data.isTie ? " each" : ""}
                  </p>
                ) : null}
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-slate-500">
                    Poll status
                  </p>
                  <span
                    className={`flex h-9 w-9 items-center justify-center rounded-xl ${
                      data.poll.status === "LIVE"
                        ? "bg-emerald-50 text-emerald-600"
                        : "bg-amber-50 text-amber-600"
                    }`}
                  >
                    {data.poll.status === "LIVE" ? (
                      <Radio className="h-4 w-4" />
                    ) : (
                      <Pause className="h-4 w-4" />
                    )}
                  </span>
                </div>
                <div className="mt-3">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-bold ${
                      data.poll.status === "LIVE"
                        ? "bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-200"
                        : "bg-amber-50 text-amber-800 ring-1 ring-inset ring-amber-200"
                    }`}
                  >
                    <span
                      className={`h-2 w-2 rounded-full ${
                        data.poll.status === "LIVE"
                          ? "animate-pulse bg-emerald-500"
                          : "bg-amber-500"
                      }`}
                    />
                    {data.poll.status}
                  </span>
                </div>
              </div>
            </section>

            {/* Charts */}
            <section className="mb-6 grid gap-5 lg:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                <div className="mb-4 flex items-center gap-2">
                  <ChartColumn className="h-4 w-4 text-blue-600" />
                  <h2 className="text-base font-bold text-slate-900">
                    Vote Distribution by Option
                  </h2>
                </div>

                {data.totalVotes === 0 ? (
                  <div className="flex h-72 flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 bg-slate-50/60 text-center">
                    <ChartColumn className="mb-2 h-8 w-8 text-slate-300" />
                    <p className="text-sm font-medium text-slate-600">
                      No votes recorded
                    </p>
                    <p className="mt-0.5 text-xs text-slate-400">
                      {hasActiveFilter
                        ? "Try clearing or widening your date filter."
                        : "Share the voting link to see live distribution."}
                    </p>
                  </div>
                ) : (
                  <div className="h-72">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={data.distribution}
                        margin={{ top: 8, right: 8, left: -16, bottom: 8 }}
                      >
                        <CartesianGrid
                          strokeDasharray="3 3"
                          stroke="#e2e8f0"
                          vertical={false}
                        />
                        <XAxis
                          dataKey="option"
                          tick={{ fill: "#475569", fontSize: 12 }}
                          axisLine={{ stroke: "#cbd5e1" }}
                          tickLine={false}
                          tickFormatter={(value: string) =>
                            value.length > 14
                              ? `${value.slice(0, 14)}…`
                              : value
                          }
                        />
                        <YAxis
                          allowDecimals={false}
                          tick={{ fill: "#64748b", fontSize: 12 }}
                          axisLine={false}
                          tickLine={false}
                        />
                        <Tooltip content={<DistributionTooltip />} />
                        <Bar
                          dataKey="count"
                          fill="#2563eb"
                          radius={[8, 8, 0, 0]}
                          maxBarSize={56}
                        />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                )}

                {archivedOptions.size > 0 && (
                  <p className="mt-3 text-xs text-slate-500">
                    Note: Includes historical votes for removed/renamed options.
                  </p>
                )}
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                <div className="mb-4 flex items-center gap-2">
                  <Activity className="h-4 w-4 text-emerald-600" />
                  <h2 className="text-base font-bold text-slate-900">
                    Voting Activity Over Time
                  </h2>
                </div>

                {data.activity.length === 0 ? (
                  <div className="flex h-72 flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 bg-slate-50/60 text-center">
                    <Activity className="mb-2 h-8 w-8 text-slate-300" />
                    <p className="text-sm font-medium text-slate-600">
                      No activity yet
                    </p>
                    <p className="mt-0.5 text-xs text-slate-400">
                      {hasActiveFilter
                        ? "No responses found in this date range."
                        : "Daily vote activity will appear here once votes arrive."}
                    </p>
                  </div>
                ) : (
                  <div className="h-72">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart
                        data={data.activity}
                        margin={{ top: 8, right: 12, left: -16, bottom: 8 }}
                      >
                        <CartesianGrid
                          strokeDasharray="3 3"
                          stroke="#e2e8f0"
                          vertical={false}
                        />
                        <XAxis
                          dataKey="date"
                          tick={{ fill: "#475569", fontSize: 12 }}
                          axisLine={{ stroke: "#cbd5e1" }}
                          tickLine={false}
                        />
                        <YAxis
                          allowDecimals={false}
                          tick={{ fill: "#64748b", fontSize: 12 }}
                          axisLine={false}
                          tickLine={false}
                        />
                        <Tooltip content={<ActivityTooltip />} />
                        <Line
                          type="monotone"
                          dataKey="count"
                          stroke="#059669"
                          strokeWidth={2.5}
                          dot={{ r: 4, fill: "#059669" }}
                          activeDot={{ r: 6 }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                )}
              </div>
            </section>

            {/* Recent Responses Table */}
            <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 px-5 py-4 sm:px-6">
                <div>
                  <h2 className="text-base font-bold text-slate-900">
                    Recent Responses
                  </h2>
                  <p className="text-xs text-slate-500">
                    {data.totalVotes > 0
                      ? `Showing ${startItem}–${endItem} of ${data.pagination.total} responses`
                      : "Individual submitted votes appear here."}
                  </p>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-slate-200 bg-slate-50/70 text-xs font-semibold uppercase tracking-wide text-slate-500">
                    <tr>
                      <th className="px-5 py-3 sm:px-6">Participant</th>
                      <th className="px-5 py-3">Selected Option</th>
                      <th className="px-5 py-3 sm:px-6">Submitted At</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {data.responses.map((vote) => (
                      <tr
                        key={vote.id}
                        className="transition hover:bg-slate-50/70"
                      >
                        <td className="px-5 py-3.5 font-medium text-slate-900 sm:px-6">
                          {vote.participant || (
                            <span className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-500">
                              Anonymous
                            </span>
                          )}
                        </td>
                        <td className="px-5 py-3.5">
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-semibold text-blue-700">
                            {vote.option}
                            {archivedOptions.has(vote.option) && (
                              <span className="text-[10px] font-normal text-blue-500">
                                (removed)
                              </span>
                            )}
                          </span>
                        </td>
                        <td className="px-5 py-3.5 text-xs text-slate-600 sm:px-6">
                          {new Date(vote.createdAt).toLocaleString()}
                        </td>
                      </tr>
                    ))}

                    {data.responses.length === 0 && (
                      <tr>
                        <td
                          colSpan={3}
                          className="px-5 py-12 text-center text-sm text-slate-500"
                        >
                          {hasActiveFilter
                            ? "No responses match the selected date range."
                            : "No responses yet."}
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 px-5 py-3.5 sm:px-6">
                <p className="text-xs font-medium text-slate-500">
                  Page {data.pagination.page} of{" "}
                  {Math.max(1, data.pagination.totalPages)}
                </p>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={page <= 1 || loading || refreshing}
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" />
                    Previous
                  </button>
                  <button
                    type="button"
                    disabled={
                      page >= data.pagination.totalPages ||
                      loading ||
                      refreshing
                    }
                    onClick={() => setPage((p) => p + 1)}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Next
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </section>
          </div>
        )}
      </main>
    </div>
  );
}