"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import DashboardLayout from "@/components/layout/DashboardLayout";

import FullCalendar from "@fullcalendar/react";
import classicThemePlugin from "@fullcalendar/react/themes/classic";
import dayGridPlugin from "@fullcalendar/react/daygrid";
import timeGridPlugin from "@fullcalendar/react/timegrid";
import interactionPlugin from "@fullcalendar/react/interaction";

import "@fullcalendar/react/skeleton.css";
import "@fullcalendar/react/themes/classic/theme.css";
import "@fullcalendar/react/themes/classic/palette.css";

import {
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Loader2,
  Plus,
  Trash2,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

/* -------------------------------------------------------
   Calendar Global Styles
------------------------------------------------------- */

const CALENDAR_GLOBAL_STYLES = String.raw`
  .apex-calendar .fc {
    --fc-border-color: #ebe9f1;
    --fc-page-bg-color: #ffffff;
    --fc-neutral-bg-color: #fafafa;
    --fc-today-bg-color: #f5f3ff;
    --fc-now-indicator-color: #7367f0;
    color: #4b465c;
    font-family: inherit;
    font-size: 14px;
  }

  .apex-calendar .fc .fc-scrollgrid {
    border: 0 !important;
  }

  .apex-calendar .fc-theme-standard td,
  .apex-calendar .fc-theme-standard th {
    border-color: #ebe9f1;
  }

  .apex-calendar .fc .fc-col-header-cell {
    background: #fff;
  }

  .apex-calendar .fc .fc-col-header-cell-cushion {
    display: block;
    padding: 14px 4px;
    color: #858199;
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 0.04em;
    text-decoration: none;
    text-transform: uppercase;
  }

  .apex-calendar .fc .fc-daygrid-day-number {
    padding: 10px 11px 6px;
    color: #6f6b7d;
    font-size: 13px;
    font-weight: 500;
    text-decoration: none;
  }

  .apex-calendar .fc .fc-daygrid-day.fc-day-today {
    background: #f7f6ff !important;
  }

  .apex-calendar .fc .fc-daygrid-day.fc-day-other .fc-daygrid-day-number {
    color: #c4c2cc;
  }

  .apex-calendar .fc .fc-daygrid-day-frame {
    min-height: 112px;
  }

  .apex-calendar .fc .fc-daygrid-event {
    margin: 3px 4px;
    overflow: hidden;
    border: 0;
    border-radius: 4px;
    white-space: normal;
  }

  .apex-calendar .fc .fc-daygrid-event .fc-event-main {
    padding: 0;
  }

  .apex-calendar .fc .fc-daygrid-more-link {
    padding: 3px 5px;
    color: #7367f0;
    font-size: 12px;
    font-weight: 600;
    text-decoration: none;
  }

  .apex-calendar .fc .fc-timegrid-slot {
    height: 3.2rem;
  }

  .apex-calendar .fc .fc-timegrid-slot-label,
  .apex-calendar .fc .fc-timegrid-axis-cushion {
    color: #858199;
    font-size: 12px;
  }

  .apex-calendar .fc .fc-timegrid-now-indicator-line {
    border-color: #7367f0;
  }

  .apex-calendar .fc .fc-timegrid-now-indicator-arrow {
    border-color: #7367f0;
  }

  .apex-calendar .fc .fc-event {
    cursor: pointer;
  }

  .apex-calendar .fc .fc-highlight {
    background: rgba(115, 103, 240, 0.1);
  }

  .apex-calendar .fc .fc-popover {
    border: 1px solid #ebe9f1;
    border-radius: 8px;
    box-shadow: 0 8px 24px rgba(34, 41, 47, 0.12);
  }

  .apex-calendar .fc .fc-popover-header {
    padding: 10px 12px;
    background: #f8f7fa;
    font-size: 13px;
  }

  .apex-calendar .fc .fc-list-event-title,
  .apex-calendar .fc .fc-list-event-time {
    font-size: 13px;
  }

  @media (max-width: 640px) {
    .apex-calendar .fc {
      font-size: 12px;
    }

    .apex-calendar .fc .fc-col-header-cell-cushion {
      padding: 9px 2px;
      font-size: 10px;
    }

    .apex-calendar .fc .fc-daygrid-day-frame {
      min-height: 82px;
    }

    .apex-calendar .fc .fc-daygrid-day-number {
      padding: 5px;
      font-size: 12px;
    }

    .apex-calendar .fc .fc-daygrid-event {
      margin: 2px 1px;
    }

    .apex-calendar .fc .fc-daygrid-more-link {
      font-size: 10px;
    }
  }
`;

/* -------------------------------------------------------
   Constants
------------------------------------------------------- */

const CATEGORIES = {
  business: {
    label: "Business",
    background: "#EAE8FD",
    text: "#7367F0",
    solid: "#7367F0",
  },
  personal: {
    label: "Personal",
    background: "#DDF6F8",
    text: "#00BAD1",
    solid: "#00BAD1",
  },
  family: {
    label: "Family",
    background: "#FFF0E1",
    text: "#FF9F43",
    solid: "#FF9F43",
  },
  holiday: {
    label: "Holiday",
    background: "#E5F8ED",
    text: "#28C76F",
    solid: "#28C76F",
  },
  other: {
    label: "Other",
    background: "#FCE4EC",
    text: "#EA5455",
    solid: "#EA5455",
  },
};

const WEEK_DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const EMPTY_FORM = {
  title: "",
  date: "2024-03-01",
  startTime: "09:00",
  endTime: "10:00",
  allDay: false,
  category: "business",
  description: "",
};

/* -------------------------------------------------------
   Helpers
------------------------------------------------------- */

function pad(value) {
  return String(value).padStart(2, "0");
}

function toDateKey(date) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(
    date.getDate()
  )}`;
}

function toTimeKey(date) {
  return `${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

function formatMonth(date) {
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    year: "numeric",
  }).format(date);
}

function getMiniCalendarDays(date) {
  const year = date.getFullYear();
  const month = date.getMonth();

  const firstDay = new Date(year, month, 1);
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const leadingDays = firstDay.getDay();
  const totalDays = Math.ceil((leadingDays + daysInMonth) / 7) * 7;

  return Array.from(
    { length: totalDays },
    (_, index) => new Date(year, month, index - leadingDays + 1)
  );
}

async function readApiResponse(response) {
  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.error || "Something went wrong.");
  }

  return data;
}

/* -------------------------------------------------------
   Calendar Page
------------------------------------------------------- */

export default function CalendarPage() {
  const calendarRef = useRef(null);

  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [pageError, setPageError] = useState("");

  const [currentDate, setCurrentDate] = useState(new Date(2024, 2, 1));
  const [selectedDate, setSelectedDate] = useState(new Date(2024, 2, 1));
  const [activeView, setActiveView] = useState("dayGridMonth");

  const [filters, setFilters] = useState({
    business: true,
    personal: true,
    family: true,
    holiday: true,
    other: true,
  });

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [formError, setFormError] = useState("");

  /* Add global calendar styles */

  useEffect(() => {
    const styleId = "apex-calendar-global-styles";

    let styleElement = document.getElementById(styleId);

    if (!styleElement) {
      styleElement = document.createElement("style");
      styleElement.id = styleId;
      styleElement.textContent = CALENDAR_GLOBAL_STYLES;
      document.head.appendChild(styleElement);
    }

    return () => {
      document.getElementById(styleId)?.remove();
    };
  }, []);

  /* Load calendar events */

  const loadEvents = useCallback(async () => {
    try {
      setPageError("");

      const response = await fetch("/api/calendar", {
        cache: "no-store",
      });

      const data = await readApiResponse(response);

      setEvents(Array.isArray(data.events) ? data.events : []);
    } catch (error) {
      setPageError(error.message || "Could not load calendar events.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadEvents();
  }, [loadEvents]);

  /* Mini calendar */

  const miniCalendarDays = useMemo(
    () => getMiniCalendarDays(currentDate),
    [currentDate]
  );

  /* Calendar events */

  const fullCalendarEvents = useMemo(() => {
    return events
      .filter((event) => filters[event.category] !== false)
      .map((event) => {
        const category = CATEGORIES[event.category] || CATEGORIES.other;

        return {
          id: event.id,
          title: event.title,
          start: event.allDay
            ? event.date
            : `${event.date}T${event.startTime || "09:00"}:00`,
          ...(event.endTime && !event.allDay
            ? {
                end: `${event.date}T${event.endTime}:00`,
              }
            : {}),
          allDay: Boolean(event.allDay),
          backgroundColor: category.background,
          borderColor: "transparent",
          textColor: category.text,
          extendedProps: {
            category: event.category,
            description: event.description || "",
          },
        };
      });
  }, [events, filters]);

  const eventDates = useMemo(
    () => new Set(events.map((event) => event.date)),
    [events]
  );

  /* Calendar navigation */

  const handleDatesSet = useCallback((info) => {
    setCurrentDate(new Date(info.view.currentStart));
    setActiveView(info.view.type);
  }, []);

  const navigateCalendar = (direction) => {
    const calendarApi = calendarRef.current?.getApi();

    if (calendarApi) {
      if (direction === "today") {
        calendarApi.today();
        setSelectedDate(new Date());
      } else if (direction === "previous") {
        calendarApi.prev();
      } else {
        calendarApi.next();
      }
    }
  };

  const changeCalendarView = (view) => {
    calendarRef.current?.getApi().changeView(view);
    setActiveView(view);
  };

  const navigateMiniCalendar = (amount) => {
    calendarRef.current?.getApi().incrementDate({
      months: amount,
    });
  };

  /* Create event */

  const openCreateDialog = (dateValue) => {
    const date =
      typeof dateValue === "string"
        ? dateValue.slice(0, 10)
        : toDateKey(dateValue || selectedDate);

    setEditingId(null);
    setForm({
      ...EMPTY_FORM,
      date,
    });
    setFormError("");
    setDialogOpen(true);
  };

  /* Edit event */

  const openEditDialog = (calendarEvent) => {
    const start = calendarEvent.start;
    const end = calendarEvent.end;

    setEditingId(calendarEvent.id);

    setForm({
      title: calendarEvent.title || "",
      date: start ? toDateKey(start) : toDateKey(selectedDate),
      startTime: start ? toTimeKey(start) : "09:00",
      endTime: end ? toTimeKey(end) : "10:00",
      allDay: Boolean(calendarEvent.allDay),
      category: calendarEvent.extendedProps.category || "business",
      description: calendarEvent.extendedProps.description || "",
    });

    setFormError("");
    setDialogOpen(true);
  };

  const handleDateClick = (info) => {
    const selected = new Date(`${info.dateStr.slice(0, 10)}T12:00:00`);

    setSelectedDate(selected);
    openCreateDialog(info.dateStr);
  };

  const handleEventClick = (info) => {
    openEditDialog(info.event);
  };

  /* Save event after drag and drop */

  const saveMovedEvent = async (info) => {
    const event = info.event;

    try {
      const response = await fetch(
        `/api/calendar?id=${encodeURIComponent(event.id)}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            date: event.start ? toDateKey(event.start) : "",
            startTime:
              event.allDay || !event.start ? "" : toTimeKey(event.start),
            endTime:
              event.allDay || !event.end ? "" : toTimeKey(event.end),
            allDay: Boolean(event.allDay),
          }),
        }
      );

      await readApiResponse(response);
      await loadEvents();
    } catch (error) {
      info.revert();
      setPageError(error.message || "Could not update the event.");
    }
  };

  /* Submit event form */

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!form.title.trim()) {
      setFormError("Please enter an event title.");
      return;
    }

    if (!form.date) {
      setFormError("Please select a date.");
      return;
    }

    if (
      !form.allDay &&
      form.startTime &&
      form.endTime &&
      form.endTime <= form.startTime
    ) {
      setFormError("The end time must be later than the start time.");
      return;
    }

    const payload = {
      title: form.title.trim(),
      date: form.date,
      startTime: form.allDay ? "" : form.startTime,
      endTime: form.allDay ? "" : form.endTime,
      allDay: Boolean(form.allDay),
      category: form.category,
      description: form.description.trim(),
    };

    try {
      setSaving(true);
      setFormError("");

      const response = await fetch(
        editingId
          ? `/api/calendar?id=${encodeURIComponent(editingId)}`
          : "/api/calendar",
        {
          method: editingId ? "PATCH" : "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        }
      );

      await readApiResponse(response);

      setDialogOpen(false);
      setEditingId(null);

      await loadEvents();
    } catch (error) {
      setFormError(error.message || "Could not save the event.");
    } finally {
      setSaving(false);
    }
  };

  /* Delete event */

  const handleDelete = async () => {
    if (!editingId) return;

    try {
      setSaving(true);
      setFormError("");

      const response = await fetch(
        `/api/calendar?id=${encodeURIComponent(editingId)}`,
        {
          method: "DELETE",
        }
      );

      await readApiResponse(response);

      setDialogOpen(false);
      setEditingId(null);

      await loadEvents();
    } catch (error) {
      setFormError(error.message || "Could not delete the event.");
    } finally {
      setSaving(false);
    }
  };

  /* Filters */

  const toggleFilter = (category) => {
    setFilters((previous) => ({
      ...previous,
      [category]: !previous[category],
    }));
  };

  const updateForm = (field, value) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  /* Custom event content */

  const renderEventContent = (eventInfo) => {
    return (
      <div className="flex min-w-0 items-center gap-1 px-1 py-0.5">
        {!eventInfo.event.allDay && eventInfo.timeText && (
          <span className="shrink-0 text-[11px] font-semibold">
            {eventInfo.timeText}
          </span>
        )}

        <span className="truncate text-xs font-semibold">
          {eventInfo.event.title}
        </span>
      </div>
    );
  };

  /* -------------------------------------------------------
     Render
  ------------------------------------------------------- */

  return (
    <DashboardLayout>
      <div className="w-full space-y-5 pb-8">
        {/* Page Header */}

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-[26px] font-semibold tracking-tight text-slate-800">
              Calendar
            </h1>

            <p className="mt-1 text-base text-slate-500">
              Manage your schedule and upcoming events.
            </p>
          </div>

          <Button
            onClick={() => openCreateDialog(selectedDate)}
            className="h-10 gap-2 bg-[#7367F0] px-4 text-sm text-white hover:bg-[#6257df]"
          >
            <Plus className="h-4 w-4" />
            Add Event
          </Button>
        </div>

        {/* Error Message */}

        {pageError && (
          <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
            {pageError}
          </div>
        )}

        {/* Calendar Card */}

        <Card className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <CardContent className="p-0">
            <div className="grid min-w-0 grid-cols-1 lg:grid-cols-[250px_minmax(0,1fr)]">
              {/* Left Sidebar */}

              <aside className="border-b border-slate-200 p-5 lg:border-b-0 lg:border-r">
                {/* Mini Calendar */}

                <div>
                  <div className="mb-4 flex items-center justify-between">
                    <h2 className="text-base font-semibold text-slate-800">
                      {formatMonth(currentDate)}
                    </h2>

                    <div className="flex items-center gap-1">
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-slate-500"
                        onClick={() => navigateMiniCalendar(-1)}
                        aria-label="Previous month"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </Button>

                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-slate-500"
                        onClick={() => navigateMiniCalendar(1)}
                        aria-label="Next month"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>

                  <div className="grid grid-cols-7 gap-y-2">
                    {WEEK_DAYS.map((day) => (
                      <div
                        key={day}
                        className="pb-2 text-center text-[11px] font-semibold uppercase text-slate-400"
                      >
                        {day.slice(0, 1)}
                      </div>
                    ))}

                    {miniCalendarDays.map((day) => {
                      const dateKey = toDateKey(day);

                      const isCurrentMonth =
                        day.getMonth() === currentDate.getMonth();

                      const isSelected =
                        dateKey === toDateKey(selectedDate);

                      const isToday =
                        dateKey === toDateKey(new Date());

                      const hasEvents = eventDates.has(dateKey);

                      return (
                        <button
                          key={dateKey}
                          type="button"
                          onClick={() => {
                            setSelectedDate(day);
                            calendarRef.current
                              ?.getApi()
                              .gotoDate(dateKey);
                          }}
                          className={`relative mx-auto flex h-8 w-8 items-center justify-center rounded-full text-xs transition ${
                            isSelected
                              ? "bg-[#7367F0] font-semibold text-white"
                              : isToday
                                ? "bg-violet-50 font-semibold text-[#7367F0]"
                                : isCurrentMonth
                                  ? "text-slate-700 hover:bg-slate-100"
                                  : "text-slate-300 hover:bg-slate-50"
                          }`}
                        >
                          {day.getDate()}

                          {hasEvents && !isSelected && (
                            <span className="absolute bottom-0.5 h-1 w-1 rounded-full bg-[#7367F0]" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="my-6 border-t border-slate-100" />

                {/* Event Filters */}

                <div>
                  <div className="mb-3 flex items-center justify-between">
                    <h3 className="text-base font-semibold text-slate-800">
                      Event Filters
                    </h3>

                    <CalendarDays className="h-4 w-4 text-slate-400" />
                  </div>

                  <div className="space-y-1">
                    {Object.entries(CATEGORIES).map(([key, category]) => (
                      <Button
                        key={key}
                        type="button"
                        variant="ghost"
                        onClick={() => toggleFilter(key)}
                        className={`h-10 w-full justify-start gap-3 px-2 text-[15px] ${
                          filters[key]
                            ? "text-slate-700"
                            : "text-slate-400 opacity-60"
                        }`}
                      >
                        <span
                          className="h-2.5 w-2.5 shrink-0 rounded-full"
                          style={{
                            backgroundColor: category.solid,
                          }}
                        />

                        <span>{category.label}</span>

                        <span
                          className={`ml-auto h-4 w-4 rounded border ${
                            filters[key]
                              ? "border-[#7367F0] bg-[#7367F0]"
                              : "border-slate-300 bg-white"
                          }`}
                        >
                          {filters[key] && (
                            <svg
                              viewBox="0 0 16 16"
                              className="h-full w-full text-white"
                              fill="none"
                            >
                              <path
                                d="m3.5 8 3 3 6-6"
                                stroke="currentColor"
                                strokeWidth="1.8"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          )}
                        </span>
                      </Button>
                    ))}
                  </div>
                </div>

                {/* Sidebar Info */}

                <div className="mt-6 rounded-lg bg-violet-50 p-3">
                  <div className="flex items-center gap-2 text-[#7367F0]">
                    <Clock3 className="h-4 w-4" />

                    <span className="text-sm font-semibold">
                      Stay organized
                    </span>
                  </div>

                  <p className="mt-1.5 text-sm leading-5 text-slate-500">
                    Select a date or click an event to manage your schedule.
                  </p>
                </div>
              </aside>

              {/* Main Calendar */}

              <main className="min-w-0 p-3 sm:p-5">
                {/* Calendar Toolbar */}

                <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      className="h-9 px-3 text-sm font-medium"
                      onClick={() => navigateCalendar("today")}
                    >
                      Today
                    </Button>

                    <div className="flex items-center">
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="h-9 w-9 text-slate-500"
                        onClick={() => navigateCalendar("previous")}
                        aria-label="Previous"
                      >
                        <ChevronLeft className="h-5 w-5" />
                      </Button>

                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="h-9 w-9 text-slate-500"
                        onClick={() => navigateCalendar("next")}
                        aria-label="Next"
                      >
                        <ChevronRight className="h-5 w-5" />
                      </Button>
                    </div>

                    <h2 className="ml-1 text-lg font-semibold text-slate-800 sm:text-xl">
                      {formatMonth(currentDate)}
                    </h2>
                  </div>

                  {/* View Switcher */}

                  <div className="flex items-center rounded-lg border border-slate-200 p-1">
                    {[
                      { label: "Month", value: "dayGridMonth" },
                      { label: "Week", value: "timeGridWeek" },
                      { label: "Day", value: "timeGridDay" },
                    ].map((view) => (
                      <Button
                        key={view.value}
                        type="button"
                        size="sm"
                        variant="ghost"
                        onClick={() => changeCalendarView(view.value)}
                        className={`h-8 rounded-md px-3 text-sm ${
                          activeView === view.value
                            ? "bg-[#7367F0] text-white hover:bg-[#6257df] hover:text-white"
                            : "text-slate-500 hover:bg-slate-100"
                        }`}
                      >
                        {view.label}
                      </Button>
                    ))}
                  </div>
                </div>

                {/* FullCalendar */}

                <div className="apex-calendar relative min-w-0">
                  {loading && (
                    <div className="absolute inset-0 z-10 flex items-center justify-center bg-white/70">
                      <Loader2 className="h-6 w-6 animate-spin text-[#7367F0]" />
                    </div>
                  )}

                  <FullCalendar
                    ref={calendarRef}
                    plugins={[
                      classicThemePlugin,
                      dayGridPlugin,
                      timeGridPlugin,
                      interactionPlugin,
                    ]}
                    initialView="dayGridMonth"
                    initialDate="2024-03-01"
                    headerToolbar={false}
                    events={fullCalendarEvents}
                    datesSet={handleDatesSet}
                    dateClick={handleDateClick}
                    eventClick={handleEventClick}
                    eventDrop={saveMovedEvent}
                    eventResize={saveMovedEvent}
                    eventContent={renderEventContent}
                    editable
                    selectable
                    selectMirror
                    dayMaxEvents={3}
                    weekends
                    firstDay={0}
                    height="auto"
                    contentHeight={680}
                    nowIndicator
                    navLinks={false}
                    eventStartEditable
                    eventDurationEditable
                    slotMinTime="07:00:00"
                    slotMaxTime="21:00:00"
                    allDayText="All day"
                    moreLinkText="more"
                    dayHeaderFormat={{
                      weekday: "short",
                    }}
                    eventTimeFormat={{
                      hour: "numeric",
                      minute: "2-digit",
                      meridiem: "short",
                    }}
                  />
                </div>
              </main>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Add / Edit Event Dialog */}

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-[520px]">
          <DialogHeader>
            <DialogTitle className="text-lg font-semibold">
              {editingId ? "Edit Event" : "Add Event"}
            </DialogTitle>

            <DialogDescription className="text-sm">
              {editingId
                ? "Update the details of this calendar event."
                : "Add a new event to your calendar."}
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSubmit} className="space-y-4 pt-2">
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-slate-700">
                Event Title
              </label>

              <Input
                value={form.title}
                onChange={(event) =>
                  updateForm("title", event.target.value)
                }
                placeholder="Enter event title"
                autoFocus
                className="h-10 text-sm"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-medium text-slate-700">
                Date
              </label>

              <Input
                type="date"
                value={form.date}
                onChange={(event) =>
                  updateForm("date", event.target.value)
                }
                className="h-10 text-sm"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="text-sm font-medium text-slate-700">
                Event type
              </span>

              <Button
                type="button"
                size="sm"
                variant={form.allDay ? "default" : "outline"}
                onClick={() => updateForm("allDay", !form.allDay)}
                className={
                  form.allDay
                    ? "bg-[#7367F0] text-white hover:bg-[#6257df]"
                    : ""
                }
              >
                All day
              </Button>
            </div>

            {!form.allDay && (
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-slate-700">
                    Start Time
                  </label>

                  <Input
                    type="time"
                    value={form.startTime}
                    onChange={(event) =>
                      updateForm("startTime", event.target.value)
                    }
                    className="h-10 text-sm"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-slate-700">
                    End Time
                  </label>

                  <Input
                    type="time"
                    value={form.endTime}
                    onChange={(event) =>
                      updateForm("endTime", event.target.value)
                    }
                    className="h-10 text-sm"
                  />
                </div>
              </div>
            )}

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">
                Category
              </label>

              <div className="flex flex-wrap gap-2">
                {Object.entries(CATEGORIES).map(([key, category]) => (
                  <Button
                    key={key}
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={() => updateForm("category", key)}
                    className={`h-9 gap-2 px-3 text-sm ${
                      form.category === key
                        ? "border-[#7367F0] bg-violet-50 text-[#7367F0]"
                        : "border-slate-200 text-slate-600"
                    }`}
                  >
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{
                        backgroundColor: category.solid,
                      }}
                    />

                    {category.label}
                  </Button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-medium text-slate-700">
                Description
              </label>

              <Input
                value={form.description}
                onChange={(event) =>
                  updateForm("description", event.target.value)
                }
                placeholder="Add a short description"
                className="h-10 text-sm"
              />
            </div>

            {formError && (
              <p className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-600">
                {formError}
              </p>
            )}

            <DialogFooter className="gap-2 pt-2 sm:justify-between">
              {editingId ? (
                <Button
                  type="button"
                  variant="destructive"
                  disabled={saving}
                  onClick={handleDelete}
                  className="gap-2"
                >
                  <Trash2 className="h-4 w-4" />
                  Delete
                </Button>
              ) : (
                <span />
              )}

              <div className="flex gap-2">
                <Button
                  type="button"
                  variant="outline"
                  disabled={saving}
                  onClick={() => setDialogOpen(false)}
                >
                  Cancel
                </Button>

                <Button
                  type="submit"
                  disabled={saving}
                  className="min-w-28 bg-[#7367F0] text-white hover:bg-[#6257df]"
                >
                  {saving ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : editingId ? (
                    "Save Changes"
                  ) : (
                    "Add Event"
                  )}
                </Button>
              </div>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
}