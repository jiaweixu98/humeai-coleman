import { getHumeAccessToken } from "@/utils/getHumeAccessToken";
import { NextResponse } from "next/server";

// Disable caching for this API route
export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function GET() {
  console.log('🔑 [API] get-token endpoint called');
  
  try {
    console.log('🔑 [API] Fetching Hume access token...');
    const accessToken = await getHumeAccessToken();
    
    console.log('🔑 [API] Token fetched:', {
      success: !!accessToken,
      tokenLength: accessToken?.length,
      tokenPreview: accessToken?.substring(0, 20) + '...'
    });
    
    if (!accessToken) {
      console.error('🔑 [API] ❌ No access token returned');
      return NextResponse.json(
        { error: "Unable to get access token" },
        { status: 500 }
      );
    }

    return NextResponse.json({ accessToken });
  } catch (error) {
    console.error("🔑 [API] ❌ Error fetching access token:", error);
    return NextResponse.json(
      { error: "Failed to fetch access token", details: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
}

