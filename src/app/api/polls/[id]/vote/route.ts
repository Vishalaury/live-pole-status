
// import { NextResponse } from "next/server";
// import { prisma } from "@/lib/prisma";
// import { voteSchema } from "@/lib/validation";
// import { Prisma } from "@prisma/client";

// export async function POST(
//   req: Request,
//   { params }: { params: { id: string } }
// ) {
//   try {
//     const body = await req.json();
//     const parsed = voteSchema.safeParse(body);

//     if (!parsed.success) {
//       return NextResponse.json({ error: "Invalid vote data" }, { status: 400 });
//     }

//     const { option, participant, sessionId } = parsed.data;

//     const poll = await prisma.poll.findUnique({
//       where: { id: params.id }
//     });

//     if (!poll) {
//       return NextResponse.json({ error: "Poll not found" }, { status: 404 });
//     }

//     if (poll.status !== "LIVE") {
//       return NextResponse.json({ error: "Poll is paused" }, { status: 403 });
//     }

//     const options = JSON.parse(poll.options) as string[];

//     if (!options.includes(option)) {
//       return NextResponse.json({ error: "Invalid option" }, { status: 400 });
//     }

//     await prisma.vote.create({
//       data: {
//         pollId: params.id,
//         option,
//         participant: participant || null,
//         sessionId
//       }
//     });

//     return NextResponse.json({ message: "Vote submitted successfully" });

//   } catch (error) {
//     if (
//       error instanceof Prisma.PrismaClientKnownRequestError &&
//       error.code === "P2002"
//     ) {
//       return NextResponse.json(
//         { error: "You have already voted!" },
//         { status: 409 }
//       );
//     }

//     return NextResponse.json({ error: "Unable to submit vote" }, { status: 500 });
//   }
// }



// import { NextResponse } from "next/server";
// import { prisma } from "@/lib/prisma";
// import { voteSchema } from "@/lib/validation";
// import { Prisma } from "@prisma/client";

// type Context = {
//   params: { id: string };
// };

// export async function POST(
//   request: Request,
//   { params }: Context
// ) {
//   try {
//     const body = await request.json();
//     const parsed = voteSchema.safeParse(body);

//     if (!parsed.success) {
//       return NextResponse.json(
//         { error: "Invalid vote data" },
//         { status: 400 }
//       );
//     }

//     const { option, sessionId, participant } = parsed.data;

//     const poll = await prisma.poll.findUnique({
//       where: { id: params.id },
//     });

//     if (!poll) {
//       return NextResponse.json(
//         { error: "Poll not found" },
//         { status: 404 }
//       );
//     }

//     if (poll.status !== "LIVE") {
//       return NextResponse.json(
//         { error: "This poll is paused" },
//         { status: 403 }
//       );
//     }

//     const options: string[] = JSON.parse(poll.options);

//     if (!options.includes(option)) {
//       return NextResponse.json(
//         { error: "Invalid poll option" },
//         { status: 400 }
//       );
//     }

//     const existingVote = await prisma.vote.findUnique({
//       where: {
//         pollId_sessionId: {
//           pollId: params.id,
//           sessionId,
//         },
//       },
//     });

//     if (existingVote) {
//       return NextResponse.json(
//         { error: "You have already voted" },
//         { status: 409 }
//       );
//     }

//     await prisma.vote.create({
//       data: {
//         pollId: params.id,
//         option,
//         sessionId,
//         participant: participant || null,
//       },
//     });

//     return NextResponse.json(
//       { message: "Vote submitted successfully" },
//       { status: 201 }
//     );
//   } catch (error) {
//     if (
//       error instanceof Prisma.PrismaClientKnownRequestError &&
//       error.code === "P2002"
//     ) {
//       return NextResponse.json(
//         { error: "You have already voted" },
//         { status: 409 }
//       );
//     }

//     return NextResponse.json(
//       { error: "Failed to submit vote" },
//       { status: 500 }
//     );
//   }
// }



import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { getValidationErrorMessage, voteSchema } from "@/lib/validation";
import {
  buildDistribution,
  getVoterCookieName,
  parsePollOptions,
  readJsonBody,
} from "@/lib/poll-helpers";

export const dynamic = "force-dynamic";

type Context = {
  params: { id: string };
};

const COOKIE_OPTIONS = {
  httpOnly: true,
  sameSite: "lax" as const,
  secure: process.env.NODE_ENV === "production",
  path: "/",
  maxAge: 60 * 60 * 24 * 365,
};

async function getLiveResults(pollId: string, configuredOptions: string[]) {
  const [totalVotes, grouped] = await Promise.all([
    prisma.vote.count({ where: { pollId } }),
    prisma.vote.groupBy({
      by: ["option"],
      where: { pollId },
      _count: { _all: true },
    }),
  ]);

  return {
    totalVotes,
    distribution: buildDistribution(configuredOptions, grouped, totalVotes),
  };
}

export async function POST(request: Request, { params }: Context) {
  const cookieName = getVoterCookieName(params.id);
  let candidateSessions: string[] = [];

  try {
    const bodyResult = await readJsonBody(request);
    if (!bodyResult.ok) {
      return NextResponse.json(
        { error: "Invalid JSON payload" },
        { status: 400 }
      );
    }

    const parsed = voteSchema.safeParse(bodyResult.data);
    if (!parsed.success) {
      return NextResponse.json(
        { error: getValidationErrorMessage(parsed.error) },
        { status: 400 }
      );
    }

    const { option, sessionId, participant } = parsed.data;

    const poll = await prisma.poll.findUnique({
      where: { id: params.id },
    });

    if (!poll) {
      return NextResponse.json({ error: "Poll not found" }, { status: 404 });
    }

    if (poll.status !== "LIVE") {
      return NextResponse.json(
        { error: "This poll is currently paused and not accepting votes." },
        { status: 403 }
      );
    }

    const options = parsePollOptions(poll.options);
    if (!options.includes(option)) {
      return NextResponse.json(
        { error: "Selected option is not valid for this poll." },
        { status: 400 }
      );
    }

    const cookieStore = cookies();
    const cookieSession = cookieStore.get(cookieName)?.value;

    candidateSessions = Array.from(
      new Set(
        [cookieSession, sessionId].filter(
          (value): value is string =>
            Boolean(value && value.length >= 8 && value.length <= 150)
        )
      )
    );

    // Check both httpOnly cookie session and client sessionId against DB
    const existingVote = await prisma.vote.findFirst({
      where: {
        pollId: params.id,
        sessionId: { in: candidateSessions },
      },
      select: { sessionId: true, option: true },
    });

    if (existingVote) {
      const results = await getLiveResults(params.id, options);
      const response = NextResponse.json(
        {
          error: "You have already voted in this poll.",
          alreadyVoted: true,
          votedOption: existingVote.option,
          ...results,
        },
        { status: 409 }
      );
      response.cookies.set(cookieName, existingVote.sessionId, COOKIE_OPTIONS);
      return response;
    }

    await prisma.vote.create({
      data: {
        pollId: params.id,
        option,
        sessionId,
        participant: participant || null,
      },
    });

    const results = await getLiveResults(params.id, options);
    const response = NextResponse.json(
      {
        message: "Your vote has been recorded.",
        votedOption: option,
        ...results,
      },
      { status: 201 }
    );
    response.cookies.set(cookieName, sessionId, COOKIE_OPTIONS);
    return response;
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      const poll = await prisma.poll.findUnique({ where: { id: params.id } });
      const options = poll ? parsePollOptions(poll.options) : [];
      const results = await getLiveResults(params.id, options);
      const existingVote =
        candidateSessions.length > 0
          ? await prisma.vote.findFirst({
              where: {
                pollId: params.id,
                sessionId: { in: candidateSessions },
              },
              select: { sessionId: true, option: true },
            })
          : null;

      const response = NextResponse.json(
        {
          error: "You have already voted in this poll.",
          alreadyVoted: true,
          votedOption: existingVote?.option ?? null,
          ...results,
        },
        { status: 409 }
      );
      if (existingVote) {
        response.cookies.set(
          cookieName,
          existingVote.sessionId,
          COOKIE_OPTIONS
        );
      }
      return response;
    }

    console.error("POST /api/polls/[id]/vote ERROR:", error);
    return NextResponse.json(
      { error: "Failed to submit vote" },
      { status: 500 }
    );
  }
}