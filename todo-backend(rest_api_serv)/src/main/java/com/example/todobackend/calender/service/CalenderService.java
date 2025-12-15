package com.example.todobackend.calender.service;

import com.example.todobackend.calender.domain.Calender;
import com.example.todobackend.calender.repository.CalenderRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.Date;
import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor

public class CalenderService {
    private final CalenderRepository calenderRepository;
    public String createDate(LocalDate date){
        Calender Date = Calender.builder()
                .dateValue(date)
                .build();
        try {
            calenderRepository.save(Date);
            return "생성했습니다";
        }catch (DataIntegrityViolationException e){
            return "이미 존재합니다";
        }
    }

    public Optional<Calender> findByValue(LocalDate date) {
        return calenderRepository.findByDateValue(date);
    }
    public Optional<Calender> findById(Long id){return  calenderRepository.findById(id);}
    public List<Calender> findall(){return calenderRepository.findAll();}
}
