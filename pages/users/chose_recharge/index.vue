<template>
  <view :style="colorStyle">
    <!-- #ifdef MP -->
    <view class="accountTitle">
      <view :style="{height:getHeight.barTop+'px'}"></view>
      <view class="sysTitle acea-row row-center-wrapper" :style="{height:getHeight.barHeight+'px'}">
        <view>{{ $t('账户充值') }}</view>
        <text class="iconfont icon-ic_leftarrow" @click="goarrow"></text>
      </view>
    </view>
    <view :style="{height:(getHeight.barTop+getHeight.barHeight)+'px'}"></view>
    <!-- #endif -->
    <!-- #ifdef H5 -->
    <text class="iconfont icon-ic_leftarrow fs-40" style="padding-left: 10px" @tap="goPage('',3)"></text>
    <!-- #endif -->
    <view class="flex-col flex-center py-78">
      <baseMoney :symbol="false" :money="payPriceShow" symbolSize="48" integerSize="64" decimalSize="48" color="#333" weight></baseMoney>
      <view class="flex-y-center mt-20">
        <text class="fs-24 text--w111-333 lh-36rpx pr-10">{{$t("支付剩余时间")}}</text>
        <countDown
            :is-day="false"
            tip-text=" "
            day-text=" "
            hour-text=":"
            minute-text=":"
            second-text=" "
            bgColor="#FFFFFF"
            dotColor="var(--view-theme)"
            colors='var(--view-theme)'
            :datatime="invalidTime"></countDown>
      </view>
    </view>
    <view class="px-20">
      <view class="bg--w111-fff rd-24rpx pay_card">

        <view class="flex-between-center pay_item" v-if="site_name==='marte'"
              v-for="(item, index) in payTypeList" :key="index"
              @tap="payType(item.value, index,0)" v-show="(item.value==='hlpay'&&isOnline)||(item.value==='bosspay'&&isOnline)||
              (item.value==='offline'&&isOffline)">

            <view class="flex-y-center"  >
              <image class="w-52 h-52" :src="item.icon"></image>
              <view class="pl-20">
                <view class="text--w111-333 fs-28 lh-38rpx">{{$t(item.name)}}</view>
                <!--              <view class="fs-22 text&#45;&#45;w111-999 lh-30rpx mt-8"-->
                <!--                    v-if="item.value == 'yue'">{{$t("可用余额")}}{{$t("元")}}{{now_money}}</view>-->
                <!--              <view class="fs-22 text&#45;&#45;w111-999 lh-30rpx mt-8" v-else>{{item.title}}</view>-->
              </view>
            </view>
            <text  class="iconfont fs-40 text--w111-999" :class="active===index ? 'icon-a-ic_CompleteSelect' : 'icon-ic_unselect'"></text>

        </view>

        <view class="flex-between-center pay_item" v-if="site_name==='cheet'"
              v-for="(item, index1) in channelList" :key="index1"
              @tap="payType(item.value, index1,1)" v-show="(item.value!=='offline'&&isOnline)">

          <view class="flex-y-center"  >
            <image class="w-52 h-52" v-if="item.value==='offline'"   :src="offlineIcon"></image>
            <image class="w-52 h-52" v-else :src="onlineIcon"></image>
            <view class="pl-20">
              <view class="text--w111-333 fs-28 lh-38rpx">{{$t(item.name)}}</view>
              <!--              <view class="fs-22 text&#45;&#45;w111-999 lh-30rpx mt-8"-->
              <!--                    v-if="item.value == 'yue'">{{$t("可用余额")}}{{$t("元")}}{{now_money}}</view>-->
              <!--              <view class="fs-22 text&#45;&#45;w111-999 lh-30rpx mt-8" v-else>{{item.title}}</view>-->
            </view>
          </view>
          <text  class="iconfont fs-40 text--w111-999" :class="c_active===index1 ? 'icon-a-ic_CompleteSelect' : 'icon-ic_unselect'"></text>

        </view>
      </view>
    </view>
    <view class="px-20" style="margin-top: 10px;padding-bottom: 20px;" v-if="site_name==='cheet'">
      <view class="bg--w111-fff rd-24rpx pay_card" style="font-size: 24rpx">
        <view class="flex-between-center " >
             📢 Cheetah MAX Official Announcement
             The SCUML Compliance Certificate for the Cheetah MAX platform has been officially issued by the Nigerian government.
             The issuance of this certificate signifies that Cheetah MAX’s business operations in Nigeria are now fully compliant with government regulations and anti–money laundering requirements.
        </view>
        <view class="flex-between-center " >
          🔗 Official Verification Link (Nigerian Government Website):
          https://portal1.scuml.net/scuml_verify.php
          This certification ensures that the income sources of both contracted and non-contracted members are legal, compliant, safe, and reliable.
          Cheetah MAX will continue to uphold the principles of integrity, lawful operation, and sustainable mutual success,
          providing every partner and member with a more stable and trustworthy e-commerce income environment.
        </view>
        <view class="flex-between-center ">
          <image src="../static/certificate.jpg" style="    width: 92%;
    margin: 0 auto;"></image>
        </view>
      </view>
    </view>
    <view class="w-full h-128 fixed-lb pb-safe flex-center">
      <view class="w-710 h-80 flex-center rd-40rpx text--w111-fff bg-color fs-28" @click="goPay()">{{$t("确认付款")}}</view>
    </view>
    <view v-show="false" v-html="formContent"></view>
  </view>
</template>

<script>
import { mapGetters } from "vuex";
import countDown from '@/components/countDown';
import colors from "@/mixins/color";
import { getCashierOrder, orderPay } from "@/api/order";
import {rechargePayAPi, memberCardPayApi, getChannelApi} from "@/api/user.js"
import { HTTP_REQUEST_URL,SITE_NAME } from '@/config/app';
export default {
  data() {
    return {
      // #ifdef MP
      getHeight: this.$util.getWXStatusHeight(),
      // #endif
      site_name:SITE_NAME,
      checked:false,
      orderId: 0,
      fromType: '',
      active: -1,
      c_active:-1,
      payPrice: 0,
      payPriceShow: 0,
      now_money:'',
      payPostage: 0,
      offlinePostage: false,
      invalidTime: 0,
      initIn: false,
      isOffline:0,
      isOnline:0,
      jumpData: {
        orderId: '',
        msg: ''
      },
      formContent: '',
      cartArr: [
        {
          "name": "CM-1",
          "icon": HTTP_REQUEST_URL + "/statics/images/order/yue_pay.png",
          value: 'bosspay',
          title: '在线支付',
          payStatus: 1,
        },
        {
          "name": "CM-2",
          "icon": HTTP_REQUEST_URL + "/statics/images/order/yue_pay.png",
          value: 'hlpay',
          title: '在线支付',
          payStatus: 1,
        },
        {
          "name": "线下充值",
          "icon": HTTP_REQUEST_URL + "/statics/images/order/xianxia_pay.png",
          value: 'offline',
          title: '选择线下付款方式',
          payStatus: 1,
        },

      ],
      channelList:[],
      paytype:''
    }
  },
  mixins: [colors],
  components: {
    countDown,
  },
  computed:{
    ...mapGetters(['cartNum']),
    payTypeList(){
      let list = [];
      this.cartArr.forEach(item=>{
        if(item.payStatus == 1){
          list.push(item);
        }
      })
      list.length && this.payType(list[0].value, 0,0)
      return list
    },
    offlineIcon() {

      // 统一拼路径，末尾无斜杠也能兼容
      return `${HTTP_REQUEST_URL}/statics/images/order/xianxia_pay.png`
    },
    onlineIcon() {
      // 统一拼路径，末尾无斜杠也能兼容
      return `${HTTP_REQUEST_URL}/statics/images/order/yue_pay.png`
    },
  },
  onLoad(options) {
    if (options.order_id) this.orderId = options.order_id;
    if (options.from_type) this.fromType = options.from_type;
    this.getCashierOrder();

    this.getPayChannel();
  },
  methods: {
    goPage(url, type){
      if(type == 1){
        uni.navigateTo({
          url
        })
      }else if(type == 3){
        this.$util.backPage();
      }
    },
    goarrow() {
      uni.navigateBack()
    },
    payType(paytype, index,type) {
      console.log(index)
      if(type===1){
        this.c_active = index;
      }else {
        this.active = index;
      }

      this.paytype = paytype;
      if (this.offlinePostage) {
        if (paytype == 'offline') {
          this.payPriceShow = this.$util.$h.Sub(this.payPrice, this.payPostage);
        } else {
          this.payPriceShow = this.payPrice;
        }
      }
    },
    getCashierOrder() {
      getCashierOrder(this.orderId, this.fromType).then(res => {

          // 订单价格
          this.payPrice = this.payPriceShow = parseFloat(res.data.pay_price)
           this.isOffline = res.data.is_offline

          if(this.isOffline === 1 && this.site_name!=='cheet'){
            this.payType('offline', 1,0)
          }
        this.isOnline = res.data.is_online
        if(this.isOnline === 1 && this.site_name==='cheet'){
         // this.payType('bosspay', 0)
        }
      }).catch(err => {
        uni.hideLoading();
        return this.$util.Tips({
          title: err
        })
      })
    },
    getPayChannel() {
      if(this.site_name!=='cheet'){
        return
      }
      getChannelApi().then(res => {
        this.channelList = res.data
        if( this.site_name==='cheet'){
          this.payType(res.data[0]['value'], 0,1)
        }
      })
    },
    getShowPay(){
      //付费会员购买和余额充值不允许使用线下支付和余额支付，未开启线上支付支付的话给出提示并且返回上一页
      //检查支付类型列表数组的payStatus是不是都是0或者2
      const isAllPayStatusZero = this.cartArr.every(item => item.payStatus == 0 || item.payStatus == 2);
      if(isAllPayStatusZero && ['vip','recharge'].includes(this.fromType)){
        return this.$util.Tips({
          title: '未开启线上支付，请联系管理员'
        }, {
          tab: 3,
        });
      }
    },
    goPay(){

      let that = this;
      console.log(that.paytype)
      if(that.paytype==="offline"){
        uni.reLaunch({
          url: `/pages/users/offline_recharge/index?order_id=`+this.orderId+"&price="+this.payPriceShow
        })
        return;
      }
      let funApi;

      if(that.paytype !=="offline"){

        funApi = rechargePayAPi({
          uni: this.orderId,
         paytype: this.paytype,
         // paytype: "subpay",
          from: 'online',
          quitUrl:"/pages/users/user_payment/index"
        //  quitUrl: location.port ? location.protocol + '//' + location.hostname + ':' + location.port + '/pages/users/user_payment/index' : location.protocol + '//' + location.hostname +'/pages/users/user_payment/index'
        })
      }

      funApi.then(res=>{
        let status = res.data.status,
            orderId = res.data.result.order_id || '',
            jsConfig = res.data.result.jsConfig;
        //页面回调地址
        let PageObj = {
          'order': '/pages/goods/order_pay_status/index?order_id=' + this.orderId + '&msg=' +res.msg +'&type=3' + '&totalPrice=' + this.payPriceShow,
          'recharge': '/pages/users/user_payment/index',
          'vip': '/pages/annex/vip_paid/index',
        };
        let backUrl = PageObj[this.fromType];
        switch (status) {
          case 'ORDER_EXIST':
          case 'EXTEND_ORDER':
          case 'PAY_ERROR':
            this.pageReject(res.msg,backUrl);
            break;
          case 'SUCCESS':
            this.pageReject(res.msg,backUrl);
            break;
          case 'WECHAT_PAY':
            this.wechatPayFun(jsConfig,backUrl);
            break;
          case 'PAY_DEFICIENCY':
            uni.hideLoading();
            this.pageReject(res.msg,backUrl);
            break;
          case "UZPAY":
            uni.hideLoading();
            // that.$util.Tips({
            // 	title: '订单创建成功!'
            // });
            // #ifdef H5
              setTimeout(() => {
                location.href = res.data.result.jsConfig.mweb_url;
              }, 500);
            // #endif

            // #ifdef APP-PLUS
            setTimeout(() => {
              plus.runtime.openURL(res.data.result.jsConfig.mweb_url);
            }, 500);

            // #endif

            break;

          case 'ALIPAY_PAY':
            //#ifdef H5
            uni.hideLoading();
            that.formContent = res.data.result.jsConfig;
            that.$nextTick(() => {
              document.getElementById('alipaysubmit').submit();
            })
            //#endif
            // #ifdef APP-PLUS
            uni.requestPayment({
              provider: 'alipay',
              orderInfo: jsConfig,
              success: (e) => {
                that.pageReject('支付成功',backUrl);
              },
              fail: (e) => {
                that.pageReject('支付失败',backUrl);
              },
              complete: () => {
                uni.hideLoading();
              },
            });
            // #endif
            break;
        }
      }).catch(err=>{
        uni.hideLoading();
        return that.$util.Tips({
          title: err
        });
      })
    },
    wechatPayFun(jsConfig, backUrl){
      let that = this;
      // #ifdef MP
      uni.requestPayment({
        timeStamp: jsConfig.timestamp,
        nonceStr: jsConfig.nonceStr,
        package: jsConfig.package,
        signType: jsConfig.signType,
        paySign: jsConfig.paySign,
        success: function(res) {
          console.log("success");
          that.pageReject('支付成功',backUrl);
        },
        fail: function(e) {
          console.log("fail");
          that.pageReject('支付失败',backUrl);
        },
      })
      // #endif
      // #ifdef H5
      this.$wechat.pay(jsConfig).then(res => {
        this.pageReject('支付成功',backUrl);
      }).catch(res => {
        if (!this.$wechat.isWeixin()) {
          this.pageReject('支付失败',backUrl);
        }
        if (res.errMsg == 'chooseWXPay:cancel') {
          this.pageReject('取消支付',backUrl);
        }
      })
      // #endif
      // #ifdef APP-PLUS
      uni.requestPayment({
        provider: 'wxpay',
        orderInfo: jsConfig,
        success: (e) => {
          that.pageReject('支付成功',backUrl);
        },
        fail: (e) => {
          that.pageReject('支付失败',backUrl);
        },
      });
      // #endif
    },
    pageReject(msg,backUrl){
      uni.hideLoading();
      return this.$util.Tips({
        title: msg
      }, {
        tab: 5,
        url: backUrl
      });
    }
  }
}
</script>

<style lang="scss">
/deep/ .styleAll{
  padding: 0 6rpx;
  border: 1rpx solid #DDDDDD;
  border-radius: 8rpx;
}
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
.pay_card{
  padding: 40rpx 32rpx;
}
.pay_item ~ .pay_item{
  margin-top: 56rpx;
}
.icon-ic_unselect{
  color: #ccc;
}
.icon-a-ic_CompleteSelect{
  color: var(--view-theme)
}
</style>
