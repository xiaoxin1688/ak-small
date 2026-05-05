<template>
  <view :style="colorStyle">
    <view class='cash-withdrawal'>
      <!-- #ifdef H5 -->
      <text class="iconfont icon-ic_leftarrow fs-40" style="padding-left: 10px" @tap="goPage('',3)"></text>
      <!-- #endif -->

      <!-- #ifdef MP -->
      <view class="accountTitle">
        <view :style="{height:getHeight.barTop+'px'}"></view>
        <view class="sysTitle acea-row row-center-wrapper" :style="{height:getHeight.barHeight+'px'}">
          <view>{{ $t('绑定银行卡') }}</view>
          <text class="iconfont icon-ic_leftarrow" @click="goarrow"></text>
        </view>
      </view>
      <view :style="{height:(getHeight.barTop+getHeight.barHeight)+'px'}">

      </view>
      <!-- #endif -->
      <view class="header">

        <view class="headerCon">
          <!--          <view class="money">{{$t('元')}}{{userInfo.now_money}}</view>-->
          <view>{{ $t('绑定银行卡') }}</view>
        </view>
      </view>
      <view class='wrapper'>
        <view>
          <form @submit="subCash">
            <view class='list'>
              <view class="itemCon">
                <view class='item acea-row row-between-wrapper'>
                  <view class='name'>{{ $t('持卡人') }}</view>
                  <view class='input'><input v-model="bank_name" :placeholder="$t('请输入持卡人姓名')"
                                             placeholder-class='placeholder'
                                             name="bank_name"
                                             onKeypress="javascript:if(event.keyCode == 32)event.returnValue = false;"></input>
                  </view>
                </view>
                <view class='item acea-row row-between-wrapper'>
                  <view class='name'>{{ $t('银行账号') }}</view>
                  <view class='input'><input v-model="bank_code" type='number' :placeholder="$t('请输入银行账号')"
                                             placeholder-class='placeholder'
                                             name="bank_code"></input></view>
                </view>
                <view class='item acea-row row-between-wrapper'>
                  <view class='name'>{{ $t('银行') }}</view>
                  <view class='input'>
                    <picker @change="bindPickerChange" :value="index" :range="array" >
                      <view class="acea-row row-between-wrapper">
                        <text class='Bank'>{{ array[index] }}</text>
                        <text class='iconfont icon-ic_rightarrow'></text>
                      </view>
                    </picker>
                  </view>
                </view>
<!--                <view class='item acea-row row-between-wrapper'>-->
<!--                  <view class='name'>{{ $t('提现密码') }}</view>-->
<!--                  <view class='input'><input v-model="withdraw_pwd" type='password' :placeholder="$t('请输入密码')"-->
<!--                                             placeholder-class='placeholder'-->
<!--                                             name="withdraw_pwd"></input></view>-->
<!--                </view>-->

              </view>
              <view class='tip'>
                {{ $t("请仔细核对您的银行信息，提交后将无法修改，以避免影响资金到账") }}

              </view>
            </view>
            <!-- bg-gray -->
            <button formType="submit" class='bnt bg-color'>{{ $t('提交') }}</button>
          </form>
        </view>
      </view>
    </view>
    <home :isHide="homeHide"></home>
  </view>
</template>


<script>
import {SITE_NAME} from '@/config/app';
import {
  extractBank,
  getUserInfo, addBank, getBank
} from '@/api/user.js';
import {
  toLogin
} from '@/libs/login.js';
import {
  mapGetters
} from "vuex";
import colors from '@/mixins/color.js';
import home from "@/components/home/index.vue";
import {storeBank, userInfo} from "@/api/admin";

export default {
  components: {home},
  mixins: [colors],
  data() {
    return {
      SITE_NAME: SITE_NAME,
      homeHide: true,
      // #ifdef MP
      getHeight: this.$util.getWXStatusHeight(),
      // #endif
      navList: [],
      currentTab: '', //当前支付方式编号；
      currentIndex: 0, //索引值；
      index: 0,
      array: [], //提现银行
      minPrice: 0.00, //最低提现金额
      userInfo: [],
      isClone: false,
      isAuto: false, //没有授权的不会自动授权
      isShowAuth: false, //是否隐藏授权
      qrcodeUrlW: "",
      qrcodeUrlZ: "",
      prevent: true, //避免重复提交成功多次
      moneyMaxLeng: 8,
      withdraw_fee: '0',
      true_money: 0,
      extract_wechat_type: 0,
      cashVal: '',
      bank_name: '',
      bank_code: '',
      withdraw_pwd: '',
      bank_text: '',
      ifsc: "",
      wechat_account: '',
      alipay_name: '',
      alipay_account: '',
      is_bink_bank: false,
      bank_address:''
    };
  },
  computed: {
    ...mapGetters(['isLogin']),
    disabled() {
      return true
    }
  },
  onLoad() {
    uni.removeStorageSync('form_type_cart');
    if (this.isLogin) {
      const app = getApp();
      if (app.globalData.isUploading) return;
      this.navList = [];
      this.currentIndex = 0;
      this.prevent = true;
      this.cashVal = 0;
      this.$nextTick(() => {
        this.cashVal = '';
      })
      this.getUserExtractBank();
      this.getUserBank();
    } else {
      toLogin()
    }
  },
  methods: {
    goPage(url, type) {
      if (type == 1) {
        uni.navigateTo({
          url
        })
      } else if (type == 3) {
        this.$util.backPage();
      }
    },
    goarrow() {
      uni.navigateBack()
    },


    onLoadFun: function () {
      this.getUserExtractBank();
      this.isShowAuth = false;
    },
    // 授权关闭
    authColse: function (e) {
      this.isShowAuth = e
    },
    getUserExtractBank: function () {
      let that = this;
      extractBank().then(res => {
        let array = res.data.extractBank;
        array.unshift(this.$t("请选择银行"));
        that.$set(that, 'array', array);
        that.minPrice = res.data.minPrice;
        that.withdraw_fee = res.data.withdraw_fee;
        that.extract_wechat_type = res.data.extract_wechat_type;

      });
    },
    getUserBank() {
      userInfo().then(res=>{
        let staffInfo = res.data.store_info
        this.bank_address =staffInfo.bank_address
        this.bank_name = staffInfo.bank_name
        this.bank_code = staffInfo.bank_code

        // 2. 算出下标
        const idx = this.array.findIndex(v => v === this.bank_address);
        this.index = idx >= 0 ? idx : 0;     // 找不到就默认第 0 项
      })
    },


    bindPickerChange: function (e) {
      this.index = e.detail.value;
    },
    subCash: function (e) {
      let that = this,
          value = e.detail.value;
      if (value.bank_name.length == 0) return this.$util.Tips({
        title: this.$t('请填写持卡人姓名')
      });
      if (value.bank_code.length == 0) return this.$util.Tips({
        title: this.$t('请填写卡号')
      });
      if (that.index == 0) return this.$util.Tips({
        title: this.$t("请选择银行")
      });

      value.bank_address = that.array[that.index];

      // const regex = /^\d{6}$/;
      // if (!regex.test(value.withdraw_pwd)) {
      //   return this.$util.Tips({
      //     title: this.$t('请输入6位数字密码')
      //   });
      //
      // }
      if (this.prevent) {
        this.prevent = false;
      } else {
        return;
      }
      storeBank(value).then(res => {
        this.$util.Tips({
          title: res.msg
        }, () => {
          uni.navigateTo({
            url: '/pages/admin/cash/index'
          })
        });
        // this.$util.Tips({
        //     title: res.msg,
        //     // icon: 'success'
        //   });
        // setTimeout(e => {
        //   this.prevent = true
        // }, 1500)
      }).catch(err => {
        setTimeout(e => {
          this.prevent = true
        }, 1500)
        return this.$util.Tips({
          title: err
        });
      });
    }
  }
}
</script>

<style lang="scss">
.cash-withdrawal {
  .accountTitle {
    background: linear-gradient(90deg, var(--view-theme) 0%, var(--view-gradient) 100%);
    position: fixed;
    left: 0;
    top: 0;
    width: 100%;
    z-index: 99;

    .sysTitle {
      width: 100%;
      position: relative;
      font-weight: 500;
      color: #fff;
      font-size: 30rpx;

      .iconfont {
        position: absolute;
        font-size: 36rpx;
        left: 11rpx;
        width: 60rpx;
      }
    }
  }

  .header {
    width: 100%;
    height: 380rpx;
    background: linear-gradient(90deg, var(--view-theme) 0%, var(--view-gradient) 100%);
    font-size: 30rpx;
    font-weight: 400;
    color: #F5F5F5;
    text-align: center;
    padding-top: 88rpx;
    position: relative;

    &::after {
      position: absolute;
      content: ' ';
      width: 50%;
      height: 160rpx;
      background: linear-gradient(180deg, var(--view-theme) 0%, #F5F5F5 100%);
      left: 0;
    }

    &:before {
      position: absolute;
      content: ' ';
      width: 50%;
      height: 160rpx;
      background: linear-gradient(180deg, var(--view-gradient) 0%, #F5F5F5 100%);
      right: 0;
      bottom: -146rpx;
    }

    .headerCon {
      background-image: url('../static/cashBg.png');
      background-repeat: no-repeat;
      background-size: 100% 100%;
      width: 100%;
      height: 278rpx;
    }

    .money {
      font-size: 76rpx;
      font-weight: 600;
      color: #FFFFFF;
      font-family: 'Regular';
      margin-bottom: 16rpx;
    }
  }
}

.cash-withdrawal .wrapper {
  width: 710rpx;
  margin: -140rpx auto 0 auto;
  position: relative;
  z-index: 9;

  .nav {
    width: 100%;
    height: 110rpx;
    background-color: rgba(255, 255, 255, 0.9);
    border-radius: 24rpx 24rpx 0 0;
    position: relative;
    z-index: 9;

    &.on {
      height: unset;
      padding: 18rpx 0 8rpx 0;
      background-color: #fff;

      .item {
        padding-top: 0;
        padding-left: 30rpx;
        font-weight: 500;
        color: #333;
      }
    }

    .item {
      width: 33.33%;
      height: 84rpx;
      line-height: 84rpx;
      color: #666666;
      font-size: 26rpx;
      position: relative;
      z-index: 9;

      &.items {
        font-size: 28rpx;
        color: var(--view-theme);
        font-weight: 500 !important;
      }

      &.on {
        width: 50%;
        padding-left: 0;
        text-align: center;
      }

      &.ons {
        color: var(--view-theme);
        font-weight: 500;
        font-size: 28rpx;
      }

      &.on1, &.on2, &.on3 {
        font-weight: 400;
        padding-left: 0;
        text-align: center;
      }

      &.on6, &.on7, &.on8, &.on9 {
        width: 25%;
        font-weight: 400;
        padding-left: 0;
        text-align: center;
      }
    }

  }

  .bnt {
    font-size: 28rpx;
    color: #fff;
    width: 710rpx;
    height: 88rpx;
    text-align: center;
    border-radius: 50rpx;
    line-height: 88rpx;
    margin: 48rpx auto;
  }
}

.cash-withdrawal .wrapper .list {
  padding: 0 30rpx 48rpx 30rpx;
  background-color: #fff;
  border-radius: 0 0 24rpx 24rpx;

  .itemCon {
    border-bottom: 1px solid #EEEEEE;
    padding-bottom: 15rpx;
    margin-bottom: 42rpx;
  }
}

.cash-withdrawal .wrapper .list .item {
  font-size: 28rpx;
  color: #333;
  padding: 28rpx 0;
}

.cash-withdrawal .wrapper .list .item .name {
  width: 130rpx;
}

.cash-withdrawal .wrapper .list .item .input {
  width: 480rpx;

  input {
    font-size: 28rpx;
  }

  .iconfont {
    color: #ccc;
  }

  .icon-ic_camera {
    font-size: 38rpx;
    margin-bottom: 6rpx;
  }

  .all {
    font-size: 26rpx;
    color: var(--view-theme);
  }
}

.cash-withdrawal .wrapper .list .item .input .placeholder {
  color: #ccc;
}

.cash-withdrawal .wrapper .list .item .picEwm,
.cash-withdrawal .wrapper .list .item .pictrue {
  width: 128rpx;
  height: 128rpx;
  border-radius: 14rpx;
  position: relative;
  margin-right: 23rpx;
  background: #F5F5F5;
}

.cash-withdrawal .wrapper .list .item .picEwm image {
  width: 100%;
  height: 100%;
  border-radius: 3rpx;
}

.cash-withdrawal .wrapper .list .item .picEwm .icon-ic_close {
  position: absolute;
  right: 0;
  top: 0;
  font-size: 24rpx;
  width: 32rpx;
  height: 32rpx;
  background: #999999;
  border-radius: 0 16rpx 0 16rpx;
  color: #fff;
  text-align: center;
  line-height: 32rpx;
}

.cash-withdrawal .wrapper .list .item .pictrue {
  font-size: 22rpx;
  color: #BBBBBB;
}

.cash-withdrawal .wrapper .list .item .pictrue .icon-icon25201 {
  font-size: 47rpx;
  color: #DDDDDD;
  margin-bottom: 3px;
}

.cash-withdrawal .wrapper .list .tip {
  font-size: 24rpx;
  color: #999;
  margin-top: 16rpx;

  .price {
    color: var(--view-theme);
    margin: 0 16rpx;
  }

  .num {
    margin-left: 16rpx;
  }
}

.cash-withdrawal .wrapper .list .tip2 {
  font-size: 26rpx;
  color: #999;
  text-align: center;
  margin: 44rpx 0 20rpx 0;
}

.cash-withdrawal .wrapper .list .value {
  height: 135rpx;
  line-height: 135rpx;
  border-bottom: 1rpx solid #eee;
  width: 690rpx;
  margin: 0 auto;
}

.cash-withdrawal .wrapper .list .value input {
  font-size: 80rpx;
  color: #282828;
  height: 135rpx;
  text-align: center;
}

.cash-withdrawal .wrapper .list .value .placeholder2 {
  color: #bbb;
}

.bg-gray {
  background-color: var(--view-theme);
  opacity: 0.4;
}
</style>
