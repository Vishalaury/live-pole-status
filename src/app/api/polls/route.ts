
// import { NextResponse } from "next/server";
// import { prisma } from "@/lib/prisma";
// import { pollSchema } from "@/lib/validation";

// export async function GET() {
//   try {
//     const polls = await prisma.poll.findMany({
//       orderBy: { createdAt: "desc" }
//     });

//     return NextResponse.json(polls.map(p => ({
//       ...p,
//       options: JSON.parse(p.options),
//       theme: JSON.parse(p.theme)
//     })));
//   } catch {
//     return NextResponse.json({ error: "Failed to fetch polls" }, { status: 500 });
//   }
// }

// export async function POST(req: Request) {
//   try {
//     const body = await req.json();
//     const parsed = pollSchema.safeParse(body);

//     if (!parsed.success) {
//       return NextResponse.json(
//         { error: parsed.error.flatten() },
//         { status: 400 }
//       );
//     }

//     const data = parsed.data;

//     if (new Set(data.options).size !== data.options.length) {
//       return NextResponse.json(
//         { error: "Options must be unique" },
//         { status: 400 }
//       );
//     }

//     const poll = await prisma.poll.create({
//       data: {
//         question: data.question,
//         options: JSON.stringify(data.options),
//         status: data.status,
//         theme: JSON.stringify(data.theme)
//       }
//     });

//     return NextResponse.json({
//       ...poll,
//       options: data.options,
//       theme: data.theme
//     }, { status: 201 });

//   } catch {
//     return NextResponse.json({ error: "Unable to create poll" }, { status: 500 });
//   }
// }



// import { NextResponse } from "next/server";
// import { prisma } from "@/lib/prisma";
// import { pollSchema } from "@/lib/validation";

// export async function GET() {
//   try {
//     const polls = await prisma.poll.findMany({
//       orderBy: { createdAt: "desc" },
//       include: {
//         _count: { select: { votes: true } },
//       },
//     });

//     return NextResponse.json(
//       polls.map((poll) => ({
//         ...poll,
//         options: JSON.parse(poll.options),
//         theme: JSON.parse(poll.theme),
//         totalVotes: poll._count.votes,
//       }))
//     );
//   } catch {
//     return NextResponse.json(
//       { error: "Failed to fetch polls" },
//       { status: 500 }
//     );
//   }
// }

// export async function POST(request: Request) {
//   try {
//     const body = await request.json();
//     const parsed = pollSchema.safeParse(body);

//     if (!parsed.success) {
//       return NextResponse.json(
//         { error: "Invalid poll data", details: parsed.error.flatten() },
//         { status: 400 }
//       );
//     }

//     const { question, options, status, theme } = parsed.data;

//     const poll = await prisma.poll.create({
//       data: {
//         question,
//         options: JSON.stringify(options),
//         status,
//         theme: JSON.stringify(theme),
//       },
//     });

//     return NextResponse.json(
//       {
//         ...poll,
//         options,
//         theme,
//       },
//       { status: 201 }
//     );
//   } catch {
//     return NextResponse.json(
//       { error: "Failed to create poll" },
//       { status: 500 }
//     );
//   }
// }



// import { NextResponse } from "next/server";
// import { prisma } from "@/lib/prisma";
// import { pollSchema } from "@/lib/validation";

// function safeParse<T>(value: string, fallback: T): T {
//   try {
//     return JSON.parse(value);
//   } catch {
//     return fallback;
//   }
// }

// export async function GET() {
//   try {
//     const polls = await prisma.poll.findMany({
//       orderBy: { createdAt: "desc" },
//       include: {
//         _count: { select: { votes: true } },
//       },
//     });

//     return NextResponse.json(
//       polls.map((poll) => ({
//         ...poll,
//         options: safeParse<string[]>(poll.options, []),
//         theme: safeParse<Record<string, unknown>>(poll.theme, {}),
//         totalVotes: poll._count.votes,
//       }))
//     );
//   } catch (error) {
//     console.error("GET /api/polls ERROR:", error);
//     return NextResponse.json(
//       { error: "Failed to fetch polls" },
//       { status: 500 }
//     );
//   }
// }

// export async function POST(request: Request) {
//   try {
//     const body = await request.json();
//     const parsed = pollSchema.safeParse(body);

//     if (!parsed.success) {
//       return NextResponse.json(
//         { error: "Invalid poll data", details: parsed.error.flatten() },
//         { status: 400 }
//       );
//     }

//     const { question, options, status, theme } = parsed.data;

//     const poll = await prisma.poll.create({
//       data: {
//         question,
//         options: JSON.stringify(options),
//         status,
//         theme: JSON.stringify(theme),
//       },
//     });

//     return NextResponse.json(
//       {
//         ...poll,
//         options,
//         theme,
//       },
//       { status: 201 }
//     );
//   } catch (error) {
//     console.error("POST /api/polls ERROR:", error);
//     return NextResponse.json(
//       { error: "Failed to create poll" },
//       { status: 500 }
//     );
//   }
// }


import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getValidationErrorMessage, pollSchema } from "@/lib/validation";
import {
  parsePollOptions,
  parsePollTheme,
  readJsonBody,
} from "@/lib/poll-helpers";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const polls = await prisma.poll.findMany({
      orderBy: { createdAt: "desc" },
      include: {
        _count: { select: { votes: true } },
      },
    });

    return NextResponse.json(
      polls.map((poll) => ({
        id: poll.id,
        question: poll.question,
        options: parsePollOptions(poll.options),
        status: poll.status,
        theme: parsePollTheme(poll.theme),
        createdAt: poll.createdAt,
        updatedAt: poll.updatedAt,
        totalVotes: poll._count.votes,
      }))
    );
  } catch (error) {
    console.error("GET /api/polls ERROR:", error);
    return NextResponse.json(
      { error: "Failed to fetch polls" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const bodyResult = await readJsonBody(request);
    if (!bodyResult.ok) {
      return NextResponse.json(
        { error: "Invalid JSON payload" },
        { status: 400 }
      );
    }

    const parsed = pollSchema.safeParse(bodyResult.data);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: getValidationErrorMessage(parsed.error),
          details: parsed.error.issues.map((issue) => ({
            field: issue.path.join("."),
            message: issue.message,
          })),
        },
        { status: 400 }
      );
    }

    const { question, options, status, theme } = parsed.data;

    const poll = await prisma.poll.create({
      data: {
        question,
        options: JSON.stringify(options),
        status,
        theme: JSON.stringify(theme),
      },
    });

    return NextResponse.json(
      {
        id: poll.id,
        question: poll.question,
        options,
        status: poll.status,
        theme,
        createdAt: poll.createdAt,
        updatedAt: poll.updatedAt,
        totalVotes: 0,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/polls ERROR:", error);
    return NextResponse.json(
      { error: "Failed to create poll" },
      { status: 500 }
    );
  }
}