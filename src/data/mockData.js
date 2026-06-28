export const doctors = [
  { name: 'Dra. María Rodríguez', specialty: 'Ginecología y Obstetricia', rating: 4.9, reviews: 128, available: true },
  { name: 'Dr. Carlos Méndez', specialty: 'Medicina Materno-Fetal', rating: 4.8, reviews: 94, available: true },
  { name: 'Dra. Laura Vega', specialty: 'Neonatología', rating: 4.7, reviews: 76, available: false },
  { name: 'Dr. Andrés Torres', specialty: 'Ultrasonido Obstétrico', rating: 4.9, reviews: 112, available: true },
];

export const appointments = [
  { doctor: 'Dra. María Rodríguez', specialty: 'Ginecología', date: '28 jun 2026', time: '10:00 AM', status: 'approved', meetLink: 'https://meet.google.com' },
  { doctor: 'Dr. Carlos Méndez', specialty: 'Medicina Fetal', date: '5 jul 2026', time: '3:30 PM', status: 'proposed', proposedDate: '7 jul 2026, 11:00 AM' },
  { doctor: 'Dra. Laura Vega', specialty: 'Neonatología', date: '15 jul 2026', time: '9:00 AM', status: 'pending' },
];