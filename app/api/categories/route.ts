import { NextResponse } from 'next/server';
import { db } from '@/db';
import { category } from '@/db/schema';
import { eq, and, desc } from 'drizzle-orm';
import { getServerSession } from 'better-auth/node';
import { canManageFinances } from '@/lib/rbac';
import { categorySchema } from '@/lib/validation';

export async function GET(request: Request) {
  try {
    const session = await getServerSession(request);
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Auditors can view categories
    const { searchParams } = new URL(request.url);
    const type = searchParams.get('type');

    let query = db.select()
      .from(category)
      .orderBy(desc(category.createdAt));

    if (type) {
      query = query.where(eq(category.type, type as 'income' | 'expense'));
    }

    const categories = await query;

    return NextResponse.json(categories);
  } catch (error) {
    console.error('Error fetching categories:', error);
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
    const validatedData = categorySchema.parse(body);

    // Check if category already exists
    const existingCategory = await db.select()
      .from(category)
      .where(and(
        eq(category.name, validatedData.name),
        eq(category.type, validatedData.type)
      ));

    if (existingCategory.length > 0) {
      return NextResponse.json({ error: 'Category already exists' }, { status: 400 });
    }

    const newCategory = await db.insert(category).values({
      name: validatedData.name,
      type: validatedData.type,
      description: validatedData.description,
    }).returning();

    return NextResponse.json(newCategory[0], { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: 'Invalid data', details: error.errors }, { status: 400 });
    }
    console.error('Error creating category:', error);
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
      return NextResponse.json({ error: 'Category ID is required' }, { status: 400 });
    }

    const body = await request.json();
    const validatedData = categorySchema.parse(body);

    const updatedCategory = await db.update(category)
      .set({
        name: validatedData.name,
        type: validatedData.type,
        description: validatedData.description,
        updatedAt: new Date(),
      })
      .where(eq(category.id, parseInt(id)))
      .returning();

    if (updatedCategory.length === 0) {
      return NextResponse.json({ error: 'Category not found' }, { status: 404 });
    }

    return NextResponse.json(updatedCategory[0]);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: 'Invalid data', details: error.errors }, { status: 400 });
    }
    console.error('Error updating category:', error);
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
      return NextResponse.json({ error: 'Category ID is required' }, { status: 400 });
    }

    const deletedCategory = await db.delete(category)
      .where(eq(category.id, parseInt(id)))
      .returning();

    if (deletedCategory.length === 0) {
      return NextResponse.json({ error: 'Category not found' }, { status: 404 });
    }

    return NextResponse.json({ message: 'Category deleted successfully' });
  } catch (error) {
    console.error('Error deleting category:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}