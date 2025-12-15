package com.example.todobackend.todo.repository;


import com.example.todobackend.todo.domain.todo;
import com.example.todobackend.todo.dto.CalendarInfo;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface TodoRepository extends JpaRepository<todo, Long> {
    @Query("SELECT c.id as id, c.title as title, c.color as color, c.textColor as textColor, c.idDate as idDate FROM todo c")
    List<CalendarInfo> findAllCalendarInfo(); // Projection 반환

    List<todo> findByUserId(Long UserId);

}
