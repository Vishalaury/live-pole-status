
// "use client";

// import { useEffect, useState } from "react";
// import { useRouter } from "next/navigation";

// type Theme = {
//   backgroundColor: string;
//   buttonColor: string;
//   textColor: string;
//   backgroundImage: string;
//   logo: string;
//   logoPosition: "top-left" | "top-right";
// };

// // type PollData = {
// //   question: string;
// //   options: string[];
// //   status: "LIVE" | "PAUSED";
// //   theme: Theme;
// // };

// const defaultTheme: Theme = {
//   backgroundColor: "#f1f5f9",
//   buttonColor: "#2563eb",
//   textColor: "#0f172a",
//   backgroundImage: "",
//   logo: "",
//   logoPosition: "top-left",
// };

// export default function PollEditor({ pollId }: { pollId?: string }) {
//   const router = useRouter();

//   const [question, setQuestion] = useState("");
//   const [options, setOptions] = useState(["Yes", "No"]);
//   const [status, setStatus] = useState<"LIVE" | "PAUSED">("LIVE");
//   const [theme, setTheme] = useState<Theme>(defaultTheme);
//   const [loading, setLoading] = useState(false);
//   const [saving, setSaving] = useState(false);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     if (!pollId) return;

//     async function loadPoll() {
//       setLoading(true);
//       try {
//         const response = await fetch(`/api/polls/${pollId}`);
//         if (!response.ok) throw new Error("Poll not found");

//         const poll = await response.json();
//         setQuestion(poll.question);
//         setOptions(poll.options);
//         setStatus(poll.status);
//         setTheme({ ...defaultTheme, ...poll.theme });
//       } catch (err) {
//         setError(err instanceof Error ? err.message : "Could not load poll");
//       } finally {
//         setLoading(false);
//       }
//     }

//     loadPoll();
//   }, [pollId]);

//   function updateOption(index: number, value: string) {
//     setOptions((old) =>
//       old.map((option, i) => (i === index ? value : option))
//     );
//   }

//   function readImage(
//     event: React.ChangeEvent<HTMLInputElement>,
//     field: "logo" | "backgroundImage"
//   ) {
//     const file = event.target.files?.[0];
//     if (!file) return;

//     if (!file.type.startsWith("image/")) {
//       setError("Please select an image file");
//       return;
//     }

//     if (file.size > 1024 * 1024) {
//       setError("Please select an image smaller than 1 MB");
//       return;
//     }

//     const reader = new FileReader();
//     reader.onload = () => {
//       setTheme((old) => ({
//         ...old,
//         [field]: String(reader.result),
//       }));
//       setError("");
//     };
//     reader.readAsDataURL(file);
//   }

//   async function savePoll() {
//     setError("");

//     if (question.trim().length < 5) {
//       setError("Question must have at least 5 characters");
//       return;
//     }

//     const cleanOptions = options.map((o) => o.trim());

//     if (
//       cleanOptions.length < 2 ||
//       cleanOptions.length > 5 ||
//       cleanOptions.some((o) => !o) ||
//       new Set(cleanOptions.map((o) => o.toLowerCase())).size !== cleanOptions.length
//     ) {
//       setError("Add 2–5 non-empty, unique options");
//       return;
//     }

//     setSaving(true);

//     try {
//       const response = await fetch(
//         pollId ? `/api/polls/${pollId}` : "/api/polls",
//         {
//           method: pollId ? "PATCH" : "POST",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify({
//             question: question.trim(),
//             options: cleanOptions,
//             status,
//             theme,
//           }),
//         }
//       );

//       const data = await response.json();

//       if (!response.ok) {
//         throw new Error(data.error || "Could not save poll");
//       }

//       router.push("/");
//       router.refresh();
//     } catch (err) {
//       setError(err instanceof Error ? err.message : "Something went wrong");
//     } finally {
//       setSaving(false);
//     }
//   }

//   if (loading) return <p className="p-8">Loading poll...</p>;

//   return (
//     <main className="min-h-screen bg-slate-100 p-5">
//       <div className="mx-auto max-w-7xl">
//         <header className="mb-6 flex flex-wrap items-center justify-between gap-3">
//           <div>
//             <h1 className="text-2xl font-bold">
//               {pollId ? "Edit Poll" : "Create Poll"}
//             </h1>
//             <p className="text-sm text-slate-500">
//               Customize your poll and preview it before saving.
//             </p>
//           </div>
//           <button
//             onClick={savePoll}
//             disabled={saving}
//             className="rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white disabled:opacity-50"
//           >
//             {saving ? "Saving..." : "Save Poll"}
//           </button>
//         </header>

//         {error && (
//           <p className="mb-4 rounded-lg bg-red-100 p-3 text-red-700">
//             {error}
//           </p>
//         )}

//         <div className="grid gap-6 lg:grid-cols-2">
//           <section className="space-y-5 rounded-xl bg-white p-6 shadow-sm">
//             <div>
//               <label className="mb-2 block font-medium">Poll question</label>
//               <textarea
//                 value={question}
//                 onChange={(e) => setQuestion(e.target.value)}
//                 maxLength={300}
//                 className="w-full rounded-lg border p-3"
//                 rows={3}
//                 placeholder="Enter your poll question..."
//               />
//             </div>

//             <div>
//               <div className="mb-2 flex items-center justify-between">
//                 <label className="font-medium">Options</label>
//                 <span className="text-sm text-slate-500">
//                   {options.length}/5
//                 </span>
//               </div>

//               {options.map((option, index) => (
//                 <div key={index} className="mb-2 flex gap-2">
//                   <input
//                     value={option}
//                     onChange={(e) => updateOption(index, e.target.value)}
//                     className="min-w-0 flex-1 rounded-lg border p-3"
//                     placeholder={`Option ${index + 1}`}
//                   />
//                   <button
//                     disabled={options.length <= 2}
//                     onClick={() =>
//                       setOptions((old) => old.filter((_, i) => i !== index))
//                     }
//                     className="rounded-lg border px-3 disabled:opacity-30"
//                   >
//                     Remove
//                   </button>
//                 </div>
//               ))}

//               <button
//                 disabled={options.length >= 5}
//                 onClick={() => setOptions((old) => [...old, ""])}
//                 className="mt-2 rounded-lg border px-4 py-2 text-sm disabled:opacity-30"
//               >
//                 + Add option
//               </button>
//             </div>

//             <div>
//               <label className="mb-2 block font-medium">Poll status</label>
//               <select
//                 value={status}
//                 onChange={(e) =>
//                   setStatus(e.target.value as "LIVE" | "PAUSED")
//                 }
//                 className="w-full rounded-lg border p-3"
//               >
//                 <option value="LIVE">Live</option>
//                 <option value="PAUSED">Paused</option>
//               </select>
//             </div>

//             <div className="grid gap-4 sm:grid-cols-3">
//               <label className="text-sm">
//                 Background color
//                 <input
//                   type="color"
//                   value={theme.backgroundColor}
//                   onChange={(e) =>
//                     setTheme({ ...theme, backgroundColor: e.target.value })
//                   }
//                   className="mt-2 block h-12 w-full"
//                 />
//               </label>
//               <label className="text-sm">
//                 Button color
//                 <input
//                   type="color"
//                   value={theme.buttonColor}
//                   onChange={(e) =>
//                     setTheme({ ...theme, buttonColor: e.target.value })
//                   }
//                   className="mt-2 block h-12 w-full"
//                 />
//               </label>
//               <label className="text-sm">
//                 Text color
//                 <input
//                   type="color"
//                   value={theme.textColor}
//                   onChange={(e) =>
//                     setTheme({ ...theme, textColor: e.target.value })
//                   }
//                   className="mt-2 block h-12 w-full"
//                 />
//               </label>
//             </div>

//             <div>
//               <label className="mb-2 block font-medium">
//                 Background image (max 1 MB)
//               </label>
//               <input
//                 type="file"
//                 accept="image/*"
//                 onChange={(e) => readImage(e, "backgroundImage")}
//               />
//             </div>

//             <div>
//               <label className="mb-2 block font-medium">
//                 Logo upload (max 1 MB)
//               </label>
//               <input
//                 type="file"
//                 accept="image/*"
//                 onChange={(e) => readImage(e, "logo")}
//               />
//               <select
//                 value={theme.logoPosition}
//                 onChange={(e) =>
//                   setTheme({
//                     ...theme,
//                     logoPosition: e.target.value as Theme["logoPosition"],
//                   })
//                 }
//                 className="mt-3 w-full rounded-lg border p-3"
//               >
//                 <option value="top-left">Logo top-left</option>
//                 <option value="top-right">Logo top-right</option>
//               </select>
//             </div>
//           </section>

//           <section>
//             <h2 className="mb-3 text-lg font-bold">Live Preview</h2>
//             <div
//               className="min-h-96 rounded-xl bg-cover bg-center p-6 shadow-sm"
//               style={{
//                 backgroundColor: theme.backgroundColor,
//                 backgroundImage: theme.backgroundImage
//                   ? `url("${theme.backgroundImage}")`
//                   : undefined,
//                 color: theme.textColor,
//               }}
//             >
//               {theme.logo && (
//                 <div
//                   className={`mb-8 flex ${
//                     theme.logoPosition === "top-right"
//                       ? "justify-end"
//                       : "justify-start"
//                   }`}
//                 >
//                   <img
//                     src={theme.logo}
//                     alt="Poll logo"
//                     className="h-14 max-w-36 object-contain"
//                   />
//                 </div>
//               )}

//               <div className="mx-auto max-w-md rounded-xl bg-white/90 p-6 shadow">
//                 <h3 className="mb-5 text-xl font-bold">
//                   {question || "Your poll question appears here"}
//                 </h3>

//                 <div className="space-y-3">
//                   {options.map((option, index) => (
//                     <div
//                       key={index}
//                       className="rounded-lg border p-3"
//                     >
//                       {option || `Option ${index + 1}`}
//                     </div>
//                   ))}
//                 </div>

//                 <button
//                   disabled
//                   style={{ backgroundColor: theme.buttonColor }}
//                   className="mt-5 w-full rounded-lg p-3 font-semibold text-white"
//                 >
//                   Submit Vote
//                 </button>
//                 <p className="mt-3 text-center text-xs">
//                   Preview only
//                 </p>
//               </div>
//             </div>
//           </section>
//         </div>
//       </div>
//     </main>
//   );
// }


"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

type Theme = {
  backgroundColor: string;
  buttonColor: string;
  textColor: string;
  backgroundImage: string;
  logo: string;
  logoPosition: "top-left" | "top-right";
};

const defaultTheme: Theme = {
  backgroundColor: "#f1f5f9",
  buttonColor: "#2563eb",
  textColor: "#0f172a",
  backgroundImage: "",
  logo: "",
  logoPosition: "top-left",
};

export default function PollEditor({ pollId }: { pollId?: string }) {
  const router = useRouter();

  const [question, setQuestion] = useState("");
  const [options, setOptions] = useState(["Yes", "No"]);
  const [status, setStatus] = useState<"LIVE" | "PAUSED">("LIVE");
  const [theme, setTheme] = useState<Theme>(defaultTheme);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!pollId) return;

    async function loadPoll() {
      setLoading(true);
      try {
        const response = await fetch(`/api/polls/${pollId}`);
        if (!response.ok) throw new Error("Poll not found");

        const poll = await response.json();
        setQuestion(poll.question);
        setOptions(poll.options);
        setStatus(poll.status);
        setTheme({ ...defaultTheme, ...poll.theme });
      } catch (err) {
        setError(err instanceof Error ? err.message : "Could not load poll");
      } finally {
        setLoading(false);
      }
    }

    loadPoll();
  }, [pollId]);

  function updateOption(index: number, value: string) {
    setOptions((old) =>
      old.map((option, i) => (i === index ? value : option))
    );
  }

  function readImage(
    event: React.ChangeEvent<HTMLInputElement>,
    field: "logo" | "backgroundImage"
  ) {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please select an image file");
      return;
    }

    if (file.size > 1024 * 1024) {
      setError("Please select an image smaller than 1 MB");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setTheme((old) => ({
        ...old,
        [field]: String(reader.result),
      }));
      setError("");
    };
    reader.readAsDataURL(file);
  }

  async function savePoll() {
    setError("");

    if (question.trim().length < 5) {
      setError("Question must have at least 5 characters");
      return;
    }

    const cleanOptions = options.map((o) => o.trim());

    if (
      cleanOptions.length < 2 ||
      cleanOptions.length > 5 ||
      cleanOptions.some((o) => !o) ||
      new Set(cleanOptions.map((o) => o.toLowerCase())).size !== cleanOptions.length
    ) {
      setError("Add 2–5 non-empty, unique options");
      return;
    }

    setSaving(true);

    try {
      const response = await fetch(
        pollId ? `/api/polls/${pollId}` : "/api/polls",
        {
          method: pollId ? "PATCH" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            question: question.trim(),
            options: cleanOptions,
            status,
            theme,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Could not save poll");
      }

      router.push("/");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setSaving(false);
    }
  }

  if (loading) return <p className="p-8">Loading poll...</p>;

  return (
    <main className="min-h-screen bg-slate-100 p-5">
      <div className="mx-auto max-w-7xl">
        <header className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold">
              {pollId ? "Edit Poll" : "Create Poll"}
            </h1>
            <p className="text-sm text-slate-500">
              Customize your poll and preview it before saving.
            </p>
          </div>
          <button
            onClick={savePoll}
            disabled={saving}
            className="rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white disabled:opacity-50"
          >
            {saving ? "Saving..." : "Save Poll"}
          </button>
        </header>

        {error && (
          <p className="mb-4 rounded-lg bg-red-100 p-3 text-red-700">
            {error}
          </p>
        )}

        <div className="grid gap-6 lg:grid-cols-2">
          <section className="space-y-5 rounded-xl bg-white p-6 shadow-sm">
            <div>
              <label className="mb-2 block font-medium">Poll question</label>
              <textarea
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                maxLength={300}
                className="w-full rounded-lg border p-3"
                rows={3}
                placeholder="Enter your poll question..."
              />
            </div>

            <div>
              <div className="mb-2 flex items-center justify-between">
                <label className="font-medium">Options</label>
                <span className="text-sm text-slate-500">
                  {options.length}/5
                </span>
              </div>

              {options.map((option, index) => (
                <div key={index} className="mb-2 flex gap-2">
                  <input
                    value={option}
                    onChange={(e) => updateOption(index, e.target.value)}
                    className="min-w-0 flex-1 rounded-lg border p-3"
                    placeholder={`Option ${index + 1}`}
                  />
                  <button
                    disabled={options.length <= 2}
                    onClick={() =>
                      setOptions((old) => old.filter((_, i) => i !== index))
                    }
                    className="rounded-lg border px-3 disabled:opacity-30"
                  >
                    Remove
                  </button>
                </div>
              ))}

              <button
                disabled={options.length >= 5}
                onClick={() => setOptions((old) => [...old, ""])}
                className="mt-2 rounded-lg border px-4 py-2 text-sm disabled:opacity-30"
              >
                + Add option
              </button>
            </div>

            <div>
              <label className="mb-2 block font-medium">Poll status</label>
              <select
                value={status}
                onChange={(e) =>
                  setStatus(e.target.value as "LIVE" | "PAUSED")
                }
                className="w-full rounded-lg border p-3"
              >
                <option value="LIVE">Live</option>
                <option value="PAUSED">Paused</option>
              </select>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <label className="text-sm">
                Background color
                <input
                  type="color"
                  value={theme.backgroundColor}
                  onChange={(e) =>
                    setTheme({ ...theme, backgroundColor: e.target.value })
                  }
                  className="mt-2 block h-12 w-full"
                />
              </label>
              <label className="text-sm">
                Button color
                <input
                  type="color"
                  value={theme.buttonColor}
                  onChange={(e) =>
                    setTheme({ ...theme, buttonColor: e.target.value })
                  }
                  className="mt-2 block h-12 w-full"
                />
              </label>
              <label className="text-sm">
                Text color
                <input
                  type="color"
                  value={theme.textColor}
                  onChange={(e) =>
                    setTheme({ ...theme, textColor: e.target.value })
                  }
                  className="mt-2 block h-12 w-full"
                />
              </label>
            </div>

            <div>
              <label className="mb-2 block font-medium">
                Background image (max 1 MB)
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => readImage(e, "backgroundImage")}
              />
            </div>

            <div>
              <label className="mb-2 block font-medium">
                Logo upload (max 1 MB)
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => readImage(e, "logo")}
              />
              <select
                value={theme.logoPosition}
                onChange={(e) =>
                  setTheme({
                    ...theme,
                    logoPosition: e.target.value as Theme["logoPosition"],
                  })
                }
                className="mt-3 w-full rounded-lg border p-3"
              >
                <option value="top-left">Logo top-left</option>
                <option value="top-right">Logo top-right</option>
              </select>
            </div>
          </section>

          <section>
            <h2 className="mb-3 text-lg font-bold">Live Preview</h2>
            <div
              className="min-h-96 rounded-xl bg-cover bg-center p-6 shadow-sm"
              style={{
                backgroundColor: theme.backgroundColor,
                backgroundImage: theme.backgroundImage
                  ? `url("${theme.backgroundImage}")`
                  : undefined,
                color: theme.textColor,
              }}
            >
              {theme.logo && (
                <div
                  className={`mb-8 flex ${
                    theme.logoPosition === "top-right"
                      ? "justify-end"
                      : "justify-start"
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={theme.logo}
                    alt="Poll logo"
                    className="h-14 max-w-36 object-contain"
                  />
                </div>
              )}

              <div className="mx-auto max-w-md rounded-xl bg-white/90 p-6 shadow">
                <h3 className="mb-5 text-xl font-bold">
                  {question || "Your poll question appears here"}
                </h3>

                <div className="space-y-3">
                  {options.map((option, index) => (
                    <div
                      key={index}
                      className="rounded-lg border p-3"
                    >
                      {option || `Option ${index + 1}`}
                    </div>
                  ))}
                </div>

                <button
                  disabled
                  style={{ backgroundColor: theme.buttonColor }}
                  className="mt-5 w-full rounded-lg p-3 font-semibold text-white"
                >
                  Submit Vote
                </button>
                <p className="mt-3 text-center text-xs">
                  Preview only
                </p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}