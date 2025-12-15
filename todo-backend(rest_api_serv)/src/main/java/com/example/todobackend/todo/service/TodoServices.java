package com.example.todobackend.todo.service;



import com.example.todobackend.todo.domain.todo;
import com.example.todobackend.todo.dto.CalendarInfo;
import com.example.todobackend.todo.dto.WriteDto;
import com.example.todobackend.todo.repository.TodoRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
    @RequiredArgsConstructor
    public class TodoServices {
        private final TodoRepository todoRepository;

        public List<CalendarInfo> findAll(){
            System.out.print(todoRepository.findAllCalendarInfo());
            return todoRepository.findAllCalendarInfo();
        }
        public todo findOne(Long id){
            return todoRepository.findById(id).orElseThrow(()->new IllegalCallerException("해당 일정을 찾을 수 없음"));
        }
    public List<todo> findByUserId(Long userId){
        return todoRepository.findByUserId(userId);
    }
        @Transactional
        public todo write(WriteDto dto){
            todo set = todo.builder()
                    .title(dto.getTitle())
                    .idDate(dto.getIdDate())
                    .color(dto.getColor())
                    .textColor(dto.getTextColor())
                    .userId(dto.getUserId() )
                    .build();
            return todoRepository.save(set);
        }

        public void delete(Long id){
            todo doto =todoRepository.findById(id).orElseThrow(
                    ()->new IllegalCallerException("해당 일정을 찾을 수 없음")
                    );
            todoRepository.delete(doto);
        }
        @Transactional
        public todo config(WriteDto dto, Long id){
            todo todo =todoRepository.findById(id).orElseThrow(
                    ()->new IllegalCallerException("해당 일정을 찾을 수 없음")
            );
            todo.setTitle(dto.getTitle());
            return todo;
        }

}
