import CalendarHeader from "../components/calendar/CalendarHeader";

import CalendarGrid from "../components/calendar/CalendarGrid";

import UpcomingTasks from "../components/calendar/UpcomingTasks";

import {
  calendarTasks,
} from "../data/calendarData";

const Calendar = () => {
  return (
    <div className="space-y-8">
      {/* Header */}
      <CalendarHeader currentMonth="May 2026" />

      {/* Main Grid */}
      <div
        className="
          grid
          grid-cols-1
          xl:grid-cols-4
          gap-6
        "
      >
        {/* Calendar */}
        <div className="xl:col-span-3">
          <CalendarGrid
            tasks={calendarTasks}
          />
        </div>

        {/* Upcoming */}
        <UpcomingTasks
          tasks={calendarTasks}
        />
      </div>
    </div>
  );
};

export default Calendar;