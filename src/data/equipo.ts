import type { MiembroEquipo } from "@/types";

import angelFierro from "@/assets/Nuestra gente/0.1. Angel Fierro/Angel-Fierro-sin-fondo-v2.webp";
import santiagoNarvaez from "@/assets/Nuestra gente/0.4. Santiago Narvaez/Santiago-Narvaez-sin-fondo.webp";
import carlosMorillo from "@/assets/Nuestra gente/0.5. Carlos Morillo/Carlos-Morillo-sin-fondo.webp";

// El orden define la posición en la cuadrícula: el socio fundador va primero
export const miembrosEquipo: MiembroEquipo[] = [
  {
    id: 1,
    slug: "angel-fierro",
    name: "Juan Ángel Fierro Suarez",
    cargo: "Socio Fundador y Director",
    area: "Derecho de la Empresa, comercio y consumo",
    foto: angelFierro.src,
    experienciaAcademica:
      "Abogado de la Universidad Nacional de Colombia y estudiante de la Especialización en Derecho de los Negocios de la Universidad Externado de Colombia. Es miembro del Colegio de Abogados Comercialistas (CAC) y del Instituto Colombiano de Derecho del Consumo (ICODECO), y miembro fundador de la Corporación Memorias para la Paz del Sur (COMPAS).",
    experienciaProfesional:
      "Como director de Fierro Fermat, cuenta con experiencia en derecho empresarial y del consumo —incluyendo relaciones de consumo financiero e inmobiliario— , con práctica en litigio y asesoría jurídica integral. Ha representado a personas naturales y empresas en la prevención y resolución de conflictos, en controversias contractuales y patrimoniales, y en la toma de decisiones jurídicas estratégicas, combinando rigor técnico, criterio jurídico y vocación de servicio.",
  },
  {
    id: 2,
    slug: "santiago-narvaez",
    name: "Santiago Andrés Narvaez",
    cargo: "Asociado",
    area: "Derecho Concursal e Insolvencia",
    foto: santiagoNarvaez.src,
    experienciaAcademica:
      "Abogado de la Universidad Surcolombiana, y actualmente estudiante de la especialización en Derecho Comercial en la Universidad Externado de Colombia. Ostenta el título de Conciliador en Derecho y a la par cuenta con diplomado en Mecanismos Alternativos de Solución de Conflictos.",
    experienciaProfesional:
      "Ha fungido como secretario auxiliar del área de insolvencia de persona natural no comerciante en el Centro de Conciliación de la Universidad Surcolombiana. En el ejercicio profesional, cuenta con experiencia en trámites de derecho concursal, tanto de insolvencia empresarial como de persona natural no comerciante, y en las actuaciones que se derivan de ellos. Así mismo, tiene experiencia en la atención y representación jurídica de entidades de los sectores financiero y asegurador. En materia de seguros, su enfoque es la responsabilidad civil extracontractual (RCE) y contractual (RCC) derivada de accidentes de tránsito.",
  },
  {
    id: 3,
    slug: "carlos-morillo",
    name: "Carlos Andrés Morillo Melo",
    cargo: "Asociado",
    area: "Seguros automovilísticos y tránsito",
    foto: carlosMorillo.src,
    experienciaAcademica:
      "Abogado de la Universidad Nacional de Colombia; donde se desempeñó como monitor de la asignatura El Papel del Juez. Posteriormente prestó sus servicios en la Comisión Colombiana de Juristas y ha laborado en prestigiosas firmas de abogados.",
    experienciaProfesional:
      "Cuenta con experiencia profesional en consultoría y asesoría en acciones constitucionales, procesos administrativos y contencioso administrativos. Así mismo, tiene experiencia en la representación judicial y administrativa en trámites de reclamaciones de seguros en accidentes de tránsito, particularmente en el ramo de Seguros Obligatorios de Tránsito (SOAT).",
  },
];

export const miembrosEquipoMap = miembrosEquipo.reduce(
  (acc, miembro) => {
    acc[miembro.slug] = miembro;
    return acc;
  },
  {} as Record<string, MiembroEquipo>,
);
