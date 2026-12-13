export interface GuestExperienceInput {
  guestName: string;
  origin: string;
  stayType: string;
  rating: number;
  comment: string;
}

export interface GuestExperience extends GuestExperienceInput {
  id: string;
  createdAt: string;
}

export interface ExperienceValidationErrors {
  guestName?: string;
  origin?: string;
  comment?: string;
}

export function validateExperienceForm(values: GuestExperienceInput): ExperienceValidationErrors {
  const errors: ExperienceValidationErrors = {};
  if (!values.guestName.trim() || values.guestName.trim().length < 2) {
    errors.guestName = 'Inserisci il tuo nome.';
  }
  if (!values.origin.trim() || values.origin.trim().length < 2) {
    errors.origin = 'Indica la tua città o provenienza.';
  }
  if (!values.comment.trim() || values.comment.trim().length < 12) {
    errors.comment = 'Scrivi almeno un breve racconto della tua esperienza (minimo 12 caratteri).';
  }
  return errors;
}
