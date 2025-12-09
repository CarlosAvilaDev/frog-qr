import React, { useState, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { QRCodeGenerator } from '../src'

// Demo 1: Básico
const Demo1 = () => {
    return (
        <QRCodeGenerator
            url="https://example.com"
            size={300}
        />
    )
}

// Demo 2: Con Logo (usando un emoji como logo simple)
const Demo2 = () => {
    // Crear un canvas con emoji como logo
    const [logoDataUrl, setLogoDataUrl] = useState<string>('')

    useEffect(() => {
        const canvas = document.createElement('canvas')
        canvas.width = 100
        canvas.height = 100
        const ctx = canvas.getContext('2d')
        if (ctx) {
            ctx.fillStyle = '#667eea'
            ctx.fillRect(0, 0, 100, 100)
            ctx.font = '60px Arial'
            ctx.textAlign = 'center'
            ctx.textBaseline = 'middle'
            ctx.fillText('🚀', 50, 50)
            setLogoDataUrl(canvas.toDataURL())
        }
    }, [])

    if (!logoDataUrl) return <div>Cargando...</div>

    return (
        <QRCodeGenerator
            url="https://github.com"
            logoPath={logoDataUrl}
            logoSize={25}
            size={300}
        />
    )
}

// Demo 3: Personalizable
const Demo3 = () => {
    const [config, setConfig] = useState({
        url: 'https://github.com',
        size: 400,
        qrColor: '#000000',
        bgColor: '#ffffff',
        errorLevel: 'H' as 'L' | 'M' | 'Q' | 'H'
    })

    useEffect(() => {
        const urlInput = document.getElementById('customUrl') as HTMLInputElement
        const sizeInput = document.getElementById('customSize') as HTMLInputElement
        const qrColorInput = document.getElementById('customQrColor') as HTMLInputElement
        const bgColorInput = document.getElementById('customBgColor') as HTMLInputElement
        const errorLevelInput = document.getElementById('customErrorLevel') as HTMLSelectElement

        const handleUpdate = () => {
            setConfig({
                url: urlInput.value,
                size: parseInt(sizeInput.value),
                qrColor: qrColorInput.value,
                bgColor: bgColorInput.value,
                errorLevel: errorLevelInput.value as 'L' | 'M' | 'Q' | 'H'
            })
        }

        urlInput.addEventListener('input', handleUpdate)
        sizeInput.addEventListener('input', handleUpdate)
        qrColorInput.addEventListener('change', handleUpdate)
        bgColorInput.addEventListener('change', handleUpdate)
        errorLevelInput.addEventListener('change', handleUpdate)

        return () => {
            urlInput.removeEventListener('input', handleUpdate)
            sizeInput.removeEventListener('input', handleUpdate)
            qrColorInput.removeEventListener('change', handleUpdate)
            bgColorInput.removeEventListener('change', handleUpdate)
            errorLevelInput.removeEventListener('change', handleUpdate)
        }
    }, [])

    return (
        <QRCodeGenerator
            url={config.url}
            size={config.size}
            qrColor={config.qrColor}
            bgColor={config.bgColor}
            errorLevel={config.errorLevel}
        />
    )
}

// Demo 4: Con Callbacks
const Demo4 = () => {
    const logEvent = (message: string) => {
        const logDiv = document.getElementById('events-log')
        if (logDiv) {
            const time = new Date().toLocaleTimeString()
            const entry = document.createElement('div')
            entry.textContent = `[${time}] ${message}`
            entry.style.marginBottom = '0.25rem'
            logDiv.appendChild(entry)
            logDiv.scrollTop = logDiv.scrollHeight
        }
    }

    return (
        <QRCodeGenerator
            url="https://anthropic.com"
            size={300}
            callbacks={{
                onLoadStart: () => logEvent('⏳ Iniciando generación...'),
                onGenerate: () => logEvent('✅ QR generado exitosamente'),
                onError: (error) => logEvent(`❌ Error: ${error.message}`),
                onLoadEnd: () => logEvent('🏁 Proceso finalizado')
            }}
        />
    )
}

// Demo 5: Texto simple
const Demo5 = () => {
    const [text, setText] = useState('Hola Mundo!')

    useEffect(() => {
        const input = document.getElementById('simpleText') as HTMLInputElement
        const handleChange = () => setText(input.value)
        input.addEventListener('input', handleChange)
        return () => input.removeEventListener('input', handleChange)
    }, [])

    return (
        <QRCodeGenerator
            url={text}
            validateUrl={false}
            size={300}
        />
    )
}

// Demo 6: Custom buttons
const Demo6 = () => {
    return (
        <QRCodeGenerator
            url="https://claude.ai"
            size={300}
            downloadButtonText="⬇️ Guardar"
            copyButtonText="📋 Copiar"
        />
    )
}

const Demo8 = () => {
    const CustomDownloadButton = (
        <button
            style={{
                padding: '0.75rem 1.5rem',
                backgroundColor: '#ec4899',
                color: 'white',
                border: '2px solid #db2777',
                borderRadius: '9999px',
                cursor: 'pointer',
                fontSize: '1rem',
                fontWeight: 'bold',
                boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
                transition: 'all 0.2s'
            }}
            onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'scale(1.05)'
                e.currentTarget.style.boxShadow = '0 6px 8px rgba(0,0,0,0.15)'
            }}
            onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'scale(1)'
                e.currentTarget.style.boxShadow = '0 4px 6px rgba(0,0,0,0.1)'
            }}
        >
            🎉 Descargar Ahora
        </button>
    )

    const CustomCopyButton = (
        <button
            style={{
                padding: '0.75rem 1.5rem',
                backgroundColor: '#8b5cf6',
                color: 'white',
                border: '2px solid #7c3aed',
                borderRadius: '9999px',
                cursor: 'pointer',
                fontSize: '1rem',
                fontWeight: 'bold',
                boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
                transition: 'all 0.2s'
            }}
            onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'scale(1.05)'
                e.currentTarget.style.boxShadow = '0 6px 8px rgba(0,0,0,0.15)'
            }}
            onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'scale(1)'
                e.currentTarget.style.boxShadow = '0 4px 6px rgba(0,0,0,0.1)'
            }}
        >
            📋 Copiar QR
        </button>
    )

    return (
        <QRCodeGenerator
            url="https://example.com"
            size={300}
            downloadButton={CustomDownloadButton}
            copyButton={CustomCopyButton}
        />
    )
}

// Renderizar todos los demos
const demos = [
    { id: 'demo1', component: <Demo1 /> },
    { id: 'demo2', component: <Demo2 /> },
    { id: 'demo3', component: <Demo3 /> },
    { id: 'demo4', component: <Demo4 /> },
    { id: 'demo5', component: <Demo5 /> },
    { id: 'demo6', component: <Demo6 /> },
    { id: 'demo8', component: <Demo8 /> }
]

demos.forEach(({ id, component }) => {
    const element = document.getElementById(id)
    if (element) {
        const root = createRoot(element)
        root.render(component)
    }
})