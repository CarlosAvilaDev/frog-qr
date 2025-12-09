export type ErrorCorrectionLevel = 'L' | 'M' | 'Q' | 'H';
export type ExportFormat = 'png' | 'jpeg' | 'svg' | 'base64' | 'blob';
export interface QRLogoConfig {
    path: string;
    size?: number;
    padding?: number;
}
export interface QRCallbacks {
    onGenerate?: (canvas: HTMLCanvasElement) => void;
    onError?: (error: Error) => void;
    onLoadStart?: () => void;
    onLoadEnd?: () => void;
    onValidationError?: (error: string) => void;
}
export interface QRGeneratorConfig {
    url: string;
    logoPath?: string;
    size?: number;
    logoSize?: number;
    qrColor?: string;
    bgColor?: string;
    errorLevel?: ErrorCorrectionLevel;
    padding?: number;
    autoGenerate?: boolean;
    validateUrl?: boolean;
    callbacks?: QRCallbacks;
}
export interface QRExportOptions {
    format?: ExportFormat;
    quality?: number;
    filename?: string;
}
export interface UseQRGeneratorReturn {
    containerRef: React.RefObject<HTMLDivElement>;
    canvasRef: React.RefObject<HTMLDivElement>;
    generateQR: () => Promise<void>;
    downloadQR: (filename?: string) => void;
    exportAs: (options: QRExportOptions) => Promise<string | Blob | null>;
    copyToClipboard: () => Promise<void>;
    getBase64: (format?: 'png' | 'jpeg') => string | null;
    loading: boolean;
    error: string | null;
    canvasElement: HTMLCanvasElement | null;
    qrGenerated: boolean;
}
export interface QRCodeGeneratorProps extends QRGeneratorConfig {
    className?: string;
    style?: React.CSSProperties;
    showDownloadButton?: boolean;
    showCopyButton?: boolean;
    downloadButtonText?: string;
    copyButtonText?: string;
    downloadButton?: React.ReactNode;
    copyButton?: React.ReactNode;
}
//# sourceMappingURL=index.d.ts.map