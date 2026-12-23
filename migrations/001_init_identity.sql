-- 001_init_identity.sql : Schéma et table des utilisateurs
CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE SCHEMA IF NOT EXISTS identity;

CREATE TABLE IF NOT EXISTS identity.users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    nom VARCHAR(80) NOT NULL,
    prenoms VARCHAR(120) NOT NULL,
    username VARCHAR(50) UNIQUE,
    telephone VARCHAR(20) NOT NULL,
    email VARCHAR(255) NOT NULL,
    profession VARCHAR(120) NOT NULL,
    password_hash TEXT NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'ACTIVE'
        CHECK (status IN ('ACTIVE', 'SUSPENDED')),
    terms_accepted_at TIMESTAMPTZ NOT NULL,
    locked_until TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Email unique sans distinction de majuscules/minuscules
CREATE UNIQUE INDEX IF NOT EXISTS users_email_unique
ON identity.users (LOWER(email));
