package com.cartnova.backend.service;

import com.cartnova.backend.dto.address.AddressRequest;
import com.cartnova.backend.dto.address.AddressResponse;
import com.cartnova.backend.entity.Address;
import com.cartnova.backend.entity.User;
import com.cartnova.backend.exception.ApiException;
import com.cartnova.backend.repository.AddressRepository;
import com.cartnova.backend.repository.UserRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class AddressService {

    private final AddressRepository addressRepository;
    private final UserRepository userRepository;

    public AddressService(AddressRepository addressRepository, UserRepository userRepository) {
        this.addressRepository = addressRepository;
        this.userRepository = userRepository;
    }

    @Transactional(readOnly = true)
    public List<AddressResponse> list(Long userId) {
        return addressRepository.findByUserIdOrderByDefaultAddressDescIdDesc(userId).stream()
                .map(AddressResponse::from)
                .toList();
    }

    @Transactional(readOnly = true)
    public AddressResponse get(Long userId, Long id) {
        return AddressResponse.from(owned(userId, id));
    }

    @Transactional
    public AddressResponse create(Long userId, AddressRequest request) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "User not found"));
        Address address = new Address();
        address.setUser(user);
        apply(address, request);
        boolean makeDefault = Boolean.TRUE.equals(request.defaultAddress())
                || addressRepository.findByUserIdOrderByDefaultAddressDescIdDesc(userId).isEmpty();
        address.setDefaultAddress(makeDefault);
        if (makeDefault) {
            clearDefaults(userId);
        }
        return AddressResponse.from(addressRepository.save(address));
    }

    @Transactional
    public AddressResponse update(Long userId, Long id, AddressRequest request) {
        Address address = owned(userId, id);
        apply(address, request);
        if (Boolean.TRUE.equals(request.defaultAddress())) {
            clearDefaults(userId);
            address.setDefaultAddress(true);
        } else if (request.defaultAddress() != null) {
            address.setDefaultAddress(false);
        }
        return AddressResponse.from(addressRepository.save(address));
    }

    @Transactional
    public void delete(Long userId, Long id) {
        Address address = owned(userId, id);
        addressRepository.delete(address);
    }

    public Address owned(Long userId, Long id) {
        return addressRepository.findByIdAndUserId(id, userId)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Address not found"));
    }

    private void clearDefaults(Long userId) {
        addressRepository.findByUserIdAndDefaultAddressTrue(userId)
                .forEach(existing -> existing.setDefaultAddress(false));
    }

    private void apply(Address address, AddressRequest request) {
        address.setFullName(request.fullName().trim());
        address.setPhone(request.phone().trim());
        address.setAddressLine1(request.addressLine1().trim());
        address.setAddressLine2(request.addressLine2());
        address.setCity(request.city().trim());
        address.setState(request.state().trim());
        address.setPostalCode(request.postalCode().trim());
        address.setCountry(request.country().trim());
    }
}
