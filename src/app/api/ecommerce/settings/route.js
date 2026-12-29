import { NextResponse } from "next/server";

let storeSettings = {
  storeName: "APEX Store",
  phone: "+1 123-456-7890",
  contactEmail: "contact@apexstore.com",
  senderEmail: "notifications@apexstore.com",

  legalBusinessName: "APEX Store LLC",
  country: "United States",
  address: "126 New Street",
  apartment: "",
  city: "New York",
  state: "New York",
  postalCode: "10011",

  timezone: "America/New_York",
  unitSystem: "imperial",
  weightUnit: "lb",

  currency: "USD",

  orderPrefix: "#",
  orderSuffix: "",
};

export async function GET() {
  return NextResponse.json({
    success: true,
    settings: storeSettings,
  });
}

export async function PUT(request) {
  try {
    const body = await request.json();

    const allowedFields = [
      "storeName",
      "phone",
      "contactEmail",
      "senderEmail",
      "legalBusinessName",
      "country",
      "address",
      "apartment",
      "city",
      "state",
      "postalCode",
      "timezone",
      "unitSystem",
      "weightUnit",
      "currency",
      "orderPrefix",
      "orderSuffix",
    ];

    const updatedSettings = { ...storeSettings };

    for (const field of allowedFields) {
      if (typeof body[field] === "string") {
        updatedSettings[field] = body[field].trim();
      }
    }

    if (
      !updatedSettings.storeName ||
      !updatedSettings.contactEmail ||
      !updatedSettings.country ||
      !updatedSettings.currency
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Please complete the required fields.",
        },
        { status: 400 }
      );
    }

    storeSettings = updatedSettings;

    return NextResponse.json({
      success: true,
      message: "Store settings saved successfully.",
      settings: storeSettings,
    });
  } catch {
    return NextResponse.json(
      {
        success: false,
        message: "Unable to save store settings.",
      },
      { status: 400 }
    );
  }
}