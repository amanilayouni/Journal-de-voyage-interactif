export const formatDateTime = (value) => {
  if (!value) return '—';
  return new Date(value).toLocaleString('fr-FR');
};

export const formatOnlyDate = (value) => {
  if (!value) return '—';
  return new Date(value).toLocaleDateString('fr-FR');
};

export const formatDayKey = (value) => {
  if (!value) return '';
  return new Date(value).toISOString().split('T')[0];
};