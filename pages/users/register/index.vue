<template>
  <view class="container" :style="backgroundStyle" >
    <view v-show="tag===1">
      <view class="login-box" >
        <text class="title" >
          <span class="title-line-1">  {{$t("你好")}}</span>
          <span class="title-line-2"> {{$t("登录账号")}}</span>
        </text>
        <image :src="logo_url" class="logo" />
        <view class="login-select">
          <view class="login " @click="intoPage('/pages/users/login/index')">  {{$t('立即登录')}}</view>
          <view class="register on">  {{$t('账号注册')}}</view>
        </view>
      </view>
      <view class="page-form">
        <view class="item" >
<!--          <image class="login-image" src="../static/num.png"></image>-->
          <span class="phone-code" style="font-size:24rpx;color:#BBBBBB;">{{phone_code}}</span>
          <input type='number' :placeholder='$t("请输入手机号码")' placeholder-class='placeholder' v-model="account"
                 :maxlength="12" :adjust-position="false">
        </view>

        <view class="item">
          <image class="login-image" src="../static/password.png"></image>
          <input type='password' :placeholder='$t("请输入密码")' placeholder-class='placeholder'
                 v-model="password" :adjust-position="false"></input>
        </view>
        <view class="item">
          <image class="login-image" src="../static/password.png"></image>
          <input type='password' :placeholder='$t("再次输入密码")' placeholder-class='placeholder'
                 v-model="rePassword" :adjust-position="false"></input>
        </view>
        <view class="item" v-show="v_code">
          <image class="login-image" src="../static/code_2.png" />
          <input type="number" :placeholder="$t('请输入验证码')" maxlength="6" v-model="captcha" placeholder-class='placeholder'/>
          <button class="code" :class="disabled ? 'on' : ''" :disabled="disabled" @click="code">
            {{ text }}
          </button>
        </view>
        <view class="item">
          <image class="login-image" src="../static/code_2.png"></image>
          <input type='text' :placeholder='$t("请输入邀请码")' disabled="disabled" placeholder-class='placeholder'
                 v-model="spread_spid" :adjust-position="false"></input>
        </view>

      </view>
      <view class="login-box">
        <button class="login-button" @click="nextStep(3)">{{$t("注册")}}</button>
        <view class="protocol" :style="{  color: site_name=='cheet'?'#fff':'#999999'}">
          <checkbox-group @click.stop='ChangeIsDefault'>
            <checkbox :class="inAnimation?'trembling':''" @animationend='inAnimation=false'
                      :checked="protocol" /> <text @click.stop='ChangeIsDefault'>{{$t("已阅读并同意")}}</text>
            <text class="main-color" @click.stop="privacy('user')">《{{$t("用户协议")}}》</text>
            |<text class="main-color" @click.stop="privacy('privacy')">《{{$t("隐私协议")}}》</text>
          </checkbox-group>
        </view>
      </view>
    </view>
    <view v-show="tag===2">
        <view class="header">
            <view class="arrow-back-image"  @click="tag=1">
              <image src="../static/arrow_back_ios.png"></image>
            </view>
             <view class="header-text">CAPTCHA</view>
          <view class="arrow-right-image">
          </view>
        </view>
      <view class="content">
         <text>{{$t("请输入发送到您手机上的6位数字验证码")}}</text>
      </view>
      <view class="captcha-input">
        <input v-for="(item, index) in captchaInputs" :key="index" type="number" maxlength="1" @input="handleInput(index, $event)" />
      </view>
      <button class="resend-code" :disabled="disabled" @click="code">{{ text }}</button>
      <button class="resend-code"  v-show="nextStep1"  @click="nextStep(3)">{{$t("下一步")}}</button>
    </view>
    <view v-show="tag===3">
      <view class="header">
        <view class="arrow-back-image"  @click="tag=1">
          <image src="../static/arrow_back_ios.png"></image>
        </view>

        <view class="header-text">{{ $t("满足") }}</view>
        <view class="arrow-right-image">
        </view>
      </view>
      <view class="content">
        <text>{{$t("你好！为自己准备一张图片和一个用户名")}}</text>
        <text style="font-size: 24rpx; color: #8f939c">{{$t("设置完成后，你就可以进入购物中心了")}}</text>
      </view>
      <view class="main-content">

        <image :src="(!selectedImageIndex?'../../../static/images/tok-avatar/1.png':images[selectedImageIndex])" @click="showPicker=true" style="    border-radius: 64rpx 64rpx  64rpx 64rpx;"></image>
<!--        <picker mode="selector" :range="array" bindchange="bindPickerChange">-->
<!--          <view class="picker">-->
<!--            <image src="../static/avatar.png"></image>-->
<!--          </view>-->
<!--        </picker>-->
         <view class="nickname">
           <input type='text' :placeholder='$t("请输入您的昵称")'  :placeholder-class="site_name==='marte'?'':'placeholder'"
                  v-model="nickname" :adjust-position="false"></input>
         </view>
        <button class="main-submit" @click="submit">{{ $t("进入购物中心") }}</button>
      </view>
    </view>
    <!-- 图片选择器 -->
    <view v-if="showPicker" class="picker-model">
      <view v-for="(item, index) in images" :key="index" class="captcha-item" @click="selectImage(index)">
        <image :src="item" ></image>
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
import {getCodeApi, register, registerVerify, verifySmsCode} from "@/api/user";
import sendVerifyCode from "@/mixins/SendVerifyCode";
import colors from "@/mixins/color";
import lotteryAleart from "@/pages/goods/components/lotteryAleart/index.vue";
const BACK_URL = "login_back_url";

export default {
  components: {kefuIcon},
  mixins: [sendVerifyCode, colors],
  data() {
    return {
      phone_code: '',
      logo_url:"",
      nextStep1:0,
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
      nickname:"",
      rePassword:'',
      spread_spid:'',
      register_type:1,
      v_code: 0,
      captcha:'',
      agree: false,
      keyLock: true,
      tag:1,
      captchaInputs: Array(6).fill(''),
      showPicker: false, // 控制选择器显示隐藏
      images: [ // 图片数组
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

        // 添加更多图片...
      ],
      selectedImageIndex: null, // 选中的图片索引
      site_name:SITE_NAME
    };
  },
  onLoad(options) {
    this.phone_code = this.$Cache.get('phone_format')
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
    // this.phone_code = this.$Cache.get('phone_format')
    this.v_code = this.$Cache.get('v_code')
    if(this.$Cache.get('BASIC_CONFIG')){
      this.logo_url = this.$Cache.get('BASIC_CONFIG').logo_url
    }
    // let self = this
    // uni.getSystemInfo({
    //   success: (res) => {
    //     if (res.platform.toLowerCase() == 'ios' && this.getSystem(res.system)) {
    //       self.appleShow = true
    //     }
    //   }
    // });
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
    nextStep(tag){
      let that = this;
      if(tag===3){
        if (!that.protocol) {
          this.inAnimation = true
          return that.$util.Tips({
            title: this.$t('请先阅读并同意协议')
          });
        }
        if (!that.account) return that.$util.Tips({
          title: this.$t("请填写手机号码")
        });
        if (!PHONE_FORMAT.test(that.account)) {
          return that.$util.Tips({
            title: this.$t("请输入正确的手机号码")
          });
        }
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
        if (!that.captcha && that.v_code === 1) return that.$util.Tips({
          title: this.$t("请填写验证码")
        });
      }

     if(that.v_code){

       verifySmsCode({account:that.account,captcha:that.captcha}).then(res=>{
             that.tag = tag
       }).catch(res => {
         return  that.$util.Tips({
           title: res
         });
       });

     }else{
       this.tag =3;
     }

    },
    code() {
      let that = this

      if (!that.account) return that.$util.Tips({
        title: this.$t('请填写手机号码')
      });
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
    async getCode(data) {
      let that = this;

      that.type = "register";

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
    selectImage(index) {
      this.selectedImageIndex = index; // 记录选中的图片索引
      this.showPicker = false; // 关闭选择器
    },
    intoPage(url) {
      uni.navigateTo({
        url: url
      })
    },
    ChangeIsDefault(e) {
      this.$set(this, 'protocol', !this.protocol);
    },
    resendCode(){
       this.tag=3;
       this.captcha = this.captchaInputs.join('')
    },
    handleInput(index,event){
      const value = event.target.value;
      this.captchaInputs.splice(index, 1, value);
      // 如果当前输入框有值且不是最后一个输入框，则自动聚焦到下一个输入框

      // if (value && index < this.captchaInputs.length - 1) {
      //   this.$nextTick(() => {
      //     const nextInput = this.captchaInputs[index + 1];
      //     if (nextInput) {
      //     // nextInput.focus();
      //     }
      //   });
      // }
      //
        this.captcha = this.captchaInputs.join('')
        if(this.captcha.length===6) {
          this.nextStep1=1;
        }else{
          this.nextStep1=0;
        }
      //   this.tag = 3;


    },
    submit(){
      this.register()
    },
    register() {
      let that = this;
      if (!that.nickname) return that.$util.Tips({
        title: this.$t("请填昵称")
      });

      register({
        account: that.account,
        captcha: that.captcha,
        password: that.password,
        spread_spid: that.spread_spid,
        register_type: that.register_type,
        nickname: that.nickname,
        avatar:that.selectedImageIndex?that.images[that.selectedImageIndex]:'/static/images/tok-avatar/1.png'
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
  box-shadow: 0 -4px 12px rgba(235, 132, 146, 0.1);
  //border-radius: 24px 24px 0 0;
}

.header{
  display: flex;
  height: 96rpx;
  justify-content: space-between;
  padding: 16rpx 32rpx;
  .header-text{
    /* CAPTCHA */
    padding: 10rpx;
    height: 24px;
    font-style: normal;
    font-weight: 600;
    font-size: 32rpx;
    line-height: 48rpx;
    /* identical to box height, or 150% */

    color: #000000;

  }
  .arrow-back-image{
    width: 64rpx;
    height: 64rpx;
    gap: 16rpx;
    border-radius: 200rpx;
    padding: 16rpx;
    background: #F5F5F5;
    image{
      width: 32rpx;
      height: 32rpx;

    }
  }
  .arrow-right-image{
    width: 64rpx;
    height: 64rpx;
  }
}
.content{
  font-family: PingFang SC;
  padding: 0 30rpx;
  height: 128rpx;
  font-style: normal;
  font-weight: 600;
  font-size: 36rpx;
  line-height: 64rpx;
  /* or 178% */
  text-transform: capitalize;
  color: #000000;
  margin: 60rpx 0;
  text{
    display: block;
  }
}
.captcha-input {

  /* OTP Field */

  /* Auto layout */
  display: flex;
  height: 50px;
  width: 80%;
  flex-direction: row;
  align-items: flex-start;

  gap: 22rpx;
  margin: 20rpx auto;
  input {
    width: 80rpx;
    height: 80rpx;
    border: 1px solid #ccc;
    border-radius: 8rpx;
    text-align: center;
    font-size: 36rpx;
  }
}

.main-content{
  //width: 343px;
  height: 360rpx;
  margin-top: 140rpx;
  text-align: center;
  display: block;
  image{
    width: 200rpx;
    height: 200rpx;
  }
  .nickname{
    border: 0.5px solid rgba(0, 0, 0, 0.2);
    height: 96rpx;
    gap: 16rpx;
    padding: 16rpx 32rpx;
    border-radius: 48rpx;
    width: 80%;
    margin: auto;
    input {
      width: 100%;
      height: 100%;
      font-size: 32rpx;
      margin-left: 15rpx;
    }
    .placeholder {
      color: #FFFFFF;
      font-size: 28rpx;
    }

    input.codeIput {
      width: 225px;
      //padding-left: 16px;
    }
  }

}
.main-submit{

  margin: auto;
  width: 80%;
  margin-top: 20px;
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  padding: 12px 8px;
  gap: 8px;
  background: #F63F17;
  border-radius: 24px;
  color:#FFFFFF;
}
.login-box {
  //background-color: white;
  padding: 20rpx;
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
  line-height: 64rpx;
  letter-spacing: 0;
  span{
    display: block;
    color: #888;
    margin-bottom: 10rpx;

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
  border-radius: 28rpx;
  border-width: 0.6rpx;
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
      //color: #BBBBBB;
      font-size: 28rpx;
    }

    input.codeIput {
      width: 225px;
      //padding-left: 16px;
    }


  }

}
.resend-code{
  /* Resend Code */
  width: 90px;
  height: 28px;
  left: calc(50% - 90px/2 - 0.5px);
  font-family: 'PingFang SC';
  font-style: normal;
  font-weight: 600;
  font-size: 14px;
  line-height: 28px;
  /* identical to box height, or 200% */
  text-align: center;
  color: #F63F17;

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
  margin: 0rpx auto;
  color: #999999;
  font-size: 24rpx;
  line-height: 22rpx;
  text-align: center;
  bottom: calc(52rpx+ constant(safe-area-inset-bottom)); ///兼容 IOS<11.2/
  bottom: calc(52rpx + env(safe-area-inset-bottom)); ///兼容 IOS>11.2/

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

.picker-model {
  position: fixed;
  bottom: 0;
  left: 0;
  width: 100%;
  background-color: #FFFFFF;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-around; /* 图片之间间隔均匀分布 */
  padding: 60rpx;
  box-shadow: 0 -2rpx 10rpx rgba(0, 0, 0, 0.1);
  z-index: 1000; /* 确保选择器在页面最上层 */

  border-radius: 48rpx 48rpx 0 0;

}

.captcha-item {
  margin: 10rpx 0;
  width: 25%; /* 每个item占据25%的宽度 */
  box-sizing: border-box;
  display: flex;
  justify-content: center;
  align-items: center;
  image{
    width: 120rpx;
    height: 120rpx;
    border-radius: 64rpx 64rpx  64rpx 64rpx;
  }
}
.code{
  font-size: 28rpx;
  height: 48rpx;
   width: 120rpx;
  line-height: 48rpx;
  padding: 0 18rpx;
  background-color: #FF7931 ;
  color: #fff;
}

</style>
