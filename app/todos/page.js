import { revalidatePath } from "next/cache";

const todos = ["Do maths homework"];

async function addTodo(formData) {
  "use server";

  const task = formData.get("task");
  todos.push(task);
  revalidatePath("/todos");
}

export default function TodosPage() {
  return (
    <div>
      <h1>My To-Do List</h1>

      <form action={addTodo}>
        <input name="task" placeholder="Enter a task" required />
        <button type="submit">Add</button>
      </form>

      <ul>
        {todos.map((todo, index) => (
          <li key={index}>{todo}</li>
        ))}
      </ul>
    </div>
  );
}