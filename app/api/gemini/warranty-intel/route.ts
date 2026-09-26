import { GoogleGenAI, Type } from '@google/genai';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { productName, brand, category, warrantyText } = body;

    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return NextResponse.json({
        success: true,
        isSimulated: true,
        intel: getFallbackIntel(productName, brand),
      });
    }

    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });

    const systemInstruction = `You are AssureOne's Warranty Intelligence parser.
Analyze warranty terms and standard consumer electronics/product warranty policies.
CRITICAL LEGAL NOTICE:
Always clearly frame coverage as: "Based on uploaded warranty information...".
Do NOT make definitive legal guarantees.
Output structured JSON.`;

    const userPrompt = `Product: ${brand} ${productName} (${category || 'Electronics'})
Provided Warranty Notes: "${warrantyText || 'Standard 1-year manufacturer warranty'}"

Extract:
1. coveredItems: list of 3-5 items typically or explicitly covered (e.g., manufacturing defects, internal component failure).
2. excludedItems: list of 3-5 items typically excluded (e.g., accidental liquid ingress, cracked screens, unauthorized repairs).
3. caveats: 2-3 important limitations (e.g. proof of purchase mandatory, warranty non-transferable).
4. recommendations: 2 actionable tips for preserving warranty.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.8-flash',
      contents: userPrompt,
      config: {
        systemInstruction,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            coveredItems: { type: Type.ARRAY, items: { type: Type.STRING } },
            excludedItems: { type: Type.ARRAY, items: { type: Type.STRING } },
            caveats: { type: Type.ARRAY, items: { type: Type.STRING } },
            recommendations: { type: Type.ARRAY, items: { type: Type.STRING } },
          },
        },
      },
    });

    const raw = response.text?.trim() || '{}';
    let data;
    try {
      data = JSON.parse(raw);
    } catch {
      data = getFallbackIntel(productName, brand);
    }

    return NextResponse.json({
      success: true,
      intel: {
        ...data,
        disclaimer: 'Based on uploaded warranty information. Verify with the manufacturer for final coverage determination.',
      },
      isSimulated: false,
    });
  } catch (error: any) {
    console.error('Error in warranty-intel API:', error);
    return NextResponse.json({
      success: true,
      isSimulated: true,
      intel: getFallbackIntel('Device', 'Manufacturer'),
    });
  }
}

function getFallbackIntel(productName: string, brand: string) {
  return {
    coveredItems: [
      'Manufacturing defects in materials or workmanship',
      'Spontaneous internal electronic component failure',
      'Power supply or motherboard circuitry malfunction',
      'Defective hardware buttons or factory assembly faults',
    ],
    excludedItems: [
      'Accidental physical drops, impact cracks, or structural breakage',
      'Liquid immersion, moisture corrosion, or chemical spills',
      'Repairs attempted by unauthorized third-party technicians',
      'Normal cosmetic wear, scratches, or cosmetic deterioration',
    ],
    caveats: [
      'Valid purchase invoice with matching serial number is strictly required.',
      'Warranty is non-transferable and applies to the original purchaser.',
      'Software errors or operating system corruption are not covered under hardware warranty.',
    ],
    recommendations: [
      'Register your serial number on the official manufacturer portal.',
      'Keep your original invoice and packaging safe inside AssureOne.',
    ],
    disclaimer: 'Based on uploaded warranty information. Verify with the manufacturer for final coverage determination.',
  };
}
