/**
 * Valida si una cadena es una URL válida
 */
export declare const isValidUrl: (url: string) => boolean;
/**
 * Formatea una URL agregando https:// si es necesario
 */
export declare const formatUrl: (url: string) => string;
/**
 * Valida si la URL es segura para generar QR
 */
export declare const isSecureUrl: (url: string) => boolean;
/**
 * Valida la longitud de datos para QR
 * Diferentes niveles de corrección soportan diferentes longitudes
 */
export declare const isValidQRDataLength: (data: string, errorLevel?: "L" | "M" | "Q" | "H") => boolean;
/**
 * Obtiene el mensaje de error de validación
 */
export declare const getValidationError: (url: string, errorLevel?: "L" | "M" | "Q" | "H") => string | null;
/**
 * Valida URL con opciones personalizadas
 */
export interface ValidateUrlOptions {
    requireSecure?: boolean;
    autoFormat?: boolean;
    errorLevel?: 'L' | 'M' | 'Q' | 'H';
}
export declare const validateUrl: (url: string, options?: ValidateUrlOptions) => {
    valid: boolean;
    url: string;
    error: string | null;
};
//# sourceMappingURL=validators.d.ts.map