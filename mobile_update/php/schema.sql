CREATE TABLE IF NOT EXISTS hyatt_members (
    id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(32) NOT NULL UNIQUE,
    email VARCHAR(254) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    display_name VARCHAR(80) NOT NULL,
    profile_text TEXT NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS hyatt_reservations (
    id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
    member_id BIGINT UNSIGNED NOT NULL,
    hotel VARCHAR(50) NOT NULL,
    room VARCHAR(100) NOT NULL,
    arrival DATE NOT NULL,
    departure DATE NOT NULL,
    guests TINYINT UNSIGNED NOT NULL,
    nightly_price INT UNSIGNED NOT NULL,
    guest_text TEXT NOT NULL,
    active_key CHAR(64) DEFAULT NULL UNIQUE,
    cancelled_at DATETIME DEFAULT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    INDEX hyatt_reservations_member (member_id, arrival),
    CONSTRAINT hyatt_reservations_member_fk FOREIGN KEY (member_id) REFERENCES hyatt_members(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
