package com.example.todobackend.user.service;

import com.example.todobackend.user.domain.User;
import com.example.todobackend.user.dto.UserInputDto;
import com.example.todobackend.user.repository.UserRepository;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;




@Service
@AllArgsConstructor
public class UserService {
    private final UserRepository repository;

    public void signup(UserInputDto dto){
        if(repository.findByUsername(dto.getUsername()).isPresent()){
            throw new IllegalArgumentException("이미 존재하는 사용자입니다.");
        }

        User user = User.builder()
                .username(dto.getUsername())
                .password(dto.getPassword())
                .build();
        repository.save(user);
    }

    public User login(UserInputDto dto) {
        User user = repository.findByUsername(dto.getUsername()).orElseThrow(() -> new IllegalArgumentException("not found"));
        if (! dto.getPassword().equals(user.getPassword())){
            throw new IllegalArgumentException("비밀번호가 틀림.");
        }
        return user;
    }

}
