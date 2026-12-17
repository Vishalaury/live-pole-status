/
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

type Context = {
  params: { id: string };
};

function csvEscape(value: string) {
  return `"${value.replace(/"/g, '""')}"`;
}

export async function GET(
  _request: Request,
  { params }: Context
) {
  try {
    const poll = await prisma.poll.findUnique({
      where: { id: params.id },
    });

    if (!poll) {
      return NextResponse.json(
        { error: "Poll not found" },
        { status: 404 }
      );
    }

    const votes = await prisma.vote.findMany({
      where: { pollId: params.id },
      orderBy: { createdAt: "desc" },
    });

    const rows = [
      ["Participant", "Selected Option", "Session ID", "Created At"],
      ...votes.map((vote) => [
        vote.participant || "Anonymous",
        vote.option,
        vote.sessionId,
        vote.createdAt.toISOString(),
      ]),
    ];

    const csv = rows
      .map((row) => row.map(csvEscape).join(","))
      .join("\r\n");

    return new NextResponse("\uFEFF" + csv, {
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="poll-${params.id}-responses.csv"`,
      },
    });
  } catch {
    return NextResponse.json(
      { error: "CSV export failed" },
      { status: 500 }
    );
  }
}
