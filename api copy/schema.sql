CREATE DATABASE inventory_sims;
USE inventory_sims;


CREATE TABLE users(
user_id INT PRIMARY KEY AUTO_INCREMENT,
username VARCHAR(100) NOT NULL UNIQUE,
password VARCHAR(255) NOT NULL
);

CREATE TABLE spare_parts(
spare_part_id INT PRIMARY KEY AUTO_INCREMENT,
name VARCHAR(100) NOT NULL,
category VARCHAR(100) NOT NULL,
unit_price INT NOT NULL
);

CREATE TABLE stock_in(
stock_in_id INT PRIMARY KEY AUTO_INCREMENT,
spare_part_id INT NOT NULL,
quantity INT NOT NULL,
stock_in_date DATE,

FOREIGN KEY(spare_part_id) REFERENCES spare_parts(spare_part_id)
ON DELETE CASCADE

);

CREATE TABLE stock_out(
stock_out_id INT PRIMARY KEY AUTO_INCREMENT,
spare_part_id INT NOT NULL,
quantity INT NOT NULL,
unit_price INT NOT NULL,
stock_out_date DATE,

FOREIGN KEY(spare_part_id) REFERENCES spare_parts(spare_part_id)
ON DELETE CASCADE

);

