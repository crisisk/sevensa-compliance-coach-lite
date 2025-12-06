import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/db/prisma';
import { aiClient } from '@/lib/ai/aiClient';

export async function POST(request: NextRequest) {
  try {
    const { assessmentId, message } = await request.json();

    if (!assessmentId || !message) {
      return NextResponse.json(
        { error: 'assessmentId en message zijn verplicht' },
        { status: 400 }
      );
    }

    // Verify assessment exists
    const assessment = await prisma.assessment.findUnique({
      where: { id: assessmentId },
    });

    if (!assessment) {
      return NextResponse.json(
        { error: 'Assessment niet gevonden' },
        { status: 404 }
      );
    }

    // Save user message
    await prisma.chatMessage.create({
      data: {
        assessmentId,
        role: 'USER',
        content: message,
      },
    });

    // Get chat history
    const history = await prisma.chatMessage.findMany({
      where: { assessmentId },
      orderBy: { createdAt: 'asc' },
      take: 20, // Limit to last 20 messages
    });

    // Convert to AI format
    const messages = history.map((msg) => ({
      role: msg.role.toLowerCase() as 'user' | 'assistant' | 'system',
      content: msg.content,
    }));

    // Get AI response
    const aiResponse = await aiClient.chat(messages);

    if (aiResponse.error) {
      return NextResponse.json(
        { error: aiResponse.error },
        { status: 500 }
      );
    }

    // Save assistant message
    await prisma.chatMessage.create({
      data: {
        assessmentId,
        role: 'ASSISTANT',
        content: aiResponse.message,
      },
    });

    return NextResponse.json({
      message: aiResponse.message,
    });
  } catch (error) {
    console.error('Chat API Error:', error);
    return NextResponse.json(
      { error: 'Er is een fout opgetreden bij het verwerken van uw vraag.' },
      { status: 500 }
    );
  }
}
