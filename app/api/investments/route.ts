import { NextResponse } from 'next/server';
import { db } from '@/db';
import { investment, investmentTransaction } from '@/db/schema';
import { eq, and, desc, gte, lte } from 'drizzle-orm';
import { getServerSession } from 'better-auth/node';
import { canManageFinances } from '@/lib/rbac';
import { investmentSchema } from '@/lib/validation';

export async function GET(request: Request) {
  try {
    const session = await getServerSession(request);
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Auditors can view investments
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');
    const type = searchParams.get('type');
    const startDate = searchParams.get('startDate');
    const endDate = searchParams.get('endDate');

    const offset = (page - 1) * limit;

    let query = db.select()
      .from(investment)
      .where(eq(investment.userId, session.user.id))
      .orderBy(desc(investment.purchaseDate))
      .limit(limit)
      .offset(offset);

    if (type) {
      query = query.where(eq(investment.type, type));
    }

    if (startDate) {
      query = query.where(gte(investment.purchaseDate, new Date(startDate)));
    }

    if (endDate) {
      query = query.where(lte(investment.purchaseDate, new Date(endDate)));
    }

    const investments = await query;

    return NextResponse.json({
      data: investments,
      pagination: {
        page,
        limit,
        total: investments.length,
      },
    });
  } catch (error) {
    console.error('Error fetching investments:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const session = await getServerSession(request);
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Check if user can manage finances
    if (!(await canManageFinances(request))) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const body = await request.json();
    const validatedData = investmentSchema.parse(body);

    const newInvestment = await db.insert(investment).values({
      userId: session.user.id,
      name: validatedData.name,
      type: validatedData.type,
      symbol: validatedData.symbol,
      purchaseDate: new Date(validatedData.purchaseDate),
      purchasePrice: validatedData.purchasePrice,
      quantity: validatedData.quantity,
      currentPrice: validatedData.currentPrice,
      currentValue: validatedData.currentValue,
      currency: validatedData.currency || 'USD',
      broker: validatedData.broker,
      description: validatedData.description,
    }).returning();

    return NextResponse.json(newInvestment[0], { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: 'Invalid data', details: error.errors }, { status: 400 });
    }
    console.error('Error creating investment:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    const session = await getServerSession(request);
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Check if user can manage finances
    if (!(await canManageFinances(request))) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    if (!id) {
      return NextResponse.json({ error: 'Investment ID is required' }, { status: 400 });
    }

    const body = await request.json();
    const validatedData = investmentSchema.parse(body);

    const updatedInvestment = await db.update(investment)
      .set({
        name: validatedData.name,
        type: validatedData.type,
        symbol: validatedData.symbol,
        purchaseDate: new Date(validatedData.purchaseDate),
        purchasePrice: validatedData.purchasePrice,
        quantity: validatedData.quantity,
        currentPrice: validatedData.currentPrice,
        currentValue: validatedData.currentValue,
        currency: validatedData.currency,
        broker: validatedData.broker,
        description: validatedData.description,
        updatedAt: new Date(),
      })
      .where(and(
        eq(investment.id, parseInt(id)),
        eq(investment.userId, session.user.id)
      ))
      .returning();

    if (updatedInvestment.length === 0) {
      return NextResponse.json({ error: 'Investment not found' }, { status: 404 });
    }

    return NextResponse.json(updatedInvestment[0]);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: 'Invalid data', details: error.errors }, { status: 400 });
    }
    console.error('Error updating investment:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    const session = await getServerSession(request);
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Check if user can manage finances
    if (!(await canManageFinances(request))) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    if (!id) {
      return NextResponse.json({ error: 'Investment ID is required' }, { status: 400 });
    }

    // First delete related investment transactions
    await db.delete(investmentTransaction)
      .where(eq(investmentTransaction.investmentId, parseInt(id)));

    // Then delete the investment
    const deletedInvestment = await db.delete(investment)
      .where(and(
        eq(investment.id, parseInt(id)),
        eq(investment.userId, session.user.id)
      ))
      .returning();

    if (deletedInvestment.length === 0) {
      return NextResponse.json({ error: 'Investment not found' }, { status: 404 });
    }

    return NextResponse.json({ message: 'Investment deleted successfully' });
  } catch (error) {
    console.error('Error deleting investment:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}