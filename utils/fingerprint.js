import FingerprintJS from '@fingerprintjs/fingerprintjs'

let visitorId = null

export async function getFingerprint() {
    // if (visitorId) {
    //     return visitorId
    // }

    try {
        const fp = await FingerprintJS.load({
            monitoring: false,          // 关闭官方监控，减少额外请求
            screenResolution: true,     // 屏幕分辨率
            screenOrientation: true,    // 屏幕方向
            colorDepth: true,           // 色深
            devicePixelRatio: true,     // DPR
            availableScreenResolution: true,
            timezone: true,             // 时区
            sessionStorage: true,
            localStorage: true,
            indexedDb: true,
            addBehavior: false,         // 旧 IE 特征，可关
            openDatabase: true,
            cpuClass: true,
            platform: true,
            doNotTrack: true,
            plugins: true,              // 插件列表
            canvas: true,               // Canvas 指纹
            webgl: true,                // WebGL 指纹
            webglVendorAndRenderer: true,
            adBlock: false,             // 广告拦截检测，非必要
            hasLiedLanguages: false,
            hasLiedResolution: false,
            hasLiedOs: false,
            hasLiedBrowser: false,
            touchSupport: true,
            fonts: true,                // 字体列表（高熵）
            fontsFlash: false,          // Flash 已死
            audio: true,                // 音频上下文
            enumerateDevices: true,     // 媒体设备列表
            pixelRatio: true
        })
        const result = await fp.get()
        visitorId = result.visitorId

        // 3. UA & 时区
        const ua = navigator.userAgent;
        const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;

        // 4. 字典序拼接 → 统一小写 → 去空格
        const raw = [visitorId, ua, tz]
            .map(s => s.trim().toLowerCase())
            .sort((a, b) => a.localeCompare(b))
            .join('|');

        // 5. SHA-256
        const hash = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(raw));
        const hex= Array.from(new Uint8Array(hash))
            .map(b => b.toString(16).padStart(2, '0'))
            .join('');
        return hex.slice(0, 32);   // 只要前 32 位
        // const navigatorInfo = navigator.userAgent + navigator.language + navigator.platform;
        // const screenInfo = `${screen.width}x${screen.height}x${screen.colorDepth}`;
        // const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
        // const deviceInfo=navigatorInfo + screenInfo + timeZone;
        // const hashString = visitorId+deviceInfo
        // let hash = 0;
        // for (let i = 0; i < hashString.length; i++) {
        //     const chr = hashString.charCodeAt(i);
        //     hash = ((hash << 5) - hash) + chr;
        //     hash = hash & 0xFFFFFFFF; // 取模操作
        // }
        // return hash.toString();
       // return visitorId
    } catch (error) {
       // console.error('获取指纹失败:', error)
        return null
    }
}


// let ipAddress=""
// await uni.request({
//     url: 'https://api.ipify.org?format=json',
//     success: (res) => {
//         ipAddress =  res.data.ip
//     },
//     fail: (err) => {
//         //  return hash.toString()
//     }
// });
// console.log(+ipAddress)
// console.log(fingerprint)
