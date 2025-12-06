import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/db/prisma';
import { calculateRisk } from '@/lib/risk/riskEngine';
import { ScanFormData } from '@/lib/types/scan';

export async function POST(request: NextRequest) {
  try {
    const data: ScanFormData = await request.json();

    // Create Lead
    const lead = await prisma.lead.create({
      data: {
        companyName: data.companyName,
        email: data.email,
        country: data.country,
        sector: data.sector,
        notes: data.notes,
        wantsPsraFollowup: data.wantsPsraFollowup,
      },
    });

    // Calculate risk
    const riskAssessment = calculateRisk({
      hsCodeKnown: data.hsCodeKnown,
      tradeFlow: data.tradeFlow,
      originCountries: data.originCountries,
      destinationCountries: data.destinationCountries,
      cbamIndicator: data.cbamIndicator,
      annualValueEstimate: data.annualValueEstimate,
    });

    // Create Assessment
    const assessment = await prisma.assessment.create({
      data: {
        leadId: lead.id,
        productDescription: data.productDescription,
        hsCode: data.hsCode,
        hsCodeKnown: data.hsCodeKnown,
        tradeFlow: data.tradeFlow,
        originCountries: data.originCountries,
        destinationCountries: data.destinationCountries,
        materials: data.materials,
        cbamIndicator: data.cbamIndicator,
        annualValueEstimate: data.annualValueEstimate
          ? parseFloat(data.annualValueEstimate.toString())
          : null,
        riskScore: riskAssessment.score,
        riskLevel: riskAssessment.level,
        riskExplanation: riskAssessment.explanation,
      },
    });

    return NextResponse.json({
      success: true,
      assessmentId: assessment.id,
    });
  } catch (error) {
    console.error('Scan API Error:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Er is een fout opgetreden bij het verwerken van uw scan.',
      },
      { status: 500 }
    );
  }
}
