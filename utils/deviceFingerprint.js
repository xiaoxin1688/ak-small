// utils/deviceFingerprint.js

// 生成唯一随机字符串（UUID）
function uuid() {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
        const r = Math.random() * 16 | 0;
        const v = c === 'x' ? r : (r & 0x3 | 0x8);
        return v.toString(16);
    });
}

// Hash 函数，用于压缩指纹字符串
function hashCode(str) {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
        const chr = str.charCodeAt(i);
        hash = (hash << 5) - hash + chr;
        hash |= 0; // 转为 32位整数
    }
    return hash.toString(16);
}

// 生成唯一设备指纹
 export async function getDeviceFingerprint() {

    // 优先读取本地存储，避免重复生成
    try {
       // let fingerprint
        let fingerprint = uni.getStorageSync('device_fingerprint');
        if (fingerprint) return fingerprint;
        // #ifndef APP-PLUS
        const sys = await new Promise((resolve, reject) => {
            uni.getSystemInfo({
                success: res => {
                    resolve(res);  // 成功时解析结果
                },
                fail: err => {
                    reject("info fail: " + err);  // 如果失败，抛出错误
                }
            });
        });
        // 拼接主要特征
        const baseStr = [
            sys.brand,           // 手机品牌
            sys.model,           // 手机型号
            sys.system,          // 系统版本
            sys.platform,        // 平台 (ios / android / web)
            sys.language,        // 系统语言
            sys.pixelRatio,      // 像素比
            sys.windowWidth,     // 屏幕宽度
            sys.windowHeight,    // 屏幕高度
            navigator.userAgent || '', // 浏览器 UA (H5下可用)
            uuid()               // 加入随机 UUID 进一步区分
        ].join('|');
        // 生成哈希值作为设备指纹
        fingerprint = hashCode(baseStr);
        // #endif
        // #ifdef APP-PLUS
        if (plus && plus.device) {
            fingerprint = plus.device.uuid; // 原生设备ID
        }
        // #endif
        // 存储本地，确保设备唯一
        uni.setStorageSync('device_fingerprint', fingerprint);

        return fingerprint;
    } catch (error) {
        console.error("error:", error);  // 如果捕获到错误，打印错误
        return ''
    }

}
