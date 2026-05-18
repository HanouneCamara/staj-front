export enum Role {
  STUDENT = 'STUDENT',
  COMPANY = 'COMPANY',
  ADMIN = 'ADMIN'
}

export enum NiveauEtude {
  BAC = 'BAC',
  BAC_PLUS_1 = 'BAC_PLUS_1',
  BAC_PLUS_2 = 'BAC_PLUS_2',
  BAC_PLUS_3 = 'BAC_PLUS_3',
  BAC_PLUS_4 = 'BAC_PLUS_4',
  BAC_PLUS_5 = 'BAC_PLUS_5'
}

export interface UserProfileDTO {
  idUser: number;
  email: string;
  nom: string;
  prenom: string;
  telephone: string;
  ville: string;
  adresse: string;
  role: Role;
  // Spécifique Étudiant
  specialite?: string;
  niveauEtude?: NiveauEtude;
  cvUrl?: string;
  siret?: string;
  nomEntreprise?: string;
  domaine?: string;
}