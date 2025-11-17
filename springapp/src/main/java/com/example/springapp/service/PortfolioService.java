package com.example.springapp.service;

import com.example.springapp.model.Portfolio;

public interface PortfolioService {
    Portfolio saveOrUpdate(Long userId, String contentJson);
    Portfolio getByUserId(Long userId);
}
