import { TodoApp } from "@/components/TodoApp";
import { QueryProvider } from "@/providers/QueryProvider";

export default function Home() {
  return (
    <QueryProvider>
      <div className="min-h-screen bg-gray-50 py-8">
        <TodoApp />
      </div>
    </QueryProvider>
  );
}
