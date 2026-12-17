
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




"use client";

import { useEffect, useState } from "react";

type Poll = {
  id: string;
  question: string;
  options: string[];
  status: string;
  theme: {
    backgroundColor?: string;
    buttonColor?: string;
    textColor?: string;
    backgroundImage?: string;
    logo?: string;
    logoPosition?: string;
  };
};

type Result = {
  totalVotes: number;
  distribution: {
    option: string;
    count: number;
    percentage: number;
  }[];
};

export default function VotingPage({
  params,
}: {
  params: { id: string };
}) {
  const [poll, setPoll] = useState<Poll | null>(null);
  const [selected, setSelected] = useState("");
  const [participant, setParticipant] = useState("");
  const [sessionId, setSessionId] = useState("");
  const [result, setResult] = useState<Result | null>(null);
  const [alreadyVoted, setAlreadyVoted] = useState(false);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  async function loadResults() {
    const response = await fetch(`/api/polls/${params.id}/analytics`);
    if (response.ok) {
      setResult(await response.json());
    }
  }

  useEffect(() => {
    async function initialize() {
      try {
        const response = await fetch(`/api/polls/${params.id}`);
        if (!response.ok) throw new Error("Poll not found");

        const data = await response.json();
        setPoll(data);

        let currentSession = localStorage.getItem("poll-session-id");

        if (!currentSession) {
          currentSession =
            typeof crypto !== "undefined" && "randomUUID" in crypto
              ? crypto.randomUUID()
              : `${Date.now()}-${Math.random().toString(36).slice(2)}`;

          localStorage.setItem("poll-session-id", currentSession);
        }

        setSessionId(currentSession);

        const voted = localStorage.getItem(`voted-${params.id}`);
        if (voted) {
          setAlreadyVoted(true);
          await loadResults();
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : "Could not load poll");
      } finally {
        setLoading(false);
      }
    }

    initialize();
  }, [params.id]);

  async function submitVote() {
    if (!selected) {
      setError("Please select an option");
      return;
    }

    setSubmitting(true);
    setError("");

    try {
      const response = await fetch(`/api/polls/${params.id}/vote`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          option: selected,
          participant: participant.trim() || null,
          sessionId,
        }),
      });

      const data = await response.json();

      if (response.status === 409) {
        localStorage.setItem(`voted-${params.id}`, "true");
        setAlreadyVoted(true);
        await loadResults();
        return;
      }

      if (!response.ok) {
        throw new Error(data.error || "Vote submission failed");
      }

      localStorage.setItem(`voted-${params.id}`, "true");
      setAlreadyVoted(true);
      await loadResults();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) {
    return <main className="p-10 text-center">Loading poll...</main>;
  }

  if (error && !poll) {
    return (
      <main className="p-10 text-center">
        <h1 className="text-2xl font-bold">Poll unavailable</h1>
        <p className="mt-2 text-red-600">{error}</p>
      </main>
    );
  }

  if (!poll) return null;

  const theme = poll.theme || {};

  return (
    <main
      className="flex min-h-screen items-center justify-center bg-cover bg-center p-5"
      style={{
        backgroundColor: theme.backgroundColor || "#f1f5f9",
        backgroundImage: theme.backgroundImage
          ? `url("${theme.backgroundImage}")`
          : undefined,
        color: theme.textColor || "#0f172a",
      }}
    >
      <section className="w-full max-w-xl rounded-2xl bg-white/95 p-7 shadow-xl">
        {theme.logo && (
          <div
            className={`mb-5 flex ${
              theme.logoPosition === "top-right"
                ? "justify-end"
                : "justify-start"
            }`}
          >
            <img
              src={theme.logo}
              alt="Poll logo"
              className="h-14 max-w-36 object-contain"
            />
          </div>
        )}

        <span
          className={`mb-4 inline-block rounded-full px-3 py-1 text-xs font-bold ${
            poll.status === "LIVE"
              ? "bg-green-100 text-green-700"
              : "bg-amber-100 text-amber-700"
          }`}
        >
          {poll.status}
        </span>

        <h1 className="mb-6 text-2xl font-bold text-slate-900">
          {poll.question}
        </h1>

        {poll.status !== "LIVE" ? (
          <p className="rounded-lg bg-amber-50 p-4 text-amber-800">
            This poll is currently paused. Voting is unavailable.
          </p>
        ) : alreadyVoted ? (
          <div>
            <p className="mb-5 rounded-lg bg-green-50 p-4 font-semibold text-green-800">
              Thank you! Your vote has been recorded.
            </p>

            <h2 className="mb-3 font-bold text-slate-900">
              Poll Results ({result?.totalVotes ?? 0} votes)
            </h2>

            {result?.distribution.map((item) => (
              <div key={item.option} className="mb-4">
                <div className="mb-1 flex justify-between text-sm text-slate-800">
                  <span>{item.option}</span>
                  <span>{item.percentage}% ({item.count})</span>
                </div>
                <div className="h-3 overflow-hidden rounded-full bg-slate-200">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${item.percentage}%`,
                      backgroundColor: theme.buttonColor || "#2563eb",
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <>
            <div className="mb-5 space-y-3">
              {poll.options.map((option) => (
                <label
                  key={option}
                  className={`flex cursor-pointer items-center gap-3 rounded-lg border p-4 text-slate-800 ${
                    selected === option
                      ? "border-blue-500 bg-blue-50"
                      : "border-slate-200"
                  }`}
                >
                  <input
                    type="radio"
                    name="poll-option"
                    value={option}
                    checked={selected === option}
                    onChange={() => setSelected(option)}
                  />
                  {option}
                </label>
              ))}
            </div>

            <label className="mb-2 block text-sm font-medium text-slate-700">
              Your name (optional)
            </label>
            <input
              value={participant}
              onChange={(e) => setParticipant(e.target.value)}
              maxLength={100}
              placeholder="Enter your name"
              className="mb-4 w-full rounded-lg border p-3 text-slate-900"
            />

            {error && (
              <p className="mb-3 text-sm text-red-600">{error}</p>
            )}

            <button
              onClick={submitVote}
              disabled={submitting || !selected}
              style={{
                backgroundColor: theme.buttonColor || "#2563eb",
              }}
              className="w-full rounded-lg p-3 font-semibold text-white disabled:opacity-50"
            >
              {submitting ? "Submitting..." : "Submit Vote"}
            </button>
          </>
        )}
      </section>
    </main>
  );
}
