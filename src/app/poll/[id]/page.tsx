
// "use client";

// import { useEffect, useState } from "react";

// type PollOption = {
//   id: string;
//   text: string;
//   votes: number;
// };

// type Poll = {
//   id: string;
//   question: string;
//   status: string;
//   options: PollOption[];
// };

// export default function PollPage({
//   params,
// }: {
//   params: { id: string };
// }) {
//   const [poll, setPoll] = useState<Poll | null>(null);
//   const [selectedOption, setSelectedOption] = useState("");
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
//   const [hasVoted, setHasVoted] = useState(false);

//   useEffect(() => {
//     async function loadPoll() {
//       try {
//         const sessionId = sessionStorage.getItem("poll-session");

//         if (!sessionId) {
//           sessionStorage.setItem("poll-session", params.id);
//         }

//         const alreadyVoted = sessionStorage.getItem(
//           `voted-${params.id}`
//         );

//         if (alreadyVoted === "true") {
//           setHasVoted(true);
//         }

//         const res = await fetch(`/api/polls/${params.id}`);
//         const data = await res.json();

//         if (!res.ok) {
//           throw new Error(data.error || "Failed to load poll");
//         }

//         setPoll(data);
//       } catch (err) {
//         setError(
//           err instanceof Error ? err.message : "Something went wrong"
//         );
//       } finally {
//         setLoading(false);
//       }
//     }

//     loadPoll();
//   }, [params.id]);

//   async function submitVote() {
//     if (!selectedOption) {
//       setError("Please select an option.");
//       return;
//     }

//     if (sessionStorage.getItem(`voted-${params.id}`) === "true") {
//       setHasVoted(true);
//       setError("You have already voted in this session.");
//       return;
//     }

//     try {
//       setError("");

//       const res = await fetch(`/api/polls/${params.id}/vote`, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({
//           optionId: selectedOption,
//         }),
//       });

//       const data = await res.json();

//       if (!res.ok) {
//         throw new Error(data.error || "Failed to submit vote");
//       }

//       sessionStorage.setItem(`voted-${params.id}`, "true");

//       setHasVoted(true);
//     } catch (err) {
//       setError(
//         err instanceof Error ? err.message : "Something went wrong"
//       );
//     }
//   }

//   if (loading) {
//     return (
//       <main className="flex min-h-screen items-center justify-center">
//         Loading poll...
//       </main>
//     );
//   }

//   if (error && !poll) {
//     return (
//       <main className="flex min-h-screen items-center justify-center text-red-600">
//         {error}
//       </main>
//     );
//   }

//   if (!poll) {
//     return (
//       <main className="flex min-h-screen items-center justify-center">
//         Poll not found.
//       </main>
//     );
//   }

//   return (
//     <main className="flex min-h-screen items-center justify-center bg-slate-100 p-5">
//       <section className="w-full max-w-xl rounded-2xl bg-white p-6 shadow">
//         <h1 className="mb-6 text-2xl font-bold">{poll.question}</h1>

//         {poll.status !== "LIVE" ? (
//           <p className="text-orange-600">This poll is currently paused.</p>
//         ) : hasVoted ? (
//           <p className="font-semibold text-green-600">
//             Thank you! You have already voted.
//           </p>
//         ) : (
//           <>
//             <div className="space-y-3">
//               {poll.options.map((option) => (
//                 <label
//                   key={option.id}
//                   className="flex cursor-pointer items-center gap-3 rounded-lg border p-4 hover:bg-slate-50"
//                 >
//                   <input
//                     type="radio"
//                     name="poll-option"
//                     value={option.id}
//                     checked={selectedOption === option.id}
//                     onChange={(e) => setSelectedOption(e.target.value)}
//                   />

//                   <span>{option.text}</span>
//                 </label>
//               ))}
//             </div>

//             <button
//               onClick={submitVote}
//               className="mt-6 w-full rounded-xl bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700"
//             >
//               Submit Vote
//             </button>
//           </>
//         )}

//         {error && (
//           <p className="mt-4 text-sm text-red-600">{error}</p>
//         )}
//       </section>
//     </main>
//   );
// }




// "use client";

// import { useEffect, useState } from "react";

// type Poll = {
//   id: string;
//   question: string;
//   options: string[];
//   status: string;
//   theme: {
//     backgroundColor?: string;
//     buttonColor?: string;
//     textColor?: string;
//     backgroundImage?: string;
//     logo?: string;
//     logoPosition?: string;
//   };
// };

// type Result = {
//   totalVotes: number;
//   distribution: {
//     option: string;
//     count: number;
//     percentage: number;
//   }[];
// };

// export default function VotingPage({
//   params,
// }: {
//   params: { id: string };
// }) {
//   const [poll, setPoll] = useState<Poll | null>(null);
//   const [selected, setSelected] = useState("");
//   const [participant, setParticipant] = useState("");
//   const [sessionId, setSessionId] = useState("");
//   const [result, setResult] = useState<Result | null>(null);
//   const [alreadyVoted, setAlreadyVoted] = useState(false);
//   const [loading, setLoading] = useState(true);
//   const [submitting, setSubmitting] = useState(false);
//   const [error, setError] = useState("");

//   async function loadResults() {
//     const response = await fetch(`/api/polls/${params.id}/analytics`);
//     if (response.ok) {
//       setResult(await response.json());
//     }
//   }

//   useEffect(() => {
//     async function initialize() {
//       try {
//         const response = await fetch(`/api/polls/${params.id}`);
//         if (!response.ok) throw new Error("Poll not found");

//         const data = await response.json();
//         setPoll(data);

//         let currentSession = localStorage.getItem("poll-session-id");

//         if (!currentSession) {
//           currentSession =
//             typeof crypto !== "undefined" && "randomUUID" in crypto
//               ? crypto.randomUUID()
//               : `${Date.now()}-${Math.random().toString(36).slice(2)}`;

//           localStorage.setItem("poll-session-id", currentSession);
//         }

//         setSessionId(currentSession);

//         const voted = localStorage.getItem(`voted-${params.id}`);
//         if (voted) {
//           setAlreadyVoted(true);
//           await loadResults();
//         }
//       } catch (err) {
//         setError(err instanceof Error ? err.message : "Could not load poll");
//       } finally {
//         setLoading(false);
//       }
//     }

//     initialize();
//   }, [params.id]);

//   async function submitVote() {
//     if (!selected) {
//       setError("Please select an option");
//       return;
//     }

//     setSubmitting(true);
//     setError("");

//     try {
//       const response = await fetch(`/api/polls/${params.id}/vote`, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           option: selected,
//           participant: participant.trim() || null,
//           sessionId,
//         }),
//       });

//       const data = await response.json();

//       if (response.status === 409) {
//         localStorage.setItem(`voted-${params.id}`, "true");
//         setAlreadyVoted(true);
//         await loadResults();
//         return;
//       }

//       if (!response.ok) {
//         throw new Error(data.error || "Vote submission failed");
//       }

//       localStorage.setItem(`voted-${params.id}`, "true");
//       setAlreadyVoted(true);
//       await loadResults();
//     } catch (err) {
//       setError(err instanceof Error ? err.message : "Something went wrong");
//     } finally {
//       setSubmitting(false);
//     }
//   }

//   if (loading) {
//     return <main className="p-10 text-center">Loading poll...</main>;
//   }

//   if (error && !poll) {
//     return (
//       <main className="p-10 text-center">
//         <h1 className="text-2xl font-bold">Poll unavailable</h1>
//         <p className="mt-2 text-red-600">{error}</p>
//       </main>
//     );
//   }

//   if (!poll) return null;

//   const theme = poll.theme || {};

//   return (
//     <main
//       className="flex min-h-screen items-center justify-center bg-cover bg-center p-5"
//       style={{
//         backgroundColor: theme.backgroundColor || "#f1f5f9",
//         backgroundImage: theme.backgroundImage
//           ? `url("${theme.backgroundImage}")`
//           : undefined,
//         color: theme.textColor || "#0f172a",
//       }}
//     >
//       <section className="w-full max-w-xl rounded-2xl bg-white/95 p-7 shadow-xl">
//         {theme.logo && (
//           <div
//             className={`mb-5 flex ${
//               theme.logoPosition === "top-right"
//                 ? "justify-end"
//                 : "justify-start"
//             }`}
//           >
//             <img
//               src={theme.logo}
//               alt="Poll logo"
//               className="h-14 max-w-36 object-contain"
//             />
//           </div>
//         )}

//         <span
//           className={`mb-4 inline-block rounded-full px-3 py-1 text-xs font-bold ${
//             poll.status === "LIVE"
//               ? "bg-green-100 text-green-700"
//               : "bg-amber-100 text-amber-700"
//           }`}
//         >
//           {poll.status}
//         </span>

//         <h1 className="mb-6 text-2xl font-bold text-slate-900">
//           {poll.question}
//         </h1>

//         {poll.status !== "LIVE" ? (
//           <p className="rounded-lg bg-amber-50 p-4 text-amber-800">
//             This poll is currently paused. Voting is unavailable.
//           </p>
//         ) : alreadyVoted ? (
//           <div>
//             <p className="mb-5 rounded-lg bg-green-50 p-4 font-semibold text-green-800">
//               Thank you! Your vote has been recorded.
//             </p>

//             <h2 className="mb-3 font-bold text-slate-900">
//               Poll Results ({result?.totalVotes ?? 0} votes)
//             </h2>

//             {result?.distribution.map((item) => (
//               <div key={item.option} className="mb-4">
//                 <div className="mb-1 flex justify-between text-sm text-slate-800">
//                   <span>{item.option}</span>
//                   <span>{item.percentage}% ({item.count})</span>
//                 </div>
//                 <div className="h-3 overflow-hidden rounded-full bg-slate-200">
//                   <div
//                     className="h-full rounded-full"
//                     style={{
//                       width: `${item.percentage}%`,
//                       backgroundColor: theme.buttonColor || "#2563eb",
//                     }}
//                   />
//                 </div>
//               </div>
//             ))}
//           </div>
//         ) : (
//           <>
//             <div className="mb-5 space-y-3">
//               {poll.options.map((option) => (
//                 <label
//                   key={option}
//                   className={`flex cursor-pointer items-center gap-3 rounded-lg border p-4 text-slate-800 ${
//                     selected === option
//                       ? "border-blue-500 bg-blue-50"
//                       : "border-slate-200"
//                   }`}
//                 >
//                   <input
//                     type="radio"
//                     name="poll-option"
//                     value={option}
//                     checked={selected === option}
//                     onChange={() => setSelected(option)}
//                   />
//                   {option}
//                 </label>
//               ))}
//             </div>

//             <label className="mb-2 block text-sm font-medium text-slate-700">
//               Your name (optional)
//             </label>
//             <input
//               value={participant}
//               onChange={(e) => setParticipant(e.target.value)}
//               maxLength={100}
//               placeholder="Enter your name"
//               className="mb-4 w-full rounded-lg border p-3 text-slate-900"
//             />

//             {error && (
//               <p className="mb-3 text-sm text-red-600">{error}</p>
//             )}

//             <button
//               onClick={submitVote}
//               disabled={submitting || !selected}
//               style={{
//                 backgroundColor: theme.buttonColor || "#2563eb",
//               }}
//               className="w-full rounded-lg p-3 font-semibold text-white disabled:opacity-50"
//             >
//               {submitting ? "Submitting..." : "Submit Vote"}
//             </button>
//           </>
//         )}
//       </section>
//     </main>
//   );
// }



"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Check,
  CircleAlert,
  CircleCheck,
  LoaderCircle,
  Pause,
  Radio,
  RefreshCw,
} from "lucide-react";

type PollTheme = {
  backgroundColor?: string;
  buttonColor?: string;
  textColor?: string;
  backgroundImage?: string;
  logo?: string;
  logoPosition?: "top-left" | "top-right" | string;
};

type Poll = {
  id: string;
  question: string;
  options: string[];
  status: "LIVE" | "PAUSED" | string;
  theme: PollTheme;
  totalVotes: number;
  hasVoted?: boolean;
  votedOption?: string | null;
};

type DistributionItem = {
  option: string;
  count: number;
  percentage: number;
  archived?: boolean;
};

type Result = {
  totalVotes: number;
  distribution: DistributionItem[];
};

function isValidHex(hex?: string): hex is string {
  return Boolean(hex && /^#[0-9a-fA-F]{6}$/.test(hex.trim()));
}

function getContrastTextColor(hex: string): string {
  const clean = hex.trim().replace("#", "");
  if (!/^[0-9a-fA-F]{6}$/.test(clean)) return "#ffffff";
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  const brightness = (r * 299 + g * 587 + b * 114) / 1000;
  return brightness > 165 ? "#0f172a" : "#ffffff";
}

function getOrCreateSessionId(): string {
  const key = "poll-session-id";
  const existing = localStorage.getItem(key);
  if (existing && existing.length >= 8) return existing;

  const created =
    typeof crypto !== "undefined" && "randomUUID" in crypto
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(36).slice(2, 14)}`;

  localStorage.setItem(key, created);
  return created;
}

export default function VotingPage({ params }: { params: { id: string } }) {
  const [poll, setPoll] = useState<Poll | null>(null);
  const [selected, setSelected] = useState("");
  const [participant, setParticipant] = useState("");
  const [sessionId, setSessionId] = useState("");
  const [result, setResult] = useState<Result | null>(null);
  const [alreadyVoted, setAlreadyVoted] = useState(false);
  const [votedOption, setVotedOption] = useState<string | null>(null);
  const [justSubmitted, setJustSubmitted] = useState(false);

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const fetchResults = useCallback(async () => {
    const response = await fetch(`/api/polls/${params.id}/analytics`, {
      cache: "no-store",
    });
    if (response.ok) {
      const data = await response.json();
      setResult({
        totalVotes: data.totalVotes,
        distribution: data.distribution,
      });
      if (data.poll?.status) {
        setPoll((prev) =>
          prev ? { ...prev, status: data.poll.status } : prev
        );
      }
    }
  }, [params.id]);

  const loadPollState = useCallback(
    async (currentSession: string) => {
      const response = await fetch(
        `/api/polls/${params.id}?sessionId=${encodeURIComponent(
          currentSession
        )}`,
        { cache: "no-store" }
      );
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Poll not found");
      }

      setPoll(data);

      const votedLocally = localStorage.getItem(`voted-${params.id}`) === "true";
      if (data.hasVoted || votedLocally) {
        setAlreadyVoted(true);
        setVotedOption(data.votedOption ?? null);
        localStorage.setItem(`voted-${params.id}`, "true");
        await fetchResults();
      }
    },
    [params.id, fetchResults]
  );

  useEffect(() => {
    let cancelled = false;

    async function initialize() {
      setLoading(true);
      setError("");
      try {
        const currentSession = getOrCreateSessionId();
        if (cancelled) return;
        setSessionId(currentSession);
        await loadPollState(currentSession);
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error ? err.message : "Could not load this poll"
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    initialize();

    return () => {
      cancelled = true;
    };
  }, [loadPollState]);

  async function handleRefresh() {
    setRefreshing(true);
    try {
      const activeSession = sessionId || getOrCreateSessionId();
      await loadPollState(activeSession);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not refresh poll");
    } finally {
      setRefreshing(false);
    }
  }

  async function submitVote() {
    if (!selected) {
      setError("Please select an option before submitting.");
      return;
    }

    const activeSession = sessionId || getOrCreateSessionId();
    setSubmitting(true);
    setError("");

    try {
      const response = await fetch(`/api/polls/${params.id}/vote`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          option: selected,
          participant: participant.trim() || null,
          sessionId: activeSession,
        }),
      });

      const data = await response.json();

      if (response.status === 409) {
        localStorage.setItem(`voted-${params.id}`, "true");
        setAlreadyVoted(true);
        setJustSubmitted(false);
        setVotedOption(data.votedOption ?? null);
        if (Array.isArray(data.distribution)) {
          setResult({
            totalVotes: data.totalVotes ?? 0,
            distribution: data.distribution,
          });
        } else {
          await fetchResults();
        }
        return;
      }

      if (response.status === 403) {
        await loadPollState(activeSession);
        setError(
          data.error || "This poll is currently paused and cannot accept votes."
        );
        return;
      }

      if (!response.ok) {
        throw new Error(data.error || "Vote submission failed.");
      }

      localStorage.setItem(`voted-${params.id}`, "true");
      setAlreadyVoted(true);
      setJustSubmitted(true);
      setVotedOption(data.votedOption ?? selected);

      if (Array.isArray(data.distribution)) {
        setResult({
          totalVotes: data.totalVotes ?? 0,
          distribution: data.distribution,
        });
      } else {
        await fetchResults();
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setSubmitting(false);
    }
  }

  // State 1: Loading
  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-100 p-5">
        <div className="w-full max-w-xl rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
          <div className="mb-5 h-6 w-20 animate-pulse rounded-full bg-slate-200" />
          <div className="mb-6 h-8 w-5/6 animate-pulse rounded-lg bg-slate-200" />
          <div className="space-y-3">
            {[1, 2, 3].map((row) => (
              <div
                key={row}
                className="h-14 animate-pulse rounded-xl bg-slate-100"
              />
            ))}
          </div>
          <div className="mt-6 h-12 animate-pulse rounded-xl bg-slate-200" />
        </div>
      </main>
    );
  }

  // State 2: Missing or Invalid Poll
  if (error && !poll) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-50 p-5">
        <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-600">
            <CircleAlert className="h-6 w-6" />
          </div>
          <h1 className="text-xl font-bold text-slate-900">Poll unavailable</h1>
          <p className="mt-2 text-sm text-slate-600">
            {error}. Please double-check the link shared by the organizer.
          </p>
          <Link
            href="/"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800"
          >
            <ArrowLeft className="h-4 w-4" />
            Go to Dashboard
          </Link>
        </div>
      </main>
    );
  }

  if (!poll) return null;

  const theme = poll.theme || {};
  const bgColor = isValidHex(theme.backgroundColor)
    ? theme.backgroundColor
    : "#f1f5f9";
  const buttonColor = isValidHex(theme.buttonColor)
    ? theme.buttonColor
    : "#2563eb";
  const textColor = isValidHex(theme.textColor) ? theme.textColor : "#0f172a";
  const buttonLabelColor = getContrastTextColor(buttonColor);
  const isLive = poll.status === "LIVE";

  return (
    <main
      className="flex min-h-screen items-center justify-center bg-cover bg-center p-4 sm:p-6"
      style={{
        backgroundColor: bgColor,
        backgroundImage: theme.backgroundImage
          ? `url("${theme.backgroundImage}")`
          : undefined,
      }}
    >
      <section className="w-full max-w-xl rounded-2xl border border-white/70 bg-white/95 p-6 shadow-2xl backdrop-blur-sm sm:p-8">
        {theme.logo && (
          <div
            className={`mb-5 flex ${
              theme.logoPosition === "top-right"
                ? "justify-end"
                : "justify-start"
            }`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={theme.logo}
              alt="Poll logo"
              className="h-14 max-w-[160px] object-contain"
            />
          </div>
        )}

        <div className="mb-4 flex items-center justify-between gap-2">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${
              isLive
                ? "bg-emerald-100 text-emerald-700"
                : "bg-amber-100 text-amber-800"
            }`}
          >
            {isLive ? (
              <>
                <Radio className="h-3.5 w-3.5" />
                LIVE
              </>
            ) : (
              <>
                <Pause className="h-3.5 w-3.5" />
                PAUSED
              </>
            )}
          </span>

          <button
            type="button"
            onClick={handleRefresh}
            disabled={refreshing}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white/90 px-2.5 py-1 text-xs font-medium text-slate-600 transition hover:bg-slate-50 disabled:opacity-50"
          >
            <RefreshCw
              className={`h-3 w-3 ${refreshing ? "animate-spin" : ""}`}
            />
            Refresh
          </button>
        </div>

        <h1
          className="mb-6 text-xl font-bold leading-snug sm:text-2xl"
          style={{ color: textColor }}
        >
          {poll.question}
        </h1>

        {/* State 3: Paused Poll */}
        {!isLive && (
          <div className="mb-5 flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
            <Pause className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
            <div>
              <p className="font-semibold">This poll is currently paused.</p>
              <p className="mt-0.5 text-xs text-amber-800">
                New votes cannot be submitted right now. Check back later or hit
                Refresh if the organizer reopens it.
              </p>
            </div>
          </div>
        )}

        {/* State 5: Already-Voted / Post-Vote Results */}
        {alreadyVoted ? (
          <div>
            <div className="mb-5 flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-900">
              <CircleCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
              <div>
                <p className="text-sm font-semibold">
                  {justSubmitted
                    ? "Thank you! Your vote has been recorded."
                    : "You have already voted in this poll."}
                </p>
                {votedOption && (
                  <p className="mt-0.5 text-xs text-emerald-800">
                    Your choice: <span className="font-semibold">{votedOption}</span>
                  </p>
                )}
              </div>
            </div>

            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-sm font-bold" style={{ color: textColor }}>
                Live Results
              </h2>
              <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700">
                {result?.totalVotes ?? 0}{" "}
                {(result?.totalVotes ?? 0) === 1 ? "vote" : "votes"}
              </span>
            </div>

            <div className="space-y-4">
              {result?.distribution.map((item) => {
                const isUserPick = votedOption === item.option;
                return (
                  <div key={item.option}>
                    <div
                      className="mb-1.5 flex items-center justify-between gap-2 text-sm"
                      style={{ color: textColor }}
                    >
                      <span className="flex min-w-0 items-center gap-1.5 font-medium">
                        <span className="truncate">{item.option}</span>
                        {item.archived && (
                          <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-medium text-slate-500">
                            removed
                          </span>
                        )}
                        {isUserPick && (
                          <span className="inline-flex shrink-0 items-center gap-0.5 rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
                            <Check className="h-2.5 w-2.5" />
                            Your vote
                          </span>
                        )}
                      </span>
                      <span className="shrink-0 font-semibold tabular-nums">
                        {item.percentage}% ({item.count})
                      </span>
                    </div>
                    <div className="h-3 overflow-hidden rounded-full bg-slate-200/80">
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{
                          width: `${item.percentage}%`,
                          backgroundColor: buttonColor,
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : isLive ? (
          /* State 4: Active Voting */
          <div>
            <div className="mb-5 space-y-2.5">
              {poll.options.map((option) => {
                const isSelected = selected === option;
                return (
                  <label
                    key={option}
                    className={`flex cursor-pointer items-center gap-3 rounded-xl border p-4 transition ${
                      isSelected
                        ? "bg-slate-50 shadow-sm"
                        : "border-slate-200 bg-white hover:bg-slate-50"
                    }`}
                    style={{
                      borderColor: isSelected ? buttonColor : undefined,
                    }}
                  >
                    <input
                      type="radio"
                      name="poll-option"
                      value={option}
                      checked={isSelected}
                      onChange={() => setSelected(option)}
                      className="sr-only"
                    />
                    <span
                      className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition"
                      style={{
                        borderColor: isSelected ? buttonColor : "#cbd5e1",
                      }}
                    >
                      {isSelected && (
                        <span
                          className="h-2.5 w-2.5 rounded-full"
                          style={{ backgroundColor: buttonColor }}
                        />
                      )}
                    </span>
                    <span
                      className="text-sm font-medium sm:text-base"
                      style={{ color: textColor }}
                    >
                      {option}
                    </span>
                  </label>
                );
              })}
            </div>

            <label
              htmlFor="participant-name"
              className="mb-1.5 block text-sm font-medium"
              style={{ color: textColor }}
            >
              Your name{" "}
              <span className="text-xs font-normal opacity-70">(optional)</span>
            </label>
            <input
              id="participant-name"
              value={participant}
              onChange={(e) => setParticipant(e.target.value)}
              maxLength={100}
              placeholder="Enter your name"
              className="mb-4 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
            />

            {error && (
              <div className="mb-4 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700">
                <CircleAlert className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <button
              type="button"
              onClick={submitVote}
              disabled={submitting || !selected}
              style={{
                backgroundColor: buttonColor,
                color: buttonLabelColor,
              }}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3.5 text-sm font-semibold shadow-sm transition hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {submitting ? (
                <>
                  <LoaderCircle className="h-4 w-4 animate-spin" />
                  Submitting vote...
                </>
              ) : (
                "Submit Vote"
              )}
            </button>
          </div>
        ) : null}
      </section>
    </main>
  );
}