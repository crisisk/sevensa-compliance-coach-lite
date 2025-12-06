import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/db/prisma';
import { mailClient } from '@/lib/email/mailClient';
import { getChecklistForRiskLevel } from '@/lib/checklist/checklistResolver';

export async function POST(request: NextRequest) {
  try {
    const { assessmentId } = await request.json();

    if (!assessmentId) {
      return NextResponse.json(
        { error: 'assessmentId is verplicht' },
        { status: 400 }
      );
    }

    // Get assessment with lead
    const assessment = await prisma.assessment.findUnique({
      where: { id: assessmentId },
      include: { lead: true },
    });

    if (!assessment) {
      return NextResponse.json(
        { error: 'Assessment niet gevonden' },
        { status: 404 }
      );
    }

    // Get checklist
    const checklistItems = await getChecklistForRiskLevel(assessment.riskLevel);

    // Send email
    const result = await mailClient.sendSummary({
      companyName: assessment.lead.companyName,
      email: assessment.lead.email,
      productDescription: assessment.productDescription,
      riskLevel: assessment.riskLevel,
      riskScore: assessment.riskScore,
      riskExplanation: assessment.riskExplanation || '',
      checklistItems,
      assessmentId: assessment.id,
    });

    if (!result.success) {
      return NextResponse.json(
        { error: result.error },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Email succesvol verzonden',
    });
  } catch (error) {
    console.error('Send Summary API Error:', error);
    return NextResponse.json(
      { error: 'Er is een fout opgetreden bij het verzenden van de email.' },
      { status: 500 }
    );
  }
}
