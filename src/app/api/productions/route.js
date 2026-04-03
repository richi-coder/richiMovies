import { NextResponse } from "next/server";
// PRODUCTIONS API
export async function GET (request) {
    try {
        const mediatype = request.nextUrl.searchParams.get('mediatype');
        if (!mediatype || !['movie', 'tv'].includes(mediatype)) {
            return NextResponse.json({ error: 'Invalid mediatype' }, { status: 400 });
        }
        const url = `https://api.themoviedb.org/3/discover/${mediatype}?page=1&language=en-US&primary_release_year=${new Date().getFullYear()}&sort_by=popularity.desc`;
        const options = {
            method: 'GET',
            headers: {
                accept: 'application/json',
                Authorization: `Bearer ${process.env.ACCESS_TOKEN}`
            }
        };
        const res = await fetch(url, options);
        if (!res.ok) {
            return NextResponse.json({ error: 'Failed to fetch productions' }, { status: res.status });
        }
        const data = await res.json();
        return NextResponse.json(data);
    } catch {
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}
