<template>
  <!-- 我的余额模块 -->
  <view :style="colorStyle">
    <view class='my-account'>
      <!-- #ifdef MP -->
      <view class="accountTitle">
        <view :style="{height:getHeight.barTop+'px'}"></view>
        <view class="sysTitle acea-row row-center-wrapper" :style="{height:getHeight.barHeight+'px'}">

          <view>{{$t("我的账户")}}</view>
          <text class="iconfont icon-ic_leftarrow" @click="goarrow"></text>
        </view>
      </view>
      <view :style="{height:(getHeight.barTop+getHeight.barHeight)+'px'}"></view>
      <!-- #endif -->
      <view class='wrapper'>

        <view class="header_money">
          <view class="back-icon cursor-pointer" @click="goPage('',3)">
            <uni-icons type="left" size="20" color="#000"></uni-icons>
          </view>
          <view class="title">{{$t("我的账户")}}</view>
          <view class="switch-wallet cursor-pointer" @click="handleWallet()">
            <image v-if="userInfo.is_switch_wallet==='1'" class="switch-wallet-icon" src="/static/img/fund/wallet.svg"></image>
            <view v-if="userInfo.is_switch_wallet==='1'">{{$t("切换钱包")}}</view>
          </view>
        </view>

<!--        <view style="display: flex">-->
<!--          &lt;!&ndash; #ifdef H5 &ndash;&gt;-->
<!--          <view class="iconfont icon-ic_leftarrow fs-40" style="padding-left: 10px" @tap="goPage('',3)"></view>-->
<!--          <view class="switch-wallet cursor-pointer" @click="handleWallet()" style="float: right">-->
<!--            <image class="switch-wallet-icon" src="/static/img/fund/wallet.svg"></image>-->
<!--            <view>{{$t("切换钱包")}}</view>-->
<!--          </view>-->
<!--          &lt;!&ndash; #endif &ndash;&gt;-->
<!--        </view>-->

        <view class='header'>

          <view class='headerCon'>
            <view class='account acea-row row-top row-between'>
              <view class='assets'>
                <view>{{$t("总余额")}}</view>
                <view class='money'>
                  <baseMoney :symbol="false" :money="userInfo.now_money" color='#fff' symbolSize="24" integerSize="40" decimalSize="24" weight></baseMoney>
<!--                  <baseMoney  v-if="site_name==='cheet'"  :money="userInfo.now_money" color='#fff' symbolSize="24" integerSize="40" decimalSize="24" weight></baseMoney>-->
<!--                  <view v-else style="color:white;font-size: 18px;">-->
<!--                   L{{userInfo.now_money||'0.00'}}-->
<!--                  </view>-->

<!--                  {{userInfo.now_money || 0}}-->
                </view>
              </view>
              <!-- #ifdef APP-PLUS || H5 -->
              <view style="display: flex">
                <navigator url="/pages/users/user_bank/index" hover-class="none"
                           class='recharge'>{{$t("银行卡")}}</navigator>
                <navigator url="/pages/users/user_cash/index" hover-class="none"
                           class='recharge' style="color:#15b843;">{{$t("提现")}}</navigator>
                <navigator url="/pages/users/user_payment/index" hover-class="none"
                           class='recharge'>{{$t("充值")}}</navigator>
              </view>

              <!-- #endif -->
              <!-- #ifdef MP -->
              <view v-if="recharge_switch" @click="openSubscribe('/pages/users/user_payment/index')"
                    class='recharge'>{{$t("充值")}}</view>
              <!-- #endif -->
            </view>
            <view class='cumulative acea-row row-middle'>
              <!-- #ifdef APP-PLUS || H5 -->
              <view class='item'>
                <view>{{$t("昨日收益")}}</view>
                <view class='money'>
                  <baseMoney :symbol="false" :money="userInfo.todayincome" color='#fff' symbolSize="24" integerSize="40" decimalSize="24" weight></baseMoney>
<!--                  <baseMoney v-if="site_name==='cheet'" :money="userInfo.todayincome" color='#fff' symbolSize="24" integerSize="40" decimalSize="24" weight></baseMoney>-->
<!--                  <view v-else style="color:white;font-size: 18px;">-->
<!--                    {{$t('$')}}{{userInfo.todayincome||'0.00'}}-->
<!--                  </view>-->

                </view>
              </view>
              <!-- #endif -->
              <!-- #ifdef MP -->
              <view class='item' v-if="recharge_switch">
                <view>{{$t("累计充值")}}</view>
                <view class='money'>{{userInfo.recharge || 0}}</view>
              </view>
              <!-- #endif -->
              <view class='item'>
                <view>{{$t("总收益")}}</view>
                <view class='money'>
                  <baseMoney :symbol="false" :money="userInfo.income" color='#fff' symbolSize="24" integerSize="40" decimalSize="24" weight></baseMoney>
<!--                  <baseMoney v-if="site_name==='cheet'" :money="userInfo.income" color='#fff' symbolSize="24" integerSize="40" decimalSize="24" weight></baseMoney>-->
<!--                  <view v-else style="color:white;font-size: 18px;">-->
<!--                    {{$t('$')}}{{userInfo.income||'0.00'}}-->
<!--                  </view>-->
                </view>
              </view>
            </view>
            <view class="pictrue">
              <image src="https://yajiada-01.oss-ap-southeast-5.aliyuncs.com/attach/2025/03/c8974202503062251213566.png"></image>
            </view>
          </view>
        </view>

        <view class="nav acea-row row-between-wrapper">
          <navigator class='item acea-row row-between-wrapper' hover-class='none' url='/pages/users/user_bill/index?type=1'>
            <view class="left">
              <view class="name">{{$t("消费记录")}}</view>
              <view>{{$t("赚积分抵现金")}}</view>
            </view>
            <view class="pictrue">
              <image src="../static/xiaofeijilu.png"></image>
            </view>
          </navigator>
          <navigator class='item acea-row row-between-wrapper' hover-class='none' url='/pages/users/promoter-list/index'>
            <view class="left">
              <view class="name">{{$t("我的团队")}}</view>
              <view>{{$t("团队成员")}}</view>
            </view>
            <view class="pictrue">
              <image src="../static/team.png"></image>
            </view>
          </navigator>
          <navigator v-if="site_name==='cheet'"  class='item acea-row row-between-wrapper' hover-class='none' url='/pages/users/brokerage/index?type=4'>
            <view class="left">
              <view class="name">{{$t("佣金记录")}}</view>
              <view>{{$t("可提现佣金")}}</view>
            </view>
            <view class="pictrue">
              <image src="../static/brokerage.png"></image>
            </view>
          </navigator>
          <navigator class='item acea-row row-between-wrapper' hover-class='none' url='/pages/users/user_bill/index?type=2' v-if="recharge_switch">
            <view class="left">
              <view class="name">{{$t("充值记录")}}</view>
              <view>{{$t("满减享优惠")}}</view>
            </view>
            <view class="pictrue">
              <image src="../static/chongzhijilu.png"></image>
            </view>
          </navigator>
          <navigator class='item acea-row row-between-wrapper' hover-class='none' url='/pages/users/task_record/index'>
            <view class="left">
              <view class="name">{{$t("任务记录")}}</view>
              <view style="width: 225px">{{$t("领取做任务获取更多福利")}}</view>
            </view>
            <view class="pictrue">
              <image src="../static/task.jpeg"></image>
            </view>
          </navigator>
        </view>
      </view>

      <view class="advert">
        <view class="title">{{$t("热门活动")}}</view>
        <view class="list  row-middle row-around">
        <!--  <navigator hover-class='none' url='/pages/annex/vip_paid/index' class="item">
            <view class="pictrue">
              <image src="../static/pintuan.png"></image>
            </view>
            <view class="name">{{$t("升级会员")}}</view>
            <view>{{$t("升级获取更多福利")}}</view>
          </navigator> -->
<!--          <view class="line"></view>-->
<!--          <navigator hover-class='none' url='/pages/goods/lottery/grids/index?type=1x' class="item">-->
<!--            <view class="pictrue">-->
<!--              <image src="../static/miaosha.png"></image>-->
<!--            </view>-->
<!--            <view class="name">{{$t("抽奖活动")}}</view>-->
<!--            <view>{{$t("升级、邀请好友获取更多抽奖机会")}}</view>-->
<!--          </navigator>-->
<!--          <view class="line"></view>-->
          <navigator hover-class='none' url='/pages/activity/goods_bargain/index' class="item">
            <view class="pictrue">
              <image src="../static/kanjia.png"></image>
            </view>
            <view class="name">{{$t("砍价活动")}}</view>
            <view>{{$t("等级越高砍价愉快")}}</view>
          </navigator>
        </view>
      </view>
    </view>
    <home :isHide="homeHide"></home>
  </view>
</template>


<script>
import {
  getProductHot
} from '@/api/store.js';
import {
  openRechargeSubscribe
} from '@/utils/SubscribeMessage.js';
import {
  getUserInfo,
  userActivity, userBalance
} from '@/api/user.js';
import {
  toLogin
} from '@/libs/login.js';
import {
  mapGetters
} from "vuex";
import recommend from '@/components/recommend/index';
import home from "@/components/home/index.vue";
import colors from "@/mixins/color";
import {
  HTTP_REQUEST_URL,
  SITE_NAME
} from '@/config/app';

export default {
  components: {
    recommend,
    home
  },
  mixins: [colors],
  data() {
    return {
      site_name:SITE_NAME,
      headerStatus: false,
      imgHost: HTTP_REQUEST_URL,
      // #ifdef MP
      getHeight: this.$util.getWXStatusHeight(),
      // #endif
      userInfo: {},
      hostProduct: [],
      isClose: false,
      recharge_switch: 0,
      activity: {},
      isAuto: false, //没有授权的不会自动授权
      isShowAuth: false, //是否隐藏授权
      hotScroll: false,
      hotPage: 1,
      hotLimit: 10,
      homeHide: false
    };
  },
  computed: mapGetters(['isLogin']),
  watch: {
    isLogin: {
      handler: function (newV, oldV) {
        if (newV) {
          this.getUserInfo();
          this.get_activity();
        }
      },
      deep: true
    }
  },
  onLoad() {
    this.get_host_product();
    if (this.isLogin) {
      this.getUserInfo();
      this.get_activity();
    } else {
      toLogin()
    }
  },
  onShow() {
    uni.removeStorageSync('form_type_cart');
  },
  methods: {
    goPage(url, type){
      uni.reLaunch({url:"/pages/user/index"});

    },
    //跳转
    jumbPath(type) {
      let path = [
        '/pages/users/user_cash/index',
        '/pages/users/promoter_rank/index',
        '/pages/users/commission_rank/index',
        '/pages/users/user_spread_code/index',
        '/pages/users/user_vip/index',
        '/pages/users/user_spread_code/index',
        '/pages/users/user_spread_money/index?type=1',
        '/pages/users/user_spread_money/index?type=4',
        '/pages/users/promoter-order/index',
        '/pages/users/promoter-list/index',
        '/pages/users/user_distribution_level/index',
        '/pages/users/user_distribution_info/index',
      ]
      if (type == 10 && !this.headerStatus) {
        return false
      }
      uni.navigateTo({
        url: path[type]
      })
    },
    handleWallet() {
      uni.reLaunch({url:"/pages/fund/wallet"});
    },
    goarrow() {
      uni.navigateBack()
    },
    // #ifdef MP
    openSubscribe: function (page) {
      uni.showLoading({
        title: this.$t('正在加载'),
      })
      openRechargeSubscribe().then(res => {
        uni.hideLoading();
        uni.navigateTo({
          url: page,
        });
      }).catch(() => {
        uni.hideLoading();
      });
    },
    // #endif
    /**
     * 获取用户详情
     */
    getUserInfo: function () {
      let that = this;
      userBalance().then(res => {
        that.userInfo = res.data;
       // that.$set(that, 'userInfo', res.data);
        that.recharge_switch = res.data.recharge_switch;
      });
    },
    /**
     * 获取活动可参与否
     */
    get_activity: function () {
      let that = this;
      userActivity().then(res => {
        that.$set(that, "activity", res.data);
      })
    },
    /**
     * 获取我的推荐
     */
    get_host_product: function () {
      let that = this;
      if (that.hotScroll) return
      getProductHot(
          that.hotPage,
          that.hotLimit,
      ).then(res => {
        that.hotPage++
        that.hotScroll = res.data.length < that.hotLimit
        that.hostProduct = that.hostProduct.concat(res.data)
      });
    },
    onhomehide() {
      this.homeHide = false;
    }
  },
  onPageScroll(e) {
    uni.$emit('scroll');
    this.homeHide = true;
  },
  onReachBottom() {
    this.get_host_product();
  }
}
</script>

<style scoped lang="scss">
/deep/ .recommend {
  padding: 40rpx 20rpx 0 20rpx;
}

.my-account {
  .accountTitle {
    background-color: var(--view-minorColorT);
    position: fixed;
    left: 0;
    top: 0;
    width: 100%;
    z-index: 99;

    .sysTitle {
      width: 100%;
      position: relative;
      font-weight: 500;
      color: #333333;
      font-size: 30rpx;

      .iconfont {
        position: absolute;
        font-size: 36rpx;
        left: 11rpx;
        width: 60rpx;
      }
    }
  }

  .advert {
    //width: 710rpx;
    //height: 332rpx;
    background: #FFFFFF;
    border-radius: 24rpx;
    //margin: 20rpx auto 0 auto;
    margin:20rpx;
    padding: 0 32rpx;

    .title {
      font-size: 32rpx;
      font-weight: 500;
      color: #333333;
      height: 108rpx;
      line-height: 108rpx;
      border-bottom: 1px solid #eee;
    }

    .list {
      margin-top: 34rpx;

      .line {
        height: 126rpx;
        width: 1rpx;
        background-color: #EEEEEE;
      }

      .item {
        text-align: center;
        font-weight: 400;
        color: #999999;
        font-size: 18rpx;

        .pictrue {
          width: 66rpx;
          height: 66rpx;
          margin: 0 auto;

          image {
            width: 100%;
            height: 100%;
          }
        }

        .name {
          font-weight: 500;
          color: #333333;
          font-size: 28rpx;
          margin: 20rpx 0 8rpx 0;
        }
      }
    }
  }
}

.my-account .wrapper {
  //padding-top: 32rpx;
  background: linear-gradient(180deg, var(--view-minorColorT) 0%, #f5f5f5 100%);
}

.my-account .wrapper .header {
  width: 710rpx;
  height: 362rpx;
  background: linear-gradient(90deg, var(--view-theme) 0%, var(--view-gradient) 100%);
  border-radius: 32rpx;
  margin: 0 auto;
  box-sizing: border-box;
  color: rgba(255, 255, 255, 0.8);
  font-size: 20rpx;
  position: relative;
}

.my-account .wrapper .header .headerCon {
  padding-top: 36rpx;
}

.my-account .wrapper .header .headerCon .pictrue {
  height: 284rpx;
  width: 290rpx;
  position: absolute;
  right: 0;
  bottom: 0;

  image {
    width: 100%;
    height: 100%;
  }
}

.my-account .wrapper .header .headerCon .account {
  padding: 0 32rpx;
}

.my-account .wrapper .header .headerCon .account .assets .money {
  font-size: 44rpx;
  color: #fff;
  font-family: 'SemiBold';
  margin-top: 12rpx;
}

.my-account .wrapper .header .headerCon .account .recharge {
  font-size: 18rpx;
  margin-left: 10px;
  width: 120rpx;
  height: 56rpx;
  border-radius: 50rpx;
  background-color: rgba(255, 255, 255, 0.8);
  text-align: center;
  line-height: 56rpx;
  color: var(--view-theme);
  font-weight: 500;
}

.my-account .wrapper .header .headerCon .cumulative {
  width: 100%;
  height: 142rpx;
  background: rgba(255, 255, 255, 0.1);
  margin-top: 62rpx;
  padding-left: 32rpx;
  position: absolute;
  left: 0;
  bottom: 0;
}

.my-account .wrapper .header .headerCon .cumulative .item {
  // flex: 1;
  width: 250rpx;
  position: static;
  z-index: 9;
}

.my-account .wrapper .header .headerCon .cumulative .item .money {
  font-size: 40rpx;
  font-family: 'SemiBold';
  color: #fff;
  margin-top: 12rpx;
}

.my-account .wrapper .nav {
  margin: 20rpx;
}

.my-account .wrapper .nav .item {
  font-size: 24rpx;
  color: #999;
  width: 100%;
  //width: 750rpx;
  height: 152rpx;
  background: linear-gradient(180deg, #FFF7F0 0%, #FFFFFF 100%);
  border-radius: 24rpx;
  border: 4rpx solid #fff;
  padding: 0 31rpx;
  box-sizing: border-box;
  margin-top: 10px;

  .name {
    font-size: 28rpx;
    color: #333;
    font-weight: 500;
    margin-bottom: 8rpx;
  }
}

.my-account .wrapper .nav .item .pictrue {
  width: 96rpx;
  height: 96rpx;

  image {
    width: 100%;
    height: 100%;
  }
}

.my-account .wrapper .list {
  padding: 0 30rpx;
}

.my-account .wrapper .list .item {
  margin-top: 44rpx;
}

.my-account .wrapper .list .item .picTxt .iconfont {
  width: 82rpx;
  height: 82rpx;
  border-radius: 50%;
  background-image: linear-gradient(to right, #ff9389 0%, #f9776b 100%);
  text-align: center;
  line-height: 82rpx;
  color: #fff;
  font-size: 40rpx;
}

.my-account .wrapper .list .item .picTxt .iconfont.yellow {
  background-image: linear-gradient(to right, #ffccaa 0%, #fea060 100%);
}

.my-account .wrapper .list .item .picTxt .iconfont.green {
  background-image: linear-gradient(to right, #a1d67c 0%, #9dd074 100%);
}

.my-account .wrapper .list .item .picTxt {
  width: 428rpx;
  font-size: 30rpx;
  color: #282828;
}

.my-account .wrapper .list .item .picTxt .text {
  width: 317rpx;
}

.my-account .wrapper .list .item .picTxt .text .infor {
  font-size: 24rpx;
  color: #999;
  margin-top: 5rpx;
}

.my-account .wrapper .list .item .bnt {
  font-size: 26rpx;
  color: #282828;
  width: 156rpx;
  height: 52rpx;
  border: 1px solid #ddd;
  border-radius: 26rpx;
  text-align: center;
}

.my-account .wrapper .list .item .bnt.end {
  font-size: 26rpx;
  color: #aaa;
  background-color: #f2f2f2;
  border-color: #f2f2f2;
}

.my-promotion {
  padding: 24rpx 20rpx;

  .header {
    background: #212230 url('../static/fxbg.png') no-repeat;
    background-size: 100% 100%;
    padding: 48rpx 30rpx;
    color: #fff;
    position: relative;
    height: 328rpx;

    .user-msg {
      display: flex;
      align-items: flex-start;
      width: 100%;

      .acator {
        width: 90rpx;
        height: 90rpx;
        margin-right: 20rpx;

        image {
          width: 100%;
          height: 100%;
          border-radius: 50%;
        }
      }

      .msg {
        display: flex;
        flex-direction: column;

        .name {
          font-size: 30rpx;
          font-weight: bold;
        }

        .process {
          width: 380rpx;
          height: 6rpx;
          border-radius: 6rpx;
          background: #4D4E59;
          margin: 20rpx 0;

          .fill {
            height: 100%;
            border-radius: 6rpx;
            background-color: #fff;
          }

        }

        .level-info {
          font-size: 20rpx;

          .mr20 {
            margin-right: 40rpx;
          }
        }
      }

      .invite {
        display: flex;
        align-items: center;
        position: absolute;
        right: 0rpx;
        background: rgba(255, 255, 255, 0.14);
        border-radius: 32px 0px 0px 32px;
        color: #FFFFFF;
        padding: 10rpx 16rpx 10rpx 8rpx;

        .poster-in {
          width: 20rpx;
          height: 20rpx;
          display: flex;
          align-items: center;
          margin-right: 8rpx;

          image {
            width: 100%;
            height: 100%;
          }
        }

        .text {
          font-size: 20rpx;
        }
      }
    }

    .tesk {
      position: absolute;
      bottom: 0;
      width: 690rpx;
      height: 128rpx;
      background: linear-gradient(135deg, #FEE8C7 0%, #FFBD6B 100%);
      border-radius: 6px 6px 0px 0px;
      padding: 24rpx 30rpx;
      display: flex;
      justify-content: space-between;
      align-items: center;

      .line {
        width: 1px;
        height: 74rpx;
        background: linear-gradient(180deg, rgba(255, 255, 255, 0) 0%, #9B5900 52%, rgba(255, 255, 255, 0) 100%);
        opacity: 0.2;
        margin: 0 26rpx;
      }

      .tesk-l {
        display: flex;
        align-items: center;

        .fx-leavel {
          display: flex;
          align-items: center;
          color: #9B5900;
          font-size: 30rpx;
          font-weight: bold;

          .point {
            margin-left: 20rpx;
            width: 0;
            height: 0;
            border-top: 8rpx solid transparent;
            border-left: 8rpx solid #9B5900;
            border-bottom: 8rpx solid transparent;
          }
        }

        .fx-trip {
          color: #9B5900;
          font-size: 24rpx;
          margin-top: 14rpx;
        }

        .upgrade {
          width: 68rpx;
          height: 68rpx;

          image {
            width: 100%;
            height: 100%;
          }
        }
      }

      .tesk-r {
        padding: 10rpx 20rpx;
        color: #9B5900;
        font-size: 24rpx;
        font-weight: 400;
        text-align: center;
        background: #FFFFFF;
        border-radius: 40rpx;
      }
    }
  }

  .price-wrapper {
    position: relative;

    .navigator {
      position: absolute;
      top: 8rpx;
      right: 6rpx;
      width: 246rpx;
      height: 68rpx;
      padding: 0 16rpx 18rpx 0;
      border-top-right-radius: 32rpx;
      background: linear-gradient(270deg, #F6C363 0%, #FEF8E2 100%, rgba(216, 216, 216, 0) 100%);
      font-size: 18rpx;
      color: #B33F1B;

      .inner {
        position: relative;
        z-index: 1;
      }

      .image {
        width: 32rpx;
        height: 32rpx;
        margin-right: 8rpx;
      }

      .icon-huiyuandengji {
        font-size: 32rpx;
        margin-right: 8rpx;
      }

      .icon-ic_rightarrow {
        font-size: 20rpx;
      }
    }
  }

  .price-box.header-height {
    position: relative;
    // margin-top: -150rpx;
  }

  .price-box {
    position: relative;
    height: 370rpx;
    padding: 70rpx 0 0;
    background-repeat: no-repeat;
    background-size: 100% 100%;

    .box-top {
      font-size: 30rpx;
      line-height: 42rpx;
      color: rgba(255, 255, 255, 0.6);
    }

    .com-count {
      margin-top: 16rpx;
      color: #fff;
      font-size: 76rpx;
      font-family: 'Regular';
      font-weight: 600;
    }

    .box-btn {
      display: flex;
      justify-content: space-between;
      margin-top: 52rpx;

      .in {
        display: flex;
        justify-content: center;
        align-items: center;
        flex-direction: column;
      }

      .item {
        width: 210rpx;

        .text {
          margin-bottom: 8rpx;
          font-size: 24rpx;
          line-height: 34rpx;
          color: rgba(255, 255, 255, 0.6);
        }

        .num {
          font-family: SemiBold;
          font-size: 34rpx;
          line-height: 34rpx;
          color: #FFFFFF;
        }
      }
    }

    .btn-wrap {
      position: absolute;
      top: 100%;
      left: 50%;
      padding: 16rpx;
      border-radius: 52rpx;
      background: #F5F5F5;
      transform: translate(-50%, -50%);
    }

    .btn {
      width: 256rpx;
      height: 72rpx;
      border-radius: 44rpx;
      background-color: #E93323;
      font-size: 30rpx;
      color: #FFFFFF;
    }
  }

  .statistics {
    margin: 66rpx -20rpx 0 0;
    border-radius: 12px;

    .mb {
      margin-bottom: 20rpx;
    }

    .item {
      width: 345rpx;
      height: 224rpx;
      border-radius: 24rpx;
      margin-right: 20rpx;
      background-color: #FFFFFF;

      .img {
        width: 80rpx;
        height: 80rpx;

        .image {
          width: 100%;
          height: 100%;
        }

      }

      .item-r {
        .text {
          margin-top: 20rpx;
          font-size: 26rpx;
          line-height: 36rpx;
          color: #333333;
        }

        .trip {
          color: #999999;
          font-size: 22rpx;
        }
      }
    }
  }

  // ---------------------------------------
  .data {
    margin: 28rpx 30rpx;
    background-color: #fff;
    width: 690rpx;
    border-radius: 12rpx;

    .data-num {
      height: 168rpx;
      // background: url('../static/data-num.png') no-repeat;
      background-size: 100% 100%;
      display: flex;
      align-items: center;
      justify-content: space-around;
      color: #fff;
      font-size: 24rpx;

      .num {
      }

      .num-color {
        margin-top: 20rpx;
        font-weight: bold;
        font-size: 36rpx;
      }
    }

    .data-money {
      display: flex;
      justify-content: space-between;
      color: #333;
      padding: 16rpx 30rpx;
      font-size: 24rpx;

      .money {
        display: flex;
        align-items: center;
        color: #333333;
      }

      .money-num {
        color: #E93323;
        font-size: 28rpx;
        font-weight: bold;
        padding-left: 20rpx;

      }

      .btn {
        width: 160rpx;
        background: linear-gradient(135deg, #FEA21F 0%, #FE7A18 100%);
        border-radius: 38rpx;
        color: #fff;
        text-align: center;
        padding: 16rpx 0;
        font-size: 26rpx;
      }
    }
  }

  .invites {
    width: 690rpx;
    margin: 28rpx 30rpx;
    background-color: #fff;
    border-radius: 12rpx;
    font-size: 26rpx;
    color: #333;
    padding: 40rpx 46rpx;

    .invite-list {
      display: flex;

      .item {
        margin-right: 48rpx;
        display: flex;
        flex-direction: column;
        align-items: center;

        .img {
          width: 60rpx;
          height: 60rpx;
          margin-bottom: 24rpx;

          image {
            width: 100%;
            height: 100%;
            border-radius: 50%;
          }
        }
      }
    }
  }

  .list {
    width: 690rpx;
    margin: 28rpx 30rpx;
    background-color: #fff;
    border-radius: 12rpx;
    font-size: 28rpx;

    .tab-list {
      display: flex;
      justify-content: space-between;
      padding: 32rpx 30rpx 0 30rpx;
      color: #999999;

      .tab {
        display: flex;

        .item {
          margin-right: 48rpx;
          transition: all 0.3s;

          .item-text {
          }

          .line {
            width: 54rpx;
            height: 4rpx;
            margin: 12rpx auto 0 auto;
            border-radius: 4px;
          }

          .line.on {
            background-color: #E93323;
          }
        }

        .item .on {
          font-size: 32rpx;
          font-weight: bold;
          color: #E93323;
        }
      }
    }

    .more {
      display: flex;
      align-items: center;
      font-size: 26rpx;

      .icon-xiangyou {
        font-size: 24rpx;
      }
    }
  }
}

.header_money {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20rpx 30rpx;
  position: relative;
  height: 102rpx;
}

.back-icon {
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  border-radius: 16px;
  background-color: rgba(245, 245, 245, 1);
}
.switch-wallet {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  font-size: 11px;

  &-icon {
    height: 32rpx;
    width: 32rpx;
  }
}
</style>
