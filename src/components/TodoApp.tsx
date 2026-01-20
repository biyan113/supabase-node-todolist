import { useState, useEffect } from "react";
import { api } from "@/lib/api";
import type { Todo } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { toast } from "sonner";
import { Trash2, Loader2, Plus, ServerOff } from "lucide-react";
import { cn } from "@/lib/utils";

export default function TodoApp() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [newTodo, setNewTodo] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(false);

  const fetchTodos = async () => {
    try {
      setError(false);
      const data = await api.getTodos();
      setTodos(data);
    } catch (err) {
      console.error(err);
      setError(true);
      // Don't show toast on initial load error to avoid spamming if server isn't running yet
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  const handleAddTodo = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!newTodo.trim()) return;

    const tempId = Date.now(); // Optimistic ID
    const optimisticTodo: Todo = {
      id: tempId,
      text: newTodo,
      is_completed: false,
      created_at: new Date().toISOString(),
    };

    setTodos([optimisticTodo, ...todos]);
    setNewTodo("");

    try {
      const created = await api.createTodo(newTodo);
      setTodos((prev) => prev.map((t) => (t.id === tempId ? created : t)));
    } catch (err) {
      toast.error("Failed to add todo");
      setTodos((prev) => prev.filter((t) => t.id !== tempId));
    }
  };

  const handleToggle = async (id: number, currentStatus: boolean) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, is_completed: !currentStatus } : t))
    );

    try {
      await api.updateTodo(id, { is_completed: !currentStatus });
    } catch (err) {
      toast.error("Failed to update status");
      // Revert
      setTodos((prev) =>
        prev.map((t) => (t.id === id ? { ...t, is_completed: currentStatus } : t))
      );
    }
  };

  const handleDelete = async (id: number) => {
    const original = todos;
    setTodos((prev) => prev.filter((t) => t.id !== id));

    try {
      await api.deleteTodo(id);
      toast.success("Task deleted");
    } catch (err) {
      toast.error("Failed to delete task");
      setTodos(original);
    }
  };

  return (
    <div className="w-full max-w-md mx-auto p-4 space-y-4">
      <Card className="border-border/50 shadow-xl bg-card/50 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-2xl font-bold tracking-tight">Tasks</CardTitle>
          <CardDescription>
            Manage your daily goals. Server: {error ? <span className="text-destructive font-medium">Disconnected</span> : <span className="text-green-500 font-medium">Connected</span>}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <form onSubmit={handleAddTodo} className="flex space-x-2">
            <Input
              value={newTodo}
              onChange={(e) => setNewTodo(e.target.value)}
              placeholder="Add a new task..."
              className="flex-1"
              disabled={error}
            />
            <Button type="submit" size="icon" disabled={!newTodo.trim() || error}>
              <Plus className="h-4 w-4" />
            </Button>
          </form>

          {error && (
            <div className="flex flex-col items-center justify-center p-6 text-center text-muted-foreground bg-muted/30 rounded-lg border border-dashed">
              <ServerOff className="h-8 w-8 mb-2 opacity-50" />
              <p className="text-sm">Cannot connect to backend.</p>
              <Button variant="link" size="sm" onClick={fetchTodos} className="mt-2">
                Retry Connection
              </Button>
            </div>
          )}

          {!error && (
            <ScrollArea className="h-[400px] pr-4">
              {isLoading ? (
                <div className="flex justify-center p-4">
                  <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
                </div>
              ) : todos.length === 0 ? (
                <div className="text-center text-muted-foreground py-8">
                  No tasks yet. Add one above!
                </div>
              ) : (
                <div className="space-y-2">
                  {todos.map((todo) => (
                    <div
                      key={todo.id}
                      className="group flex items-center justify-between p-3 rounded-lg border border-border/40 bg-card hover:bg-accent/50 transition-all duration-200"
                    >
                      <div className="flex items-center space-x-3 flex-1 overflow-hidden">
                        <Checkbox
                          checked={todo.is_completed}
                          onCheckedChange={() => handleToggle(todo.id, todo.is_completed)}
                          id={`todo-${todo.id}`}
                        />
                        <label
                          htmlFor={`todo-${todo.id}`}
                          className={cn(
                            "text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 truncate cursor-pointer select-none transition-all",
                            todo.is_completed && "text-muted-foreground line-through decoration-muted-foreground/50"
                          )}
                        >
                          {todo.text}
                        </label>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleDelete(todo.id)}
                        className="opacity-0 group-hover:opacity-100 transition-opacity text-muted-foreground hover:text-destructive"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </ScrollArea>
          )}
        </CardContent>
      </Card>
      
      <div className="text-center text-xs text-muted-foreground/50">
        Powered by Supabase & Node.js
      </div>
    </div>
  );
}
