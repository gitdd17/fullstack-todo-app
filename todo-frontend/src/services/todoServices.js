import api from "../api/api";

export function getAllTodos() {

    return api.get("/api/todos");

}

export function createTodo(todo) {

    return api.post("/api/todos", todo);

}

export function updateTodo(id, todo) {

    return api.put(`/api/todos/${id}`, todo);

}

export function deleteTodo(id) {

    return api.delete(`/api/todos/${id}`);

}