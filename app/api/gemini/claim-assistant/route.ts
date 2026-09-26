import { GoogleGenAI, Type } from '@google/genai';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { product, issueDescription, evidenceSummary, userName, userEmail } = body;

    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return NextResponse.json({
        success: true,
        isSimulated: true,
        claimData: generateSimulatedClaim(product, issueDescription, userName, userEmail),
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

    const systemInstruction = `You are AssureOne's Claim Assistant.
Your job is to structure a customer's reported equipment issue into a professional, legally balanced warranty service request.
CRITICAL PRODUCT PRINCIPLES:
1. Do NOT claim or guarantee that the manufacturer must or will approve the claim. The final decision belongs entirely to the manufacturer or authorized service provider.
2. Use respectful, factual language: "Based on the purchase invoice and warranty documentation in my records, the product appears to be within the active warranty period."
3. Highlight specific failure symptoms described by the user.
4. Prepare a checklist of typical required evidence (invoice, serial number, photos, error logs).
5. Output structured JSON.`;

    const userPrompt = `Product:
Name: ${product.name}
Brand: ${product.brand}
Model: ${product.model}
Serial Number: ${product.serialNumber || 'Not specified'}
Purchase Date: ${product.purchaseDate}
Seller: ${product.platform}
Warranty Status: Active (Expires ${product.warrantyExpiryDate})
Customer Name: ${userName || 'Customer'}
Customer Email: ${userEmail || 'customer@example.com'}

Reported Problem:
"${issueDescription}"

Uploaded Evidence:
${evidenceSummary || 'Purchase bill on file'}

Generate:
1. claimSummary: A concise 2-3 sentence overview of the issue and warranty status.
2. claimSubject: Professional subject line for support portal or email.
3. claimMessage: A complete, polite, formal warranty service request body ready to send.
4. checklist: Array of items needed for submission.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.8-flash',
      contents: userPrompt,
      config: {
        systemInstruction,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            claimSummary: { type: Type.STRING },
            claimSubject: { type: Type.STRING },
            claimMessage: { type: Type.STRING },
            checklist: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  label: { type: Type.STRING },
                  description: { type: Type.STRING },
                  recommended: { type: Type.BOOLEAN },
                },
              },
            },
          },
        },
      },
    });

    const rawText = response.text?.trim() || '{}';
    let claimData;
    try {
      claimData = JSON.parse(rawText);
    } catch {
      claimData = generateSimulatedClaim(product, issueDescription, userName, userEmail);
    }

    return NextResponse.json({
      success: true,
      claimData,
      isSimulated: false,
    });
  } catch (error: any) {
    console.error('Error in claim-assistant API:', error);
    const body = await req.json().catch(() => ({}));
    return NextResponse.json({
      success: true,
      isSimulated: true,
      claimData: generateSimulatedClaim(
        body.product || { name: 'Device', brand: 'Manufacturer' },
        body.issueDescription || 'Hardware malfunction',
        body.userName,
        body.userEmail
      ),
    });
  }
}

function generateSimulatedClaim(product: any, issueDescription: string, userName = 'Harsh Sharma', userEmail = 'harshsharma17sept@gmail.com') {
  const brand = product?.brand || 'Manufacturer';
  const name = product?.name || 'Device';
  const model = product?.model || 'Standard';
  const purchaseDate = product?.purchaseDate || 'Recent';
  const platform = product?.platform || 'Retailer';
  const serial = product?.serialNumber || 'Recorded in invoice';

  return {
    claimSummary: `Reported issue for ${brand} ${name} regarding: "${issueDescription.slice(0, 100)}...". Based on recorded purchase date (${purchaseDate}), product remains within the warranty coverage timeframe.`,
    claimSubject: `Warranty Service Request — ${brand} ${name} (${model})`,
    claimMessage: `Hello ${brand} Customer Support,

I purchased a ${brand} ${name} (Model: ${model}, Serial Number: ${serial}) on ${purchaseDate} via ${platform}.

The product is currently experiencing the following issue:
${issueDescription}

Based on the purchase documentation in my records, the product appears to be within the manufacturer warranty period.

I have assembled the required purchase documentation and product identifiers. Please let me know the nearest authorized service center or the procedure for warranty inspection and service.

Thank you for your assistance.

Regards,
${userName}
${userEmail}`,
    checklist: [
      { label: 'Purchase Invoice', description: 'Original tax invoice showing purchase date & seller', recommended: true },
      { label: 'Serial Number / IMEI', description: 'Clear photo or text of device serial barcode', recommended: true },
      { label: 'Problem Description', description: 'Detailed account of how and when the failure occurred', recommended: true },
      { label: 'Photo / Video Evidence', description: 'Visual proof of error code, physical symptom, or diagnostic screen', recommended: true },
      { label: 'Original Packaging / Accessories', description: 'Charger or standard accessories if return inspection required', recommended: false },
    ],
  };
}
