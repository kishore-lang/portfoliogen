package com.example.springapp.controller;

import com.example.springapp.model.User;
import com.example.springapp.repository.UserRepository;
import com.example.springapp.service.PasswordResetService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:5173")
public class AuthController {

    private final UserRepository userRepository;
    private final PasswordResetService passwordResetService;

    public AuthController(UserRepository userRepository, PasswordResetService passwordResetService) {
        this.userRepository = userRepository;
        this.passwordResetService = passwordResetService;
    }

    @PostMapping("/login")
    public ResponseEntity<User> login(@RequestBody Map<String, String> payload) {
        String email = payload.get("email");
        String password = payload.get("password");
        if (email == null || password == null) {
            return ResponseEntity.badRequest().build();
        }
        return userRepository.findByEmail(email)
                .filter(u -> password.equals(u.getPassword()))
                .map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.status(401).build());
    }

    record ResetRequest(String email) {}

    record ResetPayload(String token, String password) {}

    @PostMapping("/reset-request")
    public ResponseEntity<Map<String, String>> requestPasswordReset(@RequestBody ResetRequest request) {
        Map<String, String> response = new HashMap<>();
        response.put("message", "If an account with that email exists, a reset token was issued.");
        Optional<User> user = userRepository.findByEmail(request.email());
        user.ifPresent(u -> {
            String token = passwordResetService.createToken(u.getEmail());
            response.put("token", token);
            // in a real app, email the token; here we log it for immediate feedback
            System.out.println("Password reset token for " + u.getEmail() + ": " + token);
        });
        return ResponseEntity.ok(response);
    }

    @PostMapping("/reset")
    public ResponseEntity<Map<String, String>> resetPassword(@RequestBody ResetPayload payload) {
        String email = passwordResetService.getEmailForToken(payload.token()).orElse(null);
        if (email == null) {
            return ResponseEntity.status(400).body(Map.of("message", "Invalid or expired token."));
        }
        Optional<User> user = userRepository.findByEmail(email);
        if (user.isEmpty()) {
            return ResponseEntity.status(404).body(Map.of("message", "User not found."));
        }
        User existing = user.get();
        existing.setPassword(payload.password());
        userRepository.save(existing);
        passwordResetService.invalidateToken(payload.token());
        return ResponseEntity.ok(Map.of("message", "Password has been reset."));
    }
}
