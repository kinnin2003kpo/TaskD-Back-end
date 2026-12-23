CREATE TABLES offres.candidatures(
    id UUID PRIMARY KEY DEFAULT gen_random_UUID(),
    offres_id UUID REFERENCES offres.offres(id) ON DELETE CASCADE,
    collaborateur_id UUID REFERENCES identity.users(id),
    message TEXT,
    statut VARCHA(20) DEFAULT 'en attente',
    created_at TIMESTAMP DEFAULT NOW()
),