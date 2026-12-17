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



"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type Poll = {
  id: string;
  question: string;
  options: string[];
  status: string;
  theme: Record<string, unknown>;
  totalVotes: number;
};

export default function Home() {
  const [polls, setPolls] = useState<Poll[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadPolls() {
    try {
      setLoading(true);
      const response = await fetch("/api/polls");
      if (!response.ok) throw new Error("Could not load polls");
      setPolls(await response.json());
      setError("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  async function toggleStatus(poll: Poll) {
    const response = await fetch(`/api/polls/${poll.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        question: poll.question,
        options: poll.options,
        theme: poll.theme,
        status: poll.status === "LIVE" ? "PAUSED" : "LIVE",
      }),
    });

    if (!response.ok) {
      alert("Could not update poll status");
      return;
    }

    loadPolls();
  }

  useEffect(() => {
    loadPolls();
  }, []);

  return (
    <main className="min-h-screen bg-slate-100 p-6">
      <div className="mx-auto max-w-6xl">
        <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">
              Live Poll Studio
            </h1>
            <p className="mt-1 text-slate-600">
              Create polls and track audience responses.
            </p>
          </div>
          <Link
            href="/create"
            className="rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
          >
            + Create Poll
          </Link>
        </header>

        <div className="mb-6 grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">Total polls</p>
            <p className="mt-2 text-3xl font-bold">{polls.length}</p>
          </div>
          <div className="rounded-xl bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">Live polls</p>
            <p className="mt-2 text-3xl font-bold">
              {polls.filter((p) => p.status === "LIVE").length}
            </p>
          </div>
          <div className="rounded-xl bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">Total votes</p>
            <p className="mt-2 text-3xl font-bold">
              {polls.reduce((sum, p) => sum + p.totalVotes, 0)}
            </p>
          </div>
        </div>

        <section className="rounded-xl bg-white p-6 shadow-sm">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-xl font-bold">Your Polls</h2>
            <button
              onClick={loadPolls}
              className="rounded-lg border px-4 py-2 text-sm hover:bg-slate-50"
            >
              Refresh
            </button>
          </div>

          {loading && <p>Loading polls...</p>}
          {error && <p className="text-red-600">{error}</p>}

          {!loading && !error && polls.length === 0 && (
            <p className="py-8 text-center text-slate-500">
              No polls yet. Create your first poll.
            </p>
          )}

          <div className="space-y-4">
            {polls.map((poll) => (
              <div
                key={poll.id}
                className="flex flex-wrap items-center justify-between gap-4 rounded-lg border p-4"
              >
                <div className="min-w-0 flex-1">
                  <h3 className="font-semibold">{poll.question}</h3>
                  <p className="mt-1 text-sm text-slate-500">
                    {poll.options.length} options · {poll.totalVotes} votes
                  </p>
                  <span
                    className={`mt-2 inline-block rounded-full px-3 py-1 text-xs font-semibold ${
                      poll.status === "LIVE"
                        ? "bg-green-100 text-green-700"
                        : "bg-amber-100 text-amber-700"
                    }`}
                  >
                    {poll.status}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  <Link
                    href={`/poll/${poll.id}`}
                    className="rounded-lg border px-3 py-2 text-sm"
                  >
                    View
                  </Link>
                  <Link
                    href={`/edit/${poll.id}`}
                    className="rounded-lg border px-3 py-2 text-sm"
                  >
                    Edit
                  </Link>
                  <Link
                    href={`/analytics/${poll.id}`}
                    className="rounded-lg border px-3 py-2 text-sm"
                  >
                    Analytics
                  </Link>
                  <button
                    onClick={() => toggleStatus(poll)}
                    className="rounded-lg bg-slate-900 px-3 py-2 text-sm text-white"
                  >
                    {poll.status === "LIVE" ? "Pause" : "Make Live"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
