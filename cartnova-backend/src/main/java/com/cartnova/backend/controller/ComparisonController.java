package com.cartnova.backend.controller;

import com.cartnova.backend.dto.catalog.ProductIdRequest;
import com.cartnova.backend.dto.catalog.ProductResponse;
import com.cartnova.backend.security.CurrentUser;
import com.cartnova.backend.service.ComparisonService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/compare")
public class ComparisonController {

    private final ComparisonService comparisonService;

    public ComparisonController(ComparisonService comparisonService) {
        this.comparisonService = comparisonService;
    }

    @GetMapping
    public List<ProductResponse> list() {
        return comparisonService.list(CurrentUser.require().getId());
    }

    @PostMapping
    public ResponseEntity<List<ProductResponse>> add(@Valid @RequestBody ProductIdRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(comparisonService.add(CurrentUser.require().getId(), request.productId()));
    }

    @DeleteMapping("/{productId}")
    public List<ProductResponse> remove(@PathVariable Long productId) {
        return comparisonService.remove(CurrentUser.require().getId(), productId);
    }

    @DeleteMapping
    public ResponseEntity<Void> clear() {
        comparisonService.clear(CurrentUser.require().getId());
        return ResponseEntity.noContent().build();
    }
}
