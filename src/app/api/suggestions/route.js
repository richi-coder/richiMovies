import { NextResponse } from "next/server";
// SUGGESTIONS API
export async function GET () {
    try {
        const url = 'https://api.themoviedb.org/3/trending/all/day?language=en-US';
        const options = {
            method: 'GET',
            headers: {
                accept: 'application/json',
                Authorization: `Bearer ${process.env.ACCESS_TOKEN}`
            }
        };
        const res = await fetch(url, options);
        if (!res.ok) {
            return NextResponse.json({ error: 'Failed to fetch suggestions' }, { status: res.status });
        }
        const data = await res.json();
        return NextResponse.json({ data });
    } catch {
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}
