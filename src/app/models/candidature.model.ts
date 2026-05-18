export enum StatutCandidature {
    EN_ATTENTE = 'EN_ATTENTE',
    ACCEPTEE = 'ACCEPTEE',
    REFUSEE = 'REFUSEE',
    ANNULEE = 'ANNULEE'
}

export interface CandidatureDTO {
    id: number;
    dateCandidature: Date;
    statut: StatutCandidature;

    // Infos de l'offre
    idOffer: number;
    titreOffre: string;

    // Infos de l'étudiant
    idUser: number;
    nomCompletStudent: string;
    cvUrl: string;
    specialite: string;
}