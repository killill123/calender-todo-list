package com.example.todobackend.calender.controller;

import com.example.todobackend.calender.domain.Calender;
import com.example.todobackend.calender.service.CalenderService;
import lombok.AllArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.Date;
import java.util.List;
import java.util.Optional;

@CrossOrigin(origins = "http://localhost:3000")
@RestController
@AllArgsConstructor
@RequestMapping("/api/calender")
public class CalenderController {
    private final CalenderService calenderService;
    @PostMapping("/create/date/{date}")
    public String createDate(@PathVariable @DateTimeFormat(pattern = "yyyy-MM-dd") LocalDate date ){
        return  calenderService.createDate(date);
    }
    @GetMapping("/find/id/{date}")
    public Optional<Calender> findDate(@PathVariable @DateTimeFormat(pattern = "yyyy-MM-dd") LocalDate date ){
        return calenderService.findByValue(date);
    }
    @GetMapping("/find/date/{id}")
    public  Optional<Calender> findId(@PathVariable Long id){
        return  calenderService.findById(id);
    }
    @GetMapping
    public List<Calender> findall(){
        return calenderService.findall();
    }



}
