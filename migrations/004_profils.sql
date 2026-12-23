CREATE TABLE offres.profils (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES identify.users(id),
    competences TEXT
    experience TEXT,
    cv_fichier VARCHAR(255)
),