import { ExportFormat, QRExportOptions } from '../types';

/**
 * Convierte canvas a formato específico
 */
export declare const canvasToFormat: (canvas: HTMLCanvasElement, format?: ExportFormat, quality?: number) => Promise<string | Blob | null>;
/**
 * Descarga el canvas como archivo
 */
export declare const downloadCanvas: (canvas: HTMLCanvasElement, filename?: string, format?: "png" | "jpeg", quality?: number) => void;
/**
 * Copia el canvas al portapapeles
 */
export declare const copyCanvasToClipboard: (canvas: HTMLCanvasElement) => Promise<void>;
/**
 * Obtiene Base64 del canvas
 */
export declare const getBase64FromCanvas: (canvas: HTMLCanvasElement, format?: "png" | "jpeg", quality?: number) => string;
/**
 * Exporta el canvas según las opciones especificadas
 */
export declare const exportCanvas: (canvas: HTMLCanvasElement, options?: QRExportOptions) => Promise<string | Blob | null>;
/**
 * Valida la calidad del formato
 */
export declare const validateQuality: (quality: number) => number;
/**
 * Obtiene la extensión del archivo según el formato
 */
export declare const getFileExtension: (format: ExportFormat) => string;
/**
 * Genera un nombre de archivo con timestamp
 */
export declare const generateFilename: (format?: ExportFormat) => string;
//# sourceMappingURL=exporters.d.ts.map