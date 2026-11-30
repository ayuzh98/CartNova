package com.cartnova.backend;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.cartnova.backend.config.AdminBootstrap;
import com.cartnova.backend.entity.Role;
import com.cartnova.backend.repository.UserRepository;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.patch;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest(classes = com.cartnova.CartNovaApplication.class)
@AutoConfigureMockMvc
class ApiVerificationTest {

    @Autowired
    private MockMvc mockMvc;

    private final ObjectMapper objectMapper = new ObjectMapper();

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private AdminBootstrap adminBootstrap;

    @Test
    void verifiesDatabaseBackedApisAndSecurity() throws Exception {
        assertThat(passwordEncoder.encode("secret").startsWith("$2")).isTrue();

        mockMvc.perform(get("/api/health"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("UP"));

        mockMvc.perform(get("/actuator/health"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("UP"));

        mockMvc.perform(get("/api/cart")).andExpect(status().isUnauthorized());
        mockMvc.perform(get("/api/admin/dashboard")).andExpect(status().isUnauthorized());
        mockMvc.perform(get("/api/admin/dashboard").header("Authorization", bearer("not-a-valid-token")))
                .andExpect(status().isUnauthorized());
        mockMvc.perform(post("/api/auth/password")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"currentPassword":"old-password","newPassword":"NewPassword@123"}
                                """))
                .andExpect(status().isUnauthorized());

        mockMvc.perform(post("/api/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"email":"missing@cartnova.local","password":"wrong-password"}
                                """))
                .andExpect(status().isUnauthorized());

        String customerEmail = "customer-" + System.nanoTime() + "@cartnova.local";
        MvcResult register = mockMvc.perform(post("/api/auth/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {
                                  "fullName":"Nova Customer",
                                  "email":"%s",
                                  "password":"Customer@123",
                                  "phone":"9876543210",
                                  "termsAccepted":true,
                                  "role":"ADMIN"
                                }
                                """.formatted(customerEmail)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.token").isNotEmpty())
                .andExpect(jsonPath("$.user.role").value("CUSTOMER"))
                .andExpect(jsonPath("$.user.password").doesNotExist())
                .andReturn();
        String customerToken = token(register);
        long customerId = objectMapper.readTree(register.getResponse().getContentAsString())
                .path("user").path("id").asLong();

        mockMvc.perform(post("/api/auth/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {
                                  "fullName":"Nova Customer",
                                  "email":"%s",
                                  "password":"Customer@123",
                                  "phone":"9876543210",
                                  "termsAccepted":true
                                }
                                """.formatted(customerEmail)))
                .andExpect(status().isConflict());

        mockMvc.perform(post("/api/auth/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"fullName":"","email":"bad","password":"short","phone":"123"}
                                """))
                .andExpect(status().isBadRequest());
        mockMvc.perform(post("/api/auth/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {
                                  "fullName":"Terms Missing",
                                  "email":"terms-missing@cartnova.local",
                                  "password":"Customer@123",
                                  "phone":"9876543210",
                                  "termsAccepted":false
                                }
                                """))
                .andExpect(status().isBadRequest());

        MvcResult login = mockMvc.perform(post("/api/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"email":"%s","password":"Customer@123"}
                                """.formatted(customerEmail)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.token").isNotEmpty())
                .andReturn();
        customerToken = token(login);

        mockMvc.perform(get("/api/auth/me").header("Authorization", bearer(customerToken)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.email").value(customerEmail));

        mockMvc.perform(patch("/api/auth/me")
                        .header("Authorization", bearer(customerToken))
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"fullName":"Nova Customer Updated","phone":"9876543211"}
                                """))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.fullName").value("Nova Customer Updated"));
        mockMvc.perform(post("/api/auth/password")
                        .header("Authorization", bearer(customerToken))
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"currentPassword":"incorrect","newPassword":"Customer@456"}
                                """))
                .andExpect(status().isBadRequest());
        mockMvc.perform(post("/api/auth/password")
                        .header("Authorization", bearer(customerToken))
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"currentPassword":"Customer@123","newPassword":"Customer@456"}
                                """))
                .andExpect(status().isNoContent());
        mockMvc.perform(post("/api/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"email":"%s","password":"Customer@123"}
                                """.formatted(customerEmail)))
                .andExpect(status().isUnauthorized());
        MvcResult updatedPasswordLogin = mockMvc.perform(post("/api/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"email":"%s","password":"Customer@456"}
                                """.formatted(customerEmail)))
                .andExpect(status().isOk())
                .andReturn();
        customerToken = token(updatedPasswordLogin);

        MvcResult adminLogin = mockMvc.perform(post("/api/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"email":"ayush@2007","password":"ayush"}
                                """))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.user.role").value("ADMIN"))
                .andReturn();
        String adminToken = token(adminLogin);
        var bootstrappedAdmin = userRepository.findByEmailIgnoreCase("ayush@2007").orElseThrow();
        assertThat(bootstrappedAdmin.getRole()).isEqualTo(Role.ADMIN);
        assertThat(bootstrappedAdmin.getPasswordHash()).startsWith("$2");
        assertThat(passwordEncoder.matches("ayush", bootstrappedAdmin.getPasswordHash())).isTrue();

        mockMvc.perform(post("/api/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"email":"ayush@2007","password":"incorrect"}
                                """))
                .andExpect(status().isUnauthorized());

        adminBootstrap.run();
        assertThat(userRepository.countByRole(Role.ADMIN)).isEqualTo(1);
        assertThat(userRepository.findByEmailIgnoreCase("ayush@2007").orElseThrow().getId())
                .isEqualTo(bootstrappedAdmin.getId());

        mockMvc.perform(post("/api/categories")
                        .header("Authorization", bearer(customerToken))
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"name":"Should Fail","description":"nope"}
                                """))
                .andExpect(status().isForbidden());

        MvcResult category = mockMvc.perform(post("/api/categories")
                        .header("Authorization", bearer(adminToken))
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"name":"Verification","description":"API verification category"}
                                """))
                .andExpect(status().isCreated())
                .andReturn();
        long categoryId = id(category);

        mockMvc.perform(get("/api/categories"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].id").exists());
        mockMvc.perform(get("/api/categories/" + categoryId))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.name").value("Verification"));
        mockMvc.perform(get("/api/categories/999999")).andExpect(status().isNotFound());

        mockMvc.perform(put("/api/categories/" + categoryId)
                        .header("Authorization", bearer(adminToken))
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"name":"Verification Updated","description":"updated"}
                                """))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.name").value("Verification Updated"));

        MvcResult product = mockMvc.perform(post("/api/products")
                        .header("Authorization", bearer(adminToken))
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {
                                  "name":"Verification Headphones",
                                  "description":"Test product",
                                  "price":1999.00,
                                  "discountPrice":1499.00,
                                  "stockQuantity":20,
                                  "brand":"CartNova",
                                  "categoryId":%d,
                                  "active":true
                                }
                                """.formatted(categoryId)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.effectivePrice").value(1499.00))
                .andReturn();
        long productId = id(product);

        MvcResult product2 = mockMvc.perform(post("/api/products")
                        .header("Authorization", bearer(adminToken))
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {
                                  "name":"Verification Speaker",
                                  "description":"Second test product",
                                  "price":999.00,
                                  "stockQuantity":8,
                                  "brand":"CartNova",
                                  "categoryId":%d,
                                  "active":true
                                }
                                """.formatted(categoryId)))
                .andExpect(status().isCreated())
                .andReturn();
        long product2Id = id(product2);

        mockMvc.perform(get("/api/products"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.content").isArray());
        mockMvc.perform(get("/api/products").param("search", "Headphones").param("page", "0").param("size", "10"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.content[0].name").value("Verification Headphones"));
        mockMvc.perform(get("/api/products/" + productId))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value(productId));
        mockMvc.perform(get("/api/products/999999")).andExpect(status().isNotFound());

        mockMvc.perform(put("/api/products/" + productId)
                        .header("Authorization", bearer(adminToken))
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {
                                  "name":"Verification Headphones",
                                  "description":"Test product",
                                  "price":1999.00,
                                  "discountPrice":1499.00,
                                  "stockQuantity":20,
                                  "brand":"CartNova",
                                  "categoryId":%d,
                                  "active":true
                                }
                                """.formatted(categoryId)))
                .andExpect(status().isOk());

        mockMvc.perform(get("/api/cart").header("Authorization", bearer(customerToken)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.itemCount").value(0));

        MvcResult cart = mockMvc.perform(post("/api/cart/items")
                        .header("Authorization", bearer(customerToken))
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"productId":%d,"quantity":2}
                                """.formatted(productId)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.itemCount").value(2))
                .andExpect(jsonPath("$.subtotal").value(2998.00))
                .andReturn();
        long cartItemId = objectMapper.readTree(cart.getResponse().getContentAsString())
                .path("items").get(0).path("itemId").asLong();

        mockMvc.perform(put("/api/cart/items/" + cartItemId)
                        .header("Authorization", bearer(customerToken))
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"quantity":3}
                                """))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.itemCount").value(3))
                .andExpect(jsonPath("$.subtotal").value(4497.00));

        mockMvc.perform(post("/api/wishlist")
                        .header("Authorization", bearer(customerToken))
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"productId":%d}
                                """.formatted(productId)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$[0].id").value(productId));
        mockMvc.perform(post("/api/wishlist")
                        .header("Authorization", bearer(customerToken))
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"productId":%d}
                                """.formatted(productId)))
                .andExpect(status().isConflict());
        mockMvc.perform(get("/api/wishlist").header("Authorization", bearer(customerToken)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(1));
        mockMvc.perform(delete("/api/wishlist/" + productId).header("Authorization", bearer(customerToken)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(0));

        mockMvc.perform(post("/api/compare")
                        .header("Authorization", bearer(customerToken))
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"productId":%d}
                                """.formatted(productId)))
                .andExpect(status().isCreated());
        mockMvc.perform(post("/api/compare")
                        .header("Authorization", bearer(customerToken))
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"productId":%d}
                                """.formatted(product2Id)))
                .andExpect(status().isCreated());
        mockMvc.perform(post("/api/compare")
                        .header("Authorization", bearer(customerToken))
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"productId":%d}
                                """.formatted(productId)))
                .andExpect(status().isConflict());
        mockMvc.perform(get("/api/compare").header("Authorization", bearer(customerToken)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(2));
        mockMvc.perform(delete("/api/compare/" + product2Id).header("Authorization", bearer(customerToken)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(1));
        mockMvc.perform(delete("/api/compare").header("Authorization", bearer(customerToken)))
                .andExpect(status().isNoContent());

        MvcResult address = mockMvc.perform(post("/api/addresses")
                        .header("Authorization", bearer(customerToken))
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {
                                  "fullName":"Nova Customer",
                                  "phone":"9876543210",
                                  "addressLine1":"12 Market Street",
                                  "city":"Mumbai",
                                  "state":"MH",
                                  "postalCode":"400001",
                                  "country":"India",
                                  "defaultAddress":true
                                }
                                """))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.defaultAddress").value(true))
                .andReturn();
        long addressId = id(address);

        mockMvc.perform(get("/api/addresses").header("Authorization", bearer(customerToken)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(1));
        mockMvc.perform(put("/api/addresses/" + addressId)
                        .header("Authorization", bearer(customerToken))
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {
                                  "fullName":"Nova Customer",
                                  "phone":"9876543210",
                                  "addressLine1":"14 Market Street",
                                  "city":"Mumbai",
                                  "state":"MH",
                                  "postalCode":"400001",
                                  "country":"India",
                                  "defaultAddress":true
                                }
                                """))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.addressLine1").value("14 Market Street"));

        mockMvc.perform(post("/api/checkout")
                        .header("Authorization", bearer(customerToken))
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"addressId":%d,"paymentMethod":"ONLINE"}
                                """.formatted(addressId)))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.message").value("Online payments are not available yet"));
        mockMvc.perform(get("/api/cart").header("Authorization", bearer(customerToken)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.itemCount").value(3));

        String otherEmail = "other-" + System.nanoTime() + "@cartnova.local";
        MvcResult otherRegister = mockMvc.perform(post("/api/auth/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {
                                  "fullName":"Other User",
                                  "email":"%s",
                                  "password":"OtherUser@123",
                                  "phone":"9123456780",
                                  "termsAccepted":true
                                }
                                """.formatted(otherEmail)))
                .andExpect(status().isCreated())
                .andReturn();
        String otherToken = token(otherRegister);
        mockMvc.perform(get("/api/addresses/" + addressId).header("Authorization", bearer(otherToken)))
                .andExpect(status().isNotFound());

        MvcResult order = mockMvc.perform(post("/api/checkout")
                        .header("Authorization", bearer(customerToken))
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"addressId":%d,"paymentMethod":"COD"}
                                """.formatted(addressId)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.totalAmount").value(4497.00))
                .andExpect(jsonPath("$.orderStatus").value("PLACED"))
                .andExpect(jsonPath("$.paymentStatus").value("PENDING"))
                .andExpect(jsonPath("$.items.length()").value(1))
                .andReturn();
        long orderId = id(order);

        mockMvc.perform(get("/api/cart").header("Authorization", bearer(customerToken)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.itemCount").value(0));
        mockMvc.perform(get("/api/orders").header("Authorization", bearer(customerToken)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(1));
        mockMvc.perform(get("/api/orders/" + orderId).header("Authorization", bearer(customerToken)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value(orderId));
        mockMvc.perform(get("/api/orders/" + orderId).header("Authorization", bearer(otherToken)))
                .andExpect(status().isNotFound());
        mockMvc.perform(get("/api/orders/" + orderId + "/tracking").header("Authorization", bearer(customerToken)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.currentStatus").value("PLACED"));

        mockMvc.perform(post("/api/cart/items")
                        .header("Authorization", bearer(customerToken))
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"productId":%d,"quantity":1}
                                """.formatted(product2Id)))
                .andExpect(status().isOk())
                .andReturn();
        MvcResult secondOrder = mockMvc.perform(post("/api/checkout")
                        .header("Authorization", bearer(customerToken))
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"addressId":%d,"paymentMethod":"COD"}
                                """.formatted(addressId)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.orderStatus").value("PLACED"))
                .andReturn();
        long secondOrderId = id(secondOrder);
        mockMvc.perform(get("/api/products/" + product2Id))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.stockQuantity").value(7));
        mockMvc.perform(patch("/api/admin/orders/" + secondOrderId + "/status")
                        .header("Authorization", bearer(adminToken))
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"status":"CANCELLED"}
                                """))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.paymentStatus").value("CANCELLED"));
        mockMvc.perform(get("/api/products/" + product2Id))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.stockQuantity").value(8));
        mockMvc.perform(patch("/api/admin/orders/" + secondOrderId + "/status")
                        .header("Authorization", bearer(adminToken))
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"status":"PLACED"}
                                """))
                .andExpect(status().isConflict());
        mockMvc.perform(patch("/api/admin/orders/" + secondOrderId + "/status")
                        .header("Authorization", bearer(adminToken))
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"status":"CANCELLED"}
                                """))
                .andExpect(status().isOk());
        mockMvc.perform(get("/api/products/" + product2Id))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.stockQuantity").value(8));

        mockMvc.perform(get("/api/admin/dashboard").header("Authorization", bearer(customerToken)))
                .andExpect(status().isForbidden());
        mockMvc.perform(get("/api/admin/dashboard").header("Authorization", bearer(adminToken)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.totalUsers").isNumber())
                .andExpect(jsonPath("$.totalOrders").isNumber())
                .andExpect(jsonPath("$.totalRevenue").exists());
        mockMvc.perform(get("/api/admin/users").header("Authorization", bearer(adminToken)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].email").exists());
        mockMvc.perform(get("/api/admin/orders").header("Authorization", bearer(adminToken)))
                .andExpect(status().isOk());
        mockMvc.perform(patch("/api/admin/orders/" + orderId + "/status")
                        .header("Authorization", bearer(adminToken))
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"status":"SHIPPED"}
                                """))
                .andExpect(status().isConflict());
        mockMvc.perform(patch("/api/admin/orders/" + orderId + "/status")
                        .header("Authorization", bearer(adminToken))
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"status":"CONFIRMED"}
                                """))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.orderStatus").value("CONFIRMED"));
        mockMvc.perform(patch("/api/admin/orders/" + orderId + "/status")
                        .header("Authorization", bearer(adminToken))
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"status":"PACKED"}
                                """))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.orderStatus").value("PACKED"));
        mockMvc.perform(patch("/api/admin/orders/" + orderId + "/status")
                        .header("Authorization", bearer(adminToken))
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"status":"SHIPPED"}
                                """))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.orderStatus").value("SHIPPED"));
        mockMvc.perform(patch("/api/admin/orders/" + orderId + "/status")
                        .header("Authorization", bearer(adminToken))
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"status":"CANCELLED"}
                                """))
                .andExpect(status().isConflict());

        mockMvc.perform(patch("/api/admin/users/" + customerId)
                        .header("Authorization", bearer(adminToken))
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"enabled":false}
                                """))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.enabled").value(false));
        mockMvc.perform(get("/api/auth/me").header("Authorization", bearer(customerToken)))
                .andExpect(status().isUnauthorized());

        mockMvc.perform(delete("/api/products/" + product2Id).header("Authorization", bearer(adminToken)))
                .andExpect(status().isNoContent());
        mockMvc.perform(get("/api/products/" + product2Id)).andExpect(status().isNotFound());
        mockMvc.perform(delete("/api/categories/" + categoryId).header("Authorization", bearer(adminToken)))
                .andExpect(status().isNoContent());
    }

    private static String bearer(String token) {
        return "Bearer " + token;
    }

    private String token(MvcResult result) throws Exception {
        return objectMapper.readTree(result.getResponse().getContentAsString()).path("token").asText();
    }

    private long id(MvcResult result) throws Exception {
        JsonNode node = objectMapper.readTree(result.getResponse().getContentAsString());
        return node.path("id").asLong();
    }
}
