package com.cartnova.backend.service;

import com.cartnova.backend.dto.catalog.ProductResponse;
import com.cartnova.backend.entity.Product;
import com.cartnova.backend.entity.User;
import com.cartnova.backend.entity.WishlistItem;
import com.cartnova.backend.exception.ApiException;
import com.cartnova.backend.repository.UserRepository;
import com.cartnova.backend.repository.WishlistItemRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class WishlistService {

    private final WishlistItemRepository wishlistItemRepository;
    private final UserRepository userRepository;
    private final ProductService productService;

    public WishlistService(
            WishlistItemRepository wishlistItemRepository,
            UserRepository userRepository,
            ProductService productService
    ) {
        this.wishlistItemRepository = wishlistItemRepository;
        this.userRepository = userRepository;
        this.productService = productService;
    }

    @Transactional(readOnly = true)
    public List<ProductResponse> list(Long userId) {
        return wishlistItemRepository.findByUserIdOrderByIdDesc(userId).stream()
                .map(WishlistItem::getProduct)
                .map(ProductResponse::from)
                .toList();
    }

    @Transactional
    public List<ProductResponse> add(Long userId, Long productId) {
        Product product = productService.findActive(productId);
        if (wishlistItemRepository.existsByUserIdAndProductId(userId, productId)) {
            throw new ApiException(HttpStatus.CONFLICT, "Product is already in the wishlist");
        }
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "User not found"));
        WishlistItem item = new WishlistItem();
        item.setUser(user);
        item.setProduct(product);
        wishlistItemRepository.save(item);
        return list(userId);
    }

    @Transactional
    public List<ProductResponse> remove(Long userId, Long productId) {
        if (!wishlistItemRepository.existsByUserIdAndProductId(userId, productId)) {
            throw new ApiException(HttpStatus.NOT_FOUND, "Wishlist item not found");
        }
        wishlistItemRepository.deleteByUserIdAndProductId(userId, productId);
        return list(userId);
    }
}
