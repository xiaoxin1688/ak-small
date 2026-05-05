<template>
  <view :style="colorStyle">
    <view class='cash-withdrawal'>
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

        <text class="iconfont icon-ic_leftarrow fs-40" style="padding-left: 10px" @tap="goPage('/pages/admin/work/store',1)"></text>

        <view class='item'>{{$t("提现")}}</view>
      </view>

      <!-- #endif -->
      <view class="header">
        <view class="headerCon">
          <view class="money">
            <baseMoney :money="amount" color='#fff' symbolSize="24" integerSize="40" decimalSize="24" weight></baseMoney>
            <view>{{ $t('可提现金额') }}</view>
          </view>
          <view class="money" >
            <baseMoney :money="writeoffamount" color='#fff' symbolSize="24" integerSize="40" decimalSize="24" weight></baseMoney>
            <view>{{ $t('可提现佣金') }}</view>
          </view>
          <view class="money" >
            <baseMoney :money="offline_money" color='#fff' symbolSize="24" integerSize="40" decimalSize="24" weight></baseMoney>
            <view>{{ $t('扫码余额') }}</view>
          </view>
          <view class="rule-btn w-72 flex-center fs-24 text--w111-fff z-999"
                :style="{top: 70  + 'px'}" @tap="goRecord"
               >{{ $t('记录') }}</view>
        </view>
      </view>
      <view class='wrapper'>
        <view :hidden='currentTab != 0'>
          <form @submit="subCash">
            <view class='list'>
              <view class="itemCon">
                <view class='item acea-row row-between-wrapper'>
                  <view class='name'>{{ $t('提现到') }}</view>
                  <view class='input'>
                  <radio-group v-model="selectedType" @change="onRadioChange">
                    <!-- 选项：银行卡 -->
                    <label class="radio-item" :for="'bankcard'">
                      <radio value="1" :checked="selectedType ==1"></radio>
                      <view class="radio-label">
                        <text class="iconfont icon-card"></text>
                        <text>{{$t("余额")}}</text>
                      </view>
                    </label>

                    <!-- 选项：电子钱包 -->
                    <label class="radio-item" :for="'wallet'">
                      <radio value="2" :checked="selectedType ==2"></radio>
                      <view class="radio-label">
                        <text class="iconfont icon-wallet"></text>
                        <text>{{$t("佣金")}}</text>
                      </view>
                    </label>
                    <!-- 选项：电子钱包 -->
                    <label class="radio-item" :for="'wallet'" >
                      <radio value="3" :checked="selectedType ==3"></radio>
                      <view class="radio-label">
                        <text class="iconfont icon-wallet"></text>
                        <text>{{$t("扫码余额")}}</text>
                      </view>
                    </label>
                  </radio-group>
                  </view>
                </view>
                <view class='item acea-row row-between-wrapper'>
                  <view class='name'>{{ $t('银行名称') }}</view>
                  <view class='input'><input v-model="formItem.bank_name" disabled="" :placeholder="$t('请输入')" placeholder-class='placeholder'
                                             name="name" onKeypress="javascript:if(event.keyCode == 32)event.returnValue = false;"></input></view>
                </view>
                <view class='item acea-row row-between-wrapper'>
                  <view class='name'>{{ $t('银行账户') }}</view>
                  <view class='input'><input v-model="formItem.bank_code" disabled="" type='number' :placeholder="$t('请输入卡号')" placeholder-class='placeholder'
                                             name="cardnum"></input></view>
                </view>
<!--                <view class='item acea-row row-between-wrapper' v-show="SITE_NAME==='gsa'">-->
<!--                  <view class='name'>IFSC</view>-->
<!--                  <view class='input'><input v-model="formItem.ifsc" type='text' disabled="" :placeholder="$t('请输入')" placeholder-class='placeholder'-->
<!--                                             name="ifsc"></input></view>-->
<!--                </view>-->
                <view class='item acea-row row-between-wrapper'>
                  <view class='name'>{{ $t('银行') }}</view>
                  <view class='input'><input v-model="formItem.bank_address" type='text' disabled="" :placeholder="$t('请输入')" placeholder-class='placeholder'
                                             name="ifsc"></input></view>
                </view>
                <view class='item acea-row row-between-wrapper'>
                  <view class='name'>{{ $t('账户类型') }}</view>
                  <view class='input'>

                    <picker @change="bindPickerChange" :value="index" :range="accountType" >
                      <view class="acea-row row-between-wrapper">
                        <text class='Bank'>{{accountType[index]}}</text>
                        <text class='iconfont icon-ic_rightarrow'></text>
                      </view>
                    </picker>
                  </view>
                </view>
                <view class='item acea-row row-between-wrapper'>
                  <view class='name'>{{$t("提现")}}</view>
                  <view class='input acea-row row-between-wrapper'>
<!--                    <baseMoney :money="cashVal"  symbolSize="24" integerSize="40" decimalSize="24" weight></baseMoney>-->
                    <input style="font-size: 14px"  @input='inputNum' v-model='cashVal' :maxlength="moneyMaxLeng" :placeholder="$t('最低提现金额') +minPrice" placeholder-class='placeholder'
                           name="money" type='digit'></input>
                    <view class="all" @click="allCash">{{ $t('全部提现') }}</view>
                  </view>
                </view>
              </view>
<!--              <view class="cash-info">-->
<!--                <view class="title">-->
<!--                  <text>Penarikan Dana</text>-->
<!--                </view>-->
<!--                <view class="money-list">-->
<!--                  <view v-for="(item, val) in money_arr" :key="item" class="money-item"  :class="{'on': selectedIndex === item}"-->
<!--                        @click="choose_money(item)">-->
<!--                    <text>{{ val }}</text>-->
<!--                  </view>-->
<!--                </view>-->
<!--              </view>-->
<!--              <view class='tip'>-->
<!--                <text class="num">   {{ $t('当前可提现金额') }}:<text class="price">-->
<!--                  &lt;!&ndash;                  {{$t("元")}}{{userInfo.now_money}}&ndash;&gt;-->
<!--                  <baseMoney :money="userInfo.now_money"  symbolSize="24" integerSize="30" decimalSize="24" weight></baseMoney>-->
<!--                </text></text>,{{ $t('冻结佣金') }}：<text class="price">{{$t("元")}}{{userInfo.broken_commission}}</text>-->
<!--              </view>-->
<!--              <view class='tip'>-->
<!--                <text class="num">  {{ $t('提现手续费') }}:<text class="price">{{withdraw_fee}}%</text></text>,{{ $t('实际到账') }}:<text class="price">{{$t("元")}}{{true_money}}</text>-->
<!--              </view>-->
              <view class='tip'>
                <text class="num">
                  {{ $t('说明') }}:
                </text>
              </view>
<!--              <view class='tip'>-->
<!--                <text class="num">-->
<!--                  1. {{$t("非会员只允许提现一次")}}.-->
<!--                </text>-->
<!--              </view>-->
              <view class='tip'>
                <text class="num">
                  1. {{$t("严格禁止一个人拥有多个账户")}}
                </text>
              </view>
            </view>
            <!-- bg-gray -->
            <button formType="submit" class='bnt bg-color'>{{ $t('立即提现') }}</button>
          </form>
        </view>
      </view>
    </view>
    <home :isHide="homeHide"></home>
  </view>
</template>


<script>
import {
  extractCash,
  extractBank,
  getUserInfo,
  getBank
} from '@/api/user.js';
import {
  toLogin
} from '@/libs/login.js';
import {
  mapGetters
} from "vuex";
import colors from '@/mixins/color.js';
import home from "@/components/home/index.vue";
import {SITE_NAME} from "@/config/app";
import {cashList, storeCash, userInfo} from "@/api/admin";
export default {
  components: {home},
  mixins:[colors],
  data() {
    return {
      selectedIndex:0,
      SITE_NAME:SITE_NAME,
      homeHide:true,

      getHeight: this.$util.getWXStatusHeight(),

      navList: [],
      currentTab: '', //当前支付方式编号；
      currentIndex:0, //索引值；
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
      extract_wechat_type:0,
      cashVal: '',
      cardholder: '',
      bank_code: '',
      ifsc:"",
      bank_name:'',
      wechat_account: '',
      alipay_name: '',
      alipay_account: '',
      is_bink_bank:false,
      type:1,
      formItem: {
        type: 1,
        bank_address:"",
        bank_code:"",
        bank_name:"",
        ifsc:"",
        money: 0,
        extract_type: 'bank',
        mark: '',
        account_type:""
      },
      writeoffamount:0,
      amount:0,
      offline_money:0,
      where: {
        page: 1,
        limit: 10,
      },
      cash_record:[],
      selectedType: 1, // 默认选项
      money_arr:{
        '1jt':1000000,
        '3jt':3000000,
        '5jt':5000000,
        '10jt':10000000,
        '30jt':30000000,
        '50jt':50000000,
        '100jt':100000000,
        '1M':1000000000,
      },
      accountType:[
        this.$t("储蓄账户"),
        this.$t("活期账户")
      ],
    };
  },
  computed: {
    ...mapGetters(['isLogin']),
    disabled(){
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
      this.$nextTick(()=>{
        this.cashVal = '';
      })
      this.getUserBank();
      this.getUserInfo();
    //  this.getUserExtractBank();
    } else {
      toLogin()
    }
  },
  methods: {
    goRecord(){

      uni.reLaunch({url:"/pages/admin/cash/list"});
    },
    onRadioChange(event) {
      this.selectedType = event.detail.value;
      this.formItem.type = this.selectedType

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
    goarrow(){
      // uni.reLaunch({url:"/pages/admin/cash/list"});
      uni.navigateTo({
        url:'/pages/admin/work/store'
      })

     // uni.navigateBack()
    },
    choose_money(item){
      this.selectedIndex = item
      this.cashVal = '';
      this.$nextTick(()=>{
        this.cashVal = item;
        // this.inputNum();
      })
    },
    allCash(){
      if(this.selectedType==1){
        this.cashVal = this.amount
      }else{
        this.cashVal =this.writeoffamount + '';
      }
      this.$nextTick(()=>{
        // this.cashVal = this.userInfo.now_money;
        this.inputNum();
      })
    },
    inputNum: function(e) {
      let val = e?e.detail.value:this.cashVal;
      let dot = val.indexOf('.');
      if(dot>-1){
        this.moneyMaxLeng = dot+3;
      }else{
        this.moneyMaxLeng = 8
      }
      this.true_money = Math.floor((this.$util.$h.Mul(val,this.$util.$h.Div(this.$util.$h.Sub(100,this.withdraw_fee),100)))*100)/100 || 0;

      this.formItem.money = this.true_money
      },
    /**
     * 上传文件
     *
     */
    uploadpic: function(type) {
      let that = this;
      that.$util.uploadImageOne('upload/image', function(res) {
        if (type === 'W') {
          that.qrcodeUrlW = res.data.url;
        } else {
          that.qrcodeUrlZ = res.data.url;
        }
      });
    },
    /**
     * 删除图片
     *
     */
    DelPicW: function() {
      this.qrcodeUrlW = "";
    },
    DelPicZ: function() {
      this.qrcodeUrlZ = "";
    },
    onLoadFun: function() {
      this.getUserInfo();
      this.getUserExtractBank();
      this.isShowAuth = false;
    },
    // 授权关闭
    authColse: function(e) {
      this.isShowAuth = e
    },
    getUserBank:function (){

        userInfo().then(res=>{
          let staffInfo = res.data.store_info
          this.formItem.bank_address =staffInfo.bank_address
          this.formItem.bank_name = staffInfo.bank_name
          this.formItem.bank_code = staffInfo.bank_code
          this.formItem.ifsc = staffInfo.ifsc
          this.writeoffamount = staffInfo.writeoffamount
          this.offline_money = staffInfo.offline_money
        })

    },
    getUserExtractBank: function() {
      let that = this;
      extractBank().then(res => {
        // let array = res.data.extractBank;
        // array.unshift(this.$t("请选择银行"));
        // that.$set(that, 'array', array);
        that.minPrice = res.data.minPrice;
        that.withdraw_fee = res.data.withdraw_fee;
        // that.extract_wechat_type = res.data.extract_wechat_type;
        // that.cardholder = res.data.cardholder;
        // that.bank_code = res.data.bank_code;
        // that.wechat_account = res.data.wechat_account;
        // that.alipay_name = res.data.alipay_name;
        // that.alipay_account = res.data.alipay_account;
      });
    },
    /**
     * 获取个人用户信息
     */
    getUserInfo: function() {
        cashList(this.where).then(res=>{
          this.amount = res.data.extract_statistics.price_not
          this.cash_record = res.data.list.list;
          this.minPrice = res.data.extract_statistics.extract_min_price;
        })
    },
    swichNav: function(current,index) {
      this.currentTab = current;
      this.currentIndex = index;
    },
    bindPickerChange: function(e) {
      this.index = e.detail.value;
    },
    subCash: function(e) {
      this.formItem.account_type = this.accountType[this.index]
      this.formItem.money = this.cashVal;

      if(this.formItem.money === '' || parseFloat(this.formItem.money) <parseFloat(this.minPrice)){
        return this.$util.Tips({
          title: this.$t('提现金额不能低于') +this.$t("元")+ this.minPrice
        });
      }

      if (this.prevent) {
        this.prevent = false;
      } else {
        return;
      }
      storeCash(this.formItem).then(res => {
        return this.$util.Tips({
          title: res.msg
        });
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
.cash-withdrawal{
  .accountTitle{
    background: linear-gradient(90deg, var(--view-theme) 0%, var(--view-gradient) 100%);
    position: fixed;
    left:0;
    top:0;
    width: 100%;
    z-index: 99;
    .sysTitle{
      width: 100%;
      position: relative;
      font-weight: 500;
      color: #fff;
      font-size: 30rpx;
      .iconfont{
        position: absolute;
        font-size: 36rpx;
        left:11rpx;
        width: 60rpx;
      }
    }
  }
  .header{
    width: 100%;
    height: 320rpx;
    background: linear-gradient(90deg, var(--view-theme) 0%, var(--view-gradient) 100%);
    font-size: 30rpx;
    font-weight: 400;
    color: #F5F5F5;
    text-align: center;
    padding-top: 88rpx;
    position: relative;

    &::after{
      position: absolute;
      content: ' ';
      width: 50%;
      height: 160rpx;
      background: linear-gradient(180deg, var(--view-theme) 0%, #F5F5F5 100%);
      left: 0;
    }

    &:before{
      position: absolute;
      content: ' ';
      width: 50%;
      height: 160rpx;
      background: linear-gradient(180deg, var(--view-gradient) 0%, #F5F5F5 100%);
      right: 0;
      bottom: -146rpx;
    }

    .headerCon{
      background-image: url('../static/cashBg.png');
      background-repeat: no-repeat;
      background-size: 100% 100%;
      width: 100%;
      height: 278rpx;
      display: flex;
    }

    .money{
      font-size: 24rpx;
      font-weight: 600;
      color: #FFFFFF;
      font-family: 'Regular';
      //margin-bottom: 16rpx;
      margin: 0 10px;
      width: 100%;
    }
  }
}

.cash-withdrawal .wrapper{
  width: 710rpx;
  margin: -100rpx auto 0 auto;
  position: relative;
  z-index: 9;

  .nav{
    width: 100%;
    height: 110rpx;
    background-color: rgba(255, 255, 255, 0.9);
    border-radius: 24rpx 24rpx 0 0;
    position: relative;
    z-index: 9;

    &.on{
      height: unset;
      padding: 18rpx 0 8rpx 0;
      background-color: #fff;

      .item{
        padding-top: 0;
        padding-left: 30rpx;
        font-weight: 500;
        color: #333;
      }
    }

    .item{
      width: 33.33%;
      height: 84rpx;
      line-height: 84rpx;
      color: #666666;
      font-size: 26rpx;
      position: relative;
      z-index: 9;

      &.items{
        font-size: 22rpx;
        color: var(--view-theme);
        font-weight: 500 !important;
      }

      &.on{
        width: 50%;
        padding-left: 0;
        text-align: center;
      }

      &.ons{
        color: var(--view-theme);
        font-weight: 500;
        font-size: 28rpx;
      }

      &.on1,&.on2,&.on3{
        font-weight: 400;
        padding-left: 0;
        text-align: center;
      }
      &.on6,&.on7,&.on8,&.on9{
        width: 25%;
        font-weight: 400;
        padding-left: 0;
        text-align: center;
      }
    }
    .navBg{
      position: absolute;
      background-repeat: no-repeat;
      background-size: 100% 100%;
      width: 710rpx;
      height: 122rpx;
      left:0;
      bottom: 0;
      box-sizing: border-box;

      //&.on1{
      //  background-image: url('../static/tixian01.png');
      //}
      //
      //&.on2{
      //  background-image: url('../static/tixian02.png');
      //}
      //
      //&.on3{
      //  background-image: url('../static/tixian03.png');
      //}
      //
      //&.on4{
      //  background-image: url('../static/tixian04.png');
      //}
      //
      //&.on5{
      //  background-image: url('../static/tixian05.png');
      //}
      //
      //&.on6{
      //  background-image: url('../static/tixian06.png');
      //}
      //
      //&.on7{
      //  background-image: url('../static/tixian07.png');
      //}
      //
      //&.on8{
      //  background-image: url('../static/tixian08.png');
      //}
      //
      //&.on9{
      //  background-image: url('../static/tixian09.png');
      //}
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

  .itemCon{
    border-bottom: 1px solid #EEEEEE;
    padding-bottom: 15rpx;
    margin-bottom: 42rpx;
  }
}

.cash-withdrawal .wrapper .list .item {
  font-size: 22rpx;
  color: #333;
  padding: 28rpx 0;
}

.cash-withdrawal .wrapper .list .item .name {
  width: 130rpx;
}

.cash-withdrawal .wrapper .list .item .input {
  width: 480rpx;

  input{
    font-size: 28rpx;
  }

  .iconfont{
    color: #ccc;
  }

  .icon-ic_camera{
    font-size: 38rpx;
    margin-bottom: 6rpx;
  }

  .all{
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
  font-size: 20rpx;
  color: #999;
  margin-top: 16rpx;

  .price{
    color: var(--view-theme);
    margin: 0 16rpx;
  }

  .num{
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
.bg-gray{
  background-color: var(--view-theme);
  opacity: 0.4;
}
.radio-item {
  display: flex;
  align-items: center;
  margin-bottom: 30rpx;
}
.radio-label {
  display: flex;
  align-items: center;
  margin-left: 20rpx;
}
.iconfont {

  font-size: 40rpx;
  margin-right: 10rpx;
}
uni-radio-group {
  display: flex;
  //margin-left: 10rpx;
}
.radio-item[data-v-402dc1a2] {
  display: flex;
  align-items: center;
  margin-left: 6rpx;
}
.cash-info {
  display: flex;
  flex-direction: column;
}

.title {
  margin-bottom: 10px;
}

.money-list {
  display: flex;
  flex-wrap: wrap;
  gap: 10px; /* 设置列间距 */
}

.money-item {
  flex: 1 1 20%; /* 每个项占 25% 的宽度，实现四列布局 */
  text-align: center;
  padding: 10px;
  border: 1px solid #ccc; /* 可选：添加边框以区分每个项 */
  border-radius: 8px;
  border-width: 1px;
  &.on {
    border: 1px solid #FF4100;
    background: linear-gradient(180deg, #FFFFFF 0%, #FEF5E6 100%);
  }
}
.rule-btn{
  width: 140rpx;
  height: 48rpx;
  background: rgba(0,0,0,0.3);
  border-radius: 24rpx 0 0 24rpx;
  position: fixed;
  right: 0;
  z-index: 20;
}
.nav {
  background-color: #fff;
  height: 80rpx;
  width: 100%;
  line-height: 80rpx;
}

.nav .item {
  flex: 1;
  text-align: center;
  font-size: 28rpx;
  color: #333;
}

.nav .item.on {
  color: var(--view-theme);
  /* border-bottom: 3rpx solid var(--view-theme); */
  font-size: 30rpx;
  position: relative;
}
.nav .item.on::after{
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
</style>
