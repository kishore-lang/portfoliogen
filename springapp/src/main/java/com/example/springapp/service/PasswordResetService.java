package com.example.springapp.service;

import org.springframework.stereotype.Service;

import java.time.Duration;
import java.time.Instant;
import java.util.Map;
import java.util.Optional;
import java.util.UUID;
import java.util.concurrent.ConcurrentHashMap;

@Service
public class PasswordResetService {
    private static final Duration TOKEN_DURATION = Duration.ofMinutes(15);

    private final Map<String, ResetEntry> tokens = new ConcurrentHashMap<>();

    public String createToken(String email) {
        String token = UUID.randomUUID().toString();
        tokens.put(token, new ResetEntry(email, Instant.now().plus(TOKEN_DURATION)));
        return token;
    }

    public Optional<String> getEmailForToken(String token) {
        return Optional.ofNullable(tokens.get(token))
                .filter(entry -> entry.expiresAt.isAfter(Instant.now()))
                .map(entry -> entry.email);
    }

    public void invalidateToken(String token) {
        tokens.remove(token);
    }

    private record ResetEntry(String email, Instant expiresAt) {}
}
