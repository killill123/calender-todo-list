package com.example.todobackend.diary.service;

import com.example.todobackend.diary.domain.Diary;
import com.example.todobackend.diary.dto.DiaryDto;
import com.example.todobackend.diary.repository.DiaryRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
@Service
@RequiredArgsConstructor
public class DiaryService {
    private final DiaryRepository diaryRepository;
    public List<Diary> findAll() {
        return diaryRepository.findAll();
    }

    public List<Diary> findByUserId(Long UserId){
        return diaryRepository.findByUserId(UserId);
    }

    public String write(DiaryDto dto) {
        Diary diary = Diary.builder()
                .context(dto.getContext())
                .idDate(dto.getIdDate())
                .userId(dto.getUserId())
                .build();
        try {
            diaryRepository.save(diary);
            return "생성했습니다";
        }catch (DataIntegrityViolationException e){
            return "이미 존재합니다";
        }
    }

    public void delete(Long id){
        Diary diary = diaryRepository.findById(id).orElseThrow(
                ()->new IllegalCallerException("해당 일정을 찾을 수 없음")
        );
        diaryRepository.delete(diary);
    }

    @Transactional
    public Diary config(DiaryDto dto, Long id){
        Diary diary = diaryRepository.findById(id).orElseThrow(
                ()->new IllegalCallerException("해당 일정을 찾을 수 없음")
        );
        diary.setContext(dto.getContext());
        return diary;
    }
}
