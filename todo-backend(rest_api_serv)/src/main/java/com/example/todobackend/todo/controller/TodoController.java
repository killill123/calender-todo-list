    package com.example.todobackend.todo.controller;

    import com.example.todobackend.todo.domain.todo;
    import com.example.todobackend.todo.dto.CalendarInfo;
    import com.example.todobackend.todo.dto.WriteDto;
    import com.example.todobackend.todo.repository.TodoRepository;
    import com.example.todobackend.todo.service.TodoServices;
    import lombok.AllArgsConstructor;
    import org.springframework.web.bind.annotation.*;

    import java.util.List;

    @CrossOrigin(origins = "http://localhost:3000")
    @RestController
    @AllArgsConstructor
    @RequestMapping("/api/todo")
    public class TodoController {
        private final TodoServices todoServices;

        @GetMapping
        public List<CalendarInfo> mainpage(){
            return todoServices.findAll();
        }
        @GetMapping("/{id}")
        public todo detailpage(@PathVariable Long id){
            return todoServices.findOne(id);
        }
        @GetMapping("/user/{userId}")
        public List<todo> findByUserId(@PathVariable Long userId){

            return todoServices.findByUserId(userId);
        }


        @PostMapping
        public todo write(@RequestBody WriteDto dto){
            return todoServices.write(dto);
        }

        @DeleteMapping("/{id}")
        public void delete(@PathVariable Long id){ todoServices.delete(id);
        }
    }

