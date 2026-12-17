
// // "use client";

// // import { useEffect, useState } from "react";
// // import { useRouter } from "next/navigation";

// // type Theme = {
// //   backgroundColor: string;
// //   buttonColor: string;
// //   textColor: string;
// //   backgroundImage: string;
// //   logo: string;
// //   logoPosition: "top-left" | "top-right";
// // };

// // // type PollData = {
// // //   question: string;
// // //   options: string[];
// // //   status: "LIVE" | "PAUSED";
// // //   theme: Theme;
// // // };

// // const defaultTheme: Theme = {
// //   backgroundColor: "#f1f5f9",
// //   buttonColor: "#2563eb",
// //   textColor: "#0f172a",
// //   backgroundImage: "",
// //   logo: "",
// //   logoPosition: "top-left",
// // };

// // export default function PollEditor({ pollId }: { pollId?: string }) {
// //   const router = useRouter();

// //   const [question, setQuestion] = useState("");
// //   const [options, setOptions] = useState(["Yes", "No"]);
// //   const [status, setStatus] = useState<"LIVE" | "PAUSED">("LIVE");
// //   const [theme, setTheme] = useState<Theme>(defaultTheme);
// //   const [loading, setLoading] = useState(false);
// //   const [saving, setSaving] = useState(false);
// //   const [error, setError] = useState("");

// //   useEffect(() => {
// //     if (!pollId) return;

// //     async function loadPoll() {
// //       setLoading(true);
// //       try {
// //         const response = await fetch(`/api/polls/${pollId}`);
// //         if (!response.ok) throw new Error("Poll not found");

// //         const poll = await response.json();
// //         setQuestion(poll.question);
// //         setOptions(poll.options);
// //         setStatus(poll.status);
// //         setTheme({ ...defaultTheme, ...poll.theme });
// //       } catch (err) {
// //         setError(err instanceof Error ? err.message : "Could not load poll");
// //       } finally {
// //         setLoading(false);
// //       }
// //     }

// //     loadPoll();
// //   }, [pollId]);

// //   function updateOption(index: number, value: string) {
// //     setOptions((old) =>
// //       old.map((option, i) => (i === index ? value : option))
// //     );
// //   }

// //   function readImage(
// //     event: React.ChangeEvent<HTMLInputElement>,
// //     field: "logo" | "backgroundImage"
// //   ) {
// //     const file = event.target.files?.[0];
// //     if (!file) return;

// //     if (!file.type.startsWith("image/")) {
// //       setError("Please select an image file");
// //       return;
// //     }

// //     if (file.size > 1024 * 1024) {
// //       setError("Please select an image smaller than 1 MB");
// //       return;
// //     }

// //     const reader = new FileReader();
// //     reader.onload = () => {
// //       setTheme((old) => ({
// //         ...old,
// //         [field]: String(reader.result),
// //       }));
// //       setError("");
// //     };
// //     reader.readAsDataURL(file);
// //   }

// //   async function savePoll() {
// //     setError("");

// //     if (question.trim().length < 5) {
// //       setError("Question must have at least 5 characters");
// //       return;
// //     }

// //     const cleanOptions = options.map((o) => o.trim());

// //     if (
// //       cleanOptions.length < 2 ||
// //       cleanOptions.length > 5 ||
// //       cleanOptions.some((o) => !o) ||
// //       new Set(cleanOptions.map((o) => o.toLowerCase())).size !== cleanOptions.length
// //     ) {
// //       setError("Add 2–5 non-empty, unique options");
// //       return;
// //     }

// //     setSaving(true);

// //     try {
// //       const response = await fetch(
// //         pollId ? `/api/polls/${pollId}` : "/api/polls",
// //         {
// //           method: pollId ? "PATCH" : "POST",
// //           headers: { "Content-Type": "application/json" },
// //           body: JSON.stringify({
// //             question: question.trim(),
// //             options: cleanOptions,
// //             status,
// //             theme,
// //           }),
// //         }
// //       );

// //       const data = await response.json();

// //       if (!response.ok) {
// //         throw new Error(data.error || "Could not save poll");
// //       }

// //       router.push("/");
// //       router.refresh();
// //     } catch (err) {
// //       setError(err instanceof Error ? err.message : "Something went wrong");
// //     } finally {
// //       setSaving(false);
// //     }
// //   }

// //   if (loading) return <p className="p-8">Loading poll...</p>;

// //   return (
// //     <main className="min-h-screen bg-slate-100 p-5">
// //       <div className="mx-auto max-w-7xl">
// //         <header className="mb-6 flex flex-wrap items-center justify-between gap-3">
// //           <div>
// //             <h1 className="text-2xl font-bold">
// //               {pollId ? "Edit Poll" : "Create Poll"}
// //             </h1>
// //             <p className="text-sm text-slate-500">
// //               Customize your poll and preview it before saving.
// //             </p>
// //           </div>
// //           <button
// //             onClick={savePoll}
// //             disabled={saving}
// //             className="rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white disabled:opacity-50"
// //           >
// //             {saving ? "Saving..." : "Save Poll"}
// //           </button>
// //         </header>

// //         {error && (
// //           <p className="mb-4 rounded-lg bg-red-100 p-3 text-red-700">
// //             {error}
// //           </p>
// //         )}

// //         <div className="grid gap-6 lg:grid-cols-2">
// //           <section className="space-y-5 rounded-xl bg-white p-6 shadow-sm">
// //             <div>
// //               <label className="mb-2 block font-medium">Poll question</label>
// //               <textarea
// //                 value={question}
// //                 onChange={(e) => setQuestion(e.target.value)}
// //                 maxLength={300}
// //                 className="w-full rounded-lg border p-3"
// //                 rows={3}
// //                 placeholder="Enter your poll question..."
// //               />
// //             </div>

// //             <div>
// //               <div className="mb-2 flex items-center justify-between">
// //                 <label className="font-medium">Options</label>
// //                 <span className="text-sm text-slate-500">
// //                   {options.length}/5
// //                 </span>
// //               </div>

// //               {options.map((option, index) => (
// //                 <div key={index} className="mb-2 flex gap-2">
// //                   <input
// //                     value={option}
// //                     onChange={(e) => updateOption(index, e.target.value)}
// //                     className="min-w-0 flex-1 rounded-lg border p-3"
// //                     placeholder={`Option ${index + 1}`}
// //                   />
// //                   <button
// //                     disabled={options.length <= 2}
// //                     onClick={() =>
// //                       setOptions((old) => old.filter((_, i) => i !== index))
// //                     }
// //                     className="rounded-lg border px-3 disabled:opacity-30"
// //                   >
// //                     Remove
// //                   </button>
// //                 </div>
// //               ))}

// //               <button
// //                 disabled={options.length >= 5}
// //                 onClick={() => setOptions((old) => [...old, ""])}
// //                 className="mt-2 rounded-lg border px-4 py-2 text-sm disabled:opacity-30"
// //               >
// //                 + Add option
// //               </button>
// //             </div>

// //             <div>
// //               <label className="mb-2 block font-medium">Poll status</label>
// //               <select
// //                 value={status}
// //                 onChange={(e) =>
// //                   setStatus(e.target.value as "LIVE" | "PAUSED")
// //                 }
// //                 className="w-full rounded-lg border p-3"
// //               >
// //                 <option value="LIVE">Live</option>
// //                 <option value="PAUSED">Paused</option>
// //               </select>
// //             </div>

// //             <div className="grid gap-4 sm:grid-cols-3">
// //               <label className="text-sm">
// //                 Background color
// //                 <input
// //                   type="color"
// //                   value={theme.backgroundColor}
// //                   onChange={(e) =>
// //                     setTheme({ ...theme, backgroundColor: e.target.value })
// //                   }
// //                   className="mt-2 block h-12 w-full"
// //                 />
// //               </label>
// //               <label className="text-sm">
// //                 Button color
// //                 <input
// //                   type="color"
// //                   value={theme.buttonColor}
// //                   onChange={(e) =>
// //                     setTheme({ ...theme, buttonColor: e.target.value })
// //                   }
// //                   className="mt-2 block h-12 w-full"
// //                 />
// //               </label>
// //               <label className="text-sm">
// //                 Text color
// //                 <input
// //                   type="color"
// //                   value={theme.textColor}
// //                   onChange={(e) =>
// //                     setTheme({ ...theme, textColor: e.target.value })
// //                   }
// //                   className="mt-2 block h-12 w-full"
// //                 />
// //               </label>
// //             </div>

// //             <div>
// //               <label className="mb-2 block font-medium">
// //                 Background image (max 1 MB)
// //               </label>
// //               <input
// //                 type="file"
// //                 accept="image/*"
// //                 onChange={(e) => readImage(e, "backgroundImage")}
// //               />
// //             </div>

// //             <div>
// //               <label className="mb-2 block font-medium">
// //                 Logo upload (max 1 MB)
// //               </label>
// //               <input
// //                 type="file"
// //                 accept="image/*"
// //                 onChange={(e) => readImage(e, "logo")}
// //               />
// //               <select
// //                 value={theme.logoPosition}
// //                 onChange={(e) =>
// //                   setTheme({
// //                     ...theme,
// //                     logoPosition: e.target.value as Theme["logoPosition"],
// //                   })
// //                 }
// //                 className="mt-3 w-full rounded-lg border p-3"
// //               >
// //                 <option value="top-left">Logo top-left</option>
// //                 <option value="top-right">Logo top-right</option>
// //               </select>
// //             </div>
// //           </section>

// //           <section>
// //             <h2 className="mb-3 text-lg font-bold">Live Preview</h2>
// //             <div
// //               className="min-h-96 rounded-xl bg-cover bg-center p-6 shadow-sm"
// //               style={{
// //                 backgroundColor: theme.backgroundColor,
// //                 backgroundImage: theme.backgroundImage
// //                   ? `url("${theme.backgroundImage}")`
// //                   : undefined,
// //                 color: theme.textColor,
// //               }}
// //             >
// //               {theme.logo && (
// //                 <div
// //                   className={`mb-8 flex ${
// //                     theme.logoPosition === "top-right"
// //                       ? "justify-end"
// //                       : "justify-start"
// //                   }`}
// //                 >
// //                   <img
// //                     src={theme.logo}
// //                     alt="Poll logo"
// //                     className="h-14 max-w-36 object-contain"
// //                   />
// //                 </div>
// //               )}

// //               <div className="mx-auto max-w-md rounded-xl bg-white/90 p-6 shadow">
// //                 <h3 className="mb-5 text-xl font-bold">
// //                   {question || "Your poll question appears here"}
// //                 </h3>

// //                 <div className="space-y-3">
// //                   {options.map((option, index) => (
// //                     <div
// //                       key={index}
// //                       className="rounded-lg border p-3"
// //                     >
// //                       {option || `Option ${index + 1}`}
// //                     </div>
// //                   ))}
// //                 </div>

// //                 <button
// //                   disabled
// //                   style={{ backgroundColor: theme.buttonColor }}
// //                   className="mt-5 w-full rounded-lg p-3 font-semibold text-white"
// //                 >
// //                   Submit Vote
// //                 </button>
// //                 <p className="mt-3 text-center text-xs">
// //                   Preview only
// //                 </p>
// //               </div>
// //             </div>
// //           </section>
// //         </div>
// //       </div>
// //     </main>
// //   );
// // }


// // "use client";

// // import { useEffect, useState } from "react";
// // import { useRouter } from "next/navigation";

// // type Theme = {
// //   backgroundColor: string;
// //   buttonColor: string;
// //   textColor: string;
// //   backgroundImage: string;
// //   logo: string;
// //   logoPosition: "top-left" | "top-right";
// // };

// // const defaultTheme: Theme = {
// //   backgroundColor: "#f1f5f9",
// //   buttonColor: "#2563eb",
// //   textColor: "#0f172a",
// //   backgroundImage: "",
// //   logo: "",
// //   logoPosition: "top-left",
// // };

// // export default function PollEditor({ pollId }: { pollId?: string }) {
// //   const router = useRouter();

// //   const [question, setQuestion] = useState("");
// //   const [options, setOptions] = useState(["Yes", "No"]);
// //   const [status, setStatus] = useState<"LIVE" | "PAUSED">("LIVE");
// //   const [theme, setTheme] = useState<Theme>(defaultTheme);
// //   const [loading, setLoading] = useState(false);
// //   const [saving, setSaving] = useState(false);
// //   const [error, setError] = useState("");

// //   useEffect(() => {
// //     if (!pollId) return;

// //     async function loadPoll() {
// //       setLoading(true);
// //       try {
// //         const response = await fetch(`/api/polls/${pollId}`);
// //         if (!response.ok) throw new Error("Poll not found");

// //         const poll = await response.json();
// //         setQuestion(poll.question);
// //         setOptions(poll.options);
// //         setStatus(poll.status);
// //         setTheme({ ...defaultTheme, ...poll.theme });
// //       } catch (err) {
// //         setError(err instanceof Error ? err.message : "Could not load poll");
// //       } finally {
// //         setLoading(false);
// //       }
// //     }

// //     loadPoll();
// //   }, [pollId]);

// //   function updateOption(index: number, value: string) {
// //     setOptions((old) =>
// //       old.map((option, i) => (i === index ? value : option))
// //     );
// //   }

// //   function readImage(
// //     event: React.ChangeEvent<HTMLInputElement>,
// //     field: "logo" | "backgroundImage"
// //   ) {
// //     const file = event.target.files?.[0];
// //     if (!file) return;

// //     if (!file.type.startsWith("image/")) {
// //       setError("Please select an image file");
// //       return;
// //     }

// //     if (file.size > 1024 * 1024) {
// //       setError("Please select an image smaller than 1 MB");
// //       return;
// //     }

// //     const reader = new FileReader();
// //     reader.onload = () => {
// //       setTheme((old) => ({
// //         ...old,
// //         [field]: String(reader.result),
// //       }));
// //       setError("");
// //     };
// //     reader.readAsDataURL(file);
// //   }

// //   async function savePoll() {
// //     setError("");

// //     if (question.trim().length < 5) {
// //       setError("Question must have at least 5 characters");
// //       return;
// //     }

// //     const cleanOptions = options.map((o) => o.trim());

// //     if (
// //       cleanOptions.length < 2 ||
// //       cleanOptions.length > 5 ||
// //       cleanOptions.some((o) => !o) ||
// //       new Set(cleanOptions.map((o) => o.toLowerCase())).size !== cleanOptions.length
// //     ) {
// //       setError("Add 2–5 non-empty, unique options");
// //       return;
// //     }

// //     setSaving(true);

// //     try {
// //       const response = await fetch(
// //         pollId ? `/api/polls/${pollId}` : "/api/polls",
// //         {
// //           method: pollId ? "PATCH" : "POST",
// //           headers: { "Content-Type": "application/json" },
// //           body: JSON.stringify({
// //             question: question.trim(),
// //             options: cleanOptions,
// //             status,
// //             theme,
// //           }),
// //         }
// //       );

// //       const data = await response.json();

// //       if (!response.ok) {
// //         throw new Error(data.error || "Could not save poll");
// //       }

// //       router.push("/");
// //       router.refresh();
// //     } catch (err) {
// //       setError(err instanceof Error ? err.message : "Something went wrong");
// //     } finally {
// //       setSaving(false);
// //     }
// //   }

// //   if (loading) return <p className="p-8">Loading poll...</p>;

// //   return (
// //     <main className="min-h-screen bg-slate-100 p-5">
// //       <div className="mx-auto max-w-7xl">
// //         <header className="mb-6 flex flex-wrap items-center justify-between gap-3">
// //           <div>
// //             <h1 className="text-2xl font-bold">
// //               {pollId ? "Edit Poll" : "Create Poll"}
// //             </h1>
// //             <p className="text-sm text-slate-500">
// //               Customize your poll and preview it before saving.
// //             </p>
// //           </div>
// //           <button
// //             onClick={savePoll}
// //             disabled={saving}
// //             className="rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white disabled:opacity-50"
// //           >
// //             {saving ? "Saving..." : "Save Poll"}
// //           </button>
// //         </header>

// //         {error && (
// //           <p className="mb-4 rounded-lg bg-red-100 p-3 text-red-700">
// //             {error}
// //           </p>
// //         )}

// //         <div className="grid gap-6 lg:grid-cols-2">
// //           <section className="space-y-5 rounded-xl bg-white p-6 shadow-sm">
// //             <div>
// //               <label className="mb-2 block font-medium">Poll question</label>
// //               <textarea
// //                 value={question}
// //                 onChange={(e) => setQuestion(e.target.value)}
// //                 maxLength={300}
// //                 className="w-full rounded-lg border p-3"
// //                 rows={3}
// //                 placeholder="Enter your poll question..."
// //               />
// //             </div>

// //             <div>
// //               <div className="mb-2 flex items-center justify-between">
// //                 <label className="font-medium">Options</label>
// //                 <span className="text-sm text-slate-500">
// //                   {options.length}/5
// //                 </span>
// //               </div>

// //               {options.map((option, index) => (
// //                 <div key={index} className="mb-2 flex gap-2">
// //                   <input
// //                     value={option}
// //                     onChange={(e) => updateOption(index, e.target.value)}
// //                     className="min-w-0 flex-1 rounded-lg border p-3"
// //                     placeholder={`Option ${index + 1}`}
// //                   />
// //                   <button
// //                     disabled={options.length <= 2}
// //                     onClick={() =>
// //                       setOptions((old) => old.filter((_, i) => i !== index))
// //                     }
// //                     className="rounded-lg border px-3 disabled:opacity-30"
// //                   >
// //                     Remove
// //                   </button>
// //                 </div>
// //               ))}

// //               <button
// //                 disabled={options.length >= 5}
// //                 onClick={() => setOptions((old) => [...old, ""])}
// //                 className="mt-2 rounded-lg border px-4 py-2 text-sm disabled:opacity-30"
// //               >
// //                 + Add option
// //               </button>
// //             </div>

// //             <div>
// //               <label className="mb-2 block font-medium">Poll status</label>
// //               <select
// //                 value={status}
// //                 onChange={(e) =>
// //                   setStatus(e.target.value as "LIVE" | "PAUSED")
// //                 }
// //                 className="w-full rounded-lg border p-3"
// //               >
// //                 <option value="LIVE">Live</option>
// //                 <option value="PAUSED">Paused</option>
// //               </select>
// //             </div>

// //             <div className="grid gap-4 sm:grid-cols-3">
// //               <label className="text-sm">
// //                 Background color
// //                 <input
// //                   type="color"
// //                   value={theme.backgroundColor}
// //                   onChange={(e) =>
// //                     setTheme({ ...theme, backgroundColor: e.target.value })
// //                   }
// //                   className="mt-2 block h-12 w-full"
// //                 />
// //               </label>
// //               <label className="text-sm">
// //                 Button color
// //                 <input
// //                   type="color"
// //                   value={theme.buttonColor}
// //                   onChange={(e) =>
// //                     setTheme({ ...theme, buttonColor: e.target.value })
// //                   }
// //                   className="mt-2 block h-12 w-full"
// //                 />
// //               </label>
// //               <label className="text-sm">
// //                 Text color
// //                 <input
// //                   type="color"
// //                   value={theme.textColor}
// //                   onChange={(e) =>
// //                     setTheme({ ...theme, textColor: e.target.value })
// //                   }
// //                   className="mt-2 block h-12 w-full"
// //                 />
// //               </label>
// //             </div>

// //             <div>
// //               <label className="mb-2 block font-medium">
// //                 Background image (max 1 MB)
// //               </label>
// //               <input
// //                 type="file"
// //                 accept="image/*"
// //                 onChange={(e) => readImage(e, "backgroundImage")}
// //               />
// //             </div>

// //             <div>
// //               <label className="mb-2 block font-medium">
// //                 Logo upload (max 1 MB)
// //               </label>
// //               <input
// //                 type="file"
// //                 accept="image/*"
// //                 onChange={(e) => readImage(e, "logo")}
// //               />
// //               <select
// //                 value={theme.logoPosition}
// //                 onChange={(e) =>
// //                   setTheme({
// //                     ...theme,
// //                     logoPosition: e.target.value as Theme["logoPosition"],
// //                   })
// //                 }
// //                 className="mt-3 w-full rounded-lg border p-3"
// //               >
// //                 <option value="top-left">Logo top-left</option>
// //                 <option value="top-right">Logo top-right</option>
// //               </select>
// //             </div>
// //           </section>

// //           <section>
// //             <h2 className="mb-3 text-lg font-bold">Live Preview</h2>
// //             <div
// //               className="min-h-96 rounded-xl bg-cover bg-center p-6 shadow-sm"
// //               style={{
// //                 backgroundColor: theme.backgroundColor,
// //                 backgroundImage: theme.backgroundImage
// //                   ? `url("${theme.backgroundImage}")`
// //                   : undefined,
// //                 color: theme.textColor,
// //               }}
// //             >
// //               {theme.logo && (
// //                 <div
// //                   className={`mb-8 flex ${
// //                     theme.logoPosition === "top-right"
// //                       ? "justify-end"
// //                       : "justify-start"
// //                   }`}
// //                 >
// //                   {/* eslint-disable-next-line @next/next/no-img-element */}
// //                   <img
// //                     src={theme.logo}
// //                     alt="Poll logo"
// //                     className="h-14 max-w-36 object-contain"
// //                   />
// //                 </div>
// //               )}

// //               <div className="mx-auto max-w-md rounded-xl bg-white/90 p-6 shadow">
// //                 <h3 className="mb-5 text-xl font-bold">
// //                   {question || "Your poll question appears here"}
// //                 </h3>

// //                 <div className="space-y-3">
// //                   {options.map((option, index) => (
// //                     <div
// //                       key={index}
// //                       className="rounded-lg border p-3"
// //                     >
// //                       {option || `Option ${index + 1}`}
// //                     </div>
// //                   ))}
// //                 </div>

// //                 <button
// //                   disabled
// //                   style={{ backgroundColor: theme.buttonColor }}
// //                   className="mt-5 w-full rounded-lg p-3 font-semibold text-white"
// //                 >
// //                   Submit Vote
// //                 </button>
// //                 <p className="mt-3 text-center text-xs">
// //                   Preview only
// //                 </p>
// //               </div>
// //             </div>
// //           </section>
// //         </div>
// //       </div>
// //     </main>
// //   );
// // }

// "use client";

// import { useEffect, useMemo, useRef, useState } from "react";
// import Link from "next/link";
// import { useRouter } from "next/navigation";
// import {
//   AlertCircle,
//   ArrowDown,
//   ArrowLeft,
//   ArrowUp,
//   BarChart3,
//   Check,
//   CheckCircle2,
//   Copy,
//   ExternalLink,
//   ImagePlus,
//   LayoutDashboard,
//   Link2,
//   Loader2,
//   Mail,
//   Monitor,
//   Palette,
//   Pause,
//   Plus,
//   Radio,
//   RotateCcw,
//   Save,
//   Share2,
//   ShieldAlert,
//   Smartphone,
//   Sparkles,
//   Trash2,
//   Type,
//   Upload,
//   X,
// } from "lucide-react";

// type Theme = {
//   backgroundColor: string;
//   buttonColor: string;
//   textColor: string;
//   backgroundImage: string;
//   logo: string;
//   logoPosition: "top-left" | "top-right";
// };

// type PollSnapshot = {
//   question: string;
//   options: string[];
//   status: "LIVE" | "PAUSED";
//   theme: Theme;
// };

// type EditorTab = "content" | "theme" | "brand";

// type ConfirmDialogState = {
//   title: string;
//   description: string;
//   confirmLabel: string;
//   danger?: boolean;
//   onConfirm: () => void;
// } | null;

// const defaultTheme: Theme = {
//   backgroundColor: "#eff6ff",
//   buttonColor: "#2563eb",
//   textColor: "#0f172a",
//   backgroundImage: "",
//   logo: "",
//   logoPosition: "top-left",
// };

// const initialCreateSnapshot: PollSnapshot = {
//   question: "",
//   options: ["Yes", "No"],
//   status: "LIVE",
//   theme: defaultTheme,
// };

// const THEME_PRESETS: Array<{
//   name: string;
//   backgroundColor: string;
//   buttonColor: string;
//   textColor: string;
// }> = [
//   {
//     name: "Crisp SaaS",
//     backgroundColor: "#eff6ff",
//     buttonColor: "#2563eb",
//     textColor: "#0f172a",
//   },
//   {
//     name: "Midnight Pro",
//     backgroundColor: "#0f172a",
//     buttonColor: "#4f46e5",
//     textColor: "#0f172a",
//   },
//   {
//     name: "Emerald Studio",
//     backgroundColor: "#ecfdf5",
//     buttonColor: "#059669",
//     textColor: "#064e3b",
//   },
//   {
//     name: "Warm Slate",
//     backgroundColor: "#f8fafc",
//     buttonColor: "#111827",
//     textColor: "#0f172a",
//   },
//   {
//     name: "Sunset Pulse",
//     backgroundColor: "#fff7ed",
//     buttonColor: "#ea580c",
//     textColor: "#431407",
//   },
// ];

// function isValidHex(hex: string): boolean {
//   return /^#[0-9a-fA-F]{6}$/.test(hex.trim());
// }

// function getHexBrightness(hex: string): number | null {
//   const clean = hex.trim().replace("#", "");
//   if (!/^[0-9a-fA-F]{6}$/.test(clean)) return null;
//   const r = parseInt(clean.slice(0, 2), 16);
//   const g = parseInt(clean.slice(2, 4), 16);
//   const b = parseInt(clean.slice(4, 6), 16);
//   return (r * 299 + g * 587 + b * 114) / 1000;
// }

// const OPTION_LABELS = ["A", "B", "C", "D", "E"];

// export default function PollEditor({ pollId }: { pollId?: string }) {
//   const router = useRouter();
//   const bgInputRef = useRef<HTMLInputElement>(null);
//   const logoInputRef = useRef<HTMLInputElement>(null);

//   const [activeTab, setActiveTab] = useState<EditorTab>("content");
//   const [previewDevice, setPreviewDevice] = useState<"desktop" | "mobile">(
//     "desktop"
//   );
//   const [previewChoice, setPreviewChoice] = useState<number>(0);

//   const [question, setQuestion] = useState(initialCreateSnapshot.question);
//   const [options, setOptions] = useState<string[]>(initialCreateSnapshot.options);
//   const [status, setStatus] = useState<"LIVE" | "PAUSED">(
//     initialCreateSnapshot.status
//   );
//   const [theme, setTheme] = useState<Theme>(initialCreateSnapshot.theme);
//   const [savedSnapshot, setSavedSnapshot] = useState<string>(
//     JSON.stringify(initialCreateSnapshot)
//   );
//   const [baseline, setBaseline] = useState<PollSnapshot>(initialCreateSnapshot);

//   const [bgDragActive, setBgDragActive] = useState(false);
//   const [logoDragActive, setLogoDragActive] = useState(false);

//   const [loading, setLoading] = useState(false);
//   const [saving, setSaving] = useState(false);
//   const [error, setError] = useState("");
//   const [toast, setToast] = useState("");

//   const [confirmDialog, setConfirmDialog] = useState<ConfirmDialogState>(null);
//   const [savedPollId, setSavedPollId] = useState<string | null>(null);
//   const [copiedLink, setCopiedLink] = useState(false);
//   const [origin, setOrigin] = useState("");

//   useEffect(() => {
//     setOrigin(window.location.origin);
//   }, []);

//   useEffect(() => {
//     if (!pollId) return;

//     async function loadPoll() {
//       setLoading(true);
//       try {
//         const response = await fetch(`/api/polls/${pollId}`);
//         if (!response.ok) throw new Error("Poll not found");

//         const poll = await response.json();
//         const loaded: PollSnapshot = {
//           question: poll.question || "",
//           options: Array.isArray(poll.options) ? poll.options : ["Yes", "No"],
//           status: poll.status === "PAUSED" ? "PAUSED" : "LIVE",
//           theme: { ...defaultTheme, ...(poll.theme || {}) },
//         };

//         setQuestion(loaded.question);
//         setOptions(loaded.options);
//         setStatus(loaded.status);
//         setTheme(loaded.theme);
//         setBaseline(loaded);
//         setSavedSnapshot(JSON.stringify(loaded));
//       } catch (err) {
//         setError(err instanceof Error ? err.message : "Could not load poll");
//       } finally {
//         setLoading(false);
//       }
//     }

//     loadPoll();
//   }, [pollId]);

//   const currentSnapshot = useMemo(
//     () => JSON.stringify({ question, options, status, theme }),
//     [question, options, status, theme]
//   );
//   const isDirty = currentSnapshot !== savedSnapshot;

//   useEffect(() => {
//     if (!isDirty) return;
//     const handler = (e: BeforeUnloadEvent) => {
//       e.preventDefault();
//       e.returnValue = "";
//     };
//     window.addEventListener("beforeunload", handler);
//     return () => window.removeEventListener("beforeunload", handler);
//   }, [isDirty]);

//   useEffect(() => {
//     const onKeyDown = (e: KeyboardEvent) => {
//       if (e.key === "Escape") {
//         if (confirmDialog) setConfirmDialog(null);
//         else if (savedPollId) setSavedPollId(null);
//       }
//     };
//     window.addEventListener("keydown", onKeyDown);
//     return () => window.removeEventListener("keydown", onKeyDown);
//   }, [confirmDialog, savedPollId]);

//   const duplicateIndices = useMemo(() => {
//     const counts = new Map<string, number>();
//     options.forEach((opt) => {
//       const key = opt.trim().toLowerCase();
//       if (key) counts.set(key, (counts.get(key) || 0) + 1);
//     });
//     const dupes = new Set<number>();
//     options.forEach((opt, i) => {
//       const key = opt.trim().toLowerCase();
//       if (key && (counts.get(key) || 0) > 1) dupes.add(i);
//     });
//     return dupes;
//   }, [options]);

//   const textBrightness = getHexBrightness(theme.textColor);
//   const lowContrastText = textBrightness !== null && textBrightness > 180;

//   const shareUrl = savedPollId
//     ? `${origin}/poll/${savedPollId}`
//     : `${origin}/poll/preview`;

//   function showToast(message: string) {
//     setToast(message);
//     window.setTimeout(() => {
//       setToast((curr) => (curr === message ? "" : curr));
//     }, 2800);
//   }

//   function updateOption(index: number, value: string) {
//     setOptions((old) =>
//       old.map((option, i) => (i === index ? value : option))
//     );
//   }

//   function moveOption(index: number, direction: -1 | 1) {
//     const target = index + direction;
//     if (target < 0 || target >= options.length) return;
//     setOptions((old) => {
//       const next = [...old];
//       [next[index], next[target]] = [next[target], next[index]];
//       return next;
//     });
//     if (previewChoice === index) setPreviewChoice(target);
//     else if (previewChoice === target) setPreviewChoice(index);
//   }

//   function requestRemoveOption(index: number) {
//     if (options.length <= 2) return;
//     const text = options[index].trim();
//     const doRemove = () => {
//       setOptions((old) => old.filter((_, i) => i !== index));
//       setPreviewChoice(0);
//       setConfirmDialog(null);
//     };

//     if (text.length > 0) {
//       setConfirmDialog({
//         title: "Remove this option?",
//         description: `Option "${text}" will be removed from this poll setup.`,
//         confirmLabel: "Remove option",
//         danger: true,
//         onConfirm: doRemove,
//       });
//     } else {
//       doRemove();
//     }
//   }

//   function handleStatusChange(nextStatus: "LIVE" | "PAUSED") {
//     if (nextStatus === status) return;
//     if (pollId && status === "LIVE" && nextStatus === "PAUSED") {
//       setConfirmDialog({
//         title: "Pause this live poll?",
//         description:
//           "Participants will not be able to submit new votes until you switch it back to Live and save.",
//         confirmLabel: "Switch to Paused",
//         onConfirm: () => {
//           setStatus("PAUSED");
//           setConfirmDialog(null);
//         },
//       });
//       return;
//     }
//     setStatus(nextStatus);
//   }

//   function handleBack() {
//     if (!isDirty) {
//       router.push("/");
//       return;
//     }
//     setConfirmDialog({
//       title: "Discard unsaved changes?",
//       description:
//         "You have edits that have not been saved yet. Leaving now will lose those changes.",
//       confirmLabel: "Discard & leave",
//       danger: true,
//       onConfirm: () => {
//         setConfirmDialog(null);
//         router.push("/");
//       },
//     });
//   }

//   function handleReset() {
//     if (!isDirty) return;
//     setConfirmDialog({
//       title: pollId ? "Revert to last saved setup?" : "Reset poll setup?",
//       description: pollId
//         ? "All unsaved edits will be reverted to the saved database configuration."
//         : "Your question, options, and styling changes will reset to defaults.",
//       confirmLabel: "Reset",
//       danger: true,
//       onConfirm: () => {
//         setQuestion(baseline.question);
//         setOptions(baseline.options);
//         setStatus(baseline.status);
//         setTheme(baseline.theme);
//         setError("");
//         setConfirmDialog(null);
//         showToast("Changes reset");
//       },
//     });
//   }

//   function processImageFile(file: File, field: "logo" | "backgroundImage") {
//     if (!file.type.startsWith("image/")) {
//       setError("Please select a valid image file (PNG, JPG, WebP).");
//       return;
//     }

//     if (file.size > 1024 * 1024) {
//       setError("Image size must be under 1 MB.");
//       return;
//     }

//     const reader = new FileReader();
//     reader.onload = () => {
//       setTheme((old) => ({
//         ...old,
//         [field]: String(reader.result),
//       }));
//       setError("");
//       showToast(field === "logo" ? "Logo uploaded" : "Background updated");
//     };
//     reader.readAsDataURL(file);
//   }

//   function onFileInputChange(
//     event: React.ChangeEvent<HTMLInputElement>,
//     field: "logo" | "backgroundImage"
//   ) {
//     const file = event.target.files?.[0];
//     if (file) processImageFile(file, field);
//     event.target.value = "";
//   }

//   function onDropImage(
//     event: React.DragEvent<HTMLDivElement>,
//     field: "logo" | "backgroundImage"
//   ) {
//     event.preventDefault();
//     if (field === "logo") setLogoDragActive(false);
//     else setBgDragActive(false);

//     const file = event.dataTransfer.files?.[0];
//     if (file) processImageFile(file, field);
//   }

//   async function copyShareLink() {
//     if (!savedPollId) return;
//     try {
//       await navigator.clipboard.writeText(shareUrl);
//       setCopiedLink(true);
//       showToast("Share link copied");
//       window.setTimeout(() => setCopiedLink(false), 2000);
//     } catch {
//       setError("Could not copy automatically. Please select and copy the URL.");
//     }
//   }

//   async function savePoll() {
//     setError("");

//     const trimmedQuestion = question.trim();
//     if (trimmedQuestion.length < 5) {
//       setActiveTab("content");
//       setError("Poll question must contain at least 5 characters.");
//       return;
//     }

//     const cleanOptions = options.map((o) => o.trim());
//     if (
//       cleanOptions.length < 2 ||
//       cleanOptions.length > 5 ||
//       cleanOptions.some((o) => !o)
//     ) {
//       setActiveTab("content");
//       setError("Add between 2 and 5 non-empty answer options.");
//       return;
//     }

//     if (
//       new Set(cleanOptions.map((o) => o.toLowerCase())).size !==
//       cleanOptions.length
//     ) {
//       setActiveTab("content");
//       setError("Each answer option must be unique.");
//       return;
//     }

//     if (
//       !isValidHex(theme.backgroundColor) ||
//       !isValidHex(theme.buttonColor) ||
//       !isValidHex(theme.textColor)
//     ) {
//       setActiveTab("theme");
//       setError("Please enter valid 6-digit hex color codes (e.g. #2563eb).");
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
//             question: trimmedQuestion,
//             options: cleanOptions,
//             status,
//             theme,
//           }),
//         }
//       );

//       const data = await response.json();

//       if (!response.ok) {
//         throw new Error(data.error || "Could not save poll.");
//       }

//       const nextBaseline: PollSnapshot = {
//         question: trimmedQuestion,
//         options: cleanOptions,
//         status,
//         theme,
//       };
//       setBaseline(nextBaseline);
//       setSavedSnapshot(JSON.stringify(nextBaseline));

//       const resultingId: string | undefined = data?.id ?? data?.poll?.id ?? pollId;
//       router.refresh();

//       if (resultingId) {
//         setSavedPollId(resultingId);
//       } else {
//         router.push("/");
//       }
//     } catch (err) {
//       setError(err instanceof Error ? err.message : "Something went wrong.");
//     } finally {
//       setSaving(false);
//     }
//   }

//   if (loading) {
//     return (
//       <div className="min-h-screen bg-slate-50">
//         <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
//           <div className="mb-6 flex items-center justify-between">
//             <div className="h-9 w-56 animate-pulse rounded-lg bg-slate-200" />
//             <div className="h-10 w-32 animate-pulse rounded-lg bg-slate-200" />
//           </div>
//           <div className="grid gap-6 lg:grid-cols-12">
//             <div className="h-[540px] animate-pulse rounded-2xl bg-white shadow-sm lg:col-span-5" />
//             <div className="h-[540px] animate-pulse rounded-2xl bg-white shadow-sm lg:col-span-7" />
//           </div>
//         </div>
//       </div>
//     );
//   }

//   const encodedUrl = encodeURIComponent(shareUrl);
//   const encodedText = encodeURIComponent(
//     `Vote in my live poll: ${question.trim() || "Live Poll"}`
//   );

//   return (
//     <div className="min-h-screen bg-slate-50 text-slate-900">
//       {/* Top Studio Header */}
//       <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 backdrop-blur">
//         <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
//           <div className="flex items-center gap-3">
//             <button
//               type="button"
//               onClick={handleBack}
//               className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
//               aria-label="Back to dashboard"
//             >
//               <ArrowLeft className="h-4 w-4" />
//             </button>

//             <div>
//               <div className="flex items-center gap-2">
//                 <span className="inline-flex items-center gap-1 rounded-md bg-indigo-50 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-indigo-700">
//                   <Sparkles className="h-3 w-3" />
//                   Poll Studio
//                 </span>
//                 <span
//                   className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ${
//                     status === "LIVE"
//                       ? "bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-200"
//                       : "bg-amber-50 text-amber-700 ring-1 ring-inset ring-amber-200"
//                   }`}
//                 >
//                   <span
//                     className={`h-1.5 w-1.5 rounded-full ${
//                       status === "LIVE"
//                         ? "animate-pulse bg-emerald-500"
//                         : "bg-amber-500"
//                     }`}
//                   />
//                   {status === "LIVE" ? "Live" : "Paused"}
//                 </span>
//                 {isDirty && (
//                   <span className="hidden text-xs font-medium text-slate-500 sm:inline">
//                     • Unsaved changes
//                   </span>
//                 )}
//               </div>
//               <h1 className="mt-0.5 text-base font-bold tracking-tight text-slate-900 sm:text-lg">
//                 {pollId ? "Edit Poll Configuration" : "Create Interactive Poll"}
//               </h1>
//             </div>
//           </div>

//           <div className="flex items-center gap-2">
//             <button
//               type="button"
//               onClick={handleReset}
//               disabled={!isDirty || saving}
//               className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
//             >
//               <RotateCcw className="h-4 w-4" />
//               <span className="hidden sm:inline">Reset</span>
//             </button>

//             <button
//               type="button"
//               onClick={savePoll}
//               disabled={saving}
//               className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
//             >
//               {saving ? (
//                 <>
//                   <Loader2 className="h-4 w-4 animate-spin" />
//                   Saving...
//                 </>
//               ) : (
//                 <>
//                   <Save className="h-4 w-4" />
//                   {pollId ? "Save Changes" : "Publish & Share"}
//                 </>
//               )}
//             </button>
//           </div>
//         </div>
//       </header>

//       <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
//         {/* Error Alert */}
//         {error && (
//           <div className="mb-5 flex items-start justify-between gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
//             <div className="flex items-start gap-2.5">
//               <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
//               <span>{error}</span>
//             </div>
//             <button
//               type="button"
//               onClick={() => setError("")}
//               className="rounded p-0.5 text-red-500 transition hover:bg-red-100 hover:text-red-700"
//               aria-label="Dismiss error"
//             >
//               <X className="h-4 w-4" />
//             </button>
//           </div>
//         )}

//         <div className="grid items-start gap-6 lg:grid-cols-12">
//           {/* Left Settings Sidebar */}
//           <aside className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm lg:col-span-5">
//             {/* Segmented Tab Navigation */}
//             <nav className="grid grid-cols-3 border-b border-slate-200 bg-slate-50/70 p-1.5">
//               {(
//                 [
//                   { id: "content", label: "Content", icon: Type },
//                   { id: "theme", label: "Theme", icon: Palette },
//                   { id: "brand", label: "Brand & Logo", icon: Upload },
//                 ] as const
//               ).map((tab) => {
//                 const Icon = tab.icon;
//                 const active = activeTab === tab.id;
//                 return (
//                   <button
//                     key={tab.id}
//                     type="button"
//                     onClick={() => setActiveTab(tab.id)}
//                     className={`flex items-center justify-center gap-1.5 rounded-xl px-2 py-2.5 text-xs font-semibold transition sm:text-sm ${
//                       active
//                         ? "bg-white text-slate-900 shadow-sm ring-1 ring-slate-200"
//                         : "text-slate-500 hover:text-slate-800"
//                     }`}
//                   >
//                     <Icon className="h-4 w-4" />
//                     <span className="truncate">{tab.label}</span>
//                   </button>
//                 );
//               })}
//             </nav>

//             <div className="p-5 sm:p-6">
//               {/* CONTENT TAB */}
//               {activeTab === "content" && (
//                 <div className="space-y-6">
//                   {/* Question */}
//                   <div>
//                     <div className="mb-2 flex items-center justify-between">
//                       <label
//                         htmlFor="poll-question"
//                         className="text-sm font-semibold text-slate-900"
//                       >
//                         Poll question
//                       </label>
//                       <span
//                         className={`text-xs font-medium ${
//                           question.length > 260
//                             ? "text-amber-600"
//                             : "text-slate-400"
//                         }`}
//                       >
//                         {question.length}/300
//                       </span>
//                     </div>
//                     <textarea
//                       id="poll-question"
//                       value={question}
//                       onChange={(e) => setQuestion(e.target.value)}
//                       maxLength={300}
//                       rows={3}
//                       placeholder="e.g. Which backend framework do you prefer for production apps?"
//                       className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10"
//                     />
//                     {question.trim().length > 0 && question.trim().length < 5 && (
//                       <p className="mt-1.5 text-xs text-amber-600">
//                         Minimum 5 characters required.
//                       </p>
//                     )}
//                   </div>

//                   {/* Options */}
//                   <div>
//                     <div className="mb-2.5 flex items-center justify-between">
//                       <div>
//                         <span className="text-sm font-semibold text-slate-900">
//                           Answer options
//                         </span>
//                         <p className="text-xs text-slate-500">
//                           Add 2 to 5 unique choices. Use arrows to reorder.
//                         </p>
//                       </div>
//                       <span className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-600">
//                         {options.length}/5
//                       </span>
//                     </div>

//                     <div className="space-y-2.5">
//                       {options.map((option, index) => {
//                         const isDupe = duplicateIndices.has(index);
//                         return (
//                           <div key={index}>
//                             <div className="flex items-center gap-2">
//                               <span className="flex h-9 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-xs font-bold text-slate-600">
//                                 {OPTION_LABELS[index] || index + 1}
//                               </span>
//                               <input
//                                 value={option}
//                                 onChange={(e) =>
//                                   updateOption(index, e.target.value)
//                                 }
//                                 placeholder={`Option ${index + 1}`}
//                                 className={`min-w-0 flex-1 rounded-xl border px-3 py-2 text-sm outline-none transition focus:ring-4 ${
//                                   isDupe
//                                     ? "border-red-300 bg-red-50/40 focus:border-red-500 focus:ring-red-500/10"
//                                     : "border-slate-200 bg-white focus:border-indigo-500 focus:ring-indigo-500/10"
//                                 }`}
//                               />
//                               <div className="flex items-center gap-1">
//                                 <button
//                                   type="button"
//                                   disabled={index === 0}
//                                   onClick={() => moveOption(index, -1)}
//                                   className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 disabled:cursor-not-allowed disabled:opacity-30"
//                                   title="Move up"
//                                   aria-label={`Move option ${index + 1} up`}
//                                 >
//                                   <ArrowUp className="h-3.5 w-3.5" />
//                                 </button>
//                                 <button
//                                   type="button"
//                                   disabled={index === options.length - 1}
//                                   onClick={() => moveOption(index, 1)}
//                                   className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 disabled:cursor-not-allowed disabled:opacity-30"
//                                   title="Move down"
//                                   aria-label={`Move option ${index + 1} down`}
//                                 >
//                                   <ArrowDown className="h-3.5 w-3.5" />
//                                 </button>
//                                 <button
//                                   type="button"
//                                   disabled={options.length <= 2}
//                                   onClick={() => requestRemoveOption(index)}
//                                   className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-30"
//                                   title="Remove option"
//                                   aria-label={`Remove option ${index + 1}`}
//                                 >
//                                   <Trash2 className="h-3.5 w-3.5" />
//                                 </button>
//                               </div>
//                             </div>
//                             {isDupe && (
//                               <p className="mt-1 pl-10 text-xs text-red-600">
//                                 Duplicate option — each choice must be unique.
//                               </p>
//                             )}
//                           </div>
//                         );
//                       })}
//                     </div>

//                     <button
//                       type="button"
//                       disabled={options.length >= 5}
//                       onClick={() => setOptions((old) => [...old, ""])}
//                       className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-xl border border-dashed border-slate-300 bg-slate-50/70 px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:border-indigo-400 hover:bg-indigo-50/40 hover:text-indigo-700 disabled:cursor-not-allowed disabled:opacity-40"
//                     >
//                       <Plus className="h-4 w-4" />
//                       Add option ({options.length}/5)
//                     </button>
//                   </div>

//                   {/* Poll Status Segmented Switch */}
//                   <div>
//                     <span className="mb-2 block text-sm font-semibold text-slate-900">
//                       Voting status
//                     </span>
//                     <div className="grid grid-cols-2 gap-2.5">
//                       <button
//                         type="button"
//                         onClick={() => handleStatusChange("LIVE")}
//                         className={`flex items-center gap-2.5 rounded-xl border p-3 text-left transition ${
//                           status === "LIVE"
//                             ? "border-emerald-300 bg-emerald-50 ring-2 ring-emerald-500/20"
//                             : "border-slate-200 bg-white hover:bg-slate-50"
//                         }`}
//                       >
//                         <span
//                           className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
//                             status === "LIVE"
//                               ? "bg-emerald-600 text-white"
//                               : "bg-slate-100 text-slate-500"
//                           }`}
//                         >
//                           <Radio className="h-4 w-4" />
//                         </span>
//                         <div>
//                           <p className="text-sm font-semibold text-slate-900">
//                             Live
//                           </p>
//                           <p className="text-[11px] text-slate-500">
//                             Accepting votes
//                           </p>
//                         </div>
//                       </button>

//                       <button
//                         type="button"
//                         onClick={() => handleStatusChange("PAUSED")}
//                         className={`flex items-center gap-2.5 rounded-xl border p-3 text-left transition ${
//                           status === "PAUSED"
//                             ? "border-amber-300 bg-amber-50 ring-2 ring-amber-500/20"
//                             : "border-slate-200 bg-white hover:bg-slate-50"
//                         }`}
//                       >
//                         <span
//                           className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
//                             status === "PAUSED"
//                               ? "bg-amber-500 text-white"
//                               : "bg-slate-100 text-slate-500"
//                           }`}
//                         >
//                           <Pause className="h-4 w-4" />
//                         </span>
//                         <div>
//                           <p className="text-sm font-semibold text-slate-900">
//                             Paused
//                           </p>
//                           <p className="text-[11px] text-slate-500">
//                             Voting closed
//                           </p>
//                         </div>
//                       </button>
//                     </div>
//                   </div>
//                 </div>
//               )}

//               {/* THEME TAB */}
//               {activeTab === "theme" && (
//                 <div className="space-y-6">
//                   {/* Presets */}
//                   <div>
//                     <div className="mb-2.5 flex items-center gap-1.5">
//                       <Sparkles className="h-4 w-4 text-indigo-600" />
//                       <span className="text-sm font-semibold text-slate-900">
//                         Quick style presets
//                       </span>
//                     </div>
//                     <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
//                       {THEME_PRESETS.map((preset) => {
//                         const selected =
//                           theme.backgroundColor.toLowerCase() ===
//                             preset.backgroundColor.toLowerCase() &&
//                           theme.buttonColor.toLowerCase() ===
//                             preset.buttonColor.toLowerCase() &&
//                           !theme.backgroundImage;

//                         return (
//                           <button
//                             key={preset.name}
//                             type="button"
//                             onClick={() =>
//                               setTheme((old) => ({
//                                 ...old,
//                                 backgroundColor: preset.backgroundColor,
//                                 buttonColor: preset.buttonColor,
//                                 textColor: preset.textColor,
//                                 backgroundImage: "",
//                               }))
//                             }
//                             className={`flex flex-col items-start rounded-xl border p-2.5 text-left transition ${
//                               selected
//                                 ? "border-indigo-500 bg-indigo-50/40 ring-2 ring-indigo-500/20"
//                                 : "border-slate-200 hover:border-slate-300"
//                             }`}
//                           >
//                             <div className="mb-2 flex w-full items-center justify-between">
//                               <div className="flex -space-x-1.5">
//                                 <span
//                                   className="h-5 w-5 rounded-full border border-white shadow-sm"
//                                   style={{
//                                     backgroundColor: preset.backgroundColor,
//                                   }}
//                                 />
//                                 <span
//                                   className="h-5 w-5 rounded-full border border-white shadow-sm"
//                                   style={{
//                                     backgroundColor: preset.buttonColor,
//                                   }}
//                                 />
//                               </div>
//                               {selected && (
//                                 <Check className="h-3.5 w-3.5 text-indigo-600" />
//                               )}
//                             </div>
//                             <span className="text-xs font-semibold text-slate-800">
//                               {preset.name}
//                             </span>
//                           </button>
//                         );
//                       })}
//                     </div>
//                   </div>

//                   {/* Color Pickers + Hex Inputs */}
//                   <div className="space-y-3">
//                     <span className="block text-sm font-semibold text-slate-900">
//                       Custom colors
//                     </span>

//                     {(
//                       [
//                         {
//                           key: "backgroundColor",
//                           label: "Canvas background",
//                           hint: "Behind the poll card",
//                         },
//                         {
//                           key: "buttonColor",
//                           label: "Primary button",
//                           hint: "Submit CTA accent",
//                         },
//                         {
//                           key: "textColor",
//                           label: "Card text",
//                           hint: "Question & option labels",
//                         },
//                       ] as const
//                     ).map((item) => {
//                       const val = theme[item.key];
//                       const valid = isValidHex(val);
//                       return (
//                         <div
//                           key={item.key}
//                           className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/40 p-3"
//                         >
//                           <div>
//                             <p className="text-sm font-medium text-slate-900">
//                               {item.label}
//                             </p>
//                             <p className="text-[11px] text-slate-500">
//                               {item.hint}
//                             </p>
//                           </div>

//                           <div className="flex items-center gap-2">
//                             <input
//                               type="color"
//                               value={valid ? val : "#0f172a"}
//                               onChange={(e) =>
//                                 setTheme((old) => ({
//                                   ...old,
//                                   [item.key]: e.target.value,
//                                 }))
//                               }
//                               className="h-9 w-9 cursor-pointer rounded-lg border border-slate-200 bg-white p-0.5"
//                             />
//                             <input
//                               type="text"
//                               value={val}
//                               maxLength={7}
//                               onChange={(e) =>
//                                 setTheme((old) => ({
//                                   ...old,
//                                   [item.key]: e.target.value,
//                                 }))
//                               }
//                               className={`w-24 rounded-lg border px-2.5 py-1.5 font-mono text-xs uppercase outline-none ${
//                                 valid
//                                   ? "border-slate-200 bg-white focus:border-indigo-500"
//                                   : "border-red-300 bg-red-50 text-red-700"
//                               }`}
//                             />
//                           </div>
//                         </div>
//                       );
//                     })}

//                     {lowContrastText && (
//                       <div className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-800">
//                         <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
//                         <span>
//                           Light text color white poll card par readable nahi
//                           lagega. Dark tone (jaise <code>#0f172a</code>) choose
//                           kijiye.
//                         </span>
//                       </div>
//                     )}
//                   </div>

//                   {/* Background Image Dropzone */}
//                   <div>
//                     <div className="mb-2 flex items-center justify-between">
//                       <span className="text-sm font-semibold text-slate-900">
//                         Background image
//                       </span>
//                       <span className="text-xs text-slate-400">Max 1 MB</span>
//                     </div>

//                     <input
//                       ref={bgInputRef}
//                       type="file"
//                       accept="image/*"
//                       onChange={(e) => onFileInputChange(e, "backgroundImage")}
//                       className="hidden"
//                     />

//                     {theme.backgroundImage ? (
//                       <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
//                         {/* eslint-disable-next-line @next/next/no-img-element */}
//                         <img
//                           src={theme.backgroundImage}
//                           alt="Background preview"
//                           className="h-32 w-full object-cover"
//                         />
//                         <div className="flex items-center justify-between gap-2 border-t border-slate-100 p-2.5">
//                           <button
//                             type="button"
//                             onClick={() => bgInputRef.current?.click()}
//                             className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-slate-50"
//                           >
//                             <ImagePlus className="h-3.5 w-3.5" />
//                             Replace
//                           </button>
//                           <button
//                             type="button"
//                             onClick={() =>
//                               setTheme((old) => ({
//                                 ...old,
//                                 backgroundImage: "",
//                               }))
//                             }
//                             className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-medium text-red-700 transition hover:bg-red-100"
//                           >
//                             <Trash2 className="h-3.5 w-3.5" />
//                             Remove
//                           </button>
//                         </div>
//                       </div>
//                     ) : (
//                       <div
//                         onClick={() => bgInputRef.current?.click()}
//                         onDragOver={(e) => {
//                           e.preventDefault();
//                           setBgDragActive(true);
//                         }}
//                         onDragLeave={() => setBgDragActive(false)}
//                         onDrop={(e) => onDropImage(e, "backgroundImage")}
//                         className={`flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed px-4 py-6 text-center transition ${
//                           bgDragActive
//                             ? "border-indigo-500 bg-indigo-50"
//                             : "border-slate-200 bg-slate-50/70 hover:border-indigo-400 hover:bg-indigo-50/30"
//                         }`}
//                       >
//                         <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-sm ring-1 ring-slate-200">
//                           <ImagePlus className="h-5 w-5 text-indigo-600" />
//                         </div>
//                         <p className="text-sm font-medium text-slate-800">
//                           Click to upload or drag &amp; drop
//                         </p>
//                         <p className="mt-0.5 text-xs text-slate-500">
//                           PNG, JPG or WebP (optional, under 1 MB)
//                         </p>
//                       </div>
//                     )}
//                   </div>
//                 </div>
//               )}

//               {/* BRAND & LOGO TAB */}
//               {activeTab === "brand" && (
//                 <div className="space-y-6">
//                   <div>
//                     <div className="mb-2 flex items-center justify-between">
//                       <span className="text-sm font-semibold text-slate-900">
//                         Organization / event logo
//                       </span>
//                       <span className="text-xs text-slate-400">Max 1 MB</span>
//                     </div>

//                     <input
//                       ref={logoInputRef}
//                       type="file"
//                       accept="image/*"
//                       onChange={(e) => onFileInputChange(e, "logo")}
//                       className="hidden"
//                     />

//                     {theme.logo ? (
//                       <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/50 p-3">
//                         <div className="flex items-center gap-3">
//                           <div className="flex h-14 w-20 items-center justify-center overflow-hidden rounded-lg border border-slate-200 bg-white p-1.5">
//                             {/* eslint-disable-next-line @next/next/no-img-element */}
//                             <img
//                               src={theme.logo}
//                               alt="Uploaded logo"
//                               className="max-h-full max-w-full object-contain"
//                             />
//                           </div>
//                           <div>
//                             <p className="text-sm font-medium text-slate-900">
//                               Logo active
//                             </p>
//                             <p className="text-xs text-slate-500">
//                               Shown on public voting page
//                             </p>
//                           </div>
//                         </div>

//                         <div className="flex flex-col gap-1.5 sm:flex-row">
//                           <button
//                             type="button"
//                             onClick={() => logoInputRef.current?.click()}
//                             className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
//                           >
//                             Replace
//                           </button>
//                           <button
//                             type="button"
//                             onClick={() =>
//                               setTheme((old) => ({ ...old, logo: "" }))
//                             }
//                             className="rounded-lg border border-red-200 bg-red-50 px-2.5 py-1.5 text-xs font-medium text-red-700 hover:bg-red-100"
//                           >
//                             Remove
//                           </button>
//                         </div>
//                       </div>
//                     ) : (
//                       <div
//                         onClick={() => logoInputRef.current?.click()}
//                         onDragOver={(e) => {
//                           e.preventDefault();
//                           setLogoDragActive(true);
//                         }}
//                         onDragLeave={() => setLogoDragActive(false)}
//                         onDrop={(e) => onDropImage(e, "logo")}
//                         className={`flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed px-4 py-8 text-center transition ${
//                           logoDragActive
//                             ? "border-indigo-500 bg-indigo-50"
//                             : "border-slate-200 bg-slate-50/70 hover:border-indigo-400 hover:bg-indigo-50/30"
//                         }`}
//                       >
//                         <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-sm ring-1 ring-slate-200">
//                           <Upload className="h-5 w-5 text-indigo-600" />
//                         </div>
//                         <p className="text-sm font-medium text-slate-800">
//                           Upload brand logo
//                         </p>
//                         <p className="mt-0.5 text-xs text-slate-500">
//                           Transparent PNG works best (under 1 MB)
//                         </p>
//                       </div>
//                     )}
//                   </div>

//                   {/* Logo Placement */}
//                   <div>
//                     <span className="mb-2.5 block text-sm font-semibold text-slate-900">
//                       Logo placement
//                     </span>
//                     <div className="grid grid-cols-2 gap-3">
//                       {(
//                         [
//                           { id: "top-left", label: "Top Left" },
//                           { id: "top-right", label: "Top Right" },
//                         ] as const
//                       ).map((pos) => {
//                         const active = theme.logoPosition === pos.id;
//                         return (
//                           <button
//                             key={pos.id}
//                             type="button"
//                             onClick={() =>
//                               setTheme((old) => ({
//                                 ...old,
//                                 logoPosition: pos.id,
//                               }))
//                             }
//                             className={`rounded-xl border p-3 text-left transition ${
//                               active
//                                 ? "border-indigo-500 bg-indigo-50/40 ring-2 ring-indigo-500/20"
//                                 : "border-slate-200 bg-white hover:border-slate-300"
//                             }`}
//                           >
//                             <div className="mb-2.5 flex h-12 flex-col justify-between rounded-lg border border-slate-200 bg-slate-50 p-2">
//                               <div
//                                 className={`flex ${
//                                   pos.id === "top-right"
//                                     ? "justify-end"
//                                     : "justify-start"
//                                 }`}
//                               >
//                                 <span
//                                   className={`h-2.5 w-8 rounded-sm ${
//                                     active ? "bg-indigo-600" : "bg-slate-400"
//                                   }`}
//                                 />
//                               </div>
//                               <div className="mx-auto h-3 w-3/4 rounded bg-slate-200" />
//                             </div>
//                             <p className="text-xs font-semibold text-slate-900">
//                               {pos.label}
//                             </p>
//                           </button>
//                         );
//                       })}
//                     </div>
//                   </div>
//                 </div>
//               )}
//             </div>
//           </aside>

//           {/* Right Sticky Live Preview */}
//           <section className="lg:sticky lg:top-20 lg:col-span-7">
//             <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
//               {/* Preview Toolbar */}
//               <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50/80 px-4 py-2.5">
//                 <div className="flex min-w-0 items-center gap-2">
//                   <div className="hidden items-center gap-1.5 sm:flex">
//                     <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
//                     <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
//                     <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
//                   </div>
//                   <div className="flex min-w-0 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs text-slate-500">
//                     <Link2 className="h-3.5 w-3.5 shrink-0 text-slate-400" />
//                     <span className="truncate font-mono">
//                       /poll/{pollId || "your-poll-link"}
//                     </span>
//                   </div>
//                 </div>

//                 <div className="flex items-center gap-2">
//                   <span className="hidden rounded-full bg-indigo-50 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-700 md:inline">
//                     Interactive Preview
//                   </span>
//                   <div className="flex items-center rounded-lg border border-slate-200 bg-white p-0.5">
//                     <button
//                       type="button"
//                       onClick={() => setPreviewDevice("desktop")}
//                       className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium transition ${
//                         previewDevice === "desktop"
//                           ? "bg-slate-900 text-white"
//                           : "text-slate-600 hover:bg-slate-100"
//                       }`}
//                       title="Desktop preview"
//                     >
//                       <Monitor className="h-3.5 w-3.5" />
//                       <span className="hidden sm:inline">Desktop</span>
//                     </button>
//                     <button
//                       type="button"
//                       onClick={() => setPreviewDevice("mobile")}
//                       className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium transition ${
//                         previewDevice === "mobile"
//                           ? "bg-slate-900 text-white"
//                           : "text-slate-600 hover:bg-slate-100"
//                       }`}
//                       title="Mobile preview"
//                     >
//                       <Smartphone className="h-3.5 w-3.5" />
//                       <span className="hidden sm:inline">Mobile</span>
//                     </button>
//                   </div>
//                 </div>
//               </div>

//               {/* Preview Stage */}
//               <div className="flex justify-center bg-slate-100/80 p-4 sm:p-6">
//                 <div
//                   className={`relative min-h-[460px] w-full overflow-hidden rounded-2xl border border-slate-200/80 bg-cover bg-center p-5 shadow-inner transition-all duration-200 sm:p-8 ${
//                     previewDevice === "mobile" ? "max-w-[360px]" : "max-w-full"
//                   }`}
//                   style={{
//                     backgroundColor: isValidHex(theme.backgroundColor)
//                       ? theme.backgroundColor
//                       : defaultTheme.backgroundColor,
//                     backgroundImage: theme.backgroundImage
//                       ? `url("${theme.backgroundImage}")`
//                       : undefined,
//                     color: isValidHex(theme.textColor)
//                       ? theme.textColor
//                       : defaultTheme.textColor,
//                   }}
//                 >
//                   {/* Top Bar: Logo + Live Badge */}
//                   <div
//                     className={`mb-7 flex min-h-12 items-center ${
//                       theme.logoPosition === "top-right"
//                         ? "flex-row-reverse justify-between"
//                         : "justify-between"
//                     }`}
//                   >
//                     {theme.logo ? (
//                       /* eslint-disable-next-line @next/next/no-img-element */
//                       <img
//                         src={theme.logo}
//                         alt="Poll logo preview"
//                         className="h-11 max-w-36 rounded-md bg-white/80 object-contain px-2 py-1 shadow-sm backdrop-blur-sm"
//                       />
//                     ) : (
//                       <div className="rounded-full bg-white/75 px-3 py-1 text-[11px] font-semibold text-slate-600 shadow-sm backdrop-blur-sm">
//                         Logo ({theme.logoPosition})
//                       </div>
//                     )}

//                     <span
//                       className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold shadow-sm backdrop-blur-sm ${
//                         status === "LIVE"
//                           ? "bg-emerald-500/95 text-white"
//                           : "bg-amber-500/95 text-white"
//                       }`}
//                     >
//                       <span
//                         className={`h-1.5 w-1.5 rounded-full bg-white ${
//                           status === "LIVE" ? "animate-pulse" : ""
//                         }`}
//                       />
//                       {status === "LIVE" ? "Live Poll" : "Paused"}
//                     </span>
//                   </div>

//                   {/* Simulated Participant Card */}
//                   <div className="mx-auto max-w-md rounded-2xl border border-white/60 bg-white/95 p-6 shadow-xl backdrop-blur-md">
//                     <h2 className="mb-5 text-lg font-bold leading-snug sm:text-xl">
//                       {question.trim() ||
//                         "Your poll question will appear here in real time"}
//                     </h2>

//                     <div className="space-y-2.5">
//                       {options.map((option, index) => {
//                         const selected = previewChoice === index;
//                         return (
//                           <button
//                             key={index}
//                             type="button"
//                             onClick={() => setPreviewChoice(index)}
//                             className={`flex w-full items-center gap-3 rounded-xl border px-3.5 py-3 text-left text-sm font-medium transition ${
//                               selected
//                                 ? "border-slate-900/20 bg-slate-50 shadow-sm"
//                                 : "border-slate-200 bg-white hover:bg-slate-50"
//                             }`}
//                           >
//                             <span
//                               className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition"
//                               style={{
//                                 borderColor: selected
//                                   ? isValidHex(theme.buttonColor)
//                                     ? theme.buttonColor
//                                     : defaultTheme.buttonColor
//                                   : "#cbd5e1",
//                               }}
//                             >
//                               {selected && (
//                                 <span
//                                   className="h-2.5 w-2.5 rounded-full"
//                                   style={{
//                                     backgroundColor: isValidHex(theme.buttonColor)
//                                       ? theme.buttonColor
//                                       : defaultTheme.buttonColor,
//                                   }}
//                                 />
//                               )}
//                             </span>
//                             <span className="truncate">
//                               {option.trim() || `Option ${index + 1}`}
//                             </span>
//                           </button>
//                         );
//                       })}
//                     </div>

//                     <div className="mt-4">
//                       <div className="mb-1.5 text-[11px] font-medium opacity-70">
//                         Your name (optional)
//                       </div>
//                       <div className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-400">
//                         e.g. Anjali Sharma
//                       </div>
//                     </div>

//                     <button
//                       type="button"
//                       disabled={status === "PAUSED"}
//                       style={{
//                         backgroundColor: isValidHex(theme.buttonColor)
//                           ? theme.buttonColor
//                           : defaultTheme.buttonColor,
//                       }}
//                       className="mt-5 w-full rounded-xl px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-50"
//                     >
//                       {status === "PAUSED"
//                         ? "Voting is currently paused"
//                         : "Submit Vote"}
//                     </button>

//                     <p className="mt-3 text-center text-[11px] text-slate-400">
//                       Click options above to test selection state • Live preview
//                     </p>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </section>
//         </div>
//       </main>

//       {/* Confirmation Modal */}
//       {confirmDialog && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-xs">
//           <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl">
//             <div className="flex items-start gap-3">
//               <div
//                 className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
//                   confirmDialog.danger
//                     ? "bg-red-100 text-red-600"
//                     : "bg-amber-100 text-amber-600"
//                 }`}
//               >
//                 <ShieldAlert className="h-5 w-5" />
//               </div>
//               <div>
//                 <h3 className="text-base font-bold text-slate-900">
//                   {confirmDialog.title}
//                 </h3>
//                 <p className="mt-1 text-sm text-slate-600">
//                   {confirmDialog.description}
//                 </p>
//               </div>
//             </div>

//             <div className="mt-6 flex items-center justify-end gap-2.5">
//               <button
//                 type="button"
//                 onClick={() => setConfirmDialog(null)}
//                 className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
//               >
//                 Cancel
//               </button>
//               <button
//                 type="button"
//                 onClick={confirmDialog.onConfirm}
//                 className={`rounded-lg px-4 py-2 text-sm font-semibold text-white transition ${
//                   confirmDialog.danger
//                     ? "bg-red-600 hover:bg-red-700"
//                     : "bg-amber-600 hover:bg-amber-700"
//                 }`}
//               >
//                 {confirmDialog.confirmLabel}
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Post-Save Share & Publish Modal */}
//       {savedPollId && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm">
//           <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl">
//             <div className="flex items-start justify-between gap-3">
//               <div className="flex items-center gap-3">
//                 <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600">
//                   <CheckCircle2 className="h-6 w-6" />
//                 </div>
//                 <div>
//                   <h3 className="text-lg font-bold text-slate-900">
//                     {pollId ? "Poll updated!" : "Poll published & ready!"}
//                   </h3>
//                   <p className="text-xs text-slate-500">
//                     Share this link with participants to collect responses.
//                   </p>
//                 </div>
//               </div>
//               <button
//                 type="button"
//                 onClick={() => setSavedPollId(null)}
//                 className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
//                 aria-label="Close modal"
//               >
//                 <X className="h-5 w-5" />
//               </button>
//             </div>

//             {/* Share URL Copy Bar */}
//             <div className="mt-5">
//               <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-slate-500">
//                 <Share2 className="h-3.5 w-3.5" />
//                 Shareable voting link
//               </label>
//               <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 p-1.5">
//                 <input
//                   readOnly
//                   value={shareUrl}
//                   onFocus={(e) => e.currentTarget.select()}
//                   className="min-w-0 flex-1 bg-transparent px-2.5 font-mono text-xs text-slate-800 outline-none"
//                 />
//                 <button
//                   type="button"
//                   onClick={copyShareLink}
//                   className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold text-white transition ${
//                     copiedLink
//                       ? "bg-emerald-600"
//                       : "bg-slate-900 hover:bg-slate-800"
//                   }`}
//                 >
//                   {copiedLink ? (
//                     <>
//                       <Check className="h-3.5 w-3.5" />
//                       Copied!
//                     </>
//                   ) : (
//                     <>
//                       <Copy className="h-3.5 w-3.5" />
//                       Copy Link
//                     </>
//                   )}
//                 </button>
//               </div>
//             </div>

//             {/* Quick Social Share Links */}
//             <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
//               <a
//                 href={`https://wa.me/?text=${encodedText}%20${encodedUrl}`}
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="flex items-center justify-center rounded-lg border border-slate-200 py-2 text-xs font-semibold text-slate-700 transition hover:bg-emerald-50 hover:text-emerald-700"
//               >
//                 WhatsApp
//               </a>
//               <a
//                 href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="flex items-center justify-center rounded-lg border border-slate-200 py-2 text-xs font-semibold text-slate-700 transition hover:bg-sky-50 hover:text-sky-700"
//               >
//                 LinkedIn
//               </a>
//               <a
//                 href={`https://twitter.com/intent/tweet?text=${encodedText}&url=${encodedUrl}`}
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="flex items-center justify-center rounded-lg border border-slate-200 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-100"
//               >
//                 X / Twitter
//               </a>
//               <a
//                 href={`mailto:?subject=${encodedText}&body=Participate%20here:%20${encodedUrl}`}
//                 className="flex items-center justify-center gap-1 rounded-lg border border-slate-200 py-2 text-xs font-semibold text-slate-700 transition hover:bg-indigo-50 hover:text-indigo-700"
//               >
//                 <Mail className="h-3.5 w-3.5" />
//                 Email
//               </a>
//             </div>

//             {/* Primary Next Actions */}
//             <div className="mt-6 grid gap-2 sm:grid-cols-3">
//               <Link
//                 href={`/poll/${savedPollId}`}
//                 className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-indigo-600 px-3 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
//               >
//                 <ExternalLink className="h-4 w-4" />
//                 Open Poll
//               </Link>
//               <Link
//                 href={`/analytics/${savedPollId}`}
//                 className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 px-3 py-2.5 text-sm font-semibold text-slate-800 transition hover:bg-slate-50"
//               >
//                 <BarChart3 className="h-4 w-4" />
//                 Analytics
//               </Link>
//               <Link
//                 href="/"
//                 className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 px-3 py-2.5 text-sm font-semibold text-slate-800 transition hover:bg-slate-50"
//               >
//                 <LayoutDashboard className="h-4 w-4" />
//                 Dashboard
//               </Link>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Subtle Toast Notification */}
//       {toast && (
//         <div className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white shadow-lg">
//           <Check className="h-4 w-4 text-emerald-400" />
//           {toast}
//         </div>
//       )}
//     </div>
//   );
// }


"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  ChartColumn,
  Check,
  CircleAlert,
  CircleCheck,
  Copy,
  ExternalLink,
  ImagePlus,
  LayoutDashboard,
  Link2,
  LoaderCircle,
  Monitor,
  Palette,
  Pause,
  Plus,
  Radio,
  RotateCcw,
  Save,
  ShieldAlert,
  Smartphone,
  Trash2,
  Type,
  Upload,
  X,
} from "lucide-react";

type Theme = {
  backgroundColor: string;
  buttonColor: string;
  textColor: string;
  backgroundImage: string;
  logo: string;
  logoPosition: "top-left" | "top-right";
};

type PollSnapshot = {
  question: string;
  options: string[];
  status: "LIVE" | "PAUSED";
  theme: Theme;
};

type EditorTab = "content" | "theme" | "brand";

type ConfirmDialogState = {
  title: string;
  description: string;
  confirmLabel: string;
  danger?: boolean;
  onConfirm: () => void;
} | null;

const ALLOWED_IMAGE_TYPES = [
  "image/png",
  "image/jpeg",
  "image/webp",
  "image/gif",
];
const MAX_IMAGE_BYTES = 1024 * 1024;
const OPTION_LABELS = ["A", "B", "C", "D", "E"];

const defaultTheme: Theme = {
  backgroundColor: "#f1f5f9",
  buttonColor: "#2563eb",
  textColor: "#0f172a",
  backgroundImage: "",
  logo: "",
  logoPosition: "top-left",
};

const initialCreateSnapshot: PollSnapshot = {
  question: "",
  options: ["Yes", "No"],
  status: "LIVE",
  theme: defaultTheme,
};

function isValidHex(hex: string): boolean {
  return /^#[0-9a-fA-F]{6}$/.test(hex.trim());
}

function getHexBrightness(hex: string): number | null {
  const clean = hex.trim().replace("#", "");
  if (!/^[0-9a-fA-F]{6}$/.test(clean)) return null;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return (r * 299 + g * 587 + b * 114) / 1000;
}

function getContrastTextColor(hex: string): string {
  const brightness = getHexBrightness(hex);
  return brightness !== null && brightness > 165 ? "#0f172a" : "#ffffff";
}

export default function PollEditor({ pollId }: { pollId?: string }) {
  const router = useRouter();
  const bgInputRef = useRef<HTMLInputElement>(null);
  const logoInputRef = useRef<HTMLInputElement>(null);

  const [activeTab, setActiveTab] = useState<EditorTab>("content");
  const [previewDevice, setPreviewDevice] = useState<"desktop" | "mobile">(
    "desktop"
  );
  const [previewChoice, setPreviewChoice] = useState<number>(0);

  const [question, setQuestion] = useState(initialCreateSnapshot.question);
  const [options, setOptions] = useState<string[]>(
    initialCreateSnapshot.options
  );
  const [status, setStatus] = useState<"LIVE" | "PAUSED">(
    initialCreateSnapshot.status
  );
  const [theme, setTheme] = useState<Theme>(initialCreateSnapshot.theme);
  const [savedSnapshot, setSavedSnapshot] = useState<string>(
    JSON.stringify(initialCreateSnapshot)
  );
  const [baseline, setBaseline] = useState<PollSnapshot>(initialCreateSnapshot);

  const [bgDragActive, setBgDragActive] = useState(false);
  const [logoDragActive, setLogoDragActive] = useState(false);

  const [loading, setLoading] = useState(Boolean(pollId));
  const [loadError, setLoadError] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [toast, setToast] = useState("");

  const [confirmDialog, setConfirmDialog] = useState<ConfirmDialogState>(null);
  const [savedPollId, setSavedPollId] = useState<string | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);
  const [origin, setOrigin] = useState("");

  useEffect(() => {
    setOrigin(window.location.origin);
  }, []);

  useEffect(() => {
    if (!pollId) {
      setLoading(false);
      return;
    }

    let cancelled = false;

    async function loadPoll() {
      setLoading(true);
      setLoadError("");
      try {
        const response = await fetch(`/api/polls/${pollId}`, {
          cache: "no-store",
        });
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || "Poll not found");
        }

        if (cancelled) return;

        const loaded: PollSnapshot = {
          question: typeof data.question === "string" ? data.question : "",
          options:
            Array.isArray(data.options) && data.options.length >= 2
              ? data.options
              : ["Yes", "No"],
          status: data.status === "PAUSED" ? "PAUSED" : "LIVE",
          theme: { ...defaultTheme, ...(data.theme || {}) },
        };

        setQuestion(loaded.question);
        setOptions(loaded.options);
        setStatus(loaded.status);
        setTheme(loaded.theme);
        setBaseline(loaded);
        setSavedSnapshot(JSON.stringify(loaded));
      } catch (err) {
        if (!cancelled) {
          setLoadError(
            err instanceof Error ? err.message : "Could not load poll"
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadPoll();

    return () => {
      cancelled = true;
    };
  }, [pollId]);

  const currentSnapshot = useMemo(
    () => JSON.stringify({ question, options, status, theme }),
    [question, options, status, theme]
  );
  const isDirty = currentSnapshot !== savedSnapshot;

  useEffect(() => {
    if (!isDirty) return;
    const handler = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = "";
    };
    window.addEventListener("beforeunload", handler);
    return () => window.removeEventListener("beforeunload", handler);
  }, [isDirty]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (confirmDialog) {
        setConfirmDialog(null);
      } else if (savedPollId) {
        if (!pollId) {
          router.push(`/edit/${savedPollId}`);
        } else {
          setSavedPollId(null);
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [confirmDialog, savedPollId, pollId, router]);

  const duplicateIndices = useMemo(() => {
    const counts = new Map<string, number>();
    options.forEach((opt) => {
      const key = opt.trim().toLowerCase();
      if (key) counts.set(key, (counts.get(key) || 0) + 1);
    });
    const dupes = new Set<number>();
    options.forEach((opt, i) => {
      const key = opt.trim().toLowerCase();
      if (key && (counts.get(key) || 0) > 1) dupes.add(i);
    });
    return dupes;
  }, [options]);

  const validBgColor = isValidHex(theme.backgroundColor)
    ? theme.backgroundColor
    : defaultTheme.backgroundColor;
  const validButtonColor = isValidHex(theme.buttonColor)
    ? theme.buttonColor
    : defaultTheme.buttonColor;
  const validTextColor = isValidHex(theme.textColor)
    ? theme.textColor
    : defaultTheme.textColor;

  const textBrightness = getHexBrightness(validTextColor);
  const lowContrastText = textBrightness !== null && textBrightness > 180;
  const buttonLabelColor = getContrastTextColor(validButtonColor);

  const shareUrl = savedPollId ? `${origin}/poll/${savedPollId}` : "";

  function showToast(message: string) {
    setToast(message);
    window.setTimeout(() => {
      setToast((curr) => (curr === message ? "" : curr));
    }, 2800);
  }

  function updateOption(index: number, value: string) {
    setOptions((old) =>
      old.map((option, i) => (i === index ? value : option))
    );
  }

  function moveOption(index: number, direction: -1 | 1) {
    const target = index + direction;
    if (target < 0 || target >= options.length) return;
    setOptions((old) => {
      const next = [...old];
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });
    if (previewChoice === index) setPreviewChoice(target);
    else if (previewChoice === target) setPreviewChoice(index);
  }

  function requestRemoveOption(index: number) {
    if (options.length <= 2) return;
    const text = options[index].trim();
    const doRemove = () => {
      setOptions((old) => old.filter((_, i) => i !== index));
      setPreviewChoice(0);
      setConfirmDialog(null);
    };

    if (text.length > 0) {
      setConfirmDialog({
        title: "Remove this option?",
        description: `Option "${text}" will be removed from this poll setup.`,
        confirmLabel: "Remove option",
        danger: true,
        onConfirm: doRemove,
      });
    } else {
      doRemove();
    }
  }

  function handleStatusChange(nextStatus: "LIVE" | "PAUSED") {
    if (nextStatus === status) return;
    if (pollId && status === "LIVE" && nextStatus === "PAUSED") {
      setConfirmDialog({
        title: "Pause this live poll?",
        description:
          "Participants will not be able to submit new votes until you switch it back to Live and save.",
        confirmLabel: "Switch to Paused",
        onConfirm: () => {
          setStatus("PAUSED");
          setConfirmDialog(null);
        },
      });
      return;
    }
    setStatus(nextStatus);
  }

  function handleBack() {
    if (!isDirty) {
      router.push("/");
      return;
    }
    setConfirmDialog({
      title: "Discard unsaved changes?",
      description:
        "You have edits that have not been saved yet. Leaving now will lose those changes.",
      confirmLabel: "Discard & leave",
      danger: true,
      onConfirm: () => {
        setConfirmDialog(null);
        router.push("/");
      },
    });
  }

  function handleReset() {
    if (!isDirty) return;
    setConfirmDialog({
      title: pollId ? "Revert to last saved setup?" : "Reset poll setup?",
      description: pollId
        ? "All unsaved edits will be reverted to the saved database configuration."
        : "Your question, options, and styling changes will reset to defaults.",
      confirmLabel: "Reset",
      danger: true,
      onConfirm: () => {
        setQuestion(baseline.question);
        setOptions(baseline.options);
        setStatus(baseline.status);
        setTheme(baseline.theme);
        setError("");
        setConfirmDialog(null);
        showToast("Changes reset");
      },
    });
  }

  function closeSavedModal() {
    if (savedPollId && !pollId) {
      router.push(`/edit/${savedPollId}`);
      return;
    }
    setSavedPollId(null);
  }

  function processImageFile(file: File, field: "logo" | "backgroundImage") {
    if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
      setError("Please select a PNG, JPG, WebP, or GIF image.");
      return;
    }

    if (file.size > MAX_IMAGE_BYTES) {
      setError("Image size must be under 1 MB.");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setTheme((old) => ({
        ...old,
        [field]: String(reader.result),
      }));
      setError("");
      showToast(field === "logo" ? "Logo updated" : "Background updated");
    };
    reader.readAsDataURL(file);
  }

  function onFileInputChange(
    event: React.ChangeEvent<HTMLInputElement>,
    field: "logo" | "backgroundImage"
  ) {
    const file = event.target.files?.[0];
    if (file) processImageFile(file, field);
    event.target.value = "";
  }

  function onDropImage(
    event: React.DragEvent<HTMLDivElement>,
    field: "logo" | "backgroundImage"
  ) {
    event.preventDefault();
    if (field === "logo") setLogoDragActive(false);
    else setBgDragActive(false);

    const file = event.dataTransfer.files?.[0];
    if (file) processImageFile(file, field);
  }

  async function copyShareLink() {
    if (!savedPollId) return;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      showToast("Shareable link copied");
      window.setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      setError("Could not copy automatically. Please copy the link manually.");
    }
  }

  async function savePoll() {
    setError("");

    const trimmedQuestion = question.trim();
    if (trimmedQuestion.length < 5) {
      setActiveTab("content");
      setError("Poll question must contain at least 5 characters.");
      return;
    }

    const cleanOptions = options.map((o) => o.trim());
    if (
      cleanOptions.length < 2 ||
      cleanOptions.length > 5 ||
      cleanOptions.some((o) => !o)
    ) {
      setActiveTab("content");
      setError("Add between 2 and 5 non-empty answer options.");
      return;
    }

    if (
      new Set(cleanOptions.map((o) => o.toLowerCase())).size !==
      cleanOptions.length
    ) {
      setActiveTab("content");
      setError("Each answer option must be unique.");
      return;
    }

    if (
      !isValidHex(theme.backgroundColor) ||
      !isValidHex(theme.buttonColor) ||
      !isValidHex(theme.textColor)
    ) {
      setActiveTab("theme");
      setError("Please enter valid 6-digit hex color codes (e.g. #2563eb).");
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
            question: trimmedQuestion,
            options: cleanOptions,
            status,
            theme,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Could not save poll.");
      }

      const nextBaseline: PollSnapshot = {
        question: trimmedQuestion,
        options: cleanOptions,
        status,
        theme,
      };
      setBaseline(nextBaseline);
      setSavedSnapshot(JSON.stringify(nextBaseline));

      const resultingId: string | undefined = data?.id ?? pollId;
      router.refresh();

      if (resultingId) {
        setSavedPollId(resultingId);
      } else {
        router.push("/");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50">
        <div className="border-b border-slate-200 bg-white px-4 py-4 sm:px-6">
          <div className="mx-auto flex max-w-7xl items-center justify-between">
            <div className="h-9 w-56 animate-pulse rounded-lg bg-slate-200" />
            <div className="h-9 w-32 animate-pulse rounded-lg bg-slate-200" />
          </div>
        </div>
        <div className="mx-auto grid max-w-7xl gap-6 px-4 py-6 sm:px-6 lg:grid-cols-12">
          <div className="h-[520px] animate-pulse rounded-2xl border border-slate-200 bg-white lg:col-span-5" />
          <div className="h-[520px] animate-pulse rounded-2xl border border-slate-200 bg-white lg:col-span-7" />
        </div>
      </div>
    );
  }

  if (loadError) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-50 p-5">
        <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-600">
            <CircleAlert className="h-6 w-6" />
          </div>
          <h1 className="text-xl font-bold text-slate-900">
            Poll could not be loaded
          </h1>
          <p className="mt-2 text-sm text-slate-600">{loadError}</p>
          <Link
            href="/"
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Dashboard
          </Link>
        </div>
      </main>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Sticky Studio Header */}
      <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleBack}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
              aria-label="Back to dashboard"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>

            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Live Poll Studio
                </span>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                    status === "LIVE"
                      ? "bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-200"
                      : "bg-amber-50 text-amber-700 ring-1 ring-inset ring-amber-200"
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      status === "LIVE"
                        ? "animate-pulse bg-emerald-500"
                        : "bg-amber-500"
                    }`}
                  />
                  {status === "LIVE" ? "Live" : "Paused"}
                </span>
                {isDirty && (
                  <span className="text-xs font-medium text-amber-700">
                    • Unsaved changes
                  </span>
                )}
              </div>
              <h1 className="mt-0.5 text-base font-bold tracking-tight text-slate-900 sm:text-lg">
                {pollId ? "Edit Poll Setup" : "Create New Poll"}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleReset}
              disabled={!isDirty || saving}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <RotateCcw className="h-4 w-4" />
              <span className="hidden sm:inline">Reset</span>
            </button>

            <button
              type="button"
              onClick={savePoll}
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {saving ? (
                <>
                  <LoaderCircle className="h-4 w-4 animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Save className="h-4 w-4" />
                  {pollId ? "Save Changes" : "Save Poll"}
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
        {error && (
          <div className="mb-5 flex items-start justify-between gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
            <div className="flex items-start gap-2.5">
              <CircleAlert className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
              <span>{error}</span>
            </div>
            <button
              type="button"
              onClick={() => setError("")}
              className="rounded p-0.5 text-red-500 transition hover:bg-red-100 hover:text-red-700"
              aria-label="Dismiss error"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        )}

        <div className="grid items-start gap-6 lg:grid-cols-12">
          {/* Left Settings Sidebar */}
          <aside className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm lg:col-span-5">
            <nav className="grid grid-cols-3 border-b border-slate-200 bg-slate-50/70 p-1.5">
              {(
                [
                  { id: "content", label: "Content", icon: Type },
                  { id: "theme", label: "Colors & BG", icon: Palette },
                  { id: "brand", label: "Logo", icon: Upload },
                ] as const
              ).map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center justify-center gap-1.5 rounded-xl px-2 py-2.5 text-xs font-semibold transition sm:text-sm ${
                      active
                        ? "bg-white text-slate-900 shadow-sm ring-1 ring-slate-200"
                        : "text-slate-500 hover:text-slate-800"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span className="truncate">{tab.label}</span>
                  </button>
                );
              })}
            </nav>

            <div className="p-5 sm:p-6">
              {/* CONTENT TAB */}
              {activeTab === "content" && (
                <div className="space-y-6">
                  <div>
                    <div className="mb-2 flex items-center justify-between">
                      <label
                        htmlFor="poll-question"
                        className="text-sm font-semibold text-slate-900"
                      >
                        Poll question
                      </label>
                      <span
                        className={`text-xs font-medium ${
                          question.length > 260
                            ? "text-amber-600"
                            : "text-slate-400"
                        }`}
                      >
                        {question.length}/300
                      </span>
                    </div>
                    <textarea
                      id="poll-question"
                      value={question}
                      onChange={(e) => setQuestion(e.target.value)}
                      maxLength={300}
                      rows={3}
                      placeholder="Enter your poll question..."
                      className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                    />
                    {question.trim().length > 0 &&
                      question.trim().length < 5 && (
                        <p className="mt-1.5 text-xs text-amber-600">
                          Minimum 5 characters required.
                        </p>
                      )}
                  </div>

                  <div>
                    <div className="mb-2.5 flex items-center justify-between">
                      <div>
                        <span className="text-sm font-semibold text-slate-900">
                          Answer options
                        </span>
                        <p className="text-xs text-slate-500">
                          Add, remove, or edit 2 to 5 unique options.
                        </p>
                      </div>
                      <span className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-600">
                        {options.length}/5
                      </span>
                    </div>

                    <div className="space-y-2.5">
                      {options.map((option, index) => {
                        const isDupe = duplicateIndices.has(index);
                        return (
                          <div key={index}>
                            <div className="flex items-center gap-2">
                              <span className="flex h-9 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-xs font-bold text-slate-600">
                                {OPTION_LABELS[index] || index + 1}
                              </span>
                              <input
                                value={option}
                                maxLength={100}
                                onChange={(e) =>
                                  updateOption(index, e.target.value)
                                }
                                placeholder={`Option ${index + 1}`}
                                className={`min-w-0 flex-1 rounded-xl border px-3 py-2 text-sm outline-none transition focus:ring-4 ${
                                  isDupe
                                    ? "border-red-300 bg-red-50/40 focus:border-red-500 focus:ring-red-500/10"
                                    : "border-slate-200 bg-white focus:border-blue-500 focus:ring-blue-500/10"
                                }`}
                              />
                              <div className="flex items-center gap-1">
                                <button
                                  type="button"
                                  disabled={index === 0}
                                  onClick={() => moveOption(index, -1)}
                                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 disabled:cursor-not-allowed disabled:opacity-30"
                                  title="Move up"
                                  aria-label={`Move option ${index + 1} up`}
                                >
                                  <ArrowUp className="h-3.5 w-3.5" />
                                </button>
                                <button
                                  type="button"
                                  disabled={index === options.length - 1}
                                  onClick={() => moveOption(index, 1)}
                                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 disabled:cursor-not-allowed disabled:opacity-30"
                                  title="Move down"
                                  aria-label={`Move option ${index + 1} down`}
                                >
                                  <ArrowDown className="h-3.5 w-3.5" />
                                </button>
                                <button
                                  type="button"
                                  disabled={options.length <= 2}
                                  onClick={() => requestRemoveOption(index)}
                                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-30"
                                  title="Remove option"
                                  aria-label={`Remove option ${index + 1}`}
                                >
                                  <Trash2 className="h-3.5 w-3.5" />
                                </button>
                              </div>
                            </div>
                            {isDupe && (
                              <p className="mt-1 pl-10 text-xs text-red-600">
                                Duplicate option — each choice must be unique.
                              </p>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    <button
                      type="button"
                      disabled={options.length >= 5}
                      onClick={() => setOptions((old) => [...old, ""])}
                      className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-xl border border-dashed border-slate-300 bg-slate-50/70 px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:border-blue-400 hover:bg-blue-50/40 hover:text-blue-700 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <Plus className="h-4 w-4" />
                      Add option ({options.length}/5)
                    </button>
                  </div>

                  <div>
                    <span className="mb-2 block text-sm font-semibold text-slate-900">
                      Poll status
                    </span>
                    <div className="grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => handleStatusChange("LIVE")}
                        className={`flex items-center gap-2.5 rounded-xl border p-3 text-left transition ${
                          status === "LIVE"
                            ? "border-emerald-300 bg-emerald-50 ring-2 ring-emerald-500/20"
                            : "border-slate-200 bg-white hover:bg-slate-50"
                        }`}
                      >
                        <span
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                            status === "LIVE"
                              ? "bg-emerald-600 text-white"
                              : "bg-slate-100 text-slate-500"
                          }`}
                        >
                          <Radio className="h-4 w-4" />
                        </span>
                        <div>
                          <p className="text-sm font-semibold text-slate-900">
                            Live
                          </p>
                          <p className="text-[11px] text-slate-500">
                            Accepting votes
                          </p>
                        </div>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleStatusChange("PAUSED")}
                        className={`flex items-center gap-2.5 rounded-xl border p-3 text-left transition ${
                          status === "PAUSED"
                            ? "border-amber-300 bg-amber-50 ring-2 ring-amber-500/20"
                            : "border-slate-200 bg-white hover:bg-slate-50"
                        }`}
                      >
                        <span
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                            status === "PAUSED"
                              ? "bg-amber-500 text-white"
                              : "bg-slate-100 text-slate-500"
                          }`}
                        >
                          <Pause className="h-4 w-4" />
                        </span>
                        <div>
                          <p className="text-sm font-semibold text-slate-900">
                            Paused
                          </p>
                          <p className="text-[11px] text-slate-500">
                            Voting closed
                          </p>
                        </div>
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* THEME TAB */}
              {activeTab === "theme" && (
                <div className="space-y-6">
                  <div className="space-y-3">
                    <span className="block text-sm font-semibold text-slate-900">
                      Colors
                    </span>

                    {(
                      [
                        {
                          key: "backgroundColor",
                          label: "Background color",
                          hint: "Canvas behind the voting card",
                        },
                        {
                          key: "buttonColor",
                          label: "Button color",
                          hint: "Submit button & selected accent",
                        },
                        {
                          key: "textColor",
                          label: "Text color",
                          hint: "Question & option text inside card",
                        },
                      ] as const
                    ).map((item) => {
                      const val = theme[item.key];
                      const valid = isValidHex(val);
                      return (
                        <div
                          key={item.key}
                          className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/40 p-3"
                        >
                          <div>
                            <p className="text-sm font-medium text-slate-900">
                              {item.label}
                            </p>
                            <p className="text-[11px] text-slate-500">
                              {item.hint}
                            </p>
                          </div>

                          <div className="flex items-center gap-2">
                            <input
                              type="color"
                              value={valid ? val : "#0f172a"}
                              onChange={(e) =>
                                setTheme((old) => ({
                                  ...old,
                                  [item.key]: e.target.value,
                                }))
                              }
                              className="h-9 w-9 cursor-pointer rounded-lg border border-slate-200 bg-white p-0.5"
                              aria-label={`${item.label} picker`}
                            />
                            <input
                              type="text"
                              value={val}
                              maxLength={7}
                              onChange={(e) =>
                                setTheme((old) => ({
                                  ...old,
                                  [item.key]: e.target.value,
                                }))
                              }
                              className={`w-24 rounded-lg border px-2.5 py-1.5 font-mono text-xs uppercase outline-none ${
                                valid
                                  ? "border-slate-200 bg-white focus:border-blue-500"
                                  : "border-red-300 bg-red-50 text-red-700"
                              }`}
                              aria-label={`${item.label} hex code`}
                            />
                          </div>
                        </div>
                      );
                    })}

                    {lowContrastText && (
                      <div className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-800">
                        <CircleAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                        <span>
                          Light text colors have low contrast on the white poll
                          card. Consider a darker shade such as{" "}
                          <code className="font-mono font-semibold">
                            #0f172a
                          </code>
                          .
                        </span>
                      </div>
                    )}
                  </div>

                  <div>
                    <div className="mb-2 flex items-center justify-between">
                      <span className="text-sm font-semibold text-slate-900">
                        Background image (optional)
                      </span>
                      <span className="text-xs text-slate-400">Max 1 MB</span>
                    </div>

                    <input
                      ref={bgInputRef}
                      type="file"
                      accept="image/png,image/jpeg,image/webp,image/gif"
                      onChange={(e) => onFileInputChange(e, "backgroundImage")}
                      className="hidden"
                    />

                    {theme.backgroundImage ? (
                      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={theme.backgroundImage}
                          alt="Background preview"
                          className="h-32 w-full object-cover"
                        />
                        <div className="flex items-center justify-between gap-2 border-t border-slate-100 p-2.5">
                          <button
                            type="button"
                            onClick={() => bgInputRef.current?.click()}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-slate-50"
                          >
                            <ImagePlus className="h-3.5 w-3.5" />
                            Replace
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setTheme((old) => ({
                                ...old,
                                backgroundImage: "",
                              }));
                              showToast("Background removed");
                            }}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-medium text-red-700 transition hover:bg-red-100"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                            Remove
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div
                        onClick={() => bgInputRef.current?.click()}
                        onDragOver={(e) => {
                          e.preventDefault();
                          setBgDragActive(true);
                        }}
                        onDragLeave={() => setBgDragActive(false)}
                        onDrop={(e) => onDropImage(e, "backgroundImage")}
                        className={`flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed px-4 py-6 text-center transition ${
                          bgDragActive
                            ? "border-blue-500 bg-blue-50"
                            : "border-slate-200 bg-slate-50/70 hover:border-blue-400 hover:bg-blue-50/30"
                        }`}
                      >
                        <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-sm ring-1 ring-slate-200">
                          <ImagePlus className="h-5 w-5 text-blue-600" />
                        </div>
                        <p className="text-sm font-medium text-slate-800">
                          Click to upload or drag &amp; drop
                        </p>
                        <p className="mt-0.5 text-xs text-slate-500">
                          PNG, JPG, WebP, or GIF (under 1 MB)
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* LOGO TAB */}
              {activeTab === "brand" && (
                <div className="space-y-6">
                  <div>
                    <div className="mb-2 flex items-center justify-between">
                      <span className="text-sm font-semibold text-slate-900">
                        Logo upload (optional)
                      </span>
                      <span className="text-xs text-slate-400">Max 1 MB</span>
                    </div>

                    <input
                      ref={logoInputRef}
                      type="file"
                      accept="image/png,image/jpeg,image/webp,image/gif"
                      onChange={(e) => onFileInputChange(e, "logo")}
                      className="hidden"
                    />

                    {theme.logo ? (
                      <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/50 p-3">
                        <div className="flex items-center gap-3">
                          <div className="flex h-14 w-20 items-center justify-center overflow-hidden rounded-lg border border-slate-200 bg-white p-1.5">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={theme.logo}
                              alt="Uploaded logo"
                              className="max-h-full max-w-full object-contain"
                            />
                          </div>
                          <div>
                            <p className="text-sm font-medium text-slate-900">
                              Logo uploaded
                            </p>
                            <p className="text-xs text-slate-500">
                              Applied on public voting page
                            </p>
                          </div>
                        </div>

                        <div className="flex flex-col gap-1.5 sm:flex-row">
                          <button
                            type="button"
                            onClick={() => logoInputRef.current?.click()}
                            className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
                          >
                            Replace
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setTheme((old) => ({ ...old, logo: "" }));
                              showToast("Logo removed");
                            }}
                            className="rounded-lg border border-red-200 bg-red-50 px-2.5 py-1.5 text-xs font-medium text-red-700 hover:bg-red-100"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div
                        onClick={() => logoInputRef.current?.click()}
                        onDragOver={(e) => {
                          e.preventDefault();
                          setLogoDragActive(true);
                        }}
                        onDragLeave={() => setLogoDragActive(false)}
                        onDrop={(e) => onDropImage(e, "logo")}
                        className={`flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed px-4 py-8 text-center transition ${
                          logoDragActive
                            ? "border-blue-500 bg-blue-50"
                            : "border-slate-200 bg-slate-50/70 hover:border-blue-400 hover:bg-blue-50/30"
                        }`}
                      >
                        <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-sm ring-1 ring-slate-200">
                          <Upload className="h-5 w-5 text-blue-600" />
                        </div>
                        <p className="text-sm font-medium text-slate-800">
                          Click to upload or drag &amp; drop logo
                        </p>
                        <p className="mt-0.5 text-xs text-slate-500">
                          PNG, JPG, WebP, or GIF (under 1 MB)
                        </p>
                      </div>
                    )}
                  </div>

                  <div>
                    <span className="mb-2.5 block text-sm font-semibold text-slate-900">
                      Logo placement
                    </span>
                    <div className="grid grid-cols-2 gap-3">
                      {(
                        [
                          { id: "top-left", label: "Top Left" },
                          { id: "top-right", label: "Top Right" },
                        ] as const
                      ).map((pos) => {
                        const active = theme.logoPosition === pos.id;
                        return (
                          <button
                            key={pos.id}
                            type="button"
                            onClick={() =>
                              setTheme((old) => ({
                                ...old,
                                logoPosition: pos.id,
                              }))
                            }
                            className={`rounded-xl border p-3 text-left transition ${
                              active
                                ? "border-blue-500 bg-blue-50/40 ring-2 ring-blue-500/20"
                                : "border-slate-200 bg-white hover:border-slate-300"
                            }`}
                          >
                            <div className="mb-2.5 flex h-12 flex-col justify-between rounded-lg border border-slate-200 bg-slate-50 p-2">
                              <div
                                className={`flex ${
                                  pos.id === "top-right"
                                    ? "justify-end"
                                    : "justify-start"
                                }`}
                              >
                                <span
                                  className={`h-2.5 w-8 rounded-sm ${
                                    active ? "bg-blue-600" : "bg-slate-400"
                                  }`}
                                />
                              </div>
                              <div className="mx-auto h-3 w-3/4 rounded bg-slate-200" />
                            </div>
                            <p className="text-xs font-semibold text-slate-900">
                              {pos.label}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </aside>

          {/* Right Live Preview */}
          <section className="lg:sticky lg:top-20 lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50/80 px-4 py-2.5">
                <div className="flex min-w-0 items-center gap-2">
                  <div className="hidden items-center gap-1.5 sm:flex">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  </div>
                  <div className="flex min-w-0 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs text-slate-500">
                    <Link2 className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                    <span className="truncate font-mono">
                      /poll/{pollId || "preview"}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="hidden rounded-full bg-blue-50 px-2.5 py-0.5 text-[11px] font-semibold text-blue-700 md:inline">
                    Live Preview
                  </span>
                  <div className="flex items-center rounded-lg border border-slate-200 bg-white p-0.5">
                    <button
                      type="button"
                      onClick={() => setPreviewDevice("desktop")}
                      className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium transition ${
                        previewDevice === "desktop"
                          ? "bg-slate-900 text-white"
                          : "text-slate-600 hover:bg-slate-100"
                      }`}
                      title="Desktop preview"
                    >
                      <Monitor className="h-3.5 w-3.5" />
                      <span className="hidden sm:inline">Desktop</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setPreviewDevice("mobile")}
                      className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium transition ${
                        previewDevice === "mobile"
                          ? "bg-slate-900 text-white"
                          : "text-slate-600 hover:bg-slate-100"
                      }`}
                      title="Mobile preview"
                    >
                      <Smartphone className="h-3.5 w-3.5" />
                      <span className="hidden sm:inline">Mobile</span>
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex justify-center bg-slate-100/80 p-4 sm:p-6">
                <div
                  className={`relative min-h-[460px] w-full overflow-hidden rounded-2xl border border-slate-200/80 bg-cover bg-center p-5 shadow-inner transition-all duration-200 sm:p-8 ${
                    previewDevice === "mobile" ? "max-w-[360px]" : "max-w-full"
                  }`}
                  style={{
                    backgroundColor: validBgColor,
                    backgroundImage: theme.backgroundImage
                      ? `url("${theme.backgroundImage}")`
                      : undefined,
                  }}
                >
                  <div className="mx-auto max-w-md rounded-2xl border border-white/70 bg-white/95 p-6 shadow-xl backdrop-blur-sm">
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
                          alt="Poll logo preview"
                          className="h-12 max-w-[144px] object-contain"
                        />
                      </div>
                    )}

                    <div className="mb-4 flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                          status === "LIVE"
                            ? "bg-emerald-100 text-emerald-700"
                            : "bg-amber-100 text-amber-800"
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            status === "LIVE"
                              ? "animate-pulse bg-emerald-500"
                              : "bg-amber-500"
                          }`}
                        />
                        {status}
                      </span>
                      {!theme.logo && (
                        <span className="text-[11px] font-medium text-slate-400">
                          Logo slot: {theme.logoPosition}
                        </span>
                      )}
                    </div>

                    <h2
                      className="mb-5 text-lg font-bold leading-snug sm:text-xl"
                      style={{ color: validTextColor }}
                    >
                      {question.trim() || "Your poll question appears here"}
                    </h2>

                    <div className="space-y-2.5">
                      {options.map((option, index) => {
                        const selected = previewChoice === index;
                        return (
                          <button
                            key={index}
                            type="button"
                            onClick={() => setPreviewChoice(index)}
                            className={`flex w-full items-center gap-3 rounded-xl border px-3.5 py-3 text-left text-sm font-medium transition ${
                              selected
                                ? "bg-slate-50 shadow-sm"
                                : "border-slate-200 bg-white hover:bg-slate-50"
                            }`}
                            style={{
                              borderColor: selected
                                ? validButtonColor
                                : undefined,
                            }}
                          >
                            <span
                              className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition"
                              style={{
                                borderColor: selected
                                  ? validButtonColor
                                  : "#cbd5e1",
                              }}
                            >
                              {selected && (
                                <span
                                  className="h-2.5 w-2.5 rounded-full"
                                  style={{ backgroundColor: validButtonColor }}
                                />
                              )}
                            </span>
                            <span
                              className="truncate"
                              style={{ color: validTextColor }}
                            >
                              {option.trim() || `Option ${index + 1}`}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    <div className="mt-4">
                      <div
                        className="mb-1.5 text-xs font-medium opacity-80"
                        style={{ color: validTextColor }}
                      >
                        Your name (optional)
                      </div>
                      <div className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-xs text-slate-400">
                        Enter your name
                      </div>
                    </div>

                    <button
                      type="button"
                      disabled={status === "PAUSED"}
                      style={{
                        backgroundColor: validButtonColor,
                        color: buttonLabelColor,
                      }}
                      className="mt-5 w-full rounded-xl px-4 py-3 text-sm font-semibold shadow-sm transition hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {status === "PAUSED"
                        ? "Voting is paused"
                        : "Submit Vote"}
                    </button>
                    <p className="mt-3 text-center text-[11px] text-slate-400">
                      Preview only • Click options to test selection
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* Confirmation Modal */}
      {confirmDialog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl">
            <div className="flex items-start gap-3">
              <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
                  confirmDialog.danger
                    ? "bg-red-100 text-red-600"
                    : "bg-amber-100 text-amber-600"
                }`}
              >
                <ShieldAlert className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  {confirmDialog.title}
                </h3>
                <p className="mt-1 text-sm text-slate-600">
                  {confirmDialog.description}
                </p>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setConfirmDialog(null)}
                className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmDialog.onConfirm}
                className={`rounded-lg px-4 py-2 text-sm font-semibold text-white transition ${
                  confirmDialog.danger
                    ? "bg-red-600 hover:bg-red-700"
                    : "bg-amber-600 hover:bg-amber-700"
                }`}
              >
                {confirmDialog.confirmLabel}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Post-Save Modal with Shareable Voting Link */}
      {savedPollId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600">
                  <CircleCheck className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">
                    {pollId ? "Poll saved!" : "Poll created & saved!"}
                  </h3>
                  <p className="text-xs text-slate-500">
                    Use this link to open or share the participant voting page.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={closeSavedModal}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                aria-label="Close modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5">
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-500">
                Shareable voting link
              </label>
              <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 p-1.5">
                <input
                  readOnly
                  value={shareUrl}
                  onFocus={(e) => e.currentTarget.select()}
                  className="min-w-0 flex-1 bg-transparent px-2.5 font-mono text-xs text-slate-800 outline-none"
                />
                <button
                  type="button"
                  onClick={copyShareLink}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold text-white transition ${
                    copiedLink
                      ? "bg-emerald-600"
                      : "bg-slate-900 hover:bg-slate-800"
                  }`}
                >
                  {copiedLink ? (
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
              </div>
            </div>

            <div className="mt-6 grid gap-2 sm:grid-cols-3">
              <Link
                href={`/poll/${savedPollId}`}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-blue-600 px-3 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
              >
                <ExternalLink className="h-4 w-4" />
                Open Poll
              </Link>
              <Link
                href={`/analytics/${savedPollId}`}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 px-3 py-2.5 text-sm font-semibold text-slate-800 transition hover:bg-slate-50"
              >
                <ChartColumn className="h-4 w-4" />
                Analytics
              </Link>
              <Link
                href="/"
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 px-3 py-2.5 text-sm font-semibold text-slate-800 transition hover:bg-slate-50"
              >
                <LayoutDashboard className="h-4 w-4" />
                Dashboard
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white shadow-lg">
          <Check className="h-4 w-4 text-emerald-400" />
          {toast}
        </div>
      )}
    </div>
  );
}