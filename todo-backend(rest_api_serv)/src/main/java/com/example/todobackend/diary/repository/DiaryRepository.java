package com.example.todobackend.diary.repository;


import com.example.todobackend.diary.domain.Diary;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface DiaryRepository extends JpaRepository<Diary, Long> {

    List<Diary> findByUserId(Long UserId);
}
