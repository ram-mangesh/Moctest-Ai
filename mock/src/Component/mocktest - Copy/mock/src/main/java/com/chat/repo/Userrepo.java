package com.chat.repo;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.chat.entity.User;

public interface Userrepo extends JpaRepository<User, Long> {
    public Optional<User> findByEmail(String email); 
		// TODO Auto-generated method stub
	
}
