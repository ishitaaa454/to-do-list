import { useState } from 'react';
import { Check, Edit2, Trash2, Calendar } from 'lucide-react';
import { Task, priorityColors, priorityLabels } from '@/types/task';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils';

interface TaskCardProps {
  task: Task;
  onToggleComplete: (id: string) => void;
  onDelete: (id: string) => void;
  onUpdate: (id: string, updates: Partial<Task>) => void;
}

export const TaskCard = ({ task, onToggleComplete, onDelete, onUpdate }: TaskCardProps) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);
  const [editDescription, setEditDescription] = useState(task.description);

  const handleSave = () => {
    if (editTitle.trim()) {
      onUpdate(task.id, {
        title: editTitle.trim(),
        description: editDescription.trim(),
      });
      setIsEditing(false);
    }
  };

  const getPriorityBorder = () => {
    if (task.completed) return '';
    const colorMap = {
      high: 'border-l-4 border-priority-high',
      medium: 'border-l-4 border-priority-medium',
      low: 'border-l-4 border-priority-low',
      none: '',
    };
    return colorMap[task.priority];
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  return (
    <div
      className={cn(
        'bg-card rounded-lg shadow-soft p-4 transition-all duration-300 hover:shadow-glow task-card-enter border',
        getPriorityBorder(),
        task.completed && 'opacity-60'
      )}
    >
      {isEditing ? (
        <div className="space-y-3">
          <Input
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            className="font-medium"
            autoFocus
          />
          <Textarea
            value={editDescription}
            onChange={(e) => setEditDescription(e.target.value)}
            className="resize-none"
            rows={3}
          />
          <div className="flex gap-2 justify-end">
            <Button variant="ghost" size="sm" onClick={() => setIsEditing(false)}>
              Cancel
            </Button>
            <Button size="sm" onClick={handleSave}>
              Save
            </Button>
          </div>
        </div>
      ) : (
        <>
          <div className="flex items-start gap-3 mb-3">
            <button
              onClick={() => onToggleComplete(task.id)}
              className={cn(
                'flex-shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all',
                task.completed
                  ? 'bg-primary border-primary'
                  : 'border-muted-foreground hover:border-primary'
              )}
            >
              {task.completed && <Check className="w-3 h-3 text-primary-foreground" />}
            </button>

            <div className="flex-1 min-w-0">
              <h3
                className={cn(
                  'font-medium text-lg mb-1',
                  task.completed && 'line-through text-muted-foreground'
                )}
              >
                {task.title}
              </h3>
              {task.description && (
                <p className="text-sm text-muted-foreground">{task.description}</p>
              )}
            </div>

            <div className="flex gap-1">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsEditing(true)}
                className="h-8 w-8"
              >
                <Edit2 className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => onDelete(task.id)}
                className="h-8 w-8 hover:text-destructive"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {task.priority !== 'none' && (
              <span
                className={cn(
                  'px-3 py-1 rounded-full text-xs font-medium text-white',
                  priorityColors[task.priority]
                )}
              >
                {priorityLabels[task.priority]}
              </span>
            )}

            {task.dueDate && (
              <span className="flex items-center gap-1 text-xs text-muted-foreground">
                <Calendar className="h-3 w-3" />
                {formatDate(task.dueDate)}
              </span>
            )}
          </div>
        </>
      )}
    </div>
  );
};
