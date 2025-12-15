package com.example.todobackend.todo.dto;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class WriteDto {
    private String title;
    private String idDate;
    private String color;
    private String TextColor;
    private Long UserId;
}
