import { NextRequest, NextResponse } from 'next/server';

const BACKEND_URL = process.env.BACKEND_URL || 'http://localhost:8000';

export async function POST(request: NextRequest) {
  try {
    const { appName, userId, sessionId } = await request.json();

    // Try to get the session from the backend
    const response = await fetch(`${BACKEND_URL}/apps/${appName}/users/${userId}/sessions/${sessionId}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (response.ok) {
      // Session exists
      return NextResponse.json({ exists: true });
    } else if (response.status === 404) {
      // Session doesn't exist
      return NextResponse.json({ exists: false });
    } else {
      // Other error
      throw new Error(`Backend responded with status: ${response.status}`);
    }
  } catch (error) {
    console.error('Error validating session:', error);
    return NextResponse.json(
      { error: 'Failed to validate session', exists: false },
      { status: 500 }
    );
  }
} 