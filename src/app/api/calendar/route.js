import { randomUUID } from "node:crypto";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const STORE_KEY = "__APEX_CALENDAR_EVENTS__";

const ALLOWED_CATEGORIES = [
  "business",
  "personal",
  "family",
  "holiday",
  "other",
];

const INITIAL_EVENTS = [
  {
    id: "calendar-event-1",
    title: "Team Meeting",
    date: "2024-03-04",
    startTime: "09:00",
    endTime: "10:00",
    allDay: false,
    category: "business",
    description: "Weekly team meeting.",
  },
  {
    id: "calendar-event-2",
    title: "Design Review",
    date: "2024-03-05",
    startTime: "11:00",
    endTime: "12:00",
    allDay: false,
    category: "business",
    description: "Review the latest design updates.",
  },
  {
    id: "calendar-event-3",
    title: "Client Call",
    date: "2024-03-07",
    startTime: "14:00",
    endTime: "15:00",
    allDay: false,
    category: "personal",
    description: "Call with the client.",
  },
  {
    id: "calendar-event-4",
    title: "Product Presentation",
    date: "2024-03-11",
    startTime: "10:00",
    endTime: "11:30",
    allDay: false,
    category: "business",
    description: "Present the latest product changes.",
  },
  {
    id: "calendar-event-5",
    title: "Company Holiday",
    date: "2024-03-15",
    startTime: "",
    endTime: "",
    allDay: true,
    category: "holiday",
    description: "Office holiday.",
  },
  {
    id: "calendar-event-6",
    title: "Family Time",
    date: "2024-03-17",
    startTime: "16:00",
    endTime: "18:00",
    allDay: false,
    category: "family",
    description: "Personal family time.",
  },
  {
    id: "calendar-event-7",
    title: "Project Planning",
    date: "2024-03-19",
    startTime: "09:30",
    endTime: "11:00",
    allDay: false,
    category: "business",
    description: "Plan the next project sprint.",
  },
  {
    id: "calendar-event-8",
    title: "Appointment",
    date: "2024-03-21",
    startTime: "13:00",
    endTime: "14:00",
    allDay: false,
    category: "personal",
    description: "Personal appointment.",
  },
  {
    id: "calendar-event-9",
    title: "Marketing Campaign",
    date: "2024-03-25",
    startTime: "10:00",
    endTime: "11:00",
    allDay: false,
    category: "other",
    description: "Review the marketing campaign.",
  },
  {
    id: "calendar-event-10",
    title: "Team Lunch",
    date: "2024-03-28",
    startTime: "12:00",
    endTime: "13:30",
    allDay: false,
    category: "business",
    description: "Lunch with the team.",
  },
];

function getEventsStore() {
  if (!globalThis[STORE_KEY]) {
    globalThis[STORE_KEY] = INITIAL_EVENTS.map((event) => ({
      ...event,
    }));
  }

  return globalThis[STORE_KEY];
}

function isValidDate(value) {
  if (typeof value !== "string") return false;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;

  const date = new Date(`${value}T00:00:00`);

  return (
    !Number.isNaN(date.getTime()) &&
    date.toISOString().slice(0, 10) === value
  );
}

function isValidTime(value) {
  if (value === "") return true;

  return (
    typeof value === "string" &&
    /^([01]\d|2[0-3]):[0-5]\d$/.test(value)
  );
}

function validateEvent(body) {
  const title = String(body.title ?? "").trim();
  const date = body.date;
  const category = body.category || "business";
  const allDay = Boolean(body.allDay);

  if (!title) {
    return {
      error: "Event title is required.",
    };
  }

  if (!isValidDate(date)) {
    return {
      error: "A valid event date is required.",
    };
  }

  if (!ALLOWED_CATEGORIES.includes(category)) {
    return {
      error: "Invalid event category.",
    };
  }

  const startTime = allDay ? "" : body.startTime || "";
  const endTime = allDay ? "" : body.endTime || "";

  if (!isValidTime(startTime) || !isValidTime(endTime)) {
    return {
      error: "Invalid event time.",
    };
  }

  if (startTime && endTime && endTime <= startTime) {
    return {
      error: "End time must be later than start time.",
    };
  }

  return {
    event: {
      title,
      date,
      startTime,
      endTime,
      allDay,
      category,
      description: String(body.description ?? "").trim(),
    },
  };
}

export async function GET() {
  const events = getEventsStore();

  return Response.json({
    events,
  });
}

export async function POST(request) {
  try {
    const body = await request.json();
    const result = validateEvent(body);

    if (result.error) {
      return Response.json(
        { error: result.error },
        { status: 400 }
      );
    }

    const events = getEventsStore();

    const newEvent = {
      id: randomUUID(),
      ...result.event,
    };

    events.push(newEvent);

    return Response.json(
      {
        message: "Event created successfully.",
        event: newEvent,
      },
      { status: 201 }
    );
  } catch {
    return Response.json(
      { error: "Invalid request body." },
      { status: 400 }
    );
  }
}

export async function PATCH(request) {
  try {
    const url = new URL(request.url);
    const id = url.searchParams.get("id");

    if (!id) {
      return Response.json(
        { error: "Event ID is required." },
        { status: 400 }
      );
    }

    const events = getEventsStore();
    const eventIndex = events.findIndex((event) => event.id === id);

    if (eventIndex === -1) {
      return Response.json(
        { error: "Event not found." },
        { status: 404 }
      );
    }

    const body = await request.json();
    const currentEvent = events[eventIndex];

    const mergedEvent = {
      ...currentEvent,
      ...body,
      id: currentEvent.id,
    };

    const result = validateEvent(mergedEvent);

    if (result.error) {
      return Response.json(
        { error: result.error },
        { status: 400 }
      );
    }

    const updatedEvent = {
      id: currentEvent.id,
      ...result.event,
    };

    events[eventIndex] = updatedEvent;

    return Response.json({
      message: "Event updated successfully.",
      event: updatedEvent,
    });
  } catch {
    return Response.json(
      { error: "Invalid request body." },
      { status: 400 }
    );
  }
}

export async function DELETE(request) {
  const url = new URL(request.url);
  const id = url.searchParams.get("id");

  if (!id) {
    return Response.json(
      { error: "Event ID is required." },
      { status: 400 }
    );
  }

  const events = getEventsStore();
  const eventIndex = events.findIndex((event) => event.id === id);

  if (eventIndex === -1) {
    return Response.json(
      { error: "Event not found." },
      { status: 404 }
    );
  }

  events.splice(eventIndex, 1);

  return Response.json({
    message: "Event deleted successfully.",
  });
}