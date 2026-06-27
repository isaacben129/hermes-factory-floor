import { NextResponse } from "next/server";
import fs from 'fs';
import path from 'path';

export async function GET() {
  try {
    const archivePath = '/opt/data/research/archive.json';
    const synthesisPath = '/opt/data/research-synthesis-2026-06-27.md';
    
    let archive = [];
    let synthesis = null;
    
    try {
      const raw = fs.readFileSync(archivePath, 'utf-8');
      archive = JSON.parse(raw);
    } catch {
      // No archive yet
    }
    
    try {
      synthesis = fs.readFileSync(synthesisPath, 'utf-8');
    } catch {
      // No synthesis yet
    }
    
    return NextResponse.json({ archive, synthesis });
  } catch (error: any) {
    return NextResponse.json({ status: "error", message: error?.message || "Unknown error" }, { status: 500 });
  }
}
