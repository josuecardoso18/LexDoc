CREATE DATABASE IF NOT EXISTS lexapp_db DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE lexapp_db;
-- O Hibernate cria/atualiza as tabelas automaticamente com spring.jpa.hibernate.ddl-auto=update.
-- Entidades principais: advogado e cliente, ambas com endereço embutido.
