/**
 * Tipos para datos de servicios
 */

export interface AreaPractica {
  slug        : string;
  title       : string;
  description : string;
  /** Párrafos que siguen a la descripción, solo en la página de detalle */
  parrafosAdicionales? : string[];
  image?      : string;
  portafolio  : string[];
}
