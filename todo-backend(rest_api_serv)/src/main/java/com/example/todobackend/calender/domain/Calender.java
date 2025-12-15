package com.example.todobackend.calender.domain;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.util.Date;

@Entity
@Table(name = "calender")
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Data
public class Calender {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name="date_value", unique = true)
    private LocalDate dateValue;
}
