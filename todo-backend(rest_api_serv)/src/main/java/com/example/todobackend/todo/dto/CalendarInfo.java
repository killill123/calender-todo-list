package com.example.todobackend.todo.dto;

public interface CalendarInfo {
    Long getId();
    String getTitle(); // JPQL alias와 일치
    String getIdDate(); // 타입과 alias 일치
    String getColor();
    String getTextColor();

}
