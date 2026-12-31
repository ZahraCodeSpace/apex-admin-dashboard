const STORE_VERSION = 4;

const initialUsers = [
  ["Galen Slixby", "gslixby0", "Editor", "Enterprise", "Auto Debit", "Inactive", 21],
  ["Halsey Redmore", "hredmore1", "Author", "Team", "Auto Debit", "Pending", 32],
  ["Marjory Sicely", "msicely2", "Maintainer", "Enterprise", "Auto Debit", "Active", 12],
  ["Cyrill Risby", "crisby3", "Maintainer", "Team", "Manual Paypal", "Inactive", 47],
  ["Maggy Hurran", "mhurran4", "Subscriber", "Enterprise", "Manual Cash", "Pending", 44],
  ["Silvain Halstead", "shalstead5", "Author", "Company", "Manual Cash", "Active", 15],
  ["Breena Gallemore", "bgallemore6", "Subscriber", "Company", "Auto Debit", "Pending", 25],
  ["Kathryne Liger", "kliger7", "Author", "Enterprise", "Manual Paypal", "Pending", 36],
  ["Franz Scotfurth", "fscotfurth8", "Subscriber", "Team", "Auto Debit", "Pending", 49],
  ["Jillene Bellany", "jbellany9", "Maintainer", "Company", "Manual Cash", "Inactive", 5],
  ["Darryl Mason", "dmason10", "Editor", "Team", "Auto Debit", "Active", 11],
  ["Elena Watson", "ewatson11", "Author", "Enterprise", "Manual Cash", "Active", 16],
  ["Oliver James", "ojames12", "Subscriber", "Company", "Auto Debit", "Pending", 13],
  ["Sophia Miller", "smiller13", "Maintainer", "Team", "Manual Paypal", "Active", 20],
  ["Daniel Wilson", "dwilson14", "Editor", "Enterprise", "Auto Debit", "Inactive", 14],
  ["Isabella Brown", "ibrown15", "Author", "Company", "Manual Cash", "Pending", 23],
  ["William Taylor", "wtaylor16", "Subscriber", "Team", "Auto Debit", "Active", 8],
  ["Amelia Davis", "adavis17", "Maintainer", "Enterprise", "Manual Paypal", "Active", 24],
  ["James Anderson", "janderson18", "Editor", "Company", "Auto Debit", "Inactive", 18],
  ["Mia Thomas", "mthomas19", "Author", "Team", "Manual Cash", "Pending", 29],
  ["Benjamin Moore", "bmoore20", "Subscriber", "Enterprise", "Auto Debit", "Active", 31],
  ["Charlotte Martin", "cmartin21", "Maintainer", "Company", "Manual Paypal", "Pending", 33],
  ["Lucas Jackson", "ljackson22", "Editor", "Team", "Auto Debit", "Active", 35],
  ["Harper White", "hwhite23", "Author", "Enterprise", "Manual Cash", "Inactive", 37],
  ["Henry Harris", "hharris24", "Subscriber", "Company", "Auto Debit", "Pending", 39],
  ["Evelyn Clark", "eclark25", "Maintainer", "Team", "Manual Paypal", "Active", 41],
  ["Alexander Lewis", "alewis26", "Editor", "Enterprise", "Auto Debit", "Pending", 43],
  ["Abigail Walker", "awalker27", "Author", "Company", "Manual Cash", "Active", 45],
  ["Michael Hall", "mhall28", "Subscriber", "Team", "Auto Debit", "Inactive", 46],
  ["Emily Allen", "eallen29", "Maintainer", "Enterprise", "Manual Paypal", "Active", 48],
  ["Ethan Young", "eyoung30", "Editor", "Company", "Auto Debit", "Pending", 50],
  ["Ella King", "eking31", "Author", "Team", "Manual Cash", "Active", 51],
  ["Noah Wright", "nwright32", "Subscriber", "Enterprise", "Auto Debit", "Inactive", 52],
  ["Avery Scott", "ascott33", "Maintainer", "Company", "Manual Paypal", "Pending", 53],
  ["Logan Green", "lgreen34", "Editor", "Team", "Auto Debit", "Active", 54],
  ["Scarlett Baker", "sbaker35", "Author", "Enterprise", "Manual Cash", "Pending", 55],
  ["Mason Adams", "madams36", "Subscriber", "Company", "Auto Debit", "Active", 56],
  ["Grace Nelson", "gnelson37", "Maintainer", "Team", "Manual Paypal", "Inactive", 57],
  ["Jack Carter", "jcarter38", "Editor", "Enterprise", "Auto Debit", "Active", 58],
  ["Chloe Mitchell", "cmitchell39", "Author", "Company", "Manual Cash", "Pending", 59],
  ["Leo Perez", "lperez40", "Subscriber", "Team", "Auto Debit", "Active", 60],
  ["Lily Roberts", "lroberts41", "Maintainer", "Enterprise", "Manual Paypal", "Pending", 61],
  ["Sebastian Turner", "sturner42", "Editor", "Company", "Auto Debit", "Inactive", 62],
  ["Aria Phillips", "aphillips43", "Author", "Team", "Manual Cash", "Active", 63],
  ["David Campbell", "dcampbell44", "Subscriber", "Enterprise", "Auto Debit", "Pending", 64],
  ["Nora Parker", "nparker45", "Maintainer", "Company", "Manual Paypal", "Active", 65],
  ["Joseph Evans", "jevans46", "Editor", "Team", "Auto Debit", "Pending", 66],
  ["Zoey Edwards", "zedwards47", "Author", "Enterprise", "Manual Cash", "Active", 67],
  ["Samuel Collins", "scollins48", "Subscriber", "Company", "Auto Debit", "Inactive", 68],
  ["Riley Stewart", "rstewart49", "Maintainer", "Team", "Manual Paypal", "Active", 69],
];

function createInitialUser(user, index) {
  const parts = user[0].trim().split(/\s+/);
  const firstName = parts[0] || "";
  const lastName = parts.slice(1).join(" ");

  return {
    id: index + 1,
    name: user[0],
    firstName,
    lastName,
    username: user[1],
    role: user[2],
    plan: user[3],
    billing: user[4],
    status: user[5],
    avatar: `https://i.pravatar.cc/150?img=${user[6]}`,
    billingEmail: `${user[1]}@gmail.com`,
    taxId: `Tax-${8894 + index}`,
    contact: "+1 (234) 464-0600",
    language: "English",
    country: "France",
    useAsBillingAddress: true,
  };
}

export function getUsersStore() {
  if (globalThis.__APEX_ECOMMERCE_USERS_VERSION__ !== STORE_VERSION) {
    globalThis.__APEX_ECOMMERCE_USERS__ = initialUsers.map(
      createInitialUser
    );

    globalThis.__APEX_ECOMMERCE_USERS_VERSION__ = STORE_VERSION;
  }

  return globalThis.__APEX_ECOMMERCE_USERS__;
}

export function toPublicUser(user) {
  const { passwordHash, ...publicUser } = user;
  return publicUser;
}