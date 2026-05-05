<template>
  <view class="wrapper" :style="colorStyle">
    <view class="bag">
      <img :src="imgHost+'/statics/images/users/login-bg.jpg'" alt=""/>
    </view>
    <!-- #ifdef MP -->
    <view class="title-bar">
      <view class="icon" @click="back" v-if="!isHome">
        <image src="../static/left.png"></image>
      </view>
      <view class="icon" @click="home" v-else>
        <image src="../static/home.png"></image>
      </view>
      {{ pageTitle }}
    </view>
    <!-- #endif -->
    <view class="page-msg">
      <view class="title">
        <view class="shading">
          <image :src="logoUrl" v-if="logoUrl" class="logo-img"/>
        </view>
      </view>
    </view>
    <view class="page-form">

      <!-- 选择头像按钮，点击时显示选择框 -->
      <view class="item acea-row row-between-wrapper" @click="showAvatarPicker">
<!--        <text class="label" style="color: grey">{{ $t("头像") }}</text>-->
        <image src="../static/avat/def_avatar.png" class="item-img" style="width:20px;height: 20px"></image>
        <view class="gender-options">
          <view class="gender-option" >
            <!-- 默认头像，点击后弹出选择框 -->
            <image :src="selectedImage||'../static/tok-avat/2.png'" class="gender-img" />
          </view>
        </view>
      </view>

      <view class="item acea-row row-between-wrapper">
        <image src="../static/phone_1.png" class="item-img"/>
        <input type="text" :placeholder="$t('昵称')"  v-model="nickname"/>
      </view>
      <view class="item">
        <span class="phone-code" style="color: grey">{{ phone_code }}</span>
        <input type="number" :placeholder="$t('请输入手机号码')" v-model="account" maxlength="12"/>
      </view>
      <view class="item acea-row row-between-wrapper">
        <image src="../static/code_1.png" class="item-img"/>
        <input type="password" :placeholder="$t('请输入密码')" v-model="password"/>
      </view>
      <view class="item acea-row row-between-wrapper">
        <image src="../static/code_1.png" class="item-img"/>
        <input type="password" :placeholder="$t('再次输入密码')" v-model="rePassword"/>
      </view>
      <view class="item acea-row row-between-wrapper" v-show="v_code">
        <image src="../static/code_2.png" class="item-img"/>
        <input type="number" :placeholder="$t('请输入验证码')" maxlength="6" v-model="captcha"/>
        <view class="line"></view>
        <button class="code" :class="disabled ? 'on' : ''" :disabled="disabled" @click="code">
          {{ text }}
        </button>
      </view>
      <view class="item acea-row row-between-wrapper">
        <image src="../static/code_2.png" class="item-img"/>
        <input  type="text"  :placeholder="$t('请输入邀请码')" v-model="spread_spid"/>
      </view>
      <view class="btn" @click="submitData">
        {{ $t("立即注册") }}
      </view>
      <view class="text-center fs-32 text--w111-999 mt-32" @click="intoPage('/pages/users/login/index')">
        {{ $t("账号登录") }}
      </view>
      <!-- #ifdef APP-PLUS -->
    <!--  <view class="appLogin" v-if="!appLoginStatus && !appleLoginStatus">
        <view class="hds">
          <span class="line"></span>
          <p>{{ $t("其他方式登录") }}</p>
          <span class="line"></span>
        </view>
        <view class="btn-wrapper">
          <view class="btn wx" @click="wxLogin">
            <span class="iconfont icon-ic_wechat"></span>
          </view>
          <view class="btn pingguo" @click="appleLogin" v-if="appleShow">
            <view class="iconfont icon-ic_apple"></view>
          </view>
        </view>
      </view> -->
      <!-- #endif -->
      <view class="protocol">
        <checkbox-group @click.stop="ChangeIsDefault">
          <checkbox :class="inAnimation ? 'trembling' : ''" @animationend="inAnimation = false"
                    :checked="protocol ? true : false"/>
          <text @click.stop="ChangeIsDefault">{{ $t("已阅读并同意") }}</text>
          <text class="main-color" @click.stop="privacy('user')">《{{ $t("用户协议") }}》</text>
          |
          <text class="main-color" @click.stop="privacy('privacy')">《{{ $t("隐私协议") }}》</text>
        </checkbox-group>
      </view>
    </view>

    <Verify @success="success" :captchaType="'blockPuzzle'" :imgSize="{ width: '330px', height: '155px' }"
            ref="verify"></Verify>
    <!-- 头像选择弹框 -->
    <view v-if="showPicker" class="avatar-picker-popup">
      <view class="popup-overlay" @click="closeAvatarPicker"></view>
      <view class="popup-content">
        <view class="popup-header">
          <text>{{ $t('选择头像') }}</text>
          <view class="close-btn" @click="closeAvatarPicker">×</view>
        </view>
        <view class="popup-body">
          <view class="avatar-options">
            <view
                class="avatar-option"
                v-for="(image, index) in imageOptions"
                :key="index"
                :class="{ selected: selectedImage === image }"
                @click="setSelectedImage(image, index)"
            >
              <image :src="imgHost+image" class="avatar-img" />
            </view>
          </view>
        </view>
      </view>
    </view>
    <kefuIcon :ids='parseInt(id)' :routineContact='routineContact' :storeInfo='storeInfo' :link ='whatsapp_Link'
              :way='1'
              :goodsCon='1'>
    </kefuIcon>
  </view>

</template>
<script>
import kefuIcon from "@/components/kefuIcon/index.vue";
import dayjs from "@/plugin/dayjs/dayjs.min.js";
import sendVerifyCode from "@/mixins/SendVerifyCode";
import {
  loginH5,
  loginMobile,
  registerVerify,
  register,
  getCodeApi,
  getUserInfo,
  appleLogin
} from "@/api/user";
import attrs, {
  required,
  alpha_num,
  chs_phone
} from "@/utils/validate";
import {
  getLogo
} from "@/api/public";
// import cookie from "@/utils/store/cookie";
import {
  VUE_APP_API_URL
} from "@/utils";
 // #ifdef APP-PLUS
import {
  wechatAppAuth
} from '@/api/api.js'


// #endif
const BACK_URL = "login_back_url";
import colors from '@/mixins/color.js';
import Verify from '../components/verify/verify.vue';
import {HTTP_REQUEST_URL, PHONE_FORMAT,SITE_NAME} from '@/config/app';
import {copyRight} from "../../../api/api";

export default {
  name: "Login",
  components: {
    Verify,
    kefuIcon
  },
  mixins: [sendVerifyCode, colors],
  data: function () {
    return {
      site_name:SITE_NAME,
      id:0,
      whatsapp_Link:'',
      storeInfo: {
        brand_name: ''
      },
      routineContact: 0,
      selectedImage: '', // 保存选中的头像
      showPicker: false, // 控制头像选择弹框的显示与隐藏
      imageOptions:[],
      imageOptionsGas: [
        "/static/images/avatar/1.png",
        "/static/images/avatar/2.png",
        "/static/images/avatar/3.png", // 继续添加更多图片
        "/static/images/avatar/4.png",
        "/static/images/avatar/5.png",
        "/static/images/avatar/6.png", // 继续添加更多图片
        "/static/images/avatar/7.png",
        "/static/images/avatar/8.png",
        "/static/images/avatar/9.png", // 继续添加更多图片
        "/static/images/avatar/10.png",
        "/static/images/avatar/11.png",
        "/static/images/avatar/12.png", // 继续添加更多图片
        "/static/images/avatar/13.png",
        "/static/images/avatar/14.png",
        "/static/images/avatar/15.png", // 继续添加更多图片
        "/static/images/avatar/16.png",
        "/static/images/avatar/17.png",
        "/static/images/avatar/18.png", // 继续添加更多图片
        "/static/images/avatar/19.png",
        "/static/images/avatar/20.png", // 继续添加更多图片
      ],
      imageOptionsToK: [
        "/static/images/tok-avatar/1.png",
        "/static/images/tok-avatar/2.png",
        "/static/images/tok-avatar/3.png", // 继续添加更多图片
        "/static/images/tok-avatar/4.png",
        "/static/images/tok-avatar/5.png",
        "/static/images/tok-avatar/6.png", // 继续添加更多图片
        "/static/images/tok-avatar/7.png",
        "/static/images/tok-avatar/8.png",
        "/static/images/tok-avatar/9.png", // 继续添加更多图片
        "/static/images/tok-avatar/10.png",
        "/static/images/tok-avatar/11.png",
        "/static/images/tok-avatar/12.png", // 继续添加更多图片
        "/static/images/tok-avatar/13.png",
        "/static/images/tok-avatar/14.png",
        "/static/images/tok-avatar/15.png", // 继续添加更多图片
        "/static/images/tok-avatar/16.png",
        "/static/images/tok-avatar/17.png",
        "/static/images/tok-avatar/18.png", // 继续添加更多图片
        "/static/images/tok-avatar/19.png",
        "/static/images/tok-avatar/20.png", // 继续添加更多图片
      ],
      index: 0, // 选择的索引
      phone_code: '',
// myData:zh,
      inAnimation: false,
      protocol: true,
      imgHost: HTTP_REQUEST_URL,
      navList: ["快速登录", "账号登录"],
      current: true,
      account: "",
      nickname: "",
      rePassword: "",
      password: "",
      spread_spid: "",
      register_type: 1,
      captcha: "",
      formItem: 1,
      v_code: 0,
      type: "login",
      logoUrl: "",
      keyCode: "",
      codeUrl: "",
      codeVal: "",
      isShowCode: false,
      appLoginStatus: false, // 微信登录强制绑定手机号码状态
      appUserInfo: null, // 微信登录保存的用户信息
      appleLoginStatus: false, // 苹果登录强制绑定手机号码状态
      appleUserInfo: null,
      appleShow: false, // 苹果登录版本必须要求ios13以上的
      keyLock: true,
      copyrightContext: ''
    };
  },
  watch: {
// formItem: function(nval, oVal) {
// 	// if (nval == 1) {
// 	// 	this.type = 'login'
// 	// } else {
// 		this.type = 'register'
// 	// }
// }
  },
  onLoad(options) {


    if(SITE_NAME ==='gsa'){
      this.imageOptions = this.imageOptionsGas;
    }else{
      this.imageOptions = this.imageOptionsToK;
    }
    if (this.$Cache.get("mcode")||options.mcode) {
      let mcode;
      if(this.$Cache.get("mcode")){
        mcode = this.$Cache.get("mcode")
      }
      if(options.mcode){
        mcode = options.mcode
      }
      this.spread_spid = mcode
      this.register_type = 1
    }

    if (this.$Cache.get("scode")||options.scode) {
      let scode;
      if(this.$Cache.get("scode")){
        scode = this.$Cache.get("scode")
      }
      if(options.scode){
        scode = options.scode
      }
      this.spread_spid = scode
      this.register_type = 2
    }
    this.phone_code = this.$Cache.get('phone_format')
    this.v_code = this.$Cache.get('v_code')
    let self = this
    uni.getSystemInfo({
      success: (res) => {
        if (res.platform.toLowerCase() == 'ios' && this.getSystem(res.system)) {
          self.appleShow = true
        }
      }
    });
  },
  mounted: function () {
// this.getCode();
 this.getCopyRight();
    this.getLogoImage();
  },
  methods: {
    showAvatarPicker() {
      this.showPicker = true;  // 显示头像选择弹框
    },
    closeAvatarPicker() {
      this.showPicker = false;  // 关闭头像选择弹框
    },
    setSelectedImage(image) {
      this.selectedImage = image  // 更新选择的头像
      //this.index = this.imageOptions.findIndex(opt => opt.src === image.src);  // 更新索引
      this.closeAvatarPicker();  // 选择完头像后关闭弹框
    },
    getCopyRight() {
      copyRight()
          .then((res) => {
            let data = res.data;
            this.v_code = data.v_code;
          })
          .catch((err) => {
            return this.$util.Tips({
              title: err.msg
            });
          });
    },
    intoPage(url) {

// let spread_spid = ""
// if(this.spid){
//   spread_spid = "?spid="+this.spid;
// }else{
//   spread_spid = "?salesid="+this.sales_id;
// }
//
// url = url+spread_spid
// console.log(url)
      uni.navigateTo({
        url: url
      })
    },
    domainTap(url) {
// #ifdef H5
      location.href = url
// #endif
// #ifdef MP || APP-PLUS
      uni.navigateTo({
        url: `/pages/annex/web_view/index?url=${url}`
      });
// #endif
    },
    changeMsg() {
      this.inAnimation = true;
    },
    ChangeIsDefault(e) {
      this.$set(this, 'protocol', !this.protocol);
    },
// IOS 版本号判断
    getSystem(system) {
      let str
      system.toLowerCase().indexOf('ios') === -1 ? str = system : str = system.split(' ')[1]
      if (str.indexOf('.'))
        return str.split('.')[0] >= 13
      return str >= 13
    },
// 苹果登录
    appleLogin() {
      let self = this
      this.account = ''
      this.captcha = ''
      if (!self.protocol) {
        this.inAnimation = true
        return self.$util.Tips({
          title: '请先阅读并同意协议'
        });
      }
      uni.showLoading({
        title: '登录中'
      })
      uni.login({
        provider: 'apple',
        timeout: 10000,
        success(loginRes) {
          uni.getUserInfo({
            provider: 'apple',
            success: function (infoRes) {
              self.appleUserInfo = infoRes.userInfo
              self.appleLoginApi()
            },
            fail() {
              uni.showToast({
                title: this.$t('获取用户信息失败'),
                icon: 'none',
                duration: 2000
              })
            },
            complete() {
              uni.hideLoading()
            }
          });
        },
        fail(error) {
          console.log(error)
        }
      })
    },
// 苹果登录Api
    appleLoginApi() {
      let self = this
      appleLogin({
        openId: self.appleUserInfo.openId,
        email: self.appleUserInfo.email || '',
        phone: this.account,
        captcha: this.captcha
      }).then(({
                 data
               }) => {
        if (data.isbind) {
          uni.showModal({
            title: '提示',
            content: '请绑定手机号后，继续操作',
            showCancel: false,
            success: function (res) {
              if (res.confirm) {
                self.current = true
                self.appleLoginStatus = true
              }
            }
          });
        } else {
          self.$store.commit("LOGIN", {
            'token': data.token,
            'time': data.expires_time - self.$Cache.time()
          });
          let backUrl = self.$Cache.get(BACK_URL) || "/pages/index/index";
          self.$Cache.clear(BACK_URL);
          self.$store.commit("SETUID", data.userInfo.uid);
          self.$store.commit("UPDATE_USERINFO", data.userInfo);
          uni.reLaunch({
            url: backUrl
          });
        }
      }).catch(error => {
        uni.showModal({
          title: '提示',
          content: `错误信息${error}`,
          success: function (res) {
            if (res.confirm) {
              console.log('用户点击确定');
            } else if (res.cancel) {
              console.log('用户点击取消');
            }
          }
        });
      })
    },
// App微信登录
    wxLogin() {
      if (!this.protocol) {
        this.inAnimation = true
        return this.$util.Tips({
          title: '请先阅读并同意协议'
        });
      }
      let self = this
      this.account = ''
      this.captcha = ''
      uni.showLoading({
        title: '登录中'
      })
      uni.login({
        provider: 'weixin',
        success: function (loginRes) {
// 获取用户信息
          uni.getUserInfo({
            provider: 'weixin',
            success: function (infoRes) {
              self.appUserInfo = infoRes.userInfo
              self.wxLoginApi()
            },
            fail() {
              uni.showToast({
                title: '获取用户信息失败',
                icon: 'none',
                duration: 2000
              })
            },
            complete() {
              uni.hideLoading()
            }
          });
        },
        fail() {
          uni.showToast({
            title: '登录失败',
            icon: 'none',
            duration: 2000
          })
        }
      });
    },
    submitData() {
      this.register();
// if(this.current){
// 	this.loginMobile()
// }else{
// 	this.submit()
// }
    },
    wxLoginApi() {
      let self = this
      wechatAppAuth({
        userInfo: self.appUserInfo,
        phone: this.account,
        code: this.captcha
      }).then(({
                 data
               }) => {
        if (data.isbind) {
          uni.showModal({
            title: '提示',
            content: '请绑定手机号后，继续操作',
            showCancel: false,
            success: function (res) {
              if (res.confirm) {
                self.current = true
                self.appLoginStatus = true
              }
            }
          });
        } else {
          self.$store.commit("LOGIN", {
            'token': data.token,
            'time': data.expires_time - self.$Cache.time()
          });
          let backUrl = self.$Cache.get(BACK_URL) || "/pages/index/index";
          self.$Cache.clear(BACK_URL);
          self.$store.commit("SETUID", data.userInfo.uid);
          self.$store.commit("UPDATE_USERINFO", data.userInfo);
          uni.reLaunch({
            url: backUrl
          });
        }
      }).catch(error => {
        uni.showModal({
          title: this.$t('提示'),
          content: `错误信息${error}`,
          success: function (res) {
            if (res.confirm) {
              console.log('用户点击确定');
            } else if (res.cancel) {
              console.log('用户点击取消');
            }
          }
        });
      })
    },
    again() {
      this.codeUrl =
          VUE_APP_API_URL +
          "/sms_captcha?" +
          "key=" +
          this.keyCode +
          Date.parse(new Date());
    },
    success(data) {
      this.$refs.verify.hide()
      getCodeApi()
          .then(res => {
            this.keyCode = res.data.key;
            this.getCode(data);
          })
          .catch(res => {
            this.$util.Tips({
              title: res
            });
          });
    },
    code() {
      let that = this
      if (!that.protocol) {
        this.inAnimation = true
        return that.$util.Tips({
          title: this.$t('请先阅读并同意协议')
        });
      }
      if (!that.account) return that.$util.Tips({
        title: this.$t('请填写手机号码')
      });
// if (!/^1(3|4|5|7|8|9|6)\d{9}$/i.test(that.account)) return that.$util.Tips({
// //	title: '请输入正确的手机号码'
// });
      getCodeApi()
          .then(res => {
            that.keyCode = res.data.key;
            that.getCode(res.data);
          })
          .catch(res => {
            that.$util.Tips({
              title: res
            });
          });
//this.$refs.verify.show()
    },
    async getLogoImage() {
      let that = this;
      getLogo(2).then(res => {
        that.logoUrl = res.data.logo_url;
        that.copyrightContext = res.data.copyrightContext;
      });
    },
    async loginMobile() {
      let that = this;
      if (!that.protocol) {
        this.inAnimation = true
        return that.$util.Tips({
          title: this.$t('请先阅读并同意协议')
        });
      }
      if (!that.account) return that.$util.Tips({
        title: this.$t('请填写手机号码')
      });

      if (!PHONE_FORMAT.test(that.account))  return that.$util.Tips({
        title: this.$t('请输入正确的手机号码')
      });return ;
      if (!that.captcha) return that.$util.Tips({
        title: this.$t('请填写手机号码')
      });
      if (!/^[\w\d]+$/i.test(that.captcha)) return that.$util.Tips({
        title: this.$t('请输入正确的验证码')
      });
      if (that.appLoginStatus) {
        that.wxLoginApi()
      } else if (that.appleLoginStatus) {
        that.appleLoginApi()
      } else {
        if (this.keyLock) {
          this.keyLock = !this.keyLock
        } else {
          return that.$util.Tips({
            title: this.$t('请勿重复点击')
          });
        }
        loginMobile({
          phone: that.account,
          captcha: that.captcha,
          spread_spid: that.$Cache.get("spid")
        })
            .then(res => {
              let data = res.data;
              that.$store.commit("LOGIN", {
                'token': data.token,
                'time': data.expires_time - this.$Cache.time()
              });
              let backUrl = that.$Cache.get(BACK_URL) || "/pages/index/index";
              that.$Cache.clear(BACK_URL);
              getUserInfo().then(res => {
                this.keyLock = true
                that.$store.commit("SETUID", res.data.uid);
                that.$store.commit("UPDATE_USERINFO", res.data);
                if (backUrl.indexOf('/pages/users/login/index') !== -1) {
                  backUrl = '/pages/index/index';
                }
                uni.reLaunch({
                  url: backUrl
                });
              })
            })
            .catch(res => {
              this.keyLock = true
              that.$util.Tips({
                title: res
              });
            });
      }

    },
    async register() {
      let that = this;
      if (!that.nickname) return that.$util.Tips({
        title: this.$t("请填昵称")
      });
      if (!that.account) return that.$util.Tips({
        title: this.$t("请填写手机号码")
      });
// if (!/^9(3|4|5|7|8|9|6)\d{9}$/i.test(that.account)) return that.$util.Tips({
//   title: this.$t("请输入正确的手机号码")
// });
      if (!PHONE_FORMAT.test(that.account)) {
        return that.$util.Tips({
          title: this.$t("请输入正确的手机号码")
        });
      }

      if (!that.captcha && that.v_code === 1) return that.$util.Tips({
        title: this.$t("请填写验证码")
      });
// if (!/^[\w\d]+$/i.test(that.captcha)) return that.$util.Tips({
//   title: this.$t("请输入正确的验证码")
// });
      if (!that.password) return that.$util.Tips({
        title: this.$t("请输入密码")
      });
      if (/^([0-9]|[a-z]|[A-Z]){0,6}$/i.test(that.password)) return that.$util.Tips({
        title: this.$t("您输入的密码过于简单")
      });
      if (!that.rePassword) return that.$util.Tips({
        title: this.$t("请再次确认登录密码")
      });
      if (that.password !== that.rePassword) return that.$util.Tips({
        title: this.$t("两次输入密码不相等，请重新输入")
      });
      if (!that.spread_spid) return that.$util.Tips({
        title: this.$t("邀请码不能为空")
      });

      register({
        account: that.account,
        captcha: that.captcha,
        password: that.password,
        spread_spid: that.spread_spid,
        register_type: that.register_type,
        nickname: that.nickname,
        avatar:that.selectedImage?that.selectedImage:'/static/images/tok-avatar/1.png',
      })
          .then(res => {

            that.$util.Tips({
              title: res.msg
            });
            uni.navigateTo({
              url: "/pages/users/login/index?account=" + that.account
            })
          })
          .catch(res => {
            that.$util.Tips({
              title: res
            });
          });
    },
    async getCode(data) {
      let that = this;
      if (!that.account) return that.$util.Tips({
        title: this.$t('请填写手机号码')
      });

      if (!PHONE_FORMAT.test(that.account)) {
        return that.$util.Tips({
          title: this.$t("请输入正确的手机号码")
        });
      }
//       if (!/^1(3|4|5|7|8|9|6)\d{9}$/i.test(that.account)) return that.$util.Tips({
// //title: this.$t('请输入正确的手机号码')
//       });
      if (that.formItem == 2) that.type = "register";

      await registerVerify({
        phone: that.account,
        type: that.type,
        key: that.keyCode,
        captchaType: 'blockPuzzle',
        captchaVerification: data.captchaVerification
      })
          .then(res => {
            that.$util.Tips({
              title: res.msg
            });
            that.sendCode();
          })
          .catch(res => {
            that.$util.Tips({
              title: res
            });
          });
    },
    async submit() {
      let that = this;
      if (!that.protocol) {
        this.inAnimation = true
        return that.$util.Tips({
          title: '请先阅读并同意协议'
        });
      }
      if (!that.account) return that.$util.Tips({
        title: this.$t('请填写手机号码')
      });
      if (!/^[\w\d]{5,16}$/i.test(that.account)) return that.$util.Tips({
        title: '请输入正确的账号'
      });
      if (!that.password) return that.$util.Tips({
        title: '请填写密码'
      });
      if (this.keyLock) {
        this.keyLock = !this.keyLock
      } else {
        return that.$util.Tips({
          title: '请勿重复点击'
        });
      }
      loginH5({
        account: that.account,
        password: that.password,
        spread_spid: that.$Cache.get("spid")
      })
          .then(({
                   data
                 }) => {
            that.$store.commit("LOGIN", {
              'token': data.token,
              'time': data.expires_time - this.$Cache.time()
            });
            let backUrl = that.$Cache.get(BACK_URL) || "/pages/index/index";
            that.$Cache.clear(BACK_URL);
            getUserInfo().then(res => {
              this.keyLock = true
              that.$store.commit("SETUID", res.data.uid);
              that.$store.commit("UPDATE_USERINFO", res.data);
              uni.reLaunch({
                url: backUrl
              });
            }).catch(error => {
              this.keyLock = true
            })
          })
          .catch(e => {
            this.keyLock = true
            that.$util.Tips({
              title: e
            });
          });
    },
    privacy(type) {
      uni.navigateTo({
        url: "/pages/users/privacy/index?type=" + type
      })
    }
  }
};
</script>
<style lang="scss" scoped>
.wrapper {
  background-color: #fff;
  min-height: 100vh;
  position: relative;

  .bag {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;

    img {
      width: 100%;
      height: 45vh; /* Adjust image height for responsive design */
    }
  }

  .page-msg {
    padding-top: 20px;
    text-align: center;
    position: relative;

    .title {
      font-size: 2.5rem; /* Adjust size for responsiveness */
      font-weight: 500;
      color: #333;
      line-height: 2.8rem;
    }
  }

  .page-form {
    width: 80%; /* Adjust width for responsiveness */
    margin: 20px auto;
    position: relative;

    .item {
      display: flex;
      align-items: center;
      //margin-bottom: 10px;
      margin: 10px;
      padding: 8px;
      background-color: #f5f5f5;
      border-radius: 45px;

      input {
        flex: 1;
        padding-left: 10px;
        font-size: 1rem;
      }
    }

    .btn {
      width: 100%;
      height: 45px;
      background-color: var(--view-theme);
      border-radius: 25px;
      display: flex;
      justify-content: center;
      align-items: center;
      font-size: 1rem;
      color: #fff;
      margin-top: 20px;
    }
  }
}

.title-bar {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  color: #333;
  line-height: 48px;
}

.icon {
  position: absolute;
  left: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;

  image {
    width: 20px;
    height: 20px;
  }
}

.protocol {
  //position: fixed;
  bottom: 25px;
  left: 0;
  width: 100%;
  text-align: center;
  font-size: 0.9rem;
  color: #999;
  padding: 3px;
}

@media (max-width: 768px) {
  .wrapper {
    .page-form {
      width: 90%; /* Make form width responsive */
    }
  }
}

@media (max-width: 480px) {
  .wrapper {
    .page-form {
      width: 95%; /* Further adjust form width for smaller devices */
    }
  }
}

.item-img {
  width: 28rpx;
  height: 32rpx;
}

.logo-img {
  width: 200rpx;
  height: 200rpx;
}
.avatar-picker-popup {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 999;
}

.popup-content {
  background: #fff;
  border-radius: 10px;
  width: 80%;
  max-width: 400px;
  padding: 20px;
}

.popup-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 18px;
}

.close-btn {
  cursor: pointer;
  font-size: 24px;
  color: #333;
}
.mt-32 {
  margin-top: 8px;
}

.avatar-options {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.avatar-option {
  cursor: pointer;
}

.avatar-img {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  object-fit: cover;
}

.selected {
  border: 2px solid #4CAF50;  /* 选中的头像添加绿色边框 */
}
.gender-img{
  width: 30px;
  height: 30px;
}
.code{
  font-size: 13px;
  height: 30px;
  /* width: 30px; */
  line-height: 30px;
  padding: 0px 9px;
  background-color: #FF7931 ;
  color: #fff;
}
.uni-input-placeholder{
  font-size: 12px;
}
.wrapper .page-form .item{
  border-radius:8px
}
</style>
