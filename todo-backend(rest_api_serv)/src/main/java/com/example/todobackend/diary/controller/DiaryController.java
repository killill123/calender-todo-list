package com.example.todobackend.diary.controller;


import com.example.todobackend.diary.domain.Diary;
import com.example.todobackend.diary.dto.DiaryDto;
import com.example.todobackend.diary.service.DiaryService;
import lombok.AllArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "http://localhost:3000")
@RestController
@AllArgsConstructor
@RequestMapping("/api/diary")
public class DiaryController {

    private final DiaryService diaryService;

    @GetMapping("/{userId}")
    public List<Diary> findByUserId(@PathVariable Long userId){
        return diaryService.findByUserId(userId);
    }

    @PostMapping
    public String write(@RequestBody DiaryDto dto){
        return diaryService.write(dto);
    }

    @PutMapping("/{id}")
    public Diary config(@RequestBody DiaryDto dto, @PathVariable Long id){

        return diaryService.config(dto, id);
    }
    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id){ diaryService.delete(id);
    }

}
