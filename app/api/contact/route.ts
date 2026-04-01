import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';

const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

// Fallback in-memory storage
const messages: Array<{
  id: string;
  name: string;
  email: string;
  message: string;
  timestamp: string;
}> = [];

async function submitToBackend(data: any) {
  const backendUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

  try {
    const response = await fetch(`${backendUrl}/api/contact`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      throw new Error(`Backend responded with ${response.status}`);
    }

    const result = await response.json();
    console.log('[v0] Successfully submitted to backend:', result);
    return { success: true, data: result.data };
  } catch (error) {
    console.log('[v0] Backend unavailable, using fallback storage:', error);
    return { success: false };
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate the request body
    const validData = contactSchema.parse(body);

    // Try to submit to backend first
    const backendResult = await submitToBackend(validData);

    if (backendResult.success) {
      return NextResponse.json(
        {
          success: true,
          message: 'Message received successfully',
          data: backendResult.data,
          source: 'backend',
        },
        { status: 201 }
      );
    }

    // Fallback: store locally if backend is unavailable
    const newMessage = {
      id: Date.now().toString(),
      ...validData,
      timestamp: new Date().toISOString(),
    };

    messages.push(newMessage);

    console.log('[v0] Message stored in fallback (backend unavailable):', newMessage);

    return NextResponse.json(
      {
        success: true,
        message: 'Message received successfully (stored locally)',
        data: newMessage,
        source: 'fallback',
      },
      { status: 201 }
    );
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        {
          success: false,
          message: 'Validation error',
          errors: error.errors,
        },
        { status: 400 }
      );
    }

    console.error('[v0] Error processing contact form:', error);

    return NextResponse.json(
      {
        success: false,
        message: 'Failed to process request',
      },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json(
    {
      success: true,
      message: 'Contact API endpoint',
      messagesCount: messages.length,
      note: 'This endpoint provides fallback storage. Use backend API for production.',
    },
    { status: 200 }
  );
}
