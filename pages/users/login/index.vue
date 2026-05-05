<template>
  <view class="container" :style="backgroundStyle">

    <view class="login-box" >
      <text class="title" >
        <span class="title-line-1">  {{$t("你好")}}</span>
        <span class="title-line-2"> {{$t("登录账号")}}</span>
      </text>
      <image :src="logo_url" class="logo" />
      <!-- #ifdef H5 -->
      <view class="login-select">
          <view class="login on">  {{$t('立即登录')}}</view>
          <view class="register" @click="intoPage('/pages/users/register/index')">  {{$t('账号注册')}}</view>
      </view>
      <!-- #endif -->
    </view>

    <view class="page-form">
      <view class="item" >
<!--        <image class="login-image" src="../static/num.png"></image>-->
        <span style="font-size: 24rpx; color: #BBBBBB;">{{phone_code}}</span>
        <input type='number' :placeholder='$t("请输入手机号码")' placeholder-class='placeholder' v-model="account"
               :maxlength="12" :adjust-position="false">
      </view>

      <view class="item "   >
        <image class="login-image" src="../static/password.png"></image>
        <input type='password' :placeholder='$t("请输入密码")' placeholder-class='placeholder'
               v-model="password" :adjust-position="false"></input>
      </view>
    </view>
    <view class="login-box">
      <button class="login-button" @click="login">{{$t("登录")}}</button>
      <view class="protocol" :style="{  color: site_name=='cheet'?'#fff':'#999999'}">
        <checkbox-group @click.stop='ChangeIsDefault'>
          <checkbox :class="inAnimation?'trembling':''" @animationend='inAnimation=false'
                    :checked="protocol" /> <text @click.stop='ChangeIsDefault'>{{$t("已阅读并同意")}}</text>
          <text class="main-color" @click.stop="privacy('user')">《{{$t("用户协议")}}》</text>
          |<text class="main-color" @click.stop="privacy('privacy')">《{{$t("隐私协议")}}》</text>
        </checkbox-group>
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
import {PHONE_FORMAT, SITE_NAME} from "@/config/app";
import {deviceLoginLogApi, getUserInfo, loginH5} from "@/api/user";
import { getDeviceFingerprint } from '@/utils/deviceFingerprint.js';
const BACK_URL = "login_back_url";
export default {
  components: {kefuIcon},
  data() {
    return {
      id:0,
      routineContact: 0,
      storeInfo: {
        brand_name: ''
      },
      whatsapp_Link:'',
      inAnimation: false,
      protocol: true,
      account: '',
      password: '',
      agree: false,
      keyLock: true,
      phone_code:'',
      logo_url:'',
      site_name:SITE_NAME,
      deviceId:''
    };
  },
  async onLoad() {

    this.deviceId = await getDeviceFingerprint();
    console.log(this.deviceId)
    const route = this.$route;
    if(route){
      const query = route.query;
      this.account = query['account'];
    }
    this.phone_code = this.$Cache.get('phone_format')
    if(this.$Cache.get('BASIC_CONFIG')){
      this.logo_url = this.$Cache.get('BASIC_CONFIG').logo_url
    }
  },
  computed:{
    backgroundStyle() {
      if (this.site_name === 'cheet') {
        return {
          backgroundImage: 'url(../static/background.jpeg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        };
      } else  {
        return {
          background: '#FFFFFF'
        };
      }
      return {}; // 默认样式
    }
  },
  methods: {
    SITE_NAME() {
      return SITE_NAME
    },
    intoPage(url) {
      uni.navigateTo({
        url: url
      })
    },
    ChangeIsDefault(e) {
      this.$set(this, 'protocol', !this.protocol);
    },
    deviceLogin(uid){
      console.log({uid:uid,deviceId:this.deviceId})
      deviceLoginLogApi({uid:uid,deviceId:this.deviceId}).then(res=>{
        console.log('device_success:',res)
      }).catch(error=>{
        console.log('device_error:',error)
      })
    },
    login() {
      let that = this;
      if (!that.protocol) {
        this.inAnimation = true
        return that.$util.Tips({
          title: this.$t('请先阅读并同意协议')
        });
      }
      if (!that.account) return that.$util.Tips({
        title: this.$t('请填写账号')
      });
      if (!PHONE_FORMAT.test(that.account)){
        return that.$util.Tips({
           title: this.$t('请输入正确的账号')
        });
      }

      if (!that.password) return that.$util.Tips({
        title: this.$t('请填写密码')
      });
      if (this.keyLock) {
        this.keyLock = !this.keyLock
      } else {
        return that.$util.Tips({
          title: this.$t('请勿重复点击')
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
              that.deviceLogin(res.data.uid)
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
  },

};
</script>

<style lang="scss" scoped>
.container {
  /* Rectangle 1 */
  font-family: PingFang SC,serif;

  //position: absolute;
    //width: 700rpx;
  //height: 728rpx;
  min-height: 100vh;
  left: 0;
  //top: 84rpx;
  //background: #FFFFFF;
  //background-image: url('../static/background.jpeg');
  background-size: cover; /* 确保图片覆盖整个区域 */
  background-position: center; /* 背景图片居中 */
  background-repeat: no-repeat; /* 防止图片重复 */
  box-shadow: 0 -4px 12px rgba(235, 132, 146, 0.1);
  //border-radius: 24px 24px 0 0;
}

.login-box {
  //background-color: white;
  padding: 10rpx;
  border-radius: 20rpx;

  text-align: center;
  width: 100%;

}

.title {
  width: 343rpx;
  height: 68rpx;
  top: 128rpx;
  left: 16rpx;
  text-align: center;
  line-height: 32px;
  letter-spacing: 0;
  span{
    display: block;
    color: #888;
    margin-bottom: 5px;

  }
  .title-line-1{
    color: #000000;
    font-weight: 600;
    font-size: 48rpx;

  }
  .title-line-2{
    font-weight: 400;
    font-size: 24rpx;
    color: #999999;
  }

}
.logo {
  width: 120rpx;
  height: 120rpx;
  border-radius: 14px;
  border-width: 0.3px;
  margin: 40rpx;
}
.login-select{
  //width: 680rpx;
  width: 100%;
  height: 80rpx;
  border-radius: 44rpx;
  padding: 4rpx;
  background: #F5F5F5;
  display: flex;
  text-align: center;

  .login{
   //width: 340rpx;
    width: 50%;
   height: 70rpx;
   gap: 8px;
   border-radius: 18px;
   padding: 8px 16px;

 }
  .on{
    background: #F63F17;
    color: #FFFFFF;
  }
  .register{
    //width: 340rpx;
    width: 50%;
    height: 70rpx;
    gap: 8px;
    border-radius: 18px;
    padding: 8px 16px;

  }
}
.login-button {
  //width: 680rpx;
  width: 100%;
  height: 80rpx;
  line-height: 40px;
  border-radius: 24px;

  gap: 16rpx;
  background: #F63F17;
  color: #FFFFFF;
}

.page-form {
  //width: 680rpx;
  width: 100%;
  margin: 20rpx auto 0 auto;
  z-index: 2;
  position: relative;
  padding: 0 40rpx;
  .login-image{
    width: 32rpx;
    height: 32rpx;
  }
  .item {
    width: 100%;
    height: 80rpx;
    background: #FFFFFF;
    border-radius: 45rpx;
    padding: 24rpx;
    margin-bottom: 32rpx;
    border: 0.5px solid rgba(0, 0, 0, 0.2);
    display: flex;
    align-items: center;
    input {
      width: 100%;
      height: 100%;
      font-size: 32rpx;
      margin-left: 15rpx;
    }

    .placeholder {
      color: #BBBBBB;
      font-size: 28rpx;
    }

    input.codeIput {
      width: 225px;
      //padding-left: 16px;
    }


  }

}
.agreement {
  //width: 680rpx;
  width: 100%;
  margin-top: 20px;
  display: flex;
  align-items: center;
}

.agreement checkbox {
  margin-right: 5px;
}

.protocol {
  position: fixed;
  //bottom: 52rpx;
  left: 0;
  width: 100%;
  margin: 0 auto;

  font-size: 24rpx;
  line-height: 22rpx;
  text-align: center;
  bottom: calc(10rpx+ constant(safe-area-inset-bottom)); ///兼容 IOS<11.2/
  bottom: calc(10rpx + env(safe-area-inset-bottom)); ///兼容 IOS>11.2/

  .main-color {
    color: var(--view-theme);
  }

  .trembling {
    animation: shake 0.6s;
  }

}
/deep/ uni-checkbox .uni-checkbox-input.uni-checkbox-input-checked{
  border: 1px solid  !important;
  background-color: #e93323 !important;
  color: #fff !important;
}
/deep/ uni-checkbox .uni-checkbox-input {
  width: 30rpx;
  height: 30rpx;
}

/deep/ uni-checkbox .uni-checkbox-input.uni-checkbox-input-checked::before {
  font-size: 24rpx;
}

/deep/ uni-checkbox .uni-checkbox-wrapper {
  margin-bottom: 1px;
}

/*checkbox 选项框大小  */
/deep/ checkbox .wx-checkbox-input {
  width: 28rpx;
  height: 28rpx;
}

</style>
