import { useEffect, useState } from "react";
import ToDoContext from "../ToDoContext";

const TODOS_LOCAL_STORAGE_KEY = 'todos';

export function ToDoProvider({ children }) {
    const savedTodos = localStorage.getItem(TODOS_LOCAL_STORAGE_KEY);

    const [todos, setTodos] = useState(savedTodos ? JSON.parse(savedTodos) : []);
    const [selectedTodo, setSelectedTodo] = useState(null);
    const [showDialog, setShowDialog] = useState(false);

    const openToDoFormDialog = (todo) => {
        if (todo) {
            setSelectedTodo(todo);
        }
        setShowDialog(true);
    }

    const closeToDoFormDialog = () => {
        setSelectedTodo(null);
        setShowDialog(false);
    }

    const addTodo = (formData) => {
        const description = formData.get("description");

        setTodos(prevState => {
            const todo = {
                id: prevState.length + 1,
                description,
                completed: false,
                createdAt: new Date().toISOString(),
            };

            return [...prevState, todo];
        });
    }

    const toggleTodoCompleted = (todo) => {
        setTodos(prevState => {
            return prevState.map(t => {
                if (t.id == todo.id) {
                    return {
                        ...t,
                        completed: !t.completed,
                    };
                }

                return t;
            })
        });
    }

    const deleteTodo = (todo) => {
        setTodos(prevState => {
            return prevState.filter(t => t.id != todo.id)
        });
    }

    const editTodo = (formData) => {
        setTodos(prevState => {
            return prevState.map(t => {
                if (t.id == selectedTodo.id) {
                    return {
                        ...t,
                        description: formData.get("description"),
                    };
                }

                return t;
            })
        });
    }

    useEffect(() => {
        localStorage.setItem(TODOS_LOCAL_STORAGE_KEY, JSON.stringify(todos));
    }, [todos]);

    return (
        <ToDoContext
            value={{
                todos,
                selectedTodo,
                showDialog,
                addTodo,
                toggleTodoCompleted,
                deleteTodo,
                editTodo,
                openToDoFormDialog,
                closeToDoFormDialog
            }}
        >
            {children}
        </ToDoContext>
    );
}