<template>
  <view :style="colorStyle">
    <view class='bill-details'>
      <!-- #ifdef MP || APP-PLUS -->
      <view class="accountTitle">
        <view :style="{height:getHeight.barTop+'px'}"></view>
        <view class="sysTitle acea-row row-center-wrapper" :style="{height:getHeight.barHeight+'px'}">
          <view>{{ $t('收款记录') }}</view>
          <text class="iconfont icon-ic_leftarrow" @click="goarrow"></text>
        </view>
      </view>
      <view :style="{height:(getHeight.barTop+getHeight.barHeight)+'px'}"></view>
      <!-- #endif -->
      <!-- #ifdef H5 -->
      <view class='nav acea-row'>

        <text class="iconfont icon-ic_leftarrow fs-40" style="padding-left: 10px" @tap="goPage('',3)"></text>

        <view class='item'>{{$t("收款记录")}}</view>
      </view>
      <!-- #endif -->
      <view class='sign-record' style="    margin-top: 10px;">
        <view class='list'>
          <view class="container" v-for="(vo,index) in userBillList" :key="index">
            <view class="record-card">
              <view class="record-header">

                <text class="id">{{ $t("账号") }}: {{ vo.account }}</text>

              </view>
              <view class="record-header">

                <text class="id">{{ $t("订单编号") }}: {{ vo.oderid }}</text>
                <text v-if="vo.state===1" class="status success">
                  {{$t("收款成功")}}
                </text>
                <text v-else class="status error">     {{$t("收款失败")}}</text>
              </view>
              <view class="record-body">
                <view class="amount" style="display: flex">{{ $t("金额") }}:
                  <view v-if="vo.coupon_title!=='2'" style="color: red">+
                    <baseMoney color="red" :money="vo.offline_money" symbolSize="24" integerSize="36" decimalSize="24" weight></baseMoney>
                  </view>
                  <view v-else style="color: green">-
                    <baseMoney color="green" :money="vo.offline_money" symbolSize="24" integerSize="36" decimalSize="24" weight></baseMoney>
                  </view>
<!--                  <baseMoney v-if="vo.coupon_title=='1'"  color="green"  :money="vo.offline_money" symbolSize="24" integerSize="36" decimalSize="24" weight></baseMoney>-->
                </view>
                <text class="time">{{ vo.add_time }}</text>
              </view>
            </view>
          </view>
<!--          <view class='item'>-->
<!--            &lt;!&ndash;						<view class='data'>{{item.time}}</view>&ndash;&gt;-->
<!--            <view class='listn'>-->
<!--              <view class='itemn acea-row row-between-wrapper' v-for="(vo,indexn) in userBillList" :key="indexn">-->
<!--                <view style="width: 250px;padding: 0 10px">-->
<!--                  &lt;!&ndash;									<view class='name line1' v-if="vo.uid===uid">&ndash;&gt;-->
<!--                  &lt;!&ndash;                    每日佣金&ndash;&gt;-->
<!--                  &lt;!&ndash;                  </view>&ndash;&gt;-->
<!--                  <view class='name line1'>-->
<!--                    {{$t("订单编号")}}： {{vo.oderid}}-->
<!--                  </view>-->


<!--                  <view>{{vo.add_time}}</view>-->
<!--                </view>-->
<!--                <view style="width: 250px;padding: 0 10px">-->
<!--                  &lt;!&ndash;									<view class='name line1' v-if="vo.uid===uid">&ndash;&gt;-->
<!--                  &lt;!&ndash;                    每日佣金&ndash;&gt;-->
<!--                  &lt;!&ndash;                  </view>&ndash;&gt;-->
<!--                  <view class='name line1'>-->
<!--                    {{$t("订单编号")}}： {{vo.oderid}}-->
<!--                  </view>-->


<!--                  <view>{{vo.add_time}}</view>-->
<!--                </view>-->
<!--                <view class='num' v-if="vo.uid===uid">+{{vo.brokerage_pice}}</view>-->
<!--                <view class='num' v-if="vo.one_uid===uid">+{{vo.one_brokerage}}</view>-->
<!--                <view class='num' v-if="vo.two_uid===uid">+{{vo.two_brokerage}}</view>-->
<!--                <view class='num' v-if="vo.three_uid===uid">+{{vo.three_brokerage}}</view>-->
<!--              </view>-->
<!--            </view>-->
<!--          </view>-->
        </view>
        <view class='loadingicon acea-row row-center-wrapper' v-if="userBillList.length>0">
          <text class='loading iconfont icon-jiazai' :hidden='loading==false'></text>{{loadTitle}}
        </view>
        <view class="px-20 mt-20" v-if="userBillList.length == 0">
          <emptyPage :title="$t('暂无记录～')" src="/statics/images/noOrder.gif"></emptyPage>
        </view>
      </view>
    </view>
    <home :isHide="homeHide" @homehide="onhomehide"></home>

  </view>
</template>

<script>
import {
  getCommissionInfo,
  moneyList
} from '@/api/user.js';
import {
  toLogin
} from '@/libs/login.js';
import {
  mapGetters
} from "vuex";
import emptyPage from '@/components/emptyPage.vue';
import colors from "@/mixins/color";
import home from '@/components/home/index.vue';
import dayjs from "@/plugin/dayjs/dayjs.min.js";
import {getScanCashList} from "@/api/admin";
export default {
  components: {
    emptyPage,
    home
  },
  mixins: [colors],
  filters: {
    dateFormat: function(value) {
      return dayjs(value * 1000).format('YYYY-MM-DD');
    }
  },
  data() {
    return {
      getHeight: this.$util.getWXStatusHeight(),
      uid:0,
      loadTitle: this.$t('加载更多'),
      loading: false,
      loadend: false,
      page: 1,
      limit: 15,
      type: 0,
      userBillList: [],
      times:[],
      isAuto: false, //没有授权的不会自动授权
      isShowAuth: false, //是否隐藏授权
      homeHide: false,
    };
  },
  computed: mapGetters(['isLogin']),
  onShow() {
    uni.removeStorageSync('form_type_cart');
    if (this.isLogin) {
      this.getUserBillList();
    } else {
      toLogin()
    }
  },
  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function(options) {
    this.type = options.type || 0;
  },
  /**
   * 页面上拉触底事件的处理函数
   */
  onReachBottom: function() {
    this.getUserBillList();
  },
  onPageScroll() {
    this.homeHide = true;
  },
  methods: {
    goarrow(){
      uni.navigateBack()
    },
    goPage(url, type){
      if(type == 1){
        uni.navigateTo({
          url
        })
      }else if(type == 3){
        this.$util.backPage();
      }
    },
    /**
     * 授权回调
     */
    onLoadFun: function() {
      this.getUserBillList();
      this.isShowAuth = false;
    },
    // 授权关闭
    authColse: function(e) {
      this.isShowAuth = e
    },
    /**
     * 获取账户明细
     */
    getUserBillList: function() {
      let that = this;
      let page = that.page;
      let limit = that.limit;
      if (that.loading) return;
      if (that.loadend) return;
      that.loading = true;
      that.loadTitle = '';
      getScanCashList({
        page: page,
        limit: limit
      }).then(res => {
        that.userBillList = that.$util.SplitArray(res.data.list, that.userBillList);
        let loadend = res.data.list.length < that.limit;
        that.loadend = loadend;
        that.loadTitle = loadend ? this.$t('没有更多内容啦~') : this.$t('加载更多');
        that.page += 1;
        that.loading = false;
      }).catch(err=>{
        that.loading = false;
        that.loadTitle =this.$t('加载更多');
      })
    },

    /**
     * 切换导航
     */
    changeType: function(type) {
      this.type = type;
      this.loadend = false;
      this.page = 1;
      this.times = [];
      this.$set(this, 'userBillList', []);
      this.getUserBillList();
    },
    onhomehide() {
      this.homeHide = false;
    }
  }
}
</script>

<style scoped lang='scss'>
.accountTitle{
  background-color: var(--view-minorColorT);
  position: fixed;
  left:0;
  top:0;
  width: 100%;
  z-index: 99;
  .sysTitle{
    width: 100%;
    position: relative;
    font-weight: 500;
    color: #333333;
    font-size: 30rpx;
    .iconfont{
      position: absolute;
      font-size: 36rpx;
      left:11rpx;
      width: 60rpx;
    }
  }
}
.sign-record .list .item .data{
  color: #999;
}
.sign-record .list .item .listn{
  width: 710rpx;
  margin: 0 auto;
  border-radius: 24rpx;
}
.sign-record .list .item .listn .itemn{
  padding: 0;
  margin: 0 30rpx;
  height: 150rpx;

}
.sign-record .list .item .listn .itemn:nth-last-child(1){
  border-bottom: 0;
}
.sign-record .list .item .listn .itemn .name{
  width: 220px;
  color: #333;
}
.sign-record .list .item .listn .itemn .num{
  color: #333333;
  font-family: 'Regular';
}
.bill-details .nav {
  background-color: #fff;
  height: 80rpx;
  width: 100%;
  line-height: 80rpx;
}

.bill-details .nav .item {
  flex: 1;
  text-align: center;
  font-size: 28rpx;
  color: #333;
}

.bill-details .nav .item.on {
  color: var(--view-theme);
  /* border-bottom: 3rpx solid var(--view-theme); */
  font-size: 30rpx;
  position: relative;
}
.bill-details .nav .item.on::after{
  position: absolute;
  width: 64rpx;
  height: 6rpx;
  border-radius: 20px;
  content: ' ';
  background: var(--view-theme);
  bottom: 0;
  left:50%;
  margin-left: -32rpx;
}
.record-details {
  display: flex;
  flex-direction: column;
  font-size: 14px;
  color: #333;
}
.container {
  padding: 0 30rpx;
}

.record-card {
  border: 1px solid #eee;
  border-radius: 8px;
  padding: 16px;
  margin-bottom: 20px;
  display: flex;
  flex-direction: column;
  background-color: #FFFFFF;
  text-align: center;

}

.record-header {
  display: flex;
  justify-content: space-between;
  margin-bottom: 10px;
}

.time, .id, .status {
  font-size: 11px;
}

.status.success {
  color: green;
}
.status.error {
  color: red;
}
.record-body {
  display: flex;
  justify-content: space-between;
}

.amount, .discount, .actual {
  font-size: 24rpx;
  //font-weight: bold;
}

//.amount {
//  color: #333;
//}

.discount {
  color: #f60;
}

.actual {
  color: green;
}
</style>
