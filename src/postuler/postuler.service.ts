import { Injectable } from '@nestjs/common';

@Injectable()
export class PostulerService {
  private candidatures: any[] = [];

  create(body: any) {
    const candidature = {
      id: String(this.candidatures.length + 1),
      offreId: body.offreId,
      nom: body.nom,
      message: body.message,
      date: new Date(),
    };
    this.candidatures.push(candidature);
    return { message: 'Candidature envoyée', candidature };
  }

  findAll() {
    return this.candidatures;
  }
}