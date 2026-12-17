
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



// import { z } from "zod";

// export const pollSchema = z.object({
//   question: z.string().trim().min(5).max(300),
//   options: z
//     .array(z.string().trim().min(1).max(100))
//     .min(2)
//     .max(5),
//   status: z.enum(["LIVE", "PAUSED"]).default("LIVE"),
//   theme: z.record(z.string(), z.unknown()).default({}),
// });

// export const voteSchema = z.object({
//   option: z.string().min(1),
//   sessionId: z.string().min(8).max(150),
//   participant: z.string().max(100).optional().nullable(),
// });


import { z } from "zod";

const HEX_COLOR_REGEX = /^#[0-9a-fA-F]{6}$/;
const IMAGE_DATA_URL_REGEX =
  /^data:image\/(png|jpeg|jpg|webp|gif);base64,[A-Za-z0-9+/=]+$/;
const MAX_IMAGE_DATA_URL_LENGTH = 1_450_000;

export const DEFAULT_THEME = {
  backgroundColor: "#f1f5f9",
  buttonColor: "#2563eb",
  textColor: "#0f172a",
  backgroundImage: "",
  logo: "",
  logoPosition: "top-left" as const,
};

const imageFieldSchema = z
  .string()
  .trim()
  .refine(
    (val) =>
      val === "" ||
      (val.length <= MAX_IMAGE_DATA_URL_LENGTH &&
        IMAGE_DATA_URL_REGEX.test(val)),
    { message: "Image must be PNG, JPG, WebP, or GIF and under 1 MB" }
  )
  .default("");

export const themeSchema = z.object({
  backgroundColor: z
    .string()
    .trim()
    .regex(HEX_COLOR_REGEX, "Background color must be a valid 6-digit hex code")
    .default(DEFAULT_THEME.backgroundColor),
  buttonColor: z
    .string()
    .trim()
    .regex(HEX_COLOR_REGEX, "Button color must be a valid 6-digit hex code")
    .default(DEFAULT_THEME.buttonColor),
  textColor: z
    .string()
    .trim()
    .regex(HEX_COLOR_REGEX, "Text color must be a valid 6-digit hex code")
    .default(DEFAULT_THEME.textColor),
  backgroundImage: imageFieldSchema,
  logo: imageFieldSchema,
  logoPosition: z
    .enum(["top-left", "top-right"])
    .default(DEFAULT_THEME.logoPosition),
});

export type PollTheme = z.infer<typeof themeSchema>;

const optionsSchema = z
  .array(
    z
      .string()
      .trim()
      .min(1, "Option cannot be empty")
      .max(100, "Option must be 100 characters or fewer")
  )
  .min(2, "Add at least 2 options")
  .max(5, "Maximum 5 options allowed")
  .refine(
    (items) => new Set(items.map((o) => o.toLowerCase())).size === items.length,
    { message: "Each option must be unique" }
  );

export const pollSchema = z.object({
  question: z
    .string()
    .trim()
    .min(5, "Question must be at least 5 characters")
    .max(300, "Question must be 300 characters or fewer"),
  options: optionsSchema,
  status: z.enum(["LIVE", "PAUSED"]).default("LIVE"),
  theme: themeSchema.default(DEFAULT_THEME),
});

export const pollPatchSchema = z
  .object({
    question: z
      .string()
      .trim()
      .min(5, "Question must be at least 5 characters")
      .max(300, "Question must be 300 characters or fewer")
      .optional(),
    options: optionsSchema.optional(),
    status: z.enum(["LIVE", "PAUSED"]).optional(),
    theme: themeSchema.optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: "Provide at least one field to update",
  });

export const voteSchema = z.object({
  option: z
    .string()
    .trim()
    .min(1, "Please select an option")
    .max(100, "Invalid option"),
  sessionId: z
    .string()
    .trim()
    .min(8, "Invalid session")
    .max(150, "Invalid session"),
  participant: z
    .string()
    .trim()
    .max(100, "Name must be 100 characters or fewer")
    .optional()
    .nullable(),
});

export function getValidationErrorMessage(error: z.ZodError): string {
  return error.issues[0]?.message || "Invalid input data";
}