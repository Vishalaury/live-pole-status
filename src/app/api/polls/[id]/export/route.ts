
// import { NextResponse } from "next/server";
// import { prisma } from "@/lib/prisma";

// type Context = {
//   params: { id: string };
// };

// function csvEscape(value: string) {
//   return `"${value.replace(/"/g, '""')}"`;
// }

// export async function GET(
//   _request: Request,
//   { params }: Context
// ) {
//   try {
//     const poll = await prisma.poll.findUnique({
//       where: { id: params.id },
//     });

//     if (!poll) {
//       return NextResponse.json(
//         { error: "Poll not found" },
//         { status: 404 }
//       );
//     }

//     const votes = await prisma.vote.findMany({
//       where: { pollId: params.id },
//       orderBy: { createdAt: "desc" },
//     });

//     const rows = [
//       ["Participant", "Selected Option", "Session ID", "Created At"],
//       ...votes.map((vote) => [
//         vote.participant || "Anonymous",
//         vote.option,
//         vote.sessionId,
//         vote.createdAt.toISOString(),
//       ]),
//     ];

//     const csv = rows
//       .map((row) => row.map(csvEscape).join(","))
//       .join("\r\n");

//     return new NextResponse("\uFEFF" + csv, {
//       headers: {
//         "Content-Type": "text/csv; charset=utf-8",
//         "Content-Disposition": `attachment; filename="poll-${params.id}-responses.csv"`,
//       },
//     });
//   } catch {
//     return NextResponse.json(
//       { error: "CSV export failed" },
//       { status: 500 }
//     );
//   }
// }


import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { csvEscape, parseDateRange } from "@/lib/poll-helpers";

export const dynamic = "force-dynamic";

type Context = {
  params: { id: string };
};

export async function GET(request: Request, { params }: Context) {
  try {
    const poll = await prisma.poll.findUnique({
      where: { id: params.id },
      select: { id: true },
    });

    if (!poll) {
      return NextResponse.json({ error: "Poll not found" }, { status: 404 });
    }

    const { searchParams } = new URL(request.url);
    const from = searchParams.get("from");
    const to = searchParams.get("to");

    const range = parseDateRange(from, to);
    if (!range.ok) {
      return NextResponse.json({ error: range.error }, { status: 400 });
    }

    const votes = await prisma.vote.findMany({
      where: {
        pollId: params.id,
        ...(Object.keys(range.filter).length
          ? { createdAt: range.filter }
          : {}),
      },
      orderBy: { createdAt: "desc" },
      select: {
        participant: true,
        option: true,
        sessionId: true,
        createdAt: true,
      },
    });

    const rows = [
      ["Participant", "Selected Option", "Session ID", "Created At (UTC)"],
      ...votes.map((vote) => [
        vote.participant || "Anonymous",
        vote.option,
        vote.sessionId,
        vote.createdAt.toISOString(),
      ]),
    ];

    const csv = rows.map((row) => row.map(csvEscape).join(",")).join("\r\n");
    const safeId = params.id.replace(/[^a-zA-Z0-9_-]/g, "");

    return new NextResponse("\uFEFF" + csv, {
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="poll-${safeId}-responses.csv"`,
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    console.error("GET /api/polls/[id]/export ERROR:", error);
    return NextResponse.json({ error: "CSV export failed" }, { status: 500 });
  }
}