import TodoApp from "@/components/TodoApp";

export default function Home() {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4 bg-dot-pattern">
      <div className="w-full max-w-lg">
        <TodoApp />
      </div>
    </div>
  );
}
