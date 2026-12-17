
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



"use client";

import { useCallback, useEffect, useState } from "react";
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

type AnalyticsData = {
  poll: {
    question: string;
    status: string;
  };
  totalVotes: number;
  leadingOption: string | null;
  distribution: {
    option: string;
    count: number;
    percentage: number;
  }[];
  activity: {
    date: string;
    count: number;
  }[];
  responses: {
    id: string;
    participant: string | null;
    option: string;
    createdAt: string;
  }[];
  pagination: {
    page: number;
    totalPages: number;
    total: number;
  };
};

export default function AnalyticsPage({
  params,
}: {
  params: { id: string };
}) {
  const [data, setData] = useState<AnalyticsData | null>(null);
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadAnalytics = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const query = new URLSearchParams({
        page: String(page),
        limit: "10",
      });

      if (from) query.set("from", from);
      if (to) query.set("to", to);

      const response = await fetch(
        `/api/polls/${params.id}/analytics?${query.toString()}`
      );

      if (!response.ok) throw new Error("Could not load analytics");

      setData(await response.json());
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }, [params.id, page, from, to]);

  useEffect(() => {
    loadAnalytics();
  }, [loadAnalytics]);

  function applyFilter() {
    setPage(1);
    // The effect will load the updated filter when state changes.
  }

  return (
    <main className="min-h-screen bg-slate-100 p-5">
      <div className="mx-auto max-w-6xl">
        <header className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold">Poll Analytics</h1>
            <p className="mt-1 text-slate-600">
              {data?.poll.question || "Poll performance and responses"}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              onClick={loadAnalytics}
              className="rounded-lg border bg-white px-4 py-2"
            >
              Refresh
            </button>
            <a
              href={`/api/polls/${params.id}/export`}
              className="rounded-lg bg-blue-600 px-4 py-2 text-white"
            >
              Export CSV
            </a>
          </div>
        </header>

        <section className="mb-5 flex flex-wrap items-end gap-3 rounded-xl bg-white p-4 shadow-sm">
          <label className="text-sm">
            From
            <input
              type="date"
              value={from}
              onChange={(e) => setFrom(e.target.value)}
              className="mt-1 block rounded-lg border p-2"
            />
          </label>

          <label className="text-sm">
            To
            <input
              type="date"
              value={to}
              onChange={(e) => setTo(e.target.value)}
              className="mt-1 block rounded-lg border p-2"
            />
          </label>

          <button
            onClick={applyFilter}
            className="rounded-lg bg-slate-900 px-5 py-2 text-white"
          >
            Apply Filter
          </button>

          <button
            onClick={() => {
              setFrom("");
              setTo("");
              setPage(1);
            }}
            className="rounded-lg border px-4 py-2"
          >
            Clear
          </button>
        </section>

        {error && (
          <p className="mb-4 rounded-lg bg-red-100 p-3 text-red-700">
            {error}
          </p>
        )}

        {loading && <p className="mb-4">Loading analytics...</p>}

        {data && (
          <>
            <section className="mb-6 grid gap-4 sm:grid-cols-3">
              <div className="rounded-xl bg-white p-5 shadow-sm">
                <p className="text-sm text-slate-500">Total votes</p>
                <p className="mt-2 text-3xl font-bold">{data.totalVotes}</p>
              </div>

              <div className="rounded-xl bg-white p-5 shadow-sm">
                <p className="text-sm text-slate-500">Leading choice</p>
                <p className="mt-2 text-xl font-bold">
                  {data.leadingOption || "No votes yet"}
                </p>
              </div>

              <div className="rounded-xl bg-white p-5 shadow-sm">
                <p className="text-sm text-slate-500">Poll status</p>
                <p className="mt-2 text-2xl font-bold">{data.poll.status}</p>
              </div>
            </section>

            <section className="mb-6 grid gap-5 lg:grid-cols-2">
              <div className="rounded-xl bg-white p-5 shadow-sm">
                <h2 className="mb-4 font-bold">Vote Distribution</h2>
                <div className="h-72">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data.distribution}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="option" />
                      <YAxis allowDecimals={false} />
                      <Tooltip />
                      <Bar dataKey="count" fill="#2563eb" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="rounded-xl bg-white p-5 shadow-sm">
                <h2 className="mb-4 font-bold">Activity Over Time</h2>
                <div className="h-72">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={data.activity}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="date" />
                      <YAxis allowDecimals={false} />
                      <Tooltip />
                      <Line
                        type="monotone"
                        dataKey="count"
                        stroke="#16a34a"
                        strokeWidth={2}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </section>

            <section className="rounded-xl bg-white p-5 shadow-sm">
              <h2 className="mb-4 font-bold">Recent Responses</h2>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b text-slate-500">
                      <th className="p-3">Participant</th>
                      <th className="p-3">Selected option</th>
                      <th className="p-3">Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.responses.map((vote) => (
                      <tr key={vote.id} className="border-b">
                        <td className="p-3">
                          {vote.participant || "Anonymous"}
                        </td>
                        <td className="p-3">{vote.option}</td>
                        <td className="p-3">
                          {new Date(vote.createdAt).toLocaleString()}
                        </td>
                      </tr>
                    ))}
                    {data.responses.length === 0 && (
                      <tr>
                        <td colSpan={3} className="p-5 text-center">
                          No responses found.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              <div className="mt-5 flex items-center justify-between">
                <p className="text-sm text-slate-500">
                  Page {data.pagination.page} of{" "}
                  {Math.max(1, data.pagination.totalPages)}
                </p>
                <div className="flex gap-2">
                  <button
                    disabled={page <= 1}
                    onClick={() => setPage((p) => p - 1)}
                    className="rounded-lg border px-4 py-2 disabled:opacity-30"
                  >
                    Previous
                  </button>
                  <button
                    disabled={page >= data.pagination.totalPages}
                    onClick={() => setPage((p) => p + 1)}
                    className="rounded-lg border px-4 py-2 disabled:opacity-30"
                  >
                    Next
                  </button>
                </div>
              </div>
            </section>
          </>
        )}
      </div>
    </main>
  );
}
