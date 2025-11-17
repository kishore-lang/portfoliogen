package com.example.springapp.controller;

import com.example.springapp.model.Portfolio;
import com.example.springapp.service.PortfolioService;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/portfolio")
@CrossOrigin(origins = "http://localhost:5173")
public class PortfolioApiController {

    private final PortfolioService portfolioService;

    public PortfolioApiController(PortfolioService portfolioService) {
        this.portfolioService = portfolioService;
    }

    @PostMapping(path = "/save", consumes = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<Portfolio> save(@RequestBody Map<String,Object> payload) {
        Long userId = payload.get("userId") instanceof Number ? ((Number) payload.get("userId")).longValue() : null;
        Object content = payload.get("content");
        if (userId == null || content == null) return ResponseEntity.badRequest().build();
        return ResponseEntity.ok(portfolioService.saveOrUpdate(userId, JsonUtil.stringify(content)));
    }

    @GetMapping("/{userId}")
    public ResponseEntity<String> get(@PathVariable Long userId) {
        Portfolio p = portfolioService.getByUserId(userId);
        if (p == null) return ResponseEntity.notFound().build();
        return ResponseEntity.ok(p.getContentJson());
    }

    @PutMapping(path = "/{userId}/update", consumes = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<Portfolio> update(@PathVariable Long userId, @RequestBody Map<String,Object> payload) {
        Object content = payload.get("content");
        if (content == null) return ResponseEntity.badRequest().build();
        return ResponseEntity.ok(portfolioService.saveOrUpdate(userId, JsonUtil.stringify(content)));
    }

    // simple util for json
    static class JsonUtil {
        static String stringify(Object obj) {
            // naive JSON building via Jackson if present, else simple toString
            try {
                return new com.fasterxml.jackson.databind.ObjectMapper().writeValueAsString(obj);
            } catch (Exception e) {
                return String.valueOf(obj);
            }
        }
    }
}
