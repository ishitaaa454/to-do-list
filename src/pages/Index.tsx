import { useState, useMemo } from 'react';
import { Task } from '@/types/task';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { TaskForm } from '@/components/TaskForm';
import { TaskCard } from '@/components/TaskCard';
import { Navbar } from '@/components/Navbar';
import { CalendarSidebar } from '@/components/CalendarSidebar';
import { TaskStats } from '@/components/TaskStats';
import { CheckSquare } from 'lucide-react';

const Index = () => {
  const [tasks, setTasks] = useLocalStorage<Task[]>('tasks', []);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDate, setSelectedDate] = useState<Date | undefined>();
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(
    typeof window !== 'undefined' && window.innerWidth < 768
  );

  const addTask = (taskData: Omit<Task, 'id' | 'createdAt'>) => {
    const newTask: Task = {
      ...taskData,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    };
    setTasks([newTask, ...tasks]);
  };

  const toggleComplete = (id: string) => {
    setTasks(tasks.map((task) =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const updateTask = (id: string, updates: Partial<Task>) => {
    setTasks(tasks.map((task) =>
      task.id === id ? { ...task, ...updates } : task
    ));
  };

  const filteredTasks = useMemo(() => {
    let filtered = tasks;

    // Filter by selected date
    if (selectedDate) {
      const dateStr = selectedDate.toISOString().split('T')[0];
      filtered = filtered.filter((task) => task.dueDate === dateStr);
    }

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (task) =>
          task.title.toLowerCase().includes(query) ||
          task.description.toLowerCase().includes(query)
      );
    }

    return filtered;
  }, [tasks, searchQuery, selectedDate]);

  const completedCount = tasks.filter((task) => task.completed).length;
  const pendingCount = tasks.length - completedCount;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar searchQuery={searchQuery} onSearchChange={setSearchQuery} />
      
      <div className="flex flex-1 overflow-hidden">
        <CalendarSidebar
          tasks={tasks}
          selectedDate={selectedDate}
          onSelectDate={setSelectedDate}
          isCollapsed={isSidebarCollapsed}
          onToggleCollapse={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
        />
        
        <main className="flex-1 overflow-auto">
          <div className="container mx-auto px-4 py-8 max-w-6xl">
            <TaskForm onAddTask={addTask} />
            
            {tasks.length > 0 && (
              <TaskStats
                total={tasks.length}
                completed={completedCount}
                pending={pendingCount}
              />
            )}

            {filteredTasks.length > 0 ? (
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {filteredTasks.map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    onToggleComplete={toggleComplete}
                    onDelete={deleteTask}
                    onUpdate={updateTask}
                  />
                ))}
              </div>
            ) : tasks.length > 0 ? (
              <div className="text-center py-16">
                <p className="text-muted-foreground text-lg">
                  {selectedDate
                    ? `No tasks on ${selectedDate.toLocaleDateString()}`
                    : `No tasks found matching "${searchQuery}"`}
                </p>
              </div>
            ) : (
              <div className="text-center py-16">
                <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-primary/10 flex items-center justify-center">
                  <CheckSquare className="h-12 w-12 text-primary" />
                </div>
                <h2 className="text-2xl font-semibold mb-2">No tasks yet</h2>
                <p className="text-muted-foreground">
                  Create your first task to get started!
                </p>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Index;
