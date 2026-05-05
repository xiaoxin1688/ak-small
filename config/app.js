// +----------------------------------------------------------------------
// | CRMEB [ CRMEB赋能开发者，助力企业发展 ]
// +----------------------------------------------------------------------
// | Copyright (c) 2016~2021 https://www.crmeb.com All rights reserved.
// +----------------------------------------------------------------------
// | Licensed CRMEB并不是自由软件，未经许可不能去掉CRMEB相关版权
// +----------------------------------------------------------------------
// | Author: CRMEB Team <admin@crmeb.com>
// +----------------------------------------------------------------------
const SITE_NUM = 'marte' ;
const phoneRegexRules = {
	marte: /^(3|7|8|9)\d{7}$/,
	cheet: /^0\d{9,11}$/,
	marte_in:/^(5|7|8|)\d{7}$/,
};
const language = {
	marte: 'es',
	cheet: 'en',
	marte_in:'ni',
};
const httpUrlArr={
	marte: 'https://www.marteplus.com',
	cheet: 'https://www.cheetahmall.com',
	marte_in:'https://www.marte-ni.com',
}
const wssrlArr={
	marte: 'wss://www.marteplus.com/ws',
	cheet: 'wss://www.cheetahmall.com/ws',
	marte_in:'wss://www.marte-ni.com/ws',
}
const  lang = language[SITE_NUM]
const phone =phoneRegexRules[SITE_NUM]
const httpUrl = httpUrlArr[SITE_NUM]
const wssUrl =wssrlArr[SITE_NUM]
module.exports = {
	SITE_NAME:SITE_NUM,
	// 小程序配置
	// 请求域名 格式： https://您的域名
	//VUE_LANG:SITE_NUM==='cheet'?"en":'es',
	VUE_LANG:lang,
	//PHONE_FORMAT:SITE_NUM==='cheet'?$phoneRegexRules.cheet:$phoneRegexRules.marte,
	PHONE_FORMAT:phone,
	// H5配置
	// #ifdef H5
	//H5接口是浏览器地址，非单独部署不用修改
	HTTP_REQUEST_URL:  window.location.protocol + "//" + window.location.host,
	// 长连接地址，非单独部署不用修改
	VUE_APP_WS_URL: `ws://${window.location.host}/ws`,
	// #endif


	//#ifdef APP-PLUS
	HTTP_REQUEST_URL:httpUrl,
	// 长连接 格式：wss://您的域名
	VUE_APP_WS_URL: wssUrl,
	// #endif
	// 以下配置在不做二开的前提下,不需要做任何的修改
	HEADER: {
		'content-type': 'application/json',
		//#ifdef H5
		'Form-type': navigator.userAgent.toLowerCase().indexOf("micromessenger") !== -1 ? 'wechat' : 'h5',
		//#endif
		//#ifdef MP
		'Form-type': 'routine',
		//#endif
		//#ifdef APP-PLUS
		'Form-type': 'app',
		//#endif
	},
	// 回话密钥名称 请勿修改此配置
	TOKENNAME: 'Authori-zation',
	// 缓存时间 0 永久
	EXPIRE: 0,
	//分页最多显示条数
	LIMIT: 10
}
