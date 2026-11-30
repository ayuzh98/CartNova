package com.cartnova.backend.config;

import org.junit.jupiter.api.Test;

import java.util.Map;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;

class MysqlUrlEnvironmentPostProcessorTest {

    @Test
    void mapsMysqlUrlAndCredentialsWithoutLoggingPasswordInUrlHost() {
        Map<String, Object> props = MysqlUrlEnvironmentPostProcessor.datasourceProperties(
                "mysql://cartuser:p%40ss@example.mysql.railway.internal:3306/cartnova"
        );

        assertEquals(
                "jdbc:mysql://example.mysql.railway.internal:3306/cartnova?useSSL=true&allowPublicKeyRetrieval=true&characterEncoding=utf8&serverTimezone=UTC",
                props.get("spring.datasource.url")
        );
        assertEquals("cartuser", props.get("spring.datasource.username"));
        assertEquals("p@ss", props.get("spring.datasource.password"));
        assertFalse(String.valueOf(props.get("spring.datasource.url")).contains("cartuser"));
    }
}
