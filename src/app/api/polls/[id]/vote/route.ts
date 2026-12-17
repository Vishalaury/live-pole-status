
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



import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { voteSchema } from "@/lib/validation";
import { Prisma } from "@prisma/client";

type Context = {
  params: { id: string };
};

export async function POST(
  request: Request,
  { params }: Context
) {
  try {
    const body = await request.json();
    const parsed = voteSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid vote data" },
        { status: 400 }
      );
    }

    const { option, sessionId, participant } = parsed.data;

    const poll = await prisma.poll.findUnique({
      where: { id: params.id },
    });

    if (!poll) {
      return NextResponse.json(
        { error: "Poll not found" },
        { status: 404 }
      );
    }

    if (poll.status !== "LIVE") {
      return NextResponse.json(
        { error: "This poll is paused" },
        { status: 403 }
      );
    }

    const options: string[] = JSON.parse(poll.options);

    if (!options.includes(option)) {
      return NextResponse.json(
        { error: "Invalid poll option" },
        { status: 400 }
      );
    }

    const existingVote = await prisma.vote.findUnique({
      where: {
        pollId_sessionId: {
          pollId: params.id,
          sessionId,
        },
      },
    });

    if (existingVote) {
      return NextResponse.json(
        { error: "You have already voted" },
        { status: 409 }
      );
    }

    await prisma.vote.create({
      data: {
        pollId: params.id,
        option,
        sessionId,
        participant: participant || null,
      },
    });

    return NextResponse.json(
      { message: "Vote submitted successfully" },
      { status: 201 }
    );
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      return NextResponse.json(
        { error: "You have already voted" },
        { status: 409 }
      );
    }

    return NextResponse.json(
      { error: "Failed to submit vote" },
      { status: 500 }
    );
  }
}
