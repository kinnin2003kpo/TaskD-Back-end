import { Injectable, NotFoundException } from '@nestjs/common';

@Injectable()
export class OffresService {
  private offres: any[] = [
    { id: '1', titre: 'Ménage', description: 'Ménage maison 2 pièces', prix: 5000, lieu: 'Cotonou', auteur: 'Jean' },
    { id: '2', titre: 'Livraison', description: 'Livraison colis', prix: 3000, lieu: 'Abomey', auteur: 'Marie' },
  ];

  findAll() {
    return this.offres;
  }

  findOne(id: string) {
    const offre = this.offres.find((o) => o.id === id);
    if (!offre) throw new NotFoundException('Offre introuvable');
    return offre;
  }

  create(body: any) {
    const offre = {
      id: String(this.offres.length + 1),
      titre: body.titre,
      description: body.description,
      prix: body.prix,
      lieu: body.lieu,
      auteur: body.auteur,
    };
    this.offres.push(offre);
    return { message: 'Offre créée', offre };
  }
}