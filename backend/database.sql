-- Schema for Campus Placement & Off-Campus Application Tracker
CREATE DATABASE IF NOT EXISTS placement_tracker;
USE placement_tracker;

DROP TABLE IF EXISTS applications;

CREATE TABLE applications (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    company_name VARCHAR(100) NOT NULL,
    job_role VARCHAR(100) NOT NULL,
    status VARCHAR(40) NOT NULL DEFAULT 'Applied',
    applied_date DATE NOT NULL,
    INDEX idx_company_status (company_name, status)
);

-- Seed data used for local API & UI filter testing
INSERT INTO applications (company_name, job_role, status, applied_date) VALUES
('TCS', 'Assistant System Engineer', 'Test Scheduled', '2026-11-12'),
('Capgemini', 'Software Analyst', 'Interview', '2026-11-24'),
('Cognizant', 'Programmer Analyst Trainee', 'Applied', '2026-12-05'),
('Revature', 'Associate Software Engineer (PEP)', 'Applied', '2026-12-20');
