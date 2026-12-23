CREATE SCHEMA IF NOT EXISTS offres;
CREATE TABLE offres.offres (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    titre VARCHAR(200) NOT NULL,
    description TEXT,
    budget DECIMAL,
    date_limite DATE,
    statut VARCHAR(20) DEFAULT 'ouverte',
    delegueur_id UUID REFERENCES identity.users(id),
    created_at TIMESTAMP DEFAULT NOW()
);