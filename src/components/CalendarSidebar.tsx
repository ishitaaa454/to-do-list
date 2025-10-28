import { useState } from 'react';
import { Calendar } from '@/components/ui/calendar';
import { Task } from '@/types/task';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from './ui/button';

interface CalendarSidebarProps {
  tasks: Task[];
  selectedDate: Date | undefined;
  onSelectDate: (date: Date | undefined) => void;
  isCollapsed: boolean;
  onToggleCollapse: () => void;
}

export const CalendarSidebar = ({
  tasks,
  selectedDate,
  onSelectDate,
  isCollapsed,
  onToggleCollapse,
}: CalendarSidebarProps) => {
  const getTasksForDate = (date: Date) => {
    const dateStr = date.toISOString().split('T')[0];
    return tasks.filter((task) => task.dueDate === dateStr);
  };

  const hasTasksOnDate = (date: Date) => {
    return getTasksForDate(date).length > 0;
  };

  return (
    <div
      className={cn(
        'relative border-r bg-card transition-all duration-300 h-full',
        isCollapsed ? 'w-0 md:w-14' : 'w-80'
      )}
    >
      <Button
        variant="ghost"
        size="icon"
        onClick={onToggleCollapse}
        className={cn(
          "absolute top-4 z-10 h-8 w-8 rounded-full border bg-card shadow-md",
          isCollapsed ? "left-4" : "-right-4"
        )}
      >
        {isCollapsed ? (
          <ChevronRight className="h-4 w-4" />
        ) : (
          <ChevronLeft className="h-4 w-4" />
        )}
      </Button>

      {!isCollapsed && (
        <div className="p-4 overflow-auto h-full">
          <h2 className="text-lg font-semibold mb-4">Calendar</h2>
          <Calendar
            mode="single"
            selected={selectedDate}
            onSelect={onSelectDate}
            fixedWeeks
            className="rounded-md border"
            modifiers={{
              hasTask: (date) => hasTasksOnDate(date),
            }}
            modifiersClassNames={{
              hasTask: 'relative after:absolute after:bottom-1 after:left-1/2 after:-translate-x-1/2 after:h-1.5 after:w-1.5 after:rounded-full after:bg-primary',
            }}
          />
          
          {selectedDate && (
            <div className="mt-4">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-medium">
                  {selectedDate.toLocaleDateString('en-US', {
                    month: 'long',
                    day: 'numeric',
                    year: 'numeric',
                  })}
                </h3>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onSelectDate(undefined)}
                >
                  Clear
                </Button>
              </div>
              <p className="text-sm text-muted-foreground">
                {getTasksForDate(selectedDate).length} task(s) on this date
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
