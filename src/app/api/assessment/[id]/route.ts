import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/db/prisma';
import { getChecklistForRiskLevel } from '@/lib/checklist/checklistResolver';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const assessment = await prisma.assessment.findUnique({
      where: { id },
      include: {
        lead: {
          select: {
            companyName: true,
            email: true,
          },
        },
      },
    });

    if (!assessment) {
      return NextResponse.json(
        { error: 'Assessment niet gevonden' },
        { status: 404 }
      );
    }

    // Get checklist
    const checklist = await getChecklistForRiskLevel(assessment.riskLevel);

    // Get chat history
    const chatHistory = await prisma.chatMessage.findMany({
      where: { assessmentId: id },
      orderBy: { createdAt: 'asc' },
      select: {
        role: true,
        content: true,
        createdAt: true,
      },
    });

    return NextResponse.json({
      assessment,
      checklist,
      chatHistory,
    });
  } catch (error) {
    console.error('Assessment API Error:', error);
    return NextResponse.json(
      { error: 'Er is een fout opgetreden' },
      { status: 500 }
    );
  }
}
