import { NextResponse } from "next/server";

const firstPageReferrals = [
  {
    user: "Korissa Leyfield",
    email: "klefield0@columbia.edu",
    referredId: "3398",
    status: "Unpaid",
    value: 6655.92,
    earning: 380.17,
  },
  {
    user: "Tania Brotherhood",
    email: "tbrotherhood1@bing.com",
    referredId: "6740",
    status: "Unpaid",
    value: 2113.04,
    earning: 716.72,
  },
  {
    user: "Clemmie Montgomery",
    email: "cmontgomery2@fema.gov",
    referredId: "2749",
    status: "Unpaid",
    value: 6717.09,
    earning: 699.02,
  },
  {
    user: "Job Jope",
    email: "jjope3@stockphoto.com",
    referredId: "1413",
    status: "Paid",
    value: 9465.13,
    earning: 98.23,
  },
  {
    user: "Christoffer Derell",
    email: "cderell4@apple.com",
    referredId: "9176",
    status: "Paid",
    value: 6202.81,
    earning: 882.51,
  },
  {
    user: "Herminia Eyree",
    email: "heyree5@ginmodo.com",
    referredId: "6975",
    status: "Unpaid",
    value: 9802.4,
    earning: 219.52,
  },
  {
    user: "Dela Lathwell",
    email: "dlathwell6@webmd.com",
    referredId: "4552",
    status: "Paid",
    value: 6470.46,
    earning: 831.45,
  },
  {
    user: "Kirkie Greenhow",
    email: "kgreenhow7@sinema.com",
    referredId: "4131",
    status: "Unpaid",
    value: 6199.28,
    earning: 856,
  },
  {
    user: "Adrienne Tourne",
    email: "atourne8@fotki.com",
    referredId: "4072",
    status: "Unpaid",
    value: 6774.33,
    earning: 821.78,
  },
  {
    user: "Vanya Hearons",
    email: "vhearons9@blogspot.com",
    referredId: "3070",
    status: "Unpaid",
    value: 1067.14,
    earning: 804.91,
  },
];

const additionalNames = [
  "Percy Fairbairn",
  "Demelza Brunt",
  "Artie Siddall",
  "Marna Frascone",
  "Anette Saffell",
  "Darlene Schimke",
  "Freddie Hazelton",
  "Charisse Bagworth",
  "Frederick Lilliard",
  "Reyna McLellan",
  "Krista Gravenor",
  "Jamil Empson",
  "Maudie Felgate",
  "Fredia Liggins",
  "Daryl Althorpe",
  "Lorine Spackman",
  "Jodie McMorran",
  "Avery Pruett",
  "Eustacia Bolland",
  "Odell Jervois",
  "Lolly Pope",
  "Blanche Griss",
  "Willi Moulton",
  "Carlena Hember",
  "Dicky Ortman",
  "Jennine Woffinden",
  "Camilla Boraston",
  "Hiram Sebastiano",
  "Rhea Hargrave",
  "Garreth Jerman",
  "Marcel Cummine",
  "Meagan Carnie",
  "Betteann Norbury",
  "Wendel Rippingale",
  "Ronnica McGurk",
  "Alison Whitmore",
  "Brandon Ellison",
  "Clara Westbrook",
  "Nathaniel Brooks",
  "Samantha Harlow",
]; 

const emailDomains = [
  "gmail.com",
  "outlook.com",
  "yahoo.com",
  "icloud.com",
  "company.net",
];

const createAvatar = (index) =>
  `https://i.pravatar.cc/100?img=${(index % 70) + 1}`;

const additionalReferrals = additionalNames.map((user, index) => {
  const rowNumber = index + 10;
  const emailName = user
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "")
    .slice(0, 15);

  return {
    id: rowNumber + 1,
    user,
    email: `${emailName}${rowNumber}@${
      emailDomains[rowNumber % emailDomains.length]
    }`,
    referredId: String(1200 + ((rowNumber * 673) % 8500)),
    status: rowNumber % 3 === 0 ? "Paid" : "Unpaid",
    value: Number(
      (1030.45 + ((rowNumber * 937.31) % 8500)).toFixed(2)
    ),
    earning: Number(
      (98.23 + ((rowNumber * 67.29) % 810)).toFixed(2)
    ),
    avatar: createAvatar(rowNumber),
  };
});

const referrals = [
  ...firstPageReferrals.map((referral, index) => ({
    ...referral,
    id: index + 1,
    avatar: createAvatar(index + 1),
  })),
  ...additionalReferrals,
];

const invitationRequests = [];
let invitationSequence = 1;

export async function GET() {
  return NextResponse.json({
    statistics: {
      totalEarning: 24983,
      unpaidEarning: 8647,
      signups: 2367,
      conversionRate: 4.5,
    },
    referralCode: "APEX-ZH482",
    referrals,
    total: referrals.length,
    invitations: invitationRequests,
  });
}

export async function POST(request) {
  let body;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { message: "Invalid request body." },
      { status: 400 }
    );
  }

  const email = String(body?.email || "")
    .trim()
    .toLowerCase();

  const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  if (!isValidEmail) {
    return NextResponse.json(
      { message: "Please enter a valid email address." },
      { status: 400 }
    );
  }

  const alreadyInvited = invitationRequests.some(
    (invitation) => invitation.email === email
  );

  if (alreadyInvited) {
    return NextResponse.json(
      { message: "This email address has already been invited." },
      { status: 409 }
    );
  }

  const invitation = {
    id: invitationSequence++,
    email,
    status: "Pending",
    createdAt: new Date().toISOString(),
  };

  invitationRequests.unshift(invitation);

  return NextResponse.json(
    {
      success: true,
      invitation,
      message: `Invitation request created for ${email}.`,
    },
    { status: 201 }
  );
}