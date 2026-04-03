import { NextResponse } from "next/server";
// SEARCH API
export async function GET (request) {
    try {
        const query = request.nextUrl.searchParams.get('query');
        if (!query || query.length > 200) {
            return NextResponse.json({ error: 'Invalid query' }, { status: 400 });
        }
        const url = `https://api.themoviedb.org/3/search/multi?query=${encodeURIComponent(query)}`;
        const options = {
            method: 'GET',
            headers: {
                accept: 'application/json',
                Authorization: `Bearer ${process.env.ACCESS_TOKEN}`
            }
        };
        const res = await fetch(url, options);
        if (!res.ok) {
            return NextResponse.json({ error: 'Failed to fetch results' }, { status: res.status });
        }
        const data = await res.json();
        return NextResponse.json({ data });
    } catch {
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}
