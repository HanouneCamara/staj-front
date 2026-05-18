export interface OfferDTO {
  id: number;
  titre: string;
  nomEntreprise: string;
  description: string;
  ville: string;
  domaine: string;
  dureeMois: number;
  remuneration: number;
  dateDebut: string; // Présent dans ton JSON
  status: string;
}