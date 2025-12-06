import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/db/prisma';

// Simple auth check
function checkAuth(request: NextRequest): boolean {
  const authHeader = request.headers.get('authorization');
  if (!authHeader) return false;

  const password = authHeader.replace('Bearer ', '');
  return password === process.env.COACH_ADMIN_PASSWORD;
}

export async function GET(request: NextRequest) {
  if (!checkAuth(request)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const items = await prisma.checklistItem.findMany({
      orderBy: [{ riskLevel: 'asc' }, { sortOrder: 'asc' }],
    });

    return NextResponse.json({ items });
  } catch (error) {
    console.error('Admin Checklist GET Error:', error);
    return NextResponse.json(
      { error: 'Er is een fout opgetreden' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  if (!checkAuth(request)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const data = await request.json();
    const { id, riskLevel, title, description, sortOrder, active } = data;

    if (id) {
      // Update existing
      const item = await prisma.checklistItem.update({
        where: { id },
        data: { riskLevel, title, description, sortOrder, active },
      });
      return NextResponse.json({ item });
    } else {
      // Create new
      const item = await prisma.checklistItem.create({
        data: { riskLevel, title, description, sortOrder, active },
      });
      return NextResponse.json({ item });
    }
  } catch (error) {
    console.error('Admin Checklist POST Error:', error);
    return NextResponse.json(
      { error: 'Er is een fout opgetreden' },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  if (!checkAuth(request)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json(
        { error: 'ID is verplicht' },
        { status: 400 }
      );
    }

    await prisma.checklistItem.delete({
      where: { id },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Admin Checklist DELETE Error:', error);
    return NextResponse.json(
      { error: 'Er is een fout opgetreden' },
      { status: 500 }
    );
  }
}
