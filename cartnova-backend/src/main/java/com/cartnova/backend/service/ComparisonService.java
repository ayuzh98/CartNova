package com.cartnova.backend.service;

import com.cartnova.backend.dto.catalog.ProductResponse;
import com.cartnova.backend.entity.ComparisonItem;
import com.cartnova.backend.entity.Product;
import com.cartnova.backend.entity.User;
import com.cartnova.backend.exception.ApiException;
import com.cartnova.backend.repository.ComparisonItemRepository;
import com.cartnova.backend.repository.UserRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class ComparisonService {

    private static final int MAX_ITEMS = 4;

    private final ComparisonItemRepository comparisonItemRepository;
    private final UserRepository userRepository;
    private final ProductService productService;

    public ComparisonService(
            ComparisonItemRepository comparisonItemRepository,
            UserRepository userRepository,
            ProductService productService
    ) {
        this.comparisonItemRepository = comparisonItemRepository;
        this.userRepository = userRepository;
        this.productService = productService;
    }

    @Transactional(readOnly = true)
    public List<ProductResponse> list(Long userId) {
        return comparisonItemRepository.findByUserIdOrderByIdAsc(userId).stream()
                .map(ComparisonItem::getProduct)
                .map(ProductResponse::from)
                .toList();
    }

    @Transactional
    public List<ProductResponse> add(Long userId, Long productId) {
        Product product = productService.findActive(productId);
        if (comparisonItemRepository.existsByUserIdAndProductId(userId, productId)) {
            throw new ApiException(HttpStatus.CONFLICT, "Product is already in comparison");
        }
        if (comparisonItemRepository.countByUserId(userId) >= MAX_ITEMS) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "You can compare up to " + MAX_ITEMS + " products");
        }
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "User not found"));
        ComparisonItem item = new ComparisonItem();
        item.setUser(user);
        item.setProduct(product);
        comparisonItemRepository.save(item);
        return list(userId);
    }

    @Transactional
    public List<ProductResponse> remove(Long userId, Long productId) {
        if (!comparisonItemRepository.existsByUserIdAndProductId(userId, productId)) {
            throw new ApiException(HttpStatus.NOT_FOUND, "Comparison item not found");
        }
        comparisonItemRepository.deleteByUserIdAndProductId(userId, productId);
        return list(userId);
    }

    @Transactional
    public void clear(Long userId) {
        comparisonItemRepository.deleteByUserId(userId);
    }
}
