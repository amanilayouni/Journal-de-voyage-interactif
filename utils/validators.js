export const validatePhotoInput = ({ title, note }) => {
  const errors = [];

  if (!title || !title.trim()) {
    errors.push('Le titre est obligatoire.');
  }

  if (title && title.trim().length > 80) {
    errors.push('Le titre doit faire au maximum 80 caractères.');
  }

  if (note && note.trim().length > 300) {
    errors.push('La note doit faire au maximum 300 caractères.');
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
};