import { revalidateTag } from "next/cache";
import { type NextRequest, NextResponse } from "next/server";
import { parseBody } from "next-sanity/webhook";

type WebhookBody = { _type?: string };

export async function POST(req: NextRequest) {
  try {
    const { isValidSignature, body } = await parseBody<WebhookBody>(
      req,
      process.env.SANITY_REVALIDATE_SECRET,
      true, // attendi la consistenza del Content Lake prima di invalidare
    );

    if (!isValidSignature) {
      return new Response("Invalid signature", { status: 401 });
    }
    if (!body?._type) {
      return new Response("Missing _type", { status: 400 });
    }

    if (body._type === "event") revalidateTag("eventi", "max");
    if (body._type === "promotion") revalidateTag("promozioni", "max");

    return NextResponse.json({ revalidated: body._type });
  } catch (err) {
    return new Response((err as Error).message, { status: 500 });
  }
}
