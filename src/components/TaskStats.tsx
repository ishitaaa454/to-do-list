import { CheckCircle2, Circle, ListTodo } from 'lucide-react';

interface TaskStatsProps {
  total: number;
  completed: number;
  pending: number;
}

export const TaskStats = ({ total, completed, pending }: TaskStatsProps) => {
  return (
    <div className="grid grid-cols-3 gap-4 mb-6">
      <div className="bg-card rounded-lg p-4 border border-border">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-primary/10 rounded-lg">
            <ListTodo className="h-5 w-5 text-primary" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Total</p>
            <p className="text-2xl font-bold">{total}</p>
          </div>
        </div>
      </div>
      
      <div className="bg-card rounded-lg p-4 border border-border">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-green-500/10 rounded-lg">
            <CheckCircle2 className="h-5 w-5 text-green-500" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Done</p>
            <p className="text-2xl font-bold">{completed}</p>
          </div>
        </div>
      </div>
      
      <div className="bg-card rounded-lg p-4 border border-border">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-orange-500/10 rounded-lg">
            <Circle className="h-5 w-5 text-orange-500" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Pending</p>
            <p className="text-2xl font-bold">{pending}</p>
          </div>
        </div>
      </div>
    </div>
  );
};
