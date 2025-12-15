package com.example.todobackend.user.controller;

import com.example.todobackend.user.domain.User;
import com.example.todobackend.user.dto.UserInputDto;
import com.example.todobackend.user.service.UserService;
import jakarta.servlet.http.HttpSession;
import lombok.AllArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@CrossOrigin(origins = "http://localhost:3000", allowCredentials = "true")
@RestController
@AllArgsConstructor
public class UserController {
    private final UserService userService;

    @GetMapping
    public Map<String, Object> getUser(HttpSession session) {
        Object user = session.getAttribute("user");

        if (user == null) {
            return Map.of("loggedIn", false);
        }

        return Map.of(
                "loggedIn", true,
                "username", user
        );
    }

    @PostMapping("/api/user/signup")
    public void signup(@RequestBody UserInputDto dto) {
        userService.signup(dto);
    }

    @PostMapping("/api/user/login")
    public User login(@RequestBody UserInputDto dto, HttpSession session) {
       User user = userService.login(dto);
        if (user == null) {
            throw new RuntimeException("Invalid credentials");
        }
        session.setAttribute("user", user);
        return user;
    }
    @PostMapping("api/user/logout")
    public void logout(HttpSession session){
        session.removeAttribute("user");
    }
}
