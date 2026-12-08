export type EncuentroEvent = {
  date: string;
  time: string;
  location: string;
  locationConfirmed: boolean;
  ageGroup: string;
  groupAssignment: string;
  price: string;
  status: "Abierto";
};

export const encuentroEvent: EncuentroEvent = {
  date: "10 de diciembre de 2026",
  time: "6:30 p. m. – 9:00 p. m.",
  location: "Café Pujanza — Cl. 43 #75-23, Laureles – Estadio, Medellín",
  locationConfirmed: true,
  ageGroup: "Convocatoria abierta a todos los rangos de edad habilitados",
  groupAssignment: "Organización de grupos manual, a cargo del organizador",
  price: "$49.000 COP — Refrigerio incluido",
  status: "Abierto",
};
