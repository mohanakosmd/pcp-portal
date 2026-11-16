import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Queries the public CMS NPPES NPI registry directly. The previous proxy
// target (the npiSearch Cloud Function) is no longer reachable, and the
// upstream registry needs no credentials.
const NPPES_URL = "https://npiregistry.cms.hhs.gov/api/";

type NppesAddress = {
  address_purpose?: string;
  city?: string;
  state?: string;
  postal_code?: string;
  telephone_number?: string;
};

type NppesResult = {
  number?: string | number;
  basic?: {
    first_name?: string;
    last_name?: string;
    organization_name?: string;
    credential?: string;
  };
  taxonomies?: { desc?: string; primary?: boolean }[];
  addresses?: NppesAddress[];
};

function mapAddress(addr: NppesAddress | undefined) {
  if (!addr) return undefined;
  return {
    city: addr.city,
    state: addr.state,
    postalCode: addr.postal_code?.slice(0, 5),
    phone: addr.telephone_number,
  };
}

function mapResult(r: NppesResult) {
  const basic = r.basic ?? {};
  const firstName = basic.first_name?.trim();
  const lastName = basic.last_name?.trim();
  const fullName =
    basic.organization_name?.trim() ||
    [firstName, lastName].filter(Boolean).join(" ") ||
    undefined;
  const primaryTax = r.taxonomies?.find((t) => t.primary) ?? r.taxonomies?.[0];
  const byPurpose = (p: string) =>
    r.addresses?.find((a) => a.address_purpose === p);
  return {
    npi: String(r.number ?? ""),
    firstName,
    lastName,
    fullName,
    credential: basic.credential,
    specialty: primaryTax?.desc,
    practiceAddress: mapAddress(byPurpose("LOCATION") ?? r.addresses?.[0]),
    mailingAddress: mapAddress(byPurpose("MAILING")),
  };
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const firstName = (searchParams.get("first_name") ?? "").trim();
  const lastName = (searchParams.get("last_name") ?? "").trim();
  const state = (searchParams.get("state") ?? "").trim();
  const number = (searchParams.get("number") ?? "").replace(/\D/g, "");
  const limit = (searchParams.get("limit") ?? "").trim() || "10";

  if (number) {
    if (number.length !== 10) {
      return NextResponse.json(
        { error: "Enter a valid 10-digit NPI number." },
        { status: 400 }
      );
    }
  } else if (!firstName && !lastName) {
    return NextResponse.json(
      { error: "Enter a first or last name to search." },
      { status: 400 }
    );
  }

  const params = new URLSearchParams({ version: "2.1", limit });
  if (number) {
    params.set("number", number);
  } else {
    if (firstName) {
      params.set("first_name", firstName);
      params.set("use_first_name_alias", "True");
    }
    if (lastName) params.set("last_name", lastName);
    if (state) params.set("state", state);
  }

  try {
    const res = await fetch(`${NPPES_URL}?${params.toString()}`, {
      headers: { Accept: "application/json" },
      cache: "no-store",
    });
    const text = await res.text();
    let data: { results?: NppesResult[] } | null = null;
    try {
      data = JSON.parse(text);
    } catch {
      data = null;
    }
    if (!res.ok || !data) {
      return NextResponse.json(
        { error: "NPI registry search failed. Please try again." },
        { status: 502 }
      );
    }
    const results = (data.results ?? []).map(mapResult);
    return NextResponse.json({ results });
  } catch (err) {
    console.error("[npi-search] error:", err);
    return NextResponse.json(
      { error: "Could not reach the NPI registry. Please try again." },
      { status: 502 }
    );
  }
}
