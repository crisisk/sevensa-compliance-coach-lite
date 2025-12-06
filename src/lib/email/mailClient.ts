import nodemailer from 'nodemailer';
import { RiskLevel } from '../risk/riskEngine';
import { ChecklistItem } from '../checklist/checklistResolver';

export interface EmailSummaryData {
  companyName: string;
  email: string;
  productDescription: string;
  riskLevel: RiskLevel;
  riskScore: number;
  riskExplanation: string;
  checklistItems: ChecklistItem[];
  assessmentId: string;
}

class MailClient {
  private transporter: nodemailer.Transporter | null = null;

  constructor() {
    if (
      process.env.SMTP_HOST &&
      process.env.SMTP_USER &&
      process.env.SMTP_PASSWORD
    ) {
      this.transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: parseInt(process.env.SMTP_PORT || '587'),
        secure: process.env.SMTP_PORT === '465',
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASSWORD,
        },
      });
    }
  }

  async sendSummary(data: EmailSummaryData): Promise<{ success: boolean; error?: string }> {
    if (!this.transporter) {
      return {
        success: false,
        error: 'Email is niet geconfigureerd. Neem contact op met de beheerder.',
      };
    }

    const html = this.generateSummaryHTML(data);
    const text = this.generateSummaryText(data);

    try {
      await this.transporter.sendMail({
        from: process.env.SMTP_FROM || 'noreply@sevensa.nl',
        to: data.email,
        subject: `Uw Sevensa Compliance Risicoscan Resultaat - ${data.riskLevel} Risico`,
        text,
        html,
      });

      return { success: true };
    } catch (error) {
      console.error('Email Send Error:', error);
      return {
        success: false,
        error: 'Er is een fout opgetreden bij het verzenden van de email.',
      };
    }
  }

  private generateSummaryHTML(data: EmailSummaryData): string {
    const riskColor =
      data.riskLevel === 'LOW' ? '#10B981' : data.riskLevel === 'MEDIUM' ? '#F59E0B' : '#EF4444';

    const checklistHTML = data.checklistItems
      .map(
        (item) => `
      <li style="margin-bottom: 12px;">
        <strong>${item.title}</strong><br/>
        <span style="color: #6B7280;">${item.description}</span>
      </li>
    `
      )
      .join('');

    return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Uw Compliance Risicoscan Resultaat</title>
</head>
<body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; line-height: 1.6; color: #1F2937; background-color: #F9FAFB; margin: 0; padding: 0;">
  <div style="max-width: 600px; margin: 0 auto; background-color: #FFFFFF; padding: 40px 20px;">
    <!-- Header -->
    <div style="text-align: center; margin-bottom: 30px;">
      <h1 style="color: #00A896; margin: 0; font-size: 28px;">Sevensa Compliance Coach</h1>
      <p style="color: #6B7280; margin: 10px 0 0 0;">Uw Risicoscan Resultaat</p>
    </div>

    <!-- Company Info -->
    <div style="background-color: #F3F4F6; padding: 20px; border-radius: 8px; margin-bottom: 30px;">
      <h2 style="margin: 0 0 10px 0; font-size: 18px; color: #1F2937;">Bedrijfsgegevens</h2>
      <p style="margin: 5px 0;"><strong>Bedrijf:</strong> ${data.companyName}</p>
      <p style="margin: 5px 0;"><strong>Product:</strong> ${data.productDescription}</p>
    </div>

    <!-- Risk Score -->
    <div style="background-color: ${riskColor}15; border-left: 4px solid ${riskColor}; padding: 20px; border-radius: 8px; margin-bottom: 30px;">
      <h2 style="margin: 0 0 10px 0; font-size: 18px; color: ${riskColor};">
        Risicoscore: ${data.riskScore}/100 (${data.riskLevel})
      </h2>
      <p style="margin: 0; color: #1F2937;">${data.riskExplanation}</p>
    </div>

    <!-- Checklist -->
    <div style="margin-bottom: 30px;">
      <h2 style="margin: 0 0 15px 0; font-size: 18px; color: #1F2937;">Aanbevolen Acties</h2>
      <ul style="padding-left: 20px; margin: 0;">
        ${checklistHTML}
      </ul>
    </div>

    <!-- CTA -->
    <div style="text-align: center; margin-top: 40px; padding-top: 30px; border-top: 1px solid #E5E7EB;">
      <p style="margin: 0 0 20px 0; color: #6B7280;">
        Wilt u uw compliance volledig automatiseren?
      </p>
      <a href="https://psra.nl/demo" style="display: inline-block; background-color: #00A896; color: #FFFFFF; padding: 12px 30px; text-decoration: none; border-radius: 6px; font-weight: 600;">
        Plan een PSRA Demo
      </a>
      <p style="margin: 20px 0 0 0; font-size: 14px; color: #9CA3AF;">
        Of bekijk uw volledige resultaten online:<br/>
        <a href="${process.env.NEXT_PUBLIC_APP_URL}/results/${data.assessmentId}" style="color: #00A896;">
          ${process.env.NEXT_PUBLIC_APP_URL}/results/${data.assessmentId}
        </a>
      </p>
    </div>

    <!-- Footer -->
    <div style="text-align: center; margin-top: 40px; padding-top: 20px; border-top: 1px solid #E5E7EB; font-size: 12px; color: #9CA3AF;">
      <p style="margin: 5px 0;">© 2026 Sevensa. Alle rechten voorbehouden.</p>
      <p style="margin: 5px 0;">Deze tool biedt algemene informatie en geen juridisch advies.</p>
      <p style="margin: 5px 0;">
        <a href="https://sevensa.nl" style="color: #00A896; text-decoration: none;">sevensa.nl</a> |
        <a href="https://psra.nl" style="color: #00A896; text-decoration: none;">psra.nl</a>
      </p>
    </div>
  </div>
</body>
</html>
    `;
  }

  private generateSummaryText(data: EmailSummaryData): string {
    const checklistText = data.checklistItems
      .map((item, index) => `${index + 1}. ${item.title}\n   ${item.description}`)
      .join('\n\n');

    return `
SEVENSA COMPLIANCE COACH - RISICOSCAN RESULTAAT

Bedrijfsgegevens:
- Bedrijf: ${data.companyName}
- Product: ${data.productDescription}

Risicoscore: ${data.riskScore}/100 (${data.riskLevel})

${data.riskExplanation}

Aanbevolen Acties:
${checklistText}

---

Wilt u uw compliance volledig automatiseren?
Plan een PSRA Demo: https://psra.nl/demo

Bekijk uw volledige resultaten online:
${process.env.NEXT_PUBLIC_APP_URL}/results/${data.assessmentId}

---

© 2026 Sevensa. Alle rechten voorbehouden.
Deze tool biedt algemene informatie en geen juridisch advies.

sevensa.nl | psra.nl
    `;
  }
}

export const mailClient = new MailClient();
