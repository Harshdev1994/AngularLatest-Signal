import { Component, signal, computed, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Todo {
  id: number;
  title: string;
  completed: boolean;
}

@Component({
  selector: 'app-types-ofsignals',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './types-ofsignals.component.html',
  styleUrl: './types-ofsignals.component.scss',
})
export class TypesOfsignalsComponent {
  // Writable Signals
  todos = signal<Todo[]>([]);
  inputValue = signal('');
  filterType = signal<'all' | 'completed' | 'pending'>('all');

  // Computed Signals
  totalTodos = computed(() => this.todos().length);
  completedCount = computed(() => 
    this.todos().filter(todo => todo.completed).length
  );
  pendingCount = computed(() => 
    this.todos().filter(todo => !todo.completed).length
  );
  
  filteredTodos = computed(() => {
    const todos = this.todos();
    switch (this.filterType()) {
      case 'completed':
        return todos.filter(todo => todo.completed);
      case 'pending':
        return todos.filter(todo => !todo.completed);
      default:
        return todos;
    }
  });

  private idCounter = signal(0);

  constructor() {
    // Effect: Log when todos change
    effect(() => {
      console.log(`Total Todos: ${this.totalTodos()}`, this.todos());
    });

    // Sample data
    this.addTodo('Learn Angular Signals');
    this.addTodo('Build Todo App');
    this.addTodo('Master Computed Signals');
  }

  // Add a new todo
  addTodo(title?: string) {
    const todoTitle = title || this.inputValue().trim();
    if (!todoTitle) return;

    const newTodo: Todo = {
      id: this.idCounter() + 1,
      title: todoTitle,
      completed: false,
    };

    this.idCounter.update(id => id + 1);
    this.todos.update(todos => [...todos, newTodo]);
    this.inputValue.set('');
  }

  // Toggle todo completion status
  toggleTodo(id: number) {
    this.todos.update(todos =>
      todos.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  }

  // Delete a todo
  deleteTodo(id: number) {
    this.todos.update(todos => todos.filter(todo => todo.id !== id));
  }

  // Clear all completed todos
  clearCompleted() {
    this.todos.update(todos => todos.filter(todo => !todo.completed));
  }

  // Clear all todos
  clearAll() {
    this.todos.set([]);
  }
}
