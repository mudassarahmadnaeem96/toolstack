"use client";

import { useState, useEffect } from "react";
import type { ToolInfo } from "@/lib/store";
import { Check, Plus, Trash2, CheckCircle2, Circle } from "lucide-react";

type Todo = {
    id: string;
    text: string;
    completed: boolean;
};

export default function TodoList({ toolInfo }: { toolInfo: ToolInfo }) {
    const [todos, setTodos] = useState<Todo[]>([]);
    const [input, setInput] = useState("");
    const [isLoaded, setIsLoaded] = useState(false);

    // Only run on client after mount
    useEffect(() => {
        const saved = localStorage.getItem('toolstack_todos');
        if (saved) {
            try {
                setTodos(JSON.parse(saved));
            } catch (e) {
                console.error("Failed to parse todos");
            }
        }
        setIsLoaded(true);
    }, []);

    useEffect(() => {
        if (isLoaded) {
            localStorage.setItem('toolstack_todos', JSON.stringify(todos));
        }
    }, [todos, isLoaded]);

    const addTodo = () => {
        if (!input.trim()) return;
        const newTodo: Todo = {
            id: Date.now().toString(),
            text: input.trim(),
            completed: false
        };
        setTodos([newTodo, ...todos]);
        setInput("");
    };

    const toggleTodo = (id: string) => {
        setTodos(todos.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
    };

    const deleteTodo = (id: string) => {
        setTodos(todos.filter(t => t.id !== id));
    };

    const clearCompleted = () => {
        setTodos(todos.filter(t => !t.completed));
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            addTodo();
        }
    };

    if (!isLoaded) return null; // Avoid hydration mismatch

    const activeCount = todos.filter(t => !t.completed).length;

    return (
        <div className="max-w-3xl mx-auto space-y-6">
            <div className="bg-card border rounded-2xl overflow-hidden shadow-sm">
                <div className="p-6 border-b bg-muted/30">
                    <h2 className="text-xl font-bold mb-4">Daily Tasks</h2>
                    <div className="flex gap-2">
                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={handleKeyDown}
                            placeholder="What needs to be done?"
                            className="flex-1 bg-background border px-4 py-3 rounded-xl focus-visible:outline-none focus:ring-2 ring-primary text-base"
                        />
                        <button
                            onClick={addTodo}
                            className="px-6 py-3 bg-primary text-primary-foreground rounded-xl font-medium hover:bg-primary/90 transition-colors flex items-center gap-2"
                        >
                            <Plus className="w-5 h-5" /> Add Task
                        </button>
                    </div>
                </div>

                {todos.length === 0 ? (
                    <div className="p-12 text-center text-muted-foreground flex flex-col items-center">
                        <CheckCircle2 className="w-16 h-16 opacity-20 mb-4" />
                        <p className="text-lg">You have no tasks.</p>
                        <p className="text-sm">Add one above to get started.</p>
                    </div>
                ) : (
                    <div className="divide-y">
                        {todos.map(todo => (
                            <div
                                key={todo.id}
                                className={`flex items-center gap-4 p-4 hover:bg-muted/50 transition-colors group ${todo.completed ? 'opacity-60 bg-muted/20' : ''}`}
                            >
                                <button
                                    onClick={() => toggleTodo(todo.id)}
                                    className={`flex-shrink-0 flex items-center justify-center w-6 h-6 rounded-full border-2 transition-colors ${todo.completed ? 'bg-primary border-primary text-primary-foreground' : 'border-muted-foreground hover:border-primary'}`}
                                >
                                    {todo.completed && <Check className="w-4 h-4" />}
                                </button>

                                <span className={`flex-1 text-base ${todo.completed ? 'line-through text-muted-foreground' : 'text-foreground'}`}>
                                    {todo.text}
                                </span>

                                <button
                                    onClick={() => deleteTodo(todo.id)}
                                    className="p-2 text-muted-foreground opacity-0 group-hover:opacity-100 hover:text-red-500 hover:bg-red-500/10 rounded-md transition-all"
                                    aria-label="Delete todo"
                                >
                                    <Trash2 className="w-4 h-4" />
                                </button>
                            </div>
                        ))}
                    </div>
                )}

                {todos.length > 0 && (
                    <div className="p-4 border-t bg-muted/20 text-sm text-muted-foreground flex justify-between items-center">
                        <span>{activeCount} {activeCount === 1 ? 'item' : 'items'} left</span>

                        {todos.length - activeCount > 0 && (
                            <button
                                onClick={clearCompleted}
                                className="hover:text-foreground transition-colors"
                            >
                                Clear completed
                            </button>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}
