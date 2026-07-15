package com.divya.todo_backend.service;

import com.divya.todo_backend.dto.TodoRequest;
import com.divya.todo_backend.dto.TodoResponse;
import com.divya.todo_backend.entity.Todo;
import com.divya.todo_backend.exception.TodoNotFoundException;
import com.divya.todo_backend.repository.TodoRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TodoService {

    private final TodoRepository todoRepository;

    public TodoService(TodoRepository todoRepository) {
        this.todoRepository = todoRepository;
    }

    public List<TodoResponse> getAllTodos() {
        return todoRepository.findAll()
                .stream()
                .map(this::convertToResponse)
                .toList();
    }

    public TodoResponse getTodoById(Long id) {
        Todo todo = findTodo(id);
        return convertToResponse(todo);
    }

    public TodoResponse createTodo(TodoRequest request) {
        Todo todo = new Todo();

        todo.setTitle(request.getTitle().trim());
        todo.setCompleted(request.isCompleted());

        Todo savedTodo = todoRepository.save(todo);

        return convertToResponse(savedTodo);
    }

    public TodoResponse updateTodo(Long id, TodoRequest request) {
        Todo existingTodo = findTodo(id);

        existingTodo.setTitle(request.getTitle().trim());
        existingTodo.setCompleted(request.isCompleted());

        Todo savedTodo = todoRepository.save(existingTodo);

        return convertToResponse(savedTodo);
    }

    public void deleteTodo(Long id) {
        Todo todo = findTodo(id);
        todoRepository.delete(todo);
    }

    private Todo findTodo(Long id) {
        return todoRepository.findById(id)
                .orElseThrow(() -> new TodoNotFoundException(id));
    }

    private TodoResponse convertToResponse(Todo todo) {
        return new TodoResponse(
                todo.getId(),
                todo.getTitle(),
                todo.isCompleted()
        );
    }
}