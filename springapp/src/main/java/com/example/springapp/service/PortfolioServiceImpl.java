package com.example.springapp.service;

import com.example.springapp.model.Portfolio;
import com.example.springapp.model.User;
import com.example.springapp.repository.PortfolioRepository;
import com.example.springapp.repository.UserRepository;
import org.springframework.stereotype.Service;

@Service
public class PortfolioServiceImpl implements PortfolioService {

    private final PortfolioRepository portfolioRepository;
    private final UserRepository userRepository;

    public PortfolioServiceImpl(PortfolioRepository portfolioRepository, UserRepository userRepository) {
        this.portfolioRepository = portfolioRepository;
        this.userRepository = userRepository;
    }

    @Override
    public Portfolio saveOrUpdate(Long userId, String contentJson) {
        Portfolio p = portfolioRepository.findByUserId(userId).orElse(null);
        if (p == null) {
            User user = userRepository.findById(userId).orElseThrow();
            p = new Portfolio();
            p.setUser(user);
        }
        p.setContentJson(contentJson);
        return portfolioRepository.save(p);
    }

    @Override
    public Portfolio getByUserId(Long userId) {
        return portfolioRepository.findByUserId(userId).orElse(null);
    }
}
