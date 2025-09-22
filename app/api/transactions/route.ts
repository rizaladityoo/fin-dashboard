import { NextResponse } from 'next/server';
import { db } from '@/db';
import { transaction, category } from '@/db/schema';
import { eq, and, desc, gte, lte } from 'drizzle-orm';
import { getServerSession } from 'better-auth/node';
import { canManageFinances } from '@/lib/rbac';
import { transactionSchema } from '@/lib/validation';

export async function GET(request: Request) {
  try {
    const session = await getServerSession(request);
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Auditors can only view, not manage
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');
    const type = searchParams.get('type');
    const categoryId = searchParams.get('categoryId');
    const startDate = searchParams.get('startDate');
    const endDate = searchParams.get('endDate');

    const offset = (page - 1) * limit;

    let query = db.select({
      id: transaction.id,
      categoryId: transaction.categoryId,
      categoryName: category.name,
      type: transaction.type,
      amount: transaction.amount,
      currency: transaction.currency,
      description: transaction.description,
      date: transaction.date,
      receiptUrl: transaction.receiptUrl,
      isApproved: transaction.isApproved,
      createdAt: transaction.createdAt,
      updatedAt: transaction.updatedAt,
    })
    .from(transaction)
    .leftJoin(category, eq(transaction.categoryId, category.id))
    .where(eq(transaction.userId, session.user.id))
    .orderBy(desc(transaction.date))
    .limit(limit)
    .offset(offset);

    if (type) {
      query = query.where(eq(transaction.type, type as 'income' | 'expense'));
    }

    if (categoryId) {
      query = query.where(eq(transaction.categoryId, parseInt(categoryId)));
    }

    if (startDate) {
      query = query.where(gte(transaction.date, new Date(startDate)));
    }

    if (endDate) {
      query = query.where(lte(transaction.date, new Date(endDate)));
    }

    const transactions = await query;

    return NextResponse.json({
      data: transactions,
      pagination: {
        page,
        limit,
        total: transactions.length,
      },
    });
  } catch (error) {
    console.error('Error fetching transactions:', error);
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
    const validatedData = transactionSchema.parse(body);

    const newTransaction = await db.insert(transaction).values({
      userId: session.user.id,
      categoryId: validatedData.categoryId,
      type: validatedData.type,
      amount: validatedData.amount,
      currency: validatedData.currency || 'USD',
      description: validatedData.description,
      date: validatedData.date ? new Date(validatedData.date) : new Date(),
      receiptUrl: validatedData.receiptUrl,
    }).returning();

    return NextResponse.json(newTransaction[0], { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: 'Invalid data', details: error.errors }, { status: 400 });
    }
    console.error('Error creating transaction:', error);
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
      return NextResponse.json({ error: 'Transaction ID is required' }, { status: 400 });
    }

    const body = await request.json();
    const validatedData = transactionSchema.parse(body);

    const updatedTransaction = await db.update(transaction)
      .set({
        categoryId: validatedData.categoryId,
        type: validatedData.type,
        amount: validatedData.amount,
        currency: validatedData.currency,
        description: validatedData.description,
        date: validatedData.date ? new Date(validatedData.date) : undefined,
        receiptUrl: validatedData.receiptUrl,
        updatedAt: new Date(),
      })
      .where(and(
        eq(transaction.id, parseInt(id)),
        eq(transaction.userId, session.user.id)
      ))
      .returning();

    if (updatedTransaction.length === 0) {
      return NextResponse.json({ error: 'Transaction not found' }, { status: 404 });
    }

    return NextResponse.json(updatedTransaction[0]);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: 'Invalid data', details: error.errors }, { status: 400 });
    }
    console.error('Error updating transaction:', error);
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
      return NextResponse.json({ error: 'Transaction ID is required' }, { status: 400 });
    }

    const deletedTransaction = await db.delete(transaction)
      .where(and(
        eq(transaction.id, parseInt(id)),
        eq(transaction.userId, session.user.id)
      ))
      .returning();

    if (deletedTransaction.length === 0) {
      return NextResponse.json({ error: 'Transaction not found' }, { status: 404 });
    }

    return NextResponse.json({ message: 'Transaction deleted successfully' });
  } catch (error) {
    console.error('Error deleting transaction:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}