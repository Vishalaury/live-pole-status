// import Image from "next/image";

// export default function Home() {
//   return (
//     <div className="grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20 font-[family-name:var(--font-geist-sans)]">
//       <main className="flex flex-col gap-8 row-start-2 items-center sm:items-start">
//         <Image
//           className="dark:invert"
//           src="https://nextjs.org/icons/next.svg"
//           alt="Next.js logo"
//           width={180}
//           height={38}
//           priority
//         />
//         <ol className="list-inside list-decimal text-sm text-center sm:text-left font-[family-name:var(--font-geist-mono)]">
//           <li className="mb-2">
//             Get started by editing{" "}
//             <code className="bg-black/[.05] dark:bg-white/[.06] px-1 py-0.5 rounded font-semibold">
//               src/app/page.tsx
//             </code>
//             .
//           </li>
//           <li>Save and see your changes instantly.</li>
//         </ol>

//         <div className="flex gap-4 items-center flex-col sm:flex-row">
//           <a
//             className="rounded-full border border-solid border-transparent transition-colors flex items-center justify-center bg-foreground text-background gap-2 hover:bg-[#383838] dark:hover:bg-[#ccc] text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5"
//             href="https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
//             target="_blank"
//             rel="noopener noreferrer"
//           >
//             <Image
//               className="dark:invert"
//               src="https://nextjs.org/icons/vercel.svg"
//               alt="Vercel logomark"
//               width={20}
//               height={20}
//             />
//             Deploy now
//           </a>
//           <a
//             className="rounded-full border border-solid border-black/[.08] dark:border-white/[.145] transition-colors flex items-center justify-center hover:bg-[#f2f2f2] dark:hover:bg-[#1a1a1a] hover:border-transparent text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5 sm:min-w-44"
//             href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
//             target="_blank"
//             rel="noopener noreferrer"
//           >
//             Read our docs
//           </a>
//         </div>
//       </main>
//       <footer className="row-start-3 flex gap-6 flex-wrap items-center justify-center">
//         <a
//           className="flex items-center gap-2 hover:underline hover:underline-offset-4"
//           href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
//           target="_blank"
//           rel="noopener noreferrer"
//         >
//           <Image
//             aria-hidden
//             src="https://nextjs.org/icons/file.svg"
//             alt="File icon"
//             width={16}
//             height={16}
//           />
//           Learn
//         </a>
//         <a
//           className="flex items-center gap-2 hover:underline hover:underline-offset-4"
//           href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
//           target="_blank"
//           rel="noopener noreferrer"
//         >
//           <Image
//             aria-hidden
//             src="https://nextjs.org/icons/window.svg"
//             alt="Window icon"
//             width={16}
//             height={16}
//           />
//           Examples
//         </a>
//         <a
//           className="flex items-center gap-2 hover:underline hover:underline-offset-4"
//           href="https://nextjs.org?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
//           target="_blank"
//           rel="noopener noreferrer"
//         >
//           <Image
//             aria-hidden
//             src="https://nextjs.org/icons/globe.svg"
//             alt="Globe icon"
//             width={16}
//             height={16}
//           />
//           Go to nextjs.org →
//         </a>
//       </footer>
//     </div>
//   );
// }




// "use client";

// import { useEffect, useState } from "react";
// import Link from "next/link";

// type Poll = {
//   id: string;
//   question: string;
//   status: string;
// };

// export default function Home() {
//   const [polls, setPolls] = useState<Poll[]>([]);
//   const [loading, setLoading] = useState(true);

//   async function loadPolls() {
//     try {
//       const res = await fetch("/api/polls");
//       const data = await res.json();
//       if (res.ok) setPolls(data);
//     } finally {
//       setLoading(false);
//     }
//   }

//   useEffect(() => {
//     loadPolls();
//   }, []);

//   return (
//     <main className="min-h-screen bg-slate-100 p-6 md:p-10">
//       <div className="mx-auto max-w-6xl">
//         <div className="flex items-center justify-between gap-4">
//           <div>
//             <h1 className="text-3xl font-bold text-slate-900">
//               Live Poll Studio
//             </h1>
//             <p className="mt-2 text-slate-500">
//               Create, publish and analyze your polls.
//             </p>
//           </div>
//           <Link href="/create" className="rounded-xl bg-blue-600 px-5 py-3 text-white">
//             + Create Poll
//           </Link>
//         </div>

//         <h2 className="mb-4 mt-10 text-xl font-semibold">Your Polls</h2>

//         {loading ? (
//           <p>Loading polls...</p>
//         ) : polls.length === 0 ? (
//           <div className="rounded-xl bg-white p-10 text-center">
//             <p>No polls created yet.</p>
//             <Link href="/create" className="mt-4 inline-block text-blue-600">
//               Create your first poll
//             </Link>
//           </div>
//         ) : (
//           <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
//             {polls.map(poll => (
//               <div key={poll.id} className="rounded-xl bg-white p-6 shadow-sm">
//                 <h3 className="text-lg font-semibold">{poll.question}</h3>
//                 <p className="mt-3 text-sm">
//                   Status: <span className={poll.status === "LIVE" ? "text-green-600" : "text-red-600"}>
//                     {poll.status}
//                   </span>
//                 </p>
//                 <div className="mt-5 flex flex-wrap gap-4 text-sm">
//                   <Link href={`/poll/${poll.id}`} className="text-blue-600">
//                     View Poll
//                   </Link>
//                   <Link href={`/analytics/${poll.id}`} className="text-blue-600">
//                     Analytics
//                   </Link>
//                 </div>
//               </div>
//             ))}
//           </div>
//         )}
//       </div>
//     </main>
//   );
// }



// "use client";

// import { useEffect, useState } from "react";
// import Link from "next/link";

// type Poll = {
//   id: string;
//   question: string;
//   status: string;
// };

// export default function Home() {
//   const [polls, setPolls] = useState<Poll[]>([]);
//   const [loading, setLoading] = useState(true);

//   async function loadPolls() {
//     try {
//       const res = await fetch("/api/polls");
//       const data = await res.json();

//       if (res.ok) {
//         setPolls(data);
//       }
//     } catch (error) {
//       console.error("Error loading polls:", error);
//     } finally {
//       setLoading(false);
//     }
//   }

//   // Toggle Poll Status: LIVE / PAUSED
//   async function toggleStatus(id: string) {
//     try {
//       const res = await fetch(`/api/polls/${id}`);

//       if (!res.ok) return;

//       const poll = await res.json();

//       const updated = await fetch(`/api/polls/${id}`, {
//         method: "PATCH",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({
//           question: poll.question,
//           options: poll.options,
//           status: poll.status === "LIVE" ? "PAUSED" : "LIVE",
//           theme: poll.theme,
//         }),
//       });

//       if (updated.ok) {
//         loadPolls();
//       }
//     } catch (error) {
//       console.error("Error updating poll status:", error);
//     }
//   }

//   useEffect(() => {
//     loadPolls();
//   }, []);

//   return (
//     <main className="min-h-screen bg-slate-100 p-6 md:p-10">
//       <div className="mx-auto max-w-6xl">

//         {/* Header */}
//         <div className="flex items-center justify-between gap-4">
//           <div>
//             <h1 className="text-3xl font-bold text-slate-900">
//               Live Poll Studio
//             </h1>

//             <p className="mt-2 text-slate-500">
//               Create, publish and analyze your polls.
//             </p>
//           </div>

//           <Link
//             href="/create"
//             className="rounded-xl bg-blue-600 px-5 py-3 text-white"
//           >
//             + Create Poll
//           </Link>
//         </div>

//         {/* Poll List */}
//         <h2 className="mb-4 mt-10 text-xl font-semibold">
//           Your Polls
//         </h2>

//         {loading ? (
//           <p>Loading polls...</p>
//         ) : polls.length === 0 ? (
//           <div className="rounded-xl bg-white p-10 text-center">
//             <p>No polls created yet.</p>

//             <Link
//               href="/create"
//               className="mt-4 inline-block text-blue-600"
//             >
//               Create your first poll
//             </Link>
//           </div>
//         ) : (
//           <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">

//             {polls.map((poll) => (
//               <div
//                 key={poll.id}
//                 className="rounded-xl bg-white p-6 shadow-sm"
//               >
//                 <h3 className="text-lg font-semibold">
//                   {poll.question}
//                 </h3>

//                 {/* Poll Status */}
//                 <p className="mt-3 text-sm">
//                   Status:{" "}
//                   <span
//                     className={
//                       poll.status === "LIVE"
//                         ? "text-green-600 font-semibold"
//                         : "text-red-600 font-semibold"
//                     }
//                   >
//                     {poll.status}
//                   </span>
//                 </p>

//                 {/* Actions */}
//                 <div className="mt-5 flex flex-wrap items-center gap-4 text-sm">

//                   <Link
//                     href={`/poll/${poll.id}`}
//                     className="text-blue-600 hover:underline"
//                   >
//                     View Poll
//                   </Link>

//                   <Link
//                     href={`/analytics/${poll.id}`}
//                     className="text-blue-600 hover:underline"
//                   >
//                     Analytics
//                   </Link>

//                   {/* Toggle Status Button */}
//                   <button
//                     onClick={() => toggleStatus(poll.id)}
//                     className="rounded-lg bg-slate-800 px-4 py-2 text-white hover:bg-slate-700"
//                   >
//                     {poll.status === "LIVE"
//                       ? "Pause Poll"
//                       : "Make Live"}
//                   </button>

//                 </div>
//               </div>
//             ))}

//           </div>
//         )}

//       </div>
//     </main>
//   );
// }



// "use client";

// import { useEffect, useState } from "react";
// import Link from "next/link";

// type Poll = {
//   id: string;
//   question: string;
//   options: string[];
//   status: string;
//   theme: Record<string, unknown>;
//   totalVotes: number;
// };

// export default function Home() {
//   const [polls, setPolls] = useState<Poll[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   async function loadPolls() {
//     try {
//       setLoading(true);
//       const response = await fetch("/api/polls");
//       if (!response.ok) throw new Error("Could not load polls");
//       setPolls(await response.json());
//       setError("");
//     } catch (err) {
//       setError(err instanceof Error ? err.message : "Something went wrong");
//     } finally {
//       setLoading(false);
//     }
//   }

//   async function toggleStatus(poll: Poll) {
//     const response = await fetch(`/api/polls/${poll.id}`, {
//       method: "PATCH",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({
//         question: poll.question,
//         options: poll.options,
//         theme: poll.theme,
//         status: poll.status === "LIVE" ? "PAUSED" : "LIVE",
//       }),
//     });

//     if (!response.ok) {
//       alert("Could not update poll status");
//       return;
//     }

//     loadPolls();
//   }

//   useEffect(() => {
//     loadPolls();
//   }, []);

//   return (
//     <main className="min-h-screen bg-slate-100 p-6">
//       <div className="mx-auto max-w-6xl">
//         <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
//           <div>
//             <h1 className="text-3xl font-bold text-slate-900">
//               Live Poll Studio
//             </h1>
//             <p className="mt-1 text-slate-600">
//               Create polls and track audience responses.
//             </p>
//           </div>
//           <Link
//             href="/create"
//             className="rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
//           >
//             + Create Poll
//           </Link>
//         </header>

//         <div className="mb-6 grid gap-4 sm:grid-cols-3">
//           <div className="rounded-xl bg-white p-5 shadow-sm">
//             <p className="text-sm text-slate-500">Total polls</p>
//             <p className="mt-2 text-3xl font-bold">{polls.length}</p>
//           </div>
//           <div className="rounded-xl bg-white p-5 shadow-sm">
//             <p className="text-sm text-slate-500">Live polls</p>
//             <p className="mt-2 text-3xl font-bold">
//               {polls.filter((p) => p.status === "LIVE").length}
//             </p>
//           </div>
//           <div className="rounded-xl bg-white p-5 shadow-sm">
//             <p className="text-sm text-slate-500">Total votes</p>
//             <p className="mt-2 text-3xl font-bold">
//               {polls.reduce((sum, p) => sum + p.totalVotes, 0)}
//             </p>
//           </div>
//         </div>

//         <section className="rounded-xl bg-white p-6 shadow-sm">
//           <div className="mb-5 flex items-center justify-between">
//             <h2 className="text-xl font-bold">Your Polls</h2>
//             <button
//               onClick={loadPolls}
//               className="rounded-lg border px-4 py-2 text-sm hover:bg-slate-50"
//             >
//               Refresh
//             </button>
//           </div>

//           {loading && <p>Loading polls...</p>}
//           {error && <p className="text-red-600">{error}</p>}

//           {!loading && !error && polls.length === 0 && (
//             <p className="py-8 text-center text-slate-500">
//               No polls yet. Create your first poll.
//             </p>
//           )}

//           <div className="space-y-4">
//             {polls.map((poll) => (
//               <div
//                 key={poll.id}
//                 className="flex flex-wrap items-center justify-between gap-4 rounded-lg border p-4"
//               >
//                 <div className="min-w-0 flex-1">
//                   <h3 className="font-semibold">{poll.question}</h3>
//                   <p className="mt-1 text-sm text-slate-500">
//                     {poll.options.length} options · {poll.totalVotes} votes
//                   </p>
//                   <span
//                     className={`mt-2 inline-block rounded-full px-3 py-1 text-xs font-semibold ${
//                       poll.status === "LIVE"
//                         ? "bg-green-100 text-green-700"
//                         : "bg-amber-100 text-amber-700"
//                     }`}
//                   >
//                     {poll.status}
//                   </span>
//                 </div>

//                 <div className="flex flex-wrap gap-2">
//                   <Link
//                     href={`/poll/${poll.id}`}
//                     className="rounded-lg border px-3 py-2 text-sm"
//                   >
//                     View
//                   </Link>
//                   <Link
//                     href={`/edit/${poll.id}`}
//                     className="rounded-lg border px-3 py-2 text-sm"
//                   >
//                     Edit
//                   </Link>
//                   <Link
//                     href={`/analytics/${poll.id}`}
//                     className="rounded-lg border px-3 py-2 text-sm"
//                   >
//                     Analytics
//                   </Link>
//                   <button
//                     onClick={() => toggleStatus(poll)}
//                     className="rounded-lg bg-slate-900 px-3 py-2 text-sm text-white"
//                   >
//                     {poll.status === "LIVE" ? "Pause" : "Make Live"}
//                   </button>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </section>
//       </div>
//     </main>
//   );
// }



"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  ChartColumn,
  Check,
  CircleAlert,
  Copy,
  ExternalLink,
  LayoutDashboard,
  Pause,
  Pencil,
  Plus,
  Radio,
  RefreshCw,
  ShieldAlert,
  Users,
  X,
} from "lucide-react";

type Poll = {
  id: string;
  question: string;
  options: string[];
  status: "LIVE" | "PAUSED" | string;
  theme: {
    backgroundColor?: string;
    buttonColor?: string;
  };
  totalVotes: number;
  updatedAt?: string;
};

export default function Home() {
  const [polls, setPolls] = useState<Poll[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [pauseTarget, setPauseTarget] = useState<Poll | null>(null);
  const [toast, setToast] = useState("");

  function showToast(message: string) {
    setToast(message);
    window.setTimeout(() => {
      setToast((curr) => (curr === message ? "" : curr));
    }, 2600);
  }

  const loadPolls = useCallback(async (isManual = false) => {
    try {
      if (isManual) setRefreshing(true);
      else setLoading(true);

      const response = await fetch("/api/polls", { cache: "no-store" });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Could not load polls");
      }

      setPolls(Array.isArray(data) ? data : []);
      setError("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadPolls(false);
  }, [loadPolls]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && pauseTarget) {
        setPauseTarget(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [pauseTarget]);

  async function applyStatusUpdate(poll: Poll, nextStatus: "LIVE" | "PAUSED") {
    setUpdatingId(poll.id);
    setError("");
    try {
      const response = await fetch(`/api/polls/${poll.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: nextStatus }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Could not update poll status");
      }

      setPolls((prev) =>
        prev.map((item) =>
          item.id === poll.id ? { ...item, status: nextStatus } : item
        )
      );
      showToast(
        nextStatus === "LIVE" ? "Poll is now Live" : "Poll has been paused"
      );
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Could not update poll status"
      );
    } finally {
      setUpdatingId(null);
      setPauseTarget(null);
    }
  }

  function handleToggleClick(poll: Poll) {
    if (poll.status === "LIVE") {
      setPauseTarget(poll);
    } else {
      applyStatusUpdate(poll, "LIVE");
    }
  }

  async function copyShareLink(pollId: string) {
    const url = `${window.location.origin}/poll/${pollId}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopiedId(pollId);
      showToast("Voting link copied");
      window.setTimeout(() => {
        setCopiedId((curr) => (curr === pollId ? null : curr));
      }, 2000);
    } catch {
      setError("Could not copy automatically. Please copy the link manually.");
    }
  }

  const liveCount = polls.filter((p) => p.status === "LIVE").length;
  const totalVotes = polls.reduce((sum, p) => sum + p.totalVotes, 0);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Top Bar */}
      <header className="sticky top-0 z-20 border-b border-slate-200/80 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <div>
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-900 text-white">
                <Radio className="h-4 w-4" />
              </span>
              <h1 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                Live Poll Studio
              </h1>
            </div>
            <p className="mt-1 text-sm text-slate-500">
              Create customizable polls, publish voting links, and track live
              responses.
            </p>
          </div>

          <Link
            href="/create"
            className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800"
          >
            <Plus className="h-4 w-4" />
            Create Poll
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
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

        {/* Summary KPI Cards */}
        <section className="mb-6 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-slate-500">Total polls</p>
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 text-slate-600">
                <LayoutDashboard className="h-4 w-4" />
              </span>
            </div>
            <p className="mt-3 text-3xl font-bold tracking-tight text-slate-900">
              {loading ? "—" : polls.length}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-slate-500">Live polls</p>
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                <Radio className="h-4 w-4" />
              </span>
            </div>
            <p className="mt-3 text-3xl font-bold tracking-tight text-emerald-700">
              {loading ? "—" : liveCount}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-slate-500">Total votes</p>
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <Users className="h-4 w-4" />
              </span>
            </div>
            <p className="mt-3 text-3xl font-bold tracking-tight text-slate-900">
              {loading ? "—" : totalVotes}
            </p>
          </div>
        </section>

        {/* Poll List Section */}
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-5 py-4 sm:px-6">
            <div>
              <h2 className="text-base font-bold text-slate-900 sm:text-lg">
                Your Polls
              </h2>
              <p className="text-xs text-slate-500">
                Manage poll status, customize themes, copy links, and monitor
                results.
              </p>
            </div>
            <button
              type="button"
              onClick={() => loadPolls(true)}
              disabled={refreshing || loading}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-50"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${refreshing ? "animate-spin" : ""}`}
              />
              Refresh
            </button>
          </div>

          <div className="p-5 sm:p-6">
            {loading && (
              <div className="space-y-3">
                {[1, 2, 3].map((row) => (
                  <div
                    key={row}
                    className="h-24 animate-pulse rounded-xl border border-slate-200 bg-slate-50"
                  />
                ))}
              </div>
            )}

            {!loading && !error && polls.length === 0 && (
              <div className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-200 bg-slate-50/70 px-6 py-14 text-center">
                <span className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-white shadow-sm ring-1 ring-slate-200">
                  <Radio className="h-6 w-6 text-blue-600" />
                </span>
                <h3 className="text-base font-bold text-slate-900">
                  No polls yet
                </h3>
                <p className="mt-1 max-w-sm text-sm text-slate-500">
                  Create your first interactive poll to customize its theme,
                  publish a voting link, and start collecting responses.
                </p>
                <Link
                  href="/create"
                  className="mt-5 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
                >
                  <Plus className="h-4 w-4" />
                  Create First Poll
                </Link>
              </div>
            )}

            {!loading && polls.length > 0 && (
              <div className="space-y-3.5">
                {polls.map((poll) => {
                  const isLive = poll.status === "LIVE";
                  const isUpdating = updatingId === poll.id;
                  const accentColor = poll.theme?.buttonColor || "#2563eb";
                  const isCopied = copiedId === poll.id;

                  return (
                    <article
                      key={poll.id}
                      className={`flex flex-col justify-between gap-4 rounded-xl border border-slate-200 border-l-4 bg-white p-4 transition hover:border-slate-300 hover:shadow-sm lg:flex-row lg:items-center ${
                        isLive
                          ? "border-l-emerald-500"
                          : "border-l-amber-400 bg-slate-50/40"
                      }`}
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                              isLive
                                ? "bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-200"
                                : "bg-amber-50 text-amber-800 ring-1 ring-inset ring-amber-200"
                            }`}
                          >
                            <span
                              className={`h-1.5 w-1.5 rounded-full ${
                                isLive
                                  ? "animate-pulse bg-emerald-500"
                                  : "bg-amber-500"
                              }`}
                            />
                            {isLive ? "LIVE" : "PAUSED"}
                          </span>

                          <span
                            className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600"
                            title="Saved poll accent color"
                          >
                            <span
                              className="h-2.5 w-2.5 rounded-full border border-white shadow-sm"
                              style={{ backgroundColor: accentColor }}
                            />
                            {poll.options.length} options
                          </span>

                          <span className="text-xs font-semibold text-slate-600">
                            {poll.totalVotes}{" "}
                            {poll.totalVotes === 1 ? "vote" : "votes"}
                          </span>
                        </div>

                        <h3 className="mt-2 truncate text-base font-bold text-slate-900">
                          {poll.question}
                        </h3>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => copyShareLink(poll.id)}
                          className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition ${
                            isCopied
                              ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                              : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                          }`}
                        >
                          {isCopied ? (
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
                          href={`/poll/${poll.id}`}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          View
                        </Link>

                        <Link
                          href={`/edit/${poll.id}`}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                          Edit
                        </Link>

                        <Link
                          href={`/analytics/${poll.id}`}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-700 transition hover:bg-blue-100"
                        >
                          <ChartColumn className="h-3.5 w-3.5" />
                          Analytics
                        </Link>

                        <button
                          type="button"
                          disabled={isUpdating}
                          onClick={() => handleToggleClick(poll)}
                          className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold text-white transition disabled:opacity-50 ${
                            isLive
                              ? "bg-amber-600 hover:bg-amber-700"
                              : "bg-emerald-600 hover:bg-emerald-700"
                          }`}
                        >
                          {isLive ? (
                            <>
                              <Pause className="h-3.5 w-3.5" />
                              {isUpdating ? "Pausing..." : "Pause"}
                            </>
                          ) : (
                            <>
                              <Radio className="h-3.5 w-3.5" />
                              {isUpdating ? "Updating..." : "Make Live"}
                            </>
                          )}
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </section>
      </main>

      {/* Pause Confirmation Modal */}
      {pauseTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-amber-100 text-amber-600">
                <ShieldAlert className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  Pause this live poll?
                </h3>
                <p className="mt-1 text-sm text-slate-600">
                  &ldquo;{pauseTarget.question}&rdquo; will stop accepting new
                  votes until you make it live again.
                </p>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setPauseTarget(null)}
                className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={updatingId === pauseTarget.id}
                onClick={() => applyStatusUpdate(pauseTarget, "PAUSED")}
                className="rounded-lg bg-amber-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-amber-700 disabled:opacity-50"
              >
                {updatingId === pauseTarget.id ? "Pausing..." : "Pause Poll"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white shadow-lg">
          <Check className="h-4 w-4 text-emerald-400" />
          {toast}
        </div>
      )}
    </div>
  );
}