
// import { NextResponse } from "next/server";
// import { prisma } from "@/lib/prisma";
// import { pollSchema } from "@/lib/validation";

// export async function GET(
//   req: Request,
//   { params }: { params: { id: string } }
// ) {
//   const poll = await prisma.poll.findUnique({
//     where: { id: params.id }
//   });

//   if (!poll) {
//     return NextResponse.json({ error: "Poll not found" }, { status: 404 });
//   }

//   return NextResponse.json({
//     ...poll,
//     options: JSON.parse(poll.options),
//     theme: JSON.parse(poll.theme)
//   });
// }

// export async function PATCH(
//   req: Request,
//   { params }: { params: { id: string } }
// ) {
//   try {
//     const body = await req.json();
//     const parsed = pollSchema.safeParse(body);

//     if (!parsed.success) {
//       return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
//     }

//     const existing = await prisma.poll.findUnique({
//       where: { id: params.id }
//     });

//     if (!existing) {
//       return NextResponse.json({ error: "Poll not found" }, { status: 404 });
//     }

//     const data = parsed.data;

//     if (new Set(data.options).size !== data.options.length) {
//       return NextResponse.json({ error: "Duplicate options" }, { status: 400 });
//     }

//     const poll = await prisma.poll.update({
//       where: { id: params.id },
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
//     });
//   } catch {
//     return NextResponse.json({ error: "Update failed" }, { status: 500 });
//   }
// }



// import { NextResponse } from "next/server";
// import { prisma } from "@/lib/prisma";
// import { pollSchema } from "@/lib/validation";

// type Context = {
//   params: { id: string };
// };

// export async function GET(
//   _request: Request,
//   { params }: Context
// ) {
//   try {
//     const poll = await prisma.poll.findUnique({
//       where: { id: params.id },
//       include: {
//         _count: { select: { votes: true } },
//       },
//     });

//     if (!poll) {
//       return NextResponse.json(
//         { error: "Poll not found" },
//         { status: 404 }
//       );
//     }

//     return NextResponse.json({
//       ...poll,
//       options: JSON.parse(poll.options),
//       theme: JSON.parse(poll.theme),
//       totalVotes: poll._count.votes,
//     });
//   } catch {
//     return NextResponse.json(
//       { error: "Failed to fetch poll" },
//       { status: 500 }
//     );
//   }
// }

// export async function PATCH(
//   request: Request,
//   { params }: Context
// ) {
//   try {
//     const body = await request.json();
//     const parsed = pollSchema.safeParse(body);

//     if (!parsed.success) {
//       return NextResponse.json(
//         { error: "Invalid poll data", details: parsed.error.flatten() },
//         { status: 400 }
//       );
//     }

//     const existing = await prisma.poll.findUnique({
//       where: { id: params.id },
//     });

//     if (!existing) {
//       return NextResponse.json(
//         { error: "Poll not found" },
//         { status: 404 }
//       );
//     }

//     const { question, options, status, theme } = parsed.data;

//     const updated = await prisma.poll.update({
//       where: { id: params.id },
//       data: {
//         question,
//         options: JSON.stringify(options),
//         status,
//         theme: JSON.stringify(theme),
//       },
//     });

//     return NextResponse.json({
//       ...updated,
//       options,
//       theme,
//     });
//   } catch {
//     return NextResponse.json(
//       { error: "Failed to update poll" },
//       { status: 500 }
//     );
//   }
// }


import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getValidationErrorMessage, pollPatchSchema } from "@/lib/validation";
import {
  getVoterCookieName,
  parsePollOptions,
  parsePollTheme,
  readJsonBody,
} from "@/lib/poll-helpers";

export const dynamic = "force-dynamic";

type Context = {
  params: { id: string };
};

export async function GET(request: Request, { params }: Context) {
  try {
    const poll = await prisma.poll.findUnique({
      where: { id: params.id },
      include: {
        _count: { select: { votes: true } },
      },
    });

    if (!poll) {
      return NextResponse.json({ error: "Poll not found" }, { status: 404 });
    }

    const cookieStore = cookies();
    const cookieSession = cookieStore.get(getVoterCookieName(params.id))?.value;
    const querySession = new URL(request.url).searchParams
      .get("sessionId")
      ?.trim();

    const candidateSessions = Array.from(
      new Set(
        [cookieSession, querySession].filter(
          (value): value is string =>
            Boolean(value && value.length >= 8 && value.length <= 150)
        )
      )
    );

    let hasVoted = false;
    let votedOption: string | null = null;

    if (candidateSessions.length > 0) {
      const existingVote = await prisma.vote.findFirst({
        where: {
          pollId: params.id,
          sessionId: { in: candidateSessions },
        },
        select: { option: true },
      });

      if (existingVote) {
        hasVoted = true;
        votedOption = existingVote.option;
      }
    }

    return NextResponse.json({
      id: poll.id,
      question: poll.question,
      options: parsePollOptions(poll.options),
      status: poll.status,
      theme: parsePollTheme(poll.theme),
      createdAt: poll.createdAt,
      updatedAt: poll.updatedAt,
      totalVotes: poll._count.votes,
      hasVoted,
      votedOption,
    });
  } catch (error) {
    console.error("GET /api/polls/[id] ERROR:", error);
    return NextResponse.json(
      { error: "Failed to fetch poll" },
      { status: 500 }
    );
  }
}

export async function PATCH(request: Request, { params }: Context) {
  try {
    const bodyResult = await readJsonBody(request);
    if (!bodyResult.ok) {
      return NextResponse.json(
        { error: "Invalid JSON payload" },
        { status: 400 }
      );
    }

    const parsed = pollPatchSchema.safeParse(bodyResult.data);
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

    const existing = await prisma.poll.findUnique({
      where: { id: params.id },
      select: { id: true },
    });

    if (!existing) {
      return NextResponse.json({ error: "Poll not found" }, { status: 404 });
    }

    const updateData: {
      question?: string;
      options?: string;
      status?: string;
      theme?: string;
    } = {};

    if (parsed.data.question !== undefined) {
      updateData.question = parsed.data.question;
    }
    if (parsed.data.options !== undefined) {
      updateData.options = JSON.stringify(parsed.data.options);
    }
    if (parsed.data.status !== undefined) {
      updateData.status = parsed.data.status;
    }
    if (parsed.data.theme !== undefined) {
      updateData.theme = JSON.stringify(parsed.data.theme);
    }

    const updated = await prisma.poll.update({
      where: { id: params.id },
      data: updateData,
      include: {
        _count: { select: { votes: true } },
      },
    });

    return NextResponse.json({
      id: updated.id,
      question: updated.question,
      options: parsePollOptions(updated.options),
      status: updated.status,
      theme: parsePollTheme(updated.theme),
      createdAt: updated.createdAt,
      updatedAt: updated.updatedAt,
      totalVotes: updated._count.votes,
    });
  } catch (error) {
    console.error("PATCH /api/polls/[id] ERROR:", error);
    return NextResponse.json(
      { error: "Failed to update poll" },
      { status: 500 }
    );
  }
}