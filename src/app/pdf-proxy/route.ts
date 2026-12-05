import { NextRequest, NextResponse } from 'next/server';

/**
 * Same-origin PDF proxy for the in-app PDF viewer.
 * Avoids Cloudinary CORS / Content-Disposition / X-Frame-Options issues in production.
 */
export async function GET(request: NextRequest) {
  const url = request.nextUrl.searchParams.get('url');

  if (!url) {
    return NextResponse.json({ error: 'Missing url parameter' }, { status: 400 });
  }

  let parsed: URL;
  try {
    parsed = new URL(url);
  } catch {
    return NextResponse.json({ error: 'Invalid url parameter' }, { status: 400 });
  }

  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
    return NextResponse.json({ error: 'Unsupported protocol' }, { status: 400 });
  }

  // Restrict proxy to trusted storage hosts
  const allowedHosts = ['res.cloudinary.com', 'cloudinary.com'];
  const isAllowed = allowedHosts.some(
    (host) => parsed.hostname === host || parsed.hostname.endsWith(`.${host}`)
  );

  if (!isAllowed) {
    return NextResponse.json({ error: 'Host not allowed' }, { status: 403 });
  }

  try {
    const upstream = await fetch(parsed.toString(), {
      cache: 'no-store',
    });

    if (!upstream.ok) {
      return NextResponse.json(
        { error: `Failed to fetch PDF (${upstream.status})` },
        { status: upstream.status }
      );
    }

    const buffer = await upstream.arrayBuffer();

    return new NextResponse(buffer, {
      status: 200,
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': 'inline',
        'Cache-Control': 'public, max-age=3600',
      },
    });
  } catch (err: any) {
    console.error('PDF proxy error:', err);
    return NextResponse.json(
      { error: err?.message || 'Failed to proxy PDF' },
      { status: 502 }
    );
  }
}
