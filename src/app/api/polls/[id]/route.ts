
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



import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { pollSchema } from "@/lib/validation";

type Context = {
  params: { id: string };
};

export async function GET(
  _request: Request,
  { params }: Context
) {
  try {
    const poll = await prisma.poll.findUnique({
      where: { id: params.id },
      include: {
        _count: { select: { votes: true } },
      },
    });

    if (!poll) {
      return NextResponse.json(
        { error: "Poll not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      ...poll,
      options: JSON.parse(poll.options),
      theme: JSON.parse(poll.theme),
      totalVotes: poll._count.votes,
    });
  } catch {
    return NextResponse.json(
      { error: "Failed to fetch poll" },
      { status: 500 }
    );
  }
}

export async function PATCH(
  request: Request,
  { params }: Context
) {
  try {
    const body = await request.json();
    const parsed = pollSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid poll data", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const existing = await prisma.poll.findUnique({
      where: { id: params.id },
    });

    if (!existing) {
      return NextResponse.json(
        { error: "Poll not found" },
        { status: 404 }
      );
    }

    const { question, options, status, theme } = parsed.data;

    const updated = await prisma.poll.update({
      where: { id: params.id },
      data: {
        question,
        options: JSON.stringify(options),
        status,
        theme: JSON.stringify(theme),
      },
    });

    return NextResponse.json({
      ...updated,
      options,
      theme,
    });
  } catch {
    return NextResponse.json(
      { error: "Failed to update poll" },
      { status: 500 }
    );
  }
}
