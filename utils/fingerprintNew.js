/**
 * 增强浏览器指纹
 * 返回 {visitorId, finalId, features}
 */
import FingerprintJS from '@fingerprintjs/fingerprintjs'
import CryptoJS from 'crypto-js'
export async function getEnhancedFingerprint() {
    // 1. 基础指纹
    const fp = await FingerprintJS.load()
    const base = await fp.get()
    console.log(base)
    const visitorId = base.visitorId

    // 2. Canvas 指纹
    const canvas = document.createElement('canvas')
    const ctx = canvas.getContext('2d')
    ctx.textBaseline = 'top'
    ctx.font = '14px Arial'
    ctx.fillStyle = '#f60'
    ctx.fillRect(0, 0, 60, 20)
    ctx.fillStyle = '#069'
    ctx.fillText('canvas fingerprint', 2, 2)
    const canvasHash = await hash(canvas.toDataURL())

    // 3. WebGL 指纹
    const glCanvas = document.createElement('canvas')
    const gl = glCanvas.getContext('webgl') || glCanvas.getContext('experimental-webgl')
    const debugInfo = gl.getExtension('WEBGL_debug_renderer_info')
    const vendor = gl.getParameter(debugInfo.UNMASKED_VENDOR_WEBGL)
    const renderer = gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL)
    const webglHash = await hash(vendor + '~' + renderer)

    // 4. AudioContext 指纹
    const audioCtx = new (window.OfflineAudioContext || window.webkitOfflineAudioContext)(1, 5000, 44100)
    const oscillator = audioCtx.createOscillator()
    oscillator.type = 'triangle'
    oscillator.frequency.setValueAtTime(10000, audioCtx.currentTime)
    const compressor = audioCtx.createDynamicsCompressor()
    oscillator.connect(compressor)
    compressor.connect(audioCtx.destination)
    oscillator.start(0)
    await audioCtx.startRendering()
    const audioHash = await hash(audioCtx.currentTime.toString())

    // 5. 字体枚举
    const baseFonts = ['monospace', 'sans-serif', 'serif']
    const testFonts = [
        'Arial', 'Calibri', 'Courier', 'Comic Sans MS', 'Helvetica',
        'Times New Roman', 'Verdana', 'Microsoft YaHei'
    ]
    const span = document.createElement('span')
    span.style.fontSize = '72px'
    span.innerHTML = 'mmmmmmmmmwwwwwww'
    const body = document.body
    const defaultWidth = {}
    const defaultHeight = {}
    baseFonts.forEach(base => {
        span.style.fontFamily = base
        body.appendChild(span)
        defaultWidth[base] = span.offsetWidth
        defaultHeight[base] = span.offsetHeight
        body.removeChild(span)
    })
    const detectedFonts = []
    testFonts.forEach(font => {
        let detected = false
        baseFonts.forEach(base => {
            span.style.fontFamily = `'${font}',${base}`
            body.appendChild(span)
            const matched = (span.offsetWidth !== defaultWidth[base] || span.offsetHeight !== defaultHeight[base])
            body.removeChild(span)
            if (matched) detected = true
        })
        if (detected) detectedFonts.push(font)
    })
    const fontHash = await hash(detectedFonts.sort().join(','))

    // 6. 二次哈希生成最终 ID
    const finalId = await hash([visitorId, canvasHash, webglHash, audioHash, fontHash].join('|'))

    // // 7. 硬件/浏览器特性
    // const features = {
    //     platform: navigator.platform,
    //     cores: navigator.hardwareConcurrency || 0,
    //     memory: navigator.deviceMemory || 0,
    //     language: navigator.language,
    //     languages: navigator.languages.join(','),
    //     touch: 'ontouchstart' in window,
    //     vendor,
    //     renderer,
    //     canvasHash,
    //     webglHash,
    //     audioHash,
    //     fontHash,
    //     detectedFonts
    // }

    return {  finalId }
}

// 工具：SHA-256 哈希
async function hash(str) {
    let sha256 = CryptoJS.SHA256(str).toString();
    if(sha256){
        return sha256.slice(0, 32);
    }
    return '';
}
