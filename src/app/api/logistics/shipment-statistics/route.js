
const months = {
  January: {
    totalDeliveries: "23.8k",
    data: [
      { day: "1 Jan", shipment: 38, delivery: 22 },
      { day: "2 Jan", shipment: 45, delivery: 28 },
      { day: "3 Jan", shipment: 32, delivery: 22 },
      { day: "4 Jan", shipment: 38, delivery: 32 },
      { day: "5 Jan", shipment: 29, delivery: 25 },
      { day: "6 Jan", shipment: 48, delivery: 42 },
      { day: "7 Jan", shipment: 45, delivery: 32 },
      { day: "8 Jan", shipment: 40, delivery: 32 },
      { day: "9 Jan", shipment: 42, delivery: 26 },
      { day: "10 Jan", shipment: 37, delivery: 24 },
    ],
  },

  February: {
    totalDeliveries: "21.4k",
    data: [
      { day: "1 Feb", shipment: 32, delivery: 20 },
      { day: "2 Feb", shipment: 40, delivery: 26 },
      { day: "3 Feb", shipment: 35, delivery: 24 },
      { day: "4 Feb", shipment: 44, delivery: 34 },
      { day: "5 Feb", shipment: 30, delivery: 27 },
      { day: "6 Feb", shipment: 46, delivery: 39 },
      { day: "7 Feb", shipment: 41, delivery: 30 },
      { day: "8 Feb", shipment: 36, delivery: 29 },
      { day: "9 Feb", shipment: 39, delivery: 25 },
      { day: "10 Feb", shipment: 34, delivery: 22 },
    ],
  },

  March: {
    totalDeliveries: "26.2k",
    data: [
      { day: "1 Mar", shipment: 42, delivery: 25 },
      { day: "2 Mar", shipment: 38, delivery: 30 },
      { day: "3 Mar", shipment: 45, delivery: 28 },
      { day: "4 Mar", shipment: 35, delivery: 34 },
      { day: "5 Mar", shipment: 40, delivery: 26 },
      { day: "6 Mar", shipment: 49, delivery: 44 },
      { day: "7 Mar", shipment: 43, delivery: 35 },
      { day: "8 Mar", shipment: 39, delivery: 32 },
      { day: "9 Mar", shipment: 44, delivery: 29 },
      { day: "10 Mar", shipment: 36, delivery: 25 },
    ],
  },

  April: {
    totalDeliveries: "19.6k",
    data: [
      { day: "1 Apr", shipment: 30, delivery: 18 },
      { day: "2 Apr", shipment: 36, delivery: 25 },
      { day: "3 Apr", shipment: 33, delivery: 22 },
      { day: "4 Apr", shipment: 41, delivery: 30 },
      { day: "5 Apr", shipment: 28, delivery: 24 },
      { day: "6 Apr", shipment: 45, delivery: 38 },
      { day: "7 Apr", shipment: 39, delivery: 29 },
      { day: "8 Apr", shipment: 35, delivery: 27 },
      { day: "9 Apr", shipment: 37, delivery: 23 },
      { day: "10 Apr", shipment: 32, delivery: 21 },
    ],
  },

  May: {
    totalDeliveries: "28.1k",
    data: [
      { day: "1 May", shipment: 40, delivery: 24 },
      { day: "2 May", shipment: 46, delivery: 31 },
      { day: "3 May", shipment: 38, delivery: 27 },
      { day: "4 May", shipment: 44, delivery: 35 },
      { day: "5 May", shipment: 34, delivery: 26 },
      { day: "6 May", shipment: 48, delivery: 43 },
      { day: "7 May", shipment: 42, delivery: 33 },
      { day: "8 May", shipment: 39, delivery: 30 },
      { day: "9 May", shipment: 45, delivery: 28 },
      { day: "10 May", shipment: 37, delivery: 24 },
    ],
  },

  June: {
    totalDeliveries: "24.5k",
    data: [
      { day: "1 Jun", shipment: 35, delivery: 21 },
      { day: "2 Jun", shipment: 43, delivery: 29 },
      { day: "3 Jun", shipment: 37, delivery: 25 },
      { day: "4 Jun", shipment: 42, delivery: 33 },
      { day: "5 Jun", shipment: 31, delivery: 24 },
      { day: "6 Jun", shipment: 47, delivery: 40 },
      { day: "7 Jun", shipment: 40, delivery: 31 },
      { day: "8 Jun", shipment: 36, delivery: 28 },
      { day: "9 Jun", shipment: 41, delivery: 26 },
      { day: "10 Jun", shipment: 34, delivery: 23 },
    ],
  },

  July: {
    totalDeliveries: "30.2k",
    data: [
      { day: "1 Jul", shipment: 44, delivery: 27 },
      { day: "2 Jul", shipment: 48, delivery: 33 },
      { day: "3 Jul", shipment: 40, delivery: 29 },
      { day: "4 Jul", shipment: 46, delivery: 36 },
      { day: "5 Jul", shipment: 35, delivery: 28 },
      { day: "6 Jul", shipment: 50, delivery: 45 },
      { day: "7 Jul", shipment: 45, delivery: 34 },
      { day: "8 Jul", shipment: 41, delivery: 31 },
      { day: "9 Jul", shipment: 47, delivery: 29 },
      { day: "10 Jul", shipment: 39, delivery: 26 },
    ],
  },

  August: {
    totalDeliveries: "27.3k",
    data: [
      { day: "1 Aug", shipment: 39, delivery: 23 },
      { day: "2 Aug", shipment: 45, delivery: 30 },
      { day: "3 Aug", shipment: 36, delivery: 25 },
      { day: "4 Aug", shipment: 43, delivery: 34 },
      { day: "5 Aug", shipment: 32, delivery: 26 },
      { day: "6 Aug", shipment: 47, delivery: 41 },
      { day: "7 Aug", shipment: 42, delivery: 32 },
      { day: "8 Aug", shipment: 38, delivery: 29 },
      { day: "9 Aug", shipment: 44, delivery: 27 },
      { day: "10 Aug", shipment: 35, delivery: 24 },
    ],
  },

  September: {
    totalDeliveries: "22.7k",
    data: [
      { day: "1 Sep", shipment: 33, delivery: 20 },
      { day: "2 Sep", shipment: 40, delivery: 27 },
      { day: "3 Sep", shipment: 34, delivery: 23 },
      { day: "4 Sep", shipment: 42, delivery: 32 },
      { day: "5 Sep", shipment: 29, delivery: 24 },
      { day: "6 Sep", shipment: 46, delivery: 39 },
      { day: "7 Sep", shipment: 40, delivery: 30 },
      { day: "8 Sep", shipment: 36, delivery: 28 },
      { day: "9 Sep", shipment: 41, delivery: 25 },
      { day: "10 Sep", shipment: 33, delivery: 22 },
    ],
  },

  October: {
    totalDeliveries: "25.9k",
    data: [
      { day: "1 Oct", shipment: 37, delivery: 22 },
      { day: "2 Oct", shipment: 44, delivery: 29 },
      { day: "3 Oct", shipment: 38, delivery: 26 },
      { day: "4 Oct", shipment: 45, delivery: 35 },
      { day: "5 Oct", shipment: 33, delivery: 25 },
      { day: "6 Oct", shipment: 48, delivery: 42 },
      { day: "7 Oct", shipment: 43, delivery: 33 },
      { day: "8 Oct", shipment: 39, delivery: 30 },
      { day: "9 Oct", shipment: 44, delivery: 27 },
      { day: "10 Oct", shipment: 36, delivery: 24 },
    ],
  },

  November: {
    totalDeliveries: "20.8k",
    data: [
      { day: "1 Nov", shipment: 31, delivery: 19 },
      { day: "2 Nov", shipment: 38, delivery: 25 },
      { day: "3 Nov", shipment: 34, delivery: 23 },
      { day: "4 Nov", shipment: 41, delivery: 31 },
      { day: "5 Nov", shipment: 29, delivery: 24 },
      { day: "6 Nov", shipment: 44, delivery: 37 },
      { day: "7 Nov", shipment: 38, delivery: 29 },
      { day: "8 Nov", shipment: 35, delivery: 27 },
      { day: "9 Nov", shipment: 40, delivery: 24 },
      { day: "10 Nov", shipment: 32, delivery: 21 },
    ],
  },

  December: {
    totalDeliveries: "29.1k",
    data: [
      { day: "1 Dec", shipment: 43, delivery: 26 },
      { day: "2 Dec", shipment: 47, delivery: 32 },
      { day: "3 Dec", shipment: 39, delivery: 28 },
      { day: "4 Dec", shipment: 46, delivery: 36 },
      { day: "5 Dec", shipment: 34, delivery: 27 },
      { day: "6 Dec", shipment: 49, delivery: 43 },
      { day: "7 Dec", shipment: 44, delivery: 34 },
      { day: "8 Dec", shipment: 40, delivery: 31 },
      { day: "9 Dec", shipment: 45, delivery: 28 },
      { day: "10 Dec", shipment: 37, delivery: 25 },
    ],
  },
};

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const month = searchParams.get("month") || "January";

  const result = months[month];

  if (!result) {
    return Response.json(
      { message: "Month not found" },
      { status: 404 }
    );
  }

  return Response.json({
    month,
    totalDeliveries: result.totalDeliveries,
    data: result.data,
  });
}
