
// import { z } from "zod";

// export const pollSchema = z.object({
//   question: z.string().trim().min(5).max(200),
//   options: z.array(
//     z.string().trim().min(1).max(100)
//   ).min(2).max(5),
//   status: z.enum(["LIVE", "PAUSED"]),
//   theme: z.object({
//     background: z.string(),
//     buttonColor: z.string(),
//     textColor: z.string(),
//     logo: z.string().nullable().optional(),
//     logoPlacement: z.enum(["top-left", "top-right"])
//   })
// });

// export const voteSchema = z.object({
//   option: z.string().min(1),
//   participant: z.string().max(100).optional(),
//   sessionId: z.string().min(10).max(100)
// });



import { z } from "zod";

export const pollSchema = z.object({
  question: z.string().trim().min(5).max(300),
  options: z
    .array(z.string().trim().min(1).max(100))
    .min(2)
    .max(5),
  status: z.enum(["LIVE", "PAUSED"]).default("LIVE"),
  theme: z.record(z.string(), z.unknown()).default({}),
});

export const voteSchema = z.object({
  option: z.string().min(1),
  sessionId: z.string().min(8).max(150),
  participant: z.string().max(100).optional().nullable(),
});
