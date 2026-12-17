
// "use client";

// import { useState } from "react";
// import { useRouter } from "next/navigation";

// export default function CreatePoll() {
//   const router = useRouter();

//   const [question, setQuestion] = useState("What is your favorite technology?");
//   const [options, setOptions] = useState(["React", "Next.js"]);
//   const [status, setStatus] = useState("LIVE");
//   const [background, setBackground] = useState("#f1f5f9");
//   const [buttonColor, setButtonColor] = useState("#2563eb");
//   const [textColor, setTextColor] = useState("#0f172a");
//   const [logo, setLogo] = useState("");
//   const [placement, setPlacement] = useState("top-left");
//   const [saving, setSaving] = useState(false);
//   const [error, setError] = useState("");

//   function updateOption(index: number, value: string) {
//     setOptions(prev => prev.map((o, i) => i === index ? value : o));
//   }

//   async function uploadImage(file?: File) {
//     if (!file) return;
//     if (!file.type.startsWith("image/")) {
//       setError("Please select an image file.");
//       return;
//     }
//     if (file.size > 1024 * 1024) {
//       setError("Image must be smaller than 1 MB.");
//       return;
//     }

//     const reader = new FileReader();
//     reader.onload = () => setLogo(String(reader.result));
//     reader.readAsDataURL(file);
//   }

//   async function savePoll() {
//     setError("");

//     if (question.trim().length < 5) {
//       setError("Question must contain at least 5 characters.");
//       return;
//     }

//     const cleanOptions = options.map(o => o.trim());

//     if (cleanOptions.some(o => !o)) {
//       setError("All options are required.");
//       return;
//     }

//     if (new Set(cleanOptions).size !== cleanOptions.length) {
//       setError("Options must be unique.");
//       return;
//     }

//     setSaving(true);

//     try {
//       const res = await fetch("/api/polls", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           question,
//           options: cleanOptions,
//           status,
//           theme: {
//             background,
//             buttonColor,
//             textColor,
//             logo,
//             logoPlacement: placement
//           }
//         })
//       });

//       const data = await res.json();

//       if (!res.ok) throw new Error(data.error || "Failed to save");

//       router.push("/");
//     } catch (e) {
//       setError(e instanceof Error ? e.message : "Something went wrong");
//     } finally {
//       setSaving(false);
//     }
//   }

//   return (
//     <main className="min-h-screen bg-slate-100 p-5 md:p-8">
//       <h1 className="mb-6 text-3xl font-bold">Poll Studio Editor</h1>

//       <div className="grid gap-6 lg:grid-cols-2">
//         <section className="space-y-5 rounded-2xl bg-white p-6 shadow-sm">
//           <h2 className="text-xl font-bold">Poll Settings</h2>

//           <label className="block text-sm font-medium">
//             Poll Question
//             <input
//               className="field mt-2"
//               value={question}
//               onChange={e => setQuestion(e.target.value)}
//               maxLength={200}
//             />
//           </label>

//           <div>
//             <h3 className="mb-3 font-medium">Answer Options (2–5)</h3>
//             {options.map((option, index) => (
//               <div key={index} className="mb-3 flex gap-2">
//                 <input
//                   className="field"
//                   value={option}
//                   onChange={e => updateOption(index, e.target.value)}
//                   maxLength={100}
//                 />
//                 <button
//                   onClick={() => setOptions(prev => prev.filter((_, i) => i !== index))}
//                   disabled={options.length <= 2}
//                   className="rounded-lg bg-red-100 px-3 text-red-600 disabled:opacity-30"
//                 >
//                   Remove
//                 </button>
//               </div>
//             ))}

//             <button
//               disabled={options.length >= 5}
//               onClick={() => setOptions(prev => [...prev, "New Option"])}
//               className="rounded-lg bg-blue-50 px-4 py-2 text-blue-700 disabled:opacity-30"
//             >
//               + Add Option
//             </button>
//           </div>

//           <label className="block text-sm font-medium">
//             Poll Status
//             <select className="field mt-2" value={status}
//               onChange={e => setStatus(e.target.value)}>
//               <option value="LIVE">Live</option>
//               <option value="PAUSED">Paused</option>
//             </select>
//           </label>

//           <div className="grid grid-cols-2 gap-4">
//             <label className="text-sm">
//               Background Color
//               <input type="color" className="mt-2 h-10 w-full"
//                 value={background} onChange={e => setBackground(e.target.value)} />
//             </label>
//             <label className="text-sm">
//               Button Color
//               <input type="color" className="mt-2 h-10 w-full"
//                 value={buttonColor} onChange={e => setButtonColor(e.target.value)} />
//             </label>
//             <label className="text-sm">
//               Text Color
//               <input type="color" className="mt-2 h-10 w-full"
//                 value={textColor} onChange={e => setTextColor(e.target.value)} />
//             </label>
//           </div>

//           <label className="block text-sm">
//             Upload Logo
//             <input type="file" accept="image/*" className="mt-2 block"
//               onChange={e => uploadImage(e.target.files?.[0])} />
//           </label>

//           <label className="block text-sm">
//             Logo Placement
//             <select className="field mt-2" value={placement}
//               onChange={e => setPlacement(e.target.value)}>
//               <option value="top-left">Top Left</option>
//               <option value="top-right">Top Right</option>
//             </select>
//           </label>

//           {error && <p className="text-sm text-red-600">{error}</p>}

//           <button onClick={savePoll} disabled={saving}
//             className="w-full rounded-xl bg-blue-600 py-3 font-semibold text-white disabled:opacity-50">
//             {saving ? "Saving..." : "Create & Publish Poll"}
//           </button>
//         </section>

//         <section className="rounded-2xl bg-white p-6 shadow-sm">
//           <h2 className="mb-5 text-xl font-bold">Live Preview</h2>

//           <div className="min-h-80 rounded-xl p-6"
//             style={{ backgroundColor: background, color: textColor }}>
//             <div className={`mb-10 flex ${placement === "top-right" ? "justify-end" : "justify-start"}`}>
//               {logo && <img src={logo} alt="Poll logo" className="h-12 max-w-32 object-contain" />}
//             </div>

//             <h3 className="mb-6 text-2xl font-bold">{question}</h3>

//             <div className="space-y-3">
//               {options.map((option, index) => (
//                 <div key={index} className="rounded-lg p-4 text-white"
//                   style={{ backgroundColor: buttonColor }}>
//                   {option}
//                 </div>
//               ))}
//             </div>
//             <p className="mt-6 text-sm">Status: {status}</p>
//           </div>
//         </section>
//       </div>
//     </main>
//   );
// }


import PollEditor from "@/components/PollEditor";

export default function CreatePage() {
  return <PollEditor />;
}