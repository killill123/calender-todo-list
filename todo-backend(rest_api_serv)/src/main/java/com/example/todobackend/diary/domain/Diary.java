package com.example.todobackend.diary.domain;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(
        name = "diary",
        uniqueConstraints = {
                @UniqueConstraint(columnNames = {"userId", "id_date"})
        }
)
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Data
public class Diary {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String context;

    @Column(name = "id_date", nullable = false)
    private String idDate;

    @Column(name = "userId", nullable = false)
    private Long userId;
}
