package com.example.todobackend.todo.domain;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "todo")
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Data
public class todo {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "title")
    private String title;

    @Column(name = "id_date", nullable = false)
    private String idDate;

    @Column(name = "userId", nullable =false)
    private Long userId;

    @Column(name = "color")
    private String color;

    @Column(name = "text_color")
    private String textColor;

}
