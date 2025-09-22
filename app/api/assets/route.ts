import { NextResponse } from 'next/server';
import { db } from '@/db';
import { asset, assetTransaction } from '@/db/schema';
import { eq, and, desc, gte, lte } from 'drizzle-orm';
import { getServerSession } from 'better-auth/node';
import { canManageFinances } from '@/lib/rbac';
import { assetSchema } from '@/lib/validation';

export async function GET(request: Request) {
  try {
    const session = await getServerSession(request);
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Auditors can view assets
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');
    const type = searchParams.get('type');
    const startDate = searchParams.get('startDate');
    const endDate = searchParams.get('endDate');

    const offset = (page - 1) * limit;

    let query = db.select()
      .from(asset)
      .where(eq(asset.userId, session.user.id))
      .orderBy(desc(asset.purchaseDate))
      .limit(limit)
      .offset(offset);

    if (type) {
      query = query.where(eq(asset.type, type));
    }

    if (startDate) {
      query = query.where(gte(asset.purchaseDate, new Date(startDate)));
    }

    if (endDate) {
      query = query.where(lte(asset.purchaseDate, new Date(endDate)));
    }

    const assets = await query;

    return NextResponse.json({
      data: assets,
      pagination: {
        page,
        limit,
        total: assets.length,
      },
    });
  } catch (error) {
    console.error('Error fetching assets:', error);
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
    const validatedData = assetSchema.parse(body);

    const newAsset = await db.insert(asset).values({
      userId: session.user.id,
      name: validatedData.name,
      type: validatedData.type,
      purchaseDate: new Date(validatedData.purchaseDate),
      purchasePrice: validatedData.purchasePrice,
      currentValue: validatedData.currentValue,
      currency: validatedData.currency || 'USD',
      description: validatedData.description,
      location: validatedData.location,
      serialNumber: validatedData.serialNumber,
      warrantyExpiry: validatedData.warrantyExpiry ? new Date(validatedData.warrantyExpiry) : undefined,
      maintenanceSchedule: validatedData.maintenanceSchedule,
      insurancePolicy: validatedData.insurancePolicy,
      depreciationMethod: validatedData.depreciationMethod,
      depreciationRate: validatedData.depreciationRate,
    }).returning();

    return NextResponse.json(newAsset[0], { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: 'Invalid data', details: error.errors }, { status: 400 });
    }
    console.error('Error creating asset:', error);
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
      return NextResponse.json({ error: 'Asset ID is required' }, { status: 400 });
    }

    const body = await request.json();
    const validatedData = assetSchema.parse(body);

    const updatedAsset = await db.update(asset)
      .set({
        name: validatedData.name,
        type: validatedData.type,
        purchaseDate: new Date(validatedData.purchaseDate),
        purchasePrice: validatedData.purchasePrice,
        currentValue: validatedData.currentValue,
        currency: validatedData.currency,
        description: validatedData.description,
        location: validatedData.location,
        serialNumber: validatedData.serialNumber,
        warrantyExpiry: validatedData.warrantyExpiry ? new Date(validatedData.warrantyExpiry) : undefined,
        maintenanceSchedule: validatedData.maintenanceSchedule,
        insurancePolicy: validatedData.insurancePolicy,
        depreciationMethod: validatedData.depreciationMethod,
        depreciationRate: validatedData.depreciationRate,
        updatedAt: new Date(),
      })
      .where(and(
        eq(asset.id, parseInt(id)),
        eq(asset.userId, session.user.id)
      ))
      .returning();

    if (updatedAsset.length === 0) {
      return NextResponse.json({ error: 'Asset not found' }, { status: 404 });
    }

    return NextResponse.json(updatedAsset[0]);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: 'Invalid data', details: error.errors }, { status: 400 });
    }
    console.error('Error updating asset:', error);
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
      return NextResponse.json({ error: 'Asset ID is required' }, { status: 400 });
    }

    // First delete related asset transactions
    await db.delete(assetTransaction)
      .where(eq(assetTransaction.assetId, parseInt(id)));

    // Then delete the asset
    const deletedAsset = await db.delete(asset)
      .where(and(
        eq(asset.id, parseInt(id)),
        eq(asset.userId, session.user.id)
      ))
      .returning();

    if (deletedAsset.length === 0) {
      return NextResponse.json({ error: 'Asset not found' }, { status: 404 });
    }

    return NextResponse.json({ message: 'Asset deleted successfully' });
  } catch (error) {
    console.error('Error deleting asset:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}