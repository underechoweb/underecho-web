import type { AreaPractica } from "@/types";
import empresaComercioImg from "@/assets/servicios/derecho_de_la_empresa_y_el_comercio.png";
import consumidorImg from "@/assets/servicios/del_consumidor.png";
import consumidorFinancieroImg from "@/assets/servicios/del_consumidor_financiero.png";
import civilFamiliaImg from "@/assets/servicios/civil_y_de_familia.png";
import inmobiliarioImg from "@/assets/servicios/derecho_inmobiliario.png";
import segurosTransitoImg from "@/assets/servicios/seguros_automovilisticos_y_transito.png";
import concursalEmpresarialImg from "@/assets/servicios/derecho_concursal_y_reestructuracion.webp";
import insolvenciaPersonaNaturalImg from "@/assets/servicios/insolvencia_persona_natural.webp";

export const areasPractica: AreaPractica[] = [
  {
    slug: "derecho-de-la-empresa-y-el-comercio",
    title: "Derecho de la Empresa y el Comercio",
    description:
      "Brindamos asesoría y acompañamiento jurídico a empresas, sociedades y empresarios en la estructuración de sus negocios, la organización de sus relaciones societarias y el desarrollo de sus actividades económicas. Intervenimos en la prevención y resolución de conflictos, la gestión de riesgos jurídicos y la protección de los intereses de la empresa, con soluciones orientadas a fortalecer su estructura legal y respaldar la toma de decisiones.",
    image: empresaComercioImg.src,
    portafolio: [
      "Asesoría jurídica empresarial y societaria",
      "Constitución, estructuración y transformación de sociedades",
      "Reformas estatutarias y organización societaria",
      "Gobierno corporativo y deberes de administradores",
      "Contratos empresariales y mercantiles",
      "Conflictos societarios y controversias entre socios",
      "Responsabilidad de administradores y representantes legales",
      "Litigios comerciales y societarios",
      "Títulos valores y procesos ejecutivos",
      "Disolución y liquidación de sociedades",
    ],
  },
  {
    slug: "proteccion-del-consumidor",
    title: "Protección al Consumidor",
    description:
      "Defendemos los derechos de quienes adquieren bienes y servicios en el marco de relaciones de consumo. Acompañamos a nuestros clientes frente a incumplimientos contractuales, productos defectuosos, publicidad engañosa, cláusulas abusivas y cualquier práctica que afecte el equilibrio entre consumidor y proveedor.",
    image: consumidorImg.src,
    portafolio: [
      "Asesoría jurídica en relaciones de consumo",
      "Representación en reclamaciones directas ante proveedores",
      "Litigio en procesos de protección al consumidor",
      "Acciones ante la Superintendencia de Industria y Comercio",
      "Revisión de condiciones contractuales y garantías",
      "Defensa frente a publicidad engañosa",
      "Conciliaciones y negociación de controversias",
    ],
  },
  {
    slug: "proteccion-al-consumidor-financiero",
    title: "Protección al Consumidor Financiero",
    description:
      "Brindamos acompañamiento especializado a clientes de bancos, compañías de seguros, fiduciarias y demás entidades del sector financiero, garantizando el respeto de sus derechos frente a prácticas abusivas, cobros indebidos, reportes injustificados y desequilibrios contractuales en productos financieros.",
    image: consumidorFinancieroImg.src,
    portafolio: [
      "Asesoría jurídica en materia financiera y bancaria",
      "Reclamaciones frente a entidades financieras",
      "Litigio en defensa del consumidor financiero",
      "Impugnación de cláusulas abusivas en contratos financieros",
      "Defensa ante reportes en centrales de riesgo",
      "Representación ante la Superintendencia Financiera",
      "Revisión de contratos de crédito, leasing y seguros",
      "Acompañamiento en procesos administrativos y judiciales",
    ],
  },
  {
    slug: "derecho-inmobiliario",
    title: "Derecho Inmobiliario",
    description:
      "Asesoramos y representamos a personas y empresas en asuntos relacionados con la adquisición, financiación, desarrollo y transferencia de bienes inmuebles. Acompañamos la revisión jurídica de inmuebles y proyectos inmobiliarios, así como la gestión de controversias con constructoras, promotoras, fiduciarias y otros intervinientes en negocios inmobiliarios, procurando la protección de los derechos e intereses patrimoniales de nuestros clientes.",
    image: inmobiliarioImg.src,
    portafolio: [
      "Asesoría jurídica",
      "Protección y representación del consumidor inmobiliario",
      "Revisión jurídica y estudio de títulos de bienes inmuebles",
      "Análisis de promesas de compraventa, contratos y documentos de vinculación a proyectos inmobiliarios",
      "Reclamaciones frente a constructoras, promotoras y fiduciarias",
      "Controversias relacionadas con encargos fiduciarios y patrimonios autónomos inmobiliarios",
      "Desistimiento de negocios inmobiliarios y solicitudes de devolución de recursos",
      "Incumplimientos contractuales, retrasos en la entrega y controversias sobre proyectos de vivienda",
      "Negociación, conciliación y reclamaciones extrajudiciales",
      "Litigios y representación judicial en conflictos inmobiliarios",
      "Compraventa, transferencia y saneamiento jurídico de bienes inmuebles",
      "Revisión de riesgos jurídicos en operaciones inmobiliarias",
    ],
  },
  {
    slug: "derecho-civil-y-de-familia",
    title: "Derecho civil y de Familia",
    description:
      "Brindamos asesoría y representación jurídica en asuntos civiles, patrimoniales, contractuales y familiares, abordando cada caso con rigor técnico, criterio profesional y responsabilidad. Acompañamos la gestión de relaciones jurídicas, la protección de derechos e intereses patrimoniales y la resolución de controversias, procurando soluciones acordes con las particularidades de cada asunto.",
    image: civilFamiliaImg.src,
    portafolio: [
      "Asesoría jurídica",
      "Litigio",
      "Elaboración, revisión y negociación de contratos",
      "Responsabilidad civil contractual y extracontractual",
      "Obligaciones, cobro jurídico y procesos ejecutivos",
      "Bienes, propiedad y derechos reales",
      "Procesos declarativos y controversias patrimoniales",
      "Divorcios y cesación de efectos civiles del matrimonio religioso",
      "Custodia, cuidado personal, alimentos y régimen de visitas",
      "Filiación, reconocimiento e impugnación",
      "Sucesiones y conflictos hereditarios",
      "Acuerdos familiares, negociación y conciliación",
    ],
  },
  {
    slug: "seguros-automovilisticos-transito",
    title: "Seguros Automovilísticos y Tránsito",
    description:
      "Asesoramos y representamos a personas naturales y empresas en asuntos relacionados con seguros automovilísticos, pólizas SOAT, accidentes de tránsito y responsabilidad civil derivada de estos eventos. Brindamos acompañamiento jurídico en reclamaciones indemnizatorias, controversias con aseguradoras y actuaciones administrativas, orientado a la protección de los derechos e intereses de nuestros clientes. Contamos con especial atención en la reclamación de indemnizaciones por incapacidad permanente, muerte y gastos funerarios derivados de accidentes de tránsito, acompañando a las víctimas y sus familiares en la gestión de las prestaciones e indemnizaciones que legalmente correspondan.",
    image: segurosTransitoImg.src,
    portafolio: [
      "Asesoría jurídica en seguros automovilísticos y tránsito",
      "Reclamaciones ante aseguradoras",
      "Litigio derivado de accidentes de tránsito",
      "Responsabilidad civil por accidentes",
      "Defensa en procesos contravencionales de tránsito",
      "Impugnación de comparendos y sanciones",
      "Acompañamiento en trámites ante autoridades de tránsito",
      "Conciliaciones y negociación de conflictos",
    ],
  },
  {
    slug: "derecho-concursal-y-reestructuracion-empresarial",
    title: "Derecho Concursal y Reestructuración Empresarial",
    description:
      "Brindamos asesoría y representación jurídica especializada a sociedades, empresas, empresarios y acreedores que enfrentan situaciones de insolvencia, dificultades financieras o desequilibrios en su estructura de obligaciones. Acompañamos la identificación y estructuración de alternativas jurídicas para preservar la empresa como unidad productiva, reorganizar sus relaciones crediticias y comerciales, proteger los intereses de los acreedores y procurar la continuidad de las actividades económicas.",
    parrafosAdicionales: [
      "Intervenimos en procesos de reorganización empresarial, mecanismos de recuperación y negociación de obligaciones, así como en procedimientos de liquidación judicial y liquidación judicial simplificada. Nuestro acompañamiento comprende el análisis de viabilidad, la estructuración de estrategias concursales, la negociación de acuerdos y la representación de los intereses de nuestros clientes ante las autoridades competentes, procurando soluciones jurídicamente sostenibles y acordes con la realidad económica de cada situación.",
    ],
    image: concursalEmpresarialImg.src,
    portafolio: [
      "Diagnóstico jurídico de situaciones de insolvencia y evaluación de alternativas de recuperación empresarial",
      "Asesoría y representación en procesos de reorganización empresarial bajo la Ley 1116 de 2006",
      "Estructuración, preparación y presentación de solicitudes de admisión a procesos de reorganización ordinaria y abreviada",
      "Asesoría en mecanismos de negociación de acuerdos de reorganización y procedimientos de recuperación empresarial previstos en la Ley 2437 de 2024",
      "Estructuración, negociación, elaboración y seguimiento de acuerdos de reorganización empresarial",
      "Revisión jurídica de inventarios de activos y pasivos, relaciones de acreencias, calificación y graduación de créditos y determinación de derechos de voto",
      "Representación de deudores y acreedores en audiencias, negociaciones, objeciones y controversias propias de los procesos concursales",
      "Asesoría en la reestructuración de pasivos, capitalización de acreencias, financiación durante la reorganización y mecanismos de alivio financiero",
      "Defensa de derechos de acreedores laborales, fiscales, comerciales, financieros y garantizados, de acuerdo con su posición jurídica y las reglas de prelación de créditos",
      "Asesoría y representación en controversias relacionadas con la ejecución, modificación e incumplimiento de acuerdos de reorganización",
      "Acompañamiento en procesos de liquidación judicial y liquidación judicial simplificada",
      "Representación en actuaciones relacionadas con la presentación, reconocimiento, calificación y graduación de créditos, objeciones, inventarios, enajenación y adjudicación de activos",
      "Asesoría en mecanismos de salvamento empresarial y conservación de unidades productivas en escenarios de liquidación inminente, cuando exista viabilidad jurídica y económica",
      "Acompañamiento jurídico en la terminación de procesos concursales y en las controversias derivadas de la liquidación empresarial",
    ],
  },
  {
    slug: "insolvencia-persona-natural-y-pequeno-comerciante",
    title: "Insolvencia de la Persona Natural y del Pequeño Comerciante",
    description:
      "Brindamos asesoría y representación jurídica a personas naturales no comerciantes y pequeños comerciantes que atraviesan situaciones de sobreendeudamiento o dificultades económicas que les impiden atender oportunamente sus obligaciones. Nuestro acompañamiento está orientado a identificar alternativas legales para normalizar las relaciones crediticias, negociar condiciones de pago acordes con la capacidad económica del deudor y, cuando corresponda, adelantar los procedimientos de liquidación patrimonial previstos en la legislación colombiana.",
    parrafosAdicionales: [
      "Asesoramos integralmente a nuestros clientes en los procedimientos de negociación de deudas, convalidación de acuerdos privados y liquidación patrimonial, procurando una adecuada protección de sus derechos e intereses patrimoniales. Asimismo, acompañamos a los acreedores en la defensa y reconocimiento de sus créditos, la formulación de objeciones y el ejercicio de los derechos que les asisten dentro de estos procedimientos.",
      "Nuestro servicio se desarrolla con fundamento en el Código General del Proceso, especialmente en las disposiciones modificadas por la Ley 2445 de 2025, y demás normas concordantes, bajo un enfoque jurídico responsable, cercano y ajustado a las condiciones particulares de cada persona.",
    ],
    image: insolvenciaPersonaNaturalImg.src,
    portafolio: [
      "Asesoría y diagnóstico jurídico de situaciones de sobreendeudamiento e insolvencia de personas naturales",
      "Evaluación de los requisitos de procedencia y acceso al régimen de insolvencia de la persona natural no comerciante y del pequeño comerciante",
      "Análisis de la situación económica y patrimonial del deudor, incluyendo ingresos, obligaciones, activos, pasivos y capacidad real de pago",
      "Preparación, estructuración y presentación de solicitudes de negociación de deudas ante centros de conciliación autorizados y notarías competentes",
      "Asesoría y representación jurídica durante las audiencias de negociación de deudas y las etapas propias del procedimiento",
      "Estructuración de propuestas de pago y negociación de condiciones relativas a plazos, cuotas, tasas de interés y demás condiciones de las obligaciones",
      "Acompañamiento en la negociación con entidades financieras, establecimientos de crédito, cooperativas, entidades públicas, proveedores y demás acreedores",
      "Asesoría y representación en la convalidación de acuerdos privados de pago, conforme a los requisitos legales",
      "Defensa de los derechos del deudor frente a actuaciones de cobro, procesos ejecutivos y medidas cautelares, de acuerdo con los efectos legales de la admisión al procedimiento de insolvencia",
      "Representación de acreedores en la presentación, reconocimiento y discusión de sus créditos dentro de los procedimientos de insolvencia",
      "Formulación de objeciones y controversias relacionadas con la existencia, cuantía, naturaleza, prelación y reconocimiento de las obligaciones",
      "Asesoría y representación en procedimientos de liquidación patrimonial de la persona natural",
      "Preparación y acompañamiento de solicitudes de apertura de liquidación patrimonial, incluida su procedencia directa cuando se cumplan los presupuestos legales",
      "Representación ante los jueces civiles competentes en las controversias derivadas de los procedimientos de insolvencia",
      "Acompañamiento en la elaboración, revisión y ejecución de acuerdos de pago y en el cumplimiento de las obligaciones derivadas de estos",
    ],
  },
];

export const areasDataMap = areasPractica.reduce(
  (acc, area) => {
    acc[area.slug] = area;
    return acc;
  },
  {} as Record<string, AreaPractica>,
);
