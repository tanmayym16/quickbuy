import { NextRequest, NextResponse } from 'next/server';
import { vendors } from '@/lib/mock-data';
import type { Vendor } from '@/lib/types';

export async function POST(request: NextRequest) {
  try {
    const body: { name: string } = await request.json();
    const { name } = body;

    if (!name) {
      return NextResponse.json({ message: 'Vendor name is required' }, { status: 400 });
    }
    
    if (vendors.some(v => v.name.toLowerCase() === name.toLowerCase())) {
        return NextResponse.json({ message: 'Vendor with this name already exists' }, { status: 409 });
    }

    const newVendor: Vendor = {
      id: vendors.length + 1,
      name,
    };

    vendors.push(newVendor);

    return NextResponse.json(newVendor, { status: 201 });
  } catch (error) {
    return NextResponse.json({ message: 'Failed to add vendor' }, { status: 500 });
  }
}
