document.addEventListener("alpine:init", () => {
  Alpine.data("todo_app", () => ({
    newTodo: "",
    todos: JSON.parse(localStorage.getItem("todos")) || [],
    filter: "all",

    get totalTodos() {
      return this.todos.length;
    },
    get pendingTodos() {
      return this.todos.filter((todo) => !todo.completed).length;
    },
    get completedTodos() {
      return this.todos.filter((todo) => todo.completed).length;
    },
    get filteredTodos() {
      switch (this.filter) {
        case "pending":
          return this.todos.filter((todo) => !todo.completed);
        case "completed":
          return this.todos.filter((todo) => todo.completed);
        default:
          return this.todos;
      }
    },

    addTodo() {
      if (this.newTodo.trim() === "") return;

      this.todos.push({
        id: Date.now(),
        text: this.newTodo.trim(),
        completed: false,
        priority: "medium",
        createdAt: new Date(),
      });

      this.newTodo = "";
      this.saveToLocalStorage();
    },

    toggleTodo(id) {
      const todo = this.todos.find((todo) => todo.id === id);
      if (todo) {
        todo.completed = !todo.completed;
        this.saveToLocalStorage();
      }
    },

    deleteTodo(id) {
      this.todos = this.todos.filter((todo) => todo.id !== id);
      this.saveToLocalStorage();
    },

    setPriority(id, priority) {
      const todo = this.todos.find((todo) => todo.id === id);
      if (todo) {
        todo.priority = priority;
        this.saveToLocalStorage();
      }
    },

    clearCompleted() {
      this.todos = this.todos.filter((todo) => !todo.completed);
      this.saveToLocalStorage();
    },

    formatDate(date) {
      return new Date(date).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
    },

    getEmptyMessage() {
      switch (this.filter) {
        case "pending":
          return "No pending tasks! Great job!";
        case "completed":
          return "No completed tasks yet.";
        default:
          return "No tasks added yet. Start by adding a task above!";
      }
    },

    saveToLocalStorage() {
      localStorage.setItem("todos", JSON.stringify(this.todos));
    },
  }));
});
