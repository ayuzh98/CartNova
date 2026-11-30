package com.cartnova.backend.config;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.jdbc.autoconfigure.DataSourceProperties;
import org.springframework.boot.context.event.ApplicationEnvironmentPreparedEvent;
import org.springframework.context.ApplicationListener;
import org.springframework.core.env.MapPropertySource;
import org.springframework.lang.NonNull;
import org.springframework.stereotype.Component;

import java.util.HashMap;
import java.util.Map;

/**
 * Maps Railway-style mysql:// URLs to JDBC URLs without logging credentials.
 */
@Component
public class DataSourceEnvironmentConfig implements ApplicationListener<ApplicationEnvironmentPreparedEvent> {

    private static final Logger log = LoggerFactory.getLogger(DataSourceEnvironmentConfig.class);

    @Override
    public void onApplicationEvent(@NonNull ApplicationEnvironmentPreparedEvent event) {
        String raw = firstNonBlank(
                event.getEnvironment().getProperty("DB_URL"),
                event.getEnvironment().getProperty("MYSQL_URL"),
                event.getEnvironment().getProperty("DATABASE_URL")
        );
        if (raw == null || !raw.startsWith("mysql://")) {
            return;
        }
        Map<String, Object> map = MysqlUrlEnvironmentPostProcessor.datasourceProperties(raw);
        event.getEnvironment().getPropertySources().addFirst(new MapPropertySource("cartnovaDatasource", map));
        log.info("Mapped mysql:// connection URL to JDBC format");
    }

    static String toJdbcUrl(String mysqlUrl) {
        return MysqlUrlEnvironmentPostProcessor.toJdbcUrl(mysqlUrl);
    }

    private static String firstNonBlank(String... values) {
        for (String value : values) {
            if (value != null && !value.isBlank()) {
                return value;
            }
        }
        return null;
    }

    @SuppressWarnings("unused")
    private DataSourceProperties unusedHint() {
        return null;
    }
}
