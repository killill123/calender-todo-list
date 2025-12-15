package com.example.todobackend.calender.repository;

import com.example.todobackend.calender.domain.Calender;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.Optional;
import java.util.Properties;

@Repository
public interface CalenderRepository extends JpaRepository<Calender, Long> {
    Optional<Calender> findByDateValue(LocalDate date);
    Optional<Calender> findById(Long id);

}
