package com.cartnova.backend.config;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.env.EnvironmentPostProcessor;
import org.springframework.core.env.ConfigurableEnvironment;
import org.springframework.core.env.MapPropertySource;

import java.util.HashMap;
import java.util.Map;

public class MysqlUrlEnvironmentPostProcessor implements EnvironmentPostProcessor {

    @Override
    public void postProcessEnvironment(ConfigurableEnvironment environment, SpringApplication application) {
        String raw = firstNonBlank(
                environment.getProperty("DB_URL"),
                environment.getProperty("MYSQL_URL"),
                environment.getProperty("DATABASE_URL")
        );
        if (raw == null || !raw.startsWith("mysql://")) {
            return;
        }
        environment.getPropertySources().addFirst(new MapPropertySource("cartnovaDatasource", datasourceProperties(raw)));
    }

    static Map<String, Object> datasourceProperties(String mysqlUrl) {
        Map<String, Object> map = new HashMap<>();
        String withoutScheme = mysqlUrl.substring("mysql://".length());
        int at = withoutScheme.lastIndexOf('@');
        String hostPart = withoutScheme;
        if (at >= 0) {
            String userInfo = withoutScheme.substring(0, at);
            hostPart = withoutScheme.substring(at + 1);
            int colon = userInfo.indexOf(':');
            if (colon >= 0) {
                map.put("spring.datasource.username", decode(userInfo.substring(0, colon)));
                map.put("spring.datasource.password", decode(userInfo.substring(colon + 1)));
            } else if (!userInfo.isBlank()) {
                map.put("spring.datasource.username", decode(userInfo));
            }
        }
        map.put("spring.datasource.url", toJdbcUrlFromHostPart(hostPart));
        return map;
    }

    static String toJdbcUrl(String mysqlUrl) {
        return String.valueOf(datasourceProperties(mysqlUrl).get("spring.datasource.url"));
    }

    private static String toJdbcUrlFromHostPart(String hostPart) {
        String extra = hostPart.contains("?") ? "" : "?useSSL=true&allowPublicKeyRetrieval=true&characterEncoding=utf8&serverTimezone=UTC";
        return "jdbc:mysql://" + hostPart + extra;
    }

    private static String decode(String value) {
        return java.net.URLDecoder.decode(value, java.nio.charset.StandardCharsets.UTF_8);
    }

    private static String firstNonBlank(String... values) {
        for (String value : values) {
            if (value != null && !value.isBlank()) {
                return value;
            }
        }
        return null;
    }
}
