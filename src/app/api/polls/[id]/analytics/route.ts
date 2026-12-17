
// import { NextResponse } from "next/server";
// import { prisma } from "@/lib/prisma";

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

//   const url = new URL(req.url);
//   const from = url.searchParams.get("from");
//   const to = url.searchParams.get("to");

//   const dateFilter: { gte?: Date; lte?: Date } = {};

//   if (from && !Number.isNaN(Date.parse(from))) {
//     dateFilter.gte = new Date(from);
//   }

//   if (to && !Number.isNaN(Date.parse(to))) {
//     const end = new Date(to);
//     end.setHours(23, 59, 59, 999);
//     dateFilter.lte = end;
//   }

//   const where = {
//     pollId: params.id,
//     ...(from || to ? { createdAt: dateFilter } : {})
//   };

//   const votes = await prisma.vote.findMany({
//     where,
//     orderBy: { createdAt: "desc" }
//   });

//   const options = JSON.parse(poll.options) as string[];

//   const distribution = options.map(option => ({
//     option,
//     votes: votes.filter(v => v.option === option).length
//   }));

//   const total = votes.length;

//   const activity: Record<string, number> = {};

//   votes.forEach(v => {
//     const day = v.createdAt.toISOString().slice(0, 10);
//     activity[day] = (activity[day] || 0) + 1;
//   });

//   const leading = [...distribution].sort(
//     (a, b) => b.votes - a.votes
//   )[0];

//   return NextResponse.json({
//     total,
//     leading: total ? leading.option : null,
//     status: poll.status,
//     distribution: distribution.map(item => ({
//       ...item,
//       percentage: total ? Math.round(item.votes / total * 100) : 0
//     })),
//     activity: Object.entries(activity).map(([date, count]) => ({
//       date,
//       votes: count
//     })),
//     responses: votes.slice(0, 100).map(v => ({
//       id: v.id,
//       participant: v.participant || "Anonymous",
//       option: v.option,
//       createdAt: v.createdAt
//     }))
//   });
// }


// import { NextResponse } from "next/server";
// import { prisma } from "@/lib/prisma";

// type Context = {
//   params: { id: string };
// };

// export async function GET(
//   request: Request,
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

//     const { searchParams } = new URL(request.url);
//     const page = Math.max(1, Number(searchParams.get("page")) || 1);
//     const limit = Math.min(
//       100,
//       Math.max(1, Number(searchParams.get("limit")) || 10)
//     );

//     const from = searchParams.get("from");
//     const to = searchParams.get("to");

//     const dateFilter: { gte?: Date; lte?: Date } = {};

//     if (from && !Number.isNaN(Date.parse(from))) {
//       dateFilter.gte = new Date(from);
//     }

//     if (to && !Number.isNaN(Date.parse(to))) {
//       const end = new Date(to);
//       end.setHours(23, 59, 59, 999);
//       dateFilter.lte = end;
//     }

//     const where = {
//       pollId: params.id,
//       ...(Object.keys(dateFilter).length
//         ? { createdAt: dateFilter }
//         : {}),
//     };

//     const [totalVotes, grouped, votes, totalResponses] =
//       await Promise.all([
//         prisma.vote.count({ where }),
//         prisma.vote.groupBy({
//           by: ["option"],
//           where,
//           _count: { _all: true },
//         }),
//         prisma.vote.findMany({
//           where,
//           orderBy: { createdAt: "desc" },
//           skip: (page - 1) * limit,
//           take: limit,
//         }),
//         prisma.vote.findMany({
//           where,
//           select: { createdAt: true },
//           orderBy: { createdAt: "asc" },
//         }),
//       ]);

//     const options: string[] = JSON.parse(poll.options);

//     const distribution = options.map((option) => {
//       const item = grouped.find((entry) => entry.option === option);
//       const count = item?._count._all ?? 0;

//       return {
//         option,
//         count,
//         percentage: totalVotes
//           ? Math.round((count / totalVotes) * 100)
//           : 0,
//       };
//     });

//     const activityMap = new Map<string, number>();

//     totalResponses.forEach((vote) => {
//       const date = vote.createdAt.toISOString().slice(0, 10);
//       activityMap.set(date, (activityMap.get(date) || 0) + 1);
//     });

//     const activity = Array.from(activityMap, ([date, count]) => ({
//       date,
//       count,
//     }));

//     const leading = [...distribution].sort(
//       (a, b) => b.count - a.count
//     )[0];

//     return NextResponse.json({
//       poll: {
//         id: poll.id,
//         question: poll.question,
//         status: poll.status,
//       },
//       totalVotes,
//       leadingOption: leading?.count ? leading.option : null,
//       distribution,
//       activity,
//       responses: votes,
//       pagination: {
//         page,
//         limit,
//         total: totalVotes,
//         totalPages: Math.ceil(totalVotes / limit),
//       },
//     });
//   } catch {
//     return NextResponse.json(
//       { error: "Failed to load analytics" },
//       { status: 500 }
//     );
//   }
// }



import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import {
  buildDistribution,
  getLeadingSummary,
  parseDateRange,
  parsePollOptions,
} from "@/lib/poll-helpers";

export const dynamic = "force-dynamic";

type Context = {
  params: { id: string };
};

export async function GET(request: Request, { params }: Context) {
  try {
    const poll = await prisma.poll.findUnique({
      where: { id: params.id },
      select: {
        id: true,
        question: true,
        options: true,
        status: true,
        createdAt: true,
      },
    });

    if (!poll) {
      return NextResponse.json({ error: "Poll not found" }, { status: 404 });
    }

    const { searchParams } = new URL(request.url);
    const rawPage = Number(searchParams.get("page"));
    const rawLimit = Number(searchParams.get("limit"));
    const page = Number.isFinite(rawPage) ? Math.max(1, Math.floor(rawPage)) : 1;
    const limit = Number.isFinite(rawLimit)
      ? Math.min(100, Math.max(1, Math.floor(rawLimit)))
      : 10;

    const from = searchParams.get("from");
    const to = searchParams.get("to");

    const range = parseDateRange(from, to);
    if (!range.ok) {
      return NextResponse.json({ error: range.error }, { status: 400 });
    }

    const where = {
      pollId: params.id,
      ...(Object.keys(range.filter).length ? { createdAt: range.filter } : {}),
    };

    const [totalVotes, grouped, responses, activityRows] = await Promise.all([
      prisma.vote.count({ where }),
      prisma.vote.groupBy({
        by: ["option"],
        where,
        _count: { _all: true },
      }),
      prisma.vote.findMany({
        where,
        orderBy: { createdAt: "desc" },
        skip: (page - 1) * limit,
        take: limit,
        select: {
          id: true,
          participant: true,
          option: true,
          createdAt: true,
        },
      }),
      prisma.vote.findMany({
        where,
        select: { createdAt: true },
        orderBy: { createdAt: "asc" },
      }),
    ]);

    const options = parsePollOptions(poll.options);
    const distribution = buildDistribution(options, grouped, totalVotes);
    const leading = getLeadingSummary(distribution);

    const activityMap = new Map<string, number>();
    activityRows.forEach((vote) => {
      const dateKey = vote.createdAt.toISOString().slice(0, 10);
      activityMap.set(dateKey, (activityMap.get(dateKey) || 0) + 1);
    });

    const activity = Array.from(activityMap, ([date, count]) => ({
      date,
      count,
    }));

    return NextResponse.json({
      poll: {
        id: poll.id,
        question: poll.question,
        status: poll.status,
        createdAt: poll.createdAt,
      },
      totalVotes,
      leadingOption: leading.leadingOption,
      leadingOptions: leading.leadingOptions,
      isTie: leading.isTie,
      leadingCount: leading.leadingCount,
      distribution,
      activity,
      responses,
      pagination: {
        page,
        limit,
        total: totalVotes,
        totalPages: Math.max(1, Math.ceil(totalVotes / limit)),
      },
      appliedFilter: {
        from: from?.trim() || null,
        to: to?.trim() || null,
      },
    });
  } catch (error) {
    console.error("GET /api/polls/[id]/analytics ERROR:", error);
    return NextResponse.json(
      { error: "Failed to load analytics" },
      { status: 500 }
    );
  }
}