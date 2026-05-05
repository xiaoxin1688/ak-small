<template>
  <view class="pagebox">
    <!-- #ifdef MP || APP-PLUS -->
    <NavBar :titleText="$t('工作台')" :iconColor="iconColor" :textColor="iconColor" :isScrolling="isScrolling"
            showBack></NavBar>
    <!-- #endif -->
    <view class="headerBg">
      <view :style="{ height: `${getHeight.barTop}px` }"></view>
      <view :style="{ height: `${getHeight.barHeight}px` }"></view>
      <view class="inner"></view>
    </view>
    <view class="page-content">
      <view class="header acea-row row-middle">
        <image :src="staffInfo.avatar" class="avatar"></image>
        <view class="text-box">
          <view class="acea-row row-middle">
            <view class="name line1">{{ $t(staffInfo.staff_name) }}</view>
            <view class="manager" v-if="parseInt(staffInfo.is_manager)" @click="marTap">
              {{ $t(merId) }}
              <text class="iconfont icon-ic_downarrow fs-40"></text>
              <view v-if="marShow">
                <view class="arrow-down"></view>
                <view class="marList">
                  <view class="item" :class="index==current?'on':''" v-for="(item, index) in merList" :key="index"
                        @click="merSwitch(index,item)">
                    {{ $t(item.name) }}
                  </view>
                </view>
              </view>
            </view>
            <view class="manager" v-else>{{ $t('店员') }}</view>
<!--            <navigator url="/pages/admin/spread/index" hover-class="none" class="ml-22">-->
<!--              <text class="iconfont icon-ic_QRcode fs-32"></text>-->
<!--            </navigator>-->
          </view>
          <view class="phone">{{ staffInfo.phone }}</view>
        </view>
        <!-- #ifdef APP-PLUS -->
        <view @click="scanCashCode">
          <text class="iconfont icon-ic_Scan fs-40"></text>
        </view>
        <!-- #endif -->
        <!--        &lt;!&ndash; #ifdef H5 &ndash;&gt;-->
        <!--        <view  @click="scanCashCode">-->
        <!--          <text class="iconfont icon-ic_Scan fs-40"></text>-->
        <!--        </view>-->
        <!--        &lt;!&ndash; #endif &ndash;&gt;-->
      </view>
      <view class="today" style=" background-color: #8acefa; margin-bottom: 10px">
        <view class="title-box" style="border-radius: 10px;    background-color: #fff;">
          <navigator class="link" :url='`/pages/admin/order/store?isManager=${isManager}`' hover-class="none">
            {{ $t('总收入') }}
            <text class="iconfont icon-ic_rightarrow"></text>
          </navigator>
          <view class="money" style="line-height: 2rpx">
            <baseMoney color="#2A7EFB" :money="store_total"  symbolSize="24" integerSize="40" decimalSize="24" weight>
            </baseMoney>
          </view>
        </view>
        <view class="title-box" style="border-radius: 10px">
          <navigator class="link" style="color: #FFFFFF" :url='`/pages/admin/order/store?isManager=${isManager}`' hover-class="none">
            {{ $t('账户余额') }}
            <text class="iconfont icon-ic_rightarrow"></text>
          </navigator>
          <view class="money" style="line-height: 2rpx">
            <baseMoney color="#FFFFFF" :money="store_yue"  symbolSize="24" integerSize="40" decimalSize="24" weight>
            </baseMoney>
          </view>
        </view>
        <view class="title-box" style="border-radius: 10px;    background-color: #fff;">
          <navigator class="link" :url='`/pages/admin/order/store?isManager=${isManager}`' hover-class="none">
            {{ $t('核销金额') }}
            <text class="iconfont icon-ic_rightarrow"></text>
          </navigator>
          <view class="money" style="line-height: 2rpx">
            <baseMoney color="#2A7EFB" :money="amount"  symbolSize="24" integerSize="40" decimalSize="24" weight>
            </baseMoney>
          </view>
        </view>
      </view>
      <view class="today" style="padding: 10px 0px">
<!--        <view style="display: flex">-->
<!--          <view class="title-box" style="border-radius: 10px">-->
<!--            <navigator class="link" :url='`/pages/admin/order/store?isManager=${isManager}`' hover-class="none">-->
<!--              {{ $t('总收入') }}-->
<!--              <text class="iconfont icon-ic_rightarrow"></text>-->
<!--            </navigator>-->
<!--            <view class="money">-->
<!--              <baseMoney :money="store_total"  symbolSize="24" integerSize="40" decimalSize="24" weight>-->
<!--              </baseMoney>-->
<!--            </view>-->
<!--          </view>-->

<!--          <view class="title-box">-->
<!--            <navigator class="link" :url='`/pages/admin/order/store?isManager=${isManager}`' hover-class="none">-->
<!--              {{ $t('账户余额') }}-->
<!--              <text class="iconfont icon-ic_rightarrow"></text>-->
<!--            </navigator>-->
<!--            <view class="money">-->
<!--              <baseMoney :money="store_yue"  symbolSize="24" integerSize="40" decimalSize="24" weight>-->
<!--              </baseMoney>-->
<!--            </view>-->
<!--          </view>-->
<!--        </view>-->

        <view class="list acea-row">
          <view class="item" v-for="(item,indexs) in statistics" :key="indexs">
            <view class="num">{{ item.value }}</view>
            <view class="">{{ item.title }}</view>
          </view>
          <view class="item">
            <view class="num">
              <baseMoney color="#2A7EFB" :money="store_today_total"  symbolSize="18" integerSize="32" decimalSize="18" weight></baseMoney></view>
            <view class="">{{$t("今日收入")}}</view>
          </view>
          <view class="item">
            <view class="num">
              {{store_today_total_user}}
          </view>
            <view class="">{{$t("今日顾客数")}}</view>
          </view>
          <view class="item">
            <view class="num">
              {{store_today_total_order}}
            </view>
            <view class="">{{ $t('今日笔数') }}</view>
          </view>
        </view>
      </view>
      <view class="goods acea-row" v-show="isShow">
        <navigator url="/pages/admin/orderList/index?types=1" hover-class="none" class="item">
          <view class="img-box">
            <view class="img">
              <view v-if="unshipped_count" class="num">{{ unshipped_count > 99 ? '99+' : unshipped_count }}</view>
              <image :src="imgHost+'/statics/images/admin-work-order1.png'" mode=""></image>
            </view>
          </view>
          <view class="">{{ $t('待发货') }}</view>
        </navigator>
        <navigator url="/pages/admin/refundOrderList/index" hover-class="none" class="item">
          <view class="img-box">
            <view class="img">
              <view v-if="refunding_count" class="num">{{ refunding_count > 99 ? '99+' : refunding_count }}</view>
              <image :src="imgHost+'/statics/images/admin-work-order2.png'" mode=""></image>
            </view>
          </view>
          <view class="">{{ $t('待售后') }}</view>
        </navigator>
        <navigator url="/pages/admin/goods/index?type=4" hover-class="none" class="item">
          <view class="img-box">
            <view class="img">
              <view v-if="outofstock" class="num">{{ outofstock > 99 ? '99+' : outofstock }}</view>
              <image :src="imgHost+'/statics/images/admin-work-order3.png'" mode=""></image>
            </view>
          </view>
          <view class="">{{ $t('待补货') }}</view>
        </navigator>
        <navigator url="/pages/admin/goods/index?type=5" hover-class="none" class="item">
          <view class="img-box">
            <view class="img">
              <view v-if="policeforce" class="num">{{ policeforce > 99 ? '99+' : policeforce }}</view>
              <image :src="imgHost+'/statics/images/admin-work-order4.png'" mode=""></image>
            </view>
          </view>
          <view class="">{{ $t('库存预警') }}</view>
        </navigator>
      </view>
      <view class="manage">
        <view class="title-box">{{ $t('店铺管理') }}</view>
        <view class="list acea-row" >
          <!-- #ifdef MP-WEIXIN || APP-PLUS -->
          <navigator class="item" url="/pages/admin/order_cancellation/index?auth=4" hover-class="none" >
            <view class="icon">
              <image :src="imgHost+'/statics/images/admin-work-menu3.png'" mode=""></image>
            </view>
            <view class="">{{ $t('订单核销') }}</view>
          </navigator>
          <!-- #endif -->
          <!-- #ifdef H5 -->
          <navigator class="item" url="/pages/admin/order_cancellation/index?auth=4" hover-class="none" >
            <view class="icon">
              <image :src="imgHost+'/statics/images/admin-work-menu3.png'" mode=""></image>
            </view>
            <view class="">{{ $t('订单核销') }}</view>
          </navigator>
          <!-- #endif -->
          <navigator class="item" url="/pages/behalf/user_list/index" hover-class="none" v-show="isShow">
            <view class="icon">
              <image :src="imgHost+'/statics/images/admin-work-menu6.png'" mode=""></image>
            </view>
            <view class="">{{ $t('代客下单') }}</view>
          </navigator>
          <navigator class="item" url="/pages/admin/goods/index" hover-class="none" v-show="isShow">
            <view class="icon">
              <image :src="imgHost+'/statics/images/admin-work-menu1.png'" mode=""></image>
            </view>
            <view class="">{{ $t('商品管理') }}</view>
          </navigator>
          <navigator class="item" url="/pages/admin/orderList/index" hover-class="none" v-show="isShow">
            <view class="icon">
              <image :src="imgHost+'/statics/images/admin-work-menu2.png'" mode=""></image>
            </view>
            <view class="">{{ $t('订单管理') }}</view>
          </navigator>

          <navigator class="item" url="/pages/admin/refundOrderList/index" hover-class="none" v-show="isShow">
            <view class="icon">
              <image :src="imgHost+'/statics/images/admin-work-menu4.png'" mode=""></image>
            </view>
            <view class="">{{ $t('售后维权') }}</view>
          </navigator>
          <navigator class="item" url="/pages/admin/user/list" hover-class="none" v-show="isShow">
            <view class="icon">
              <image :src="imgHost+'/statics/images/admin-work-menu5.png'" mode=""></image>
            </view>
            <view class="">{{ $t('用户管理') }}</view>
          </navigator>
          <navigator class="item" url="/pages/admin/cash/bank" hover-class="none" >
            <view class="icon">
              <image :src="imgHost+'/statics/images/admin-work-menu4.png'" mode=""></image>
            </view>
            <view class="">{{ $t('银行卡') }}</view>
          </navigator>
          <navigator class="item" url="/pages/admin/cash/index" hover-class="none" >
            <view class="icon">
              <image :src="imgHost+'/statics/images/admin-work-menu-cash.png'" mode=""></image>
            </view>
            <view class="">{{ $t('提现') }}</view>
          </navigator>
          <navigator class="item" url="/pages/admin/scanCash/index" hover-class="none">
            <view class="icon">
              <image :src="imgHost+'/statics/images/admin-work-menu1.png'" mode=""></image>
            </view>
            <view class="">{{ $t('收款记录') }}</view>
          </navigator>
        </view>
      </view>
    </view>
    <footerPage :isWork='0'></footerPage>
    <view class="popup" v-if="isPopupVisible">
      <view class="popup-content">
        <text class="title">{{ $t('收款金额') }}</text>
<!--        <input class="amount-input"  type="number" v-model="amount" :placeholder="$t('请输入金额')"  placeholder-class='placeholder'-->
<!--               :adjust-position="false"/>-->
        <input
            class="amount-input"
            type="text"
            :inputmode="isAndroid ? 'tel' : 'numeric'"
            v-model="formattedValue"
            :placeholder="$t('请输入金额')"
            placeholder-class="placeholder"
            :adjust-position="false"
            ref="inputRef"
            @input="onInput"
        />
<!--        <uni-popup ref="keyboardPopup" type="bottom">-->
<!--          <view class="keyboard">-->
<!--            <view class="keyboard-row" v-for="(row, rowIndex) in keyboardLayout" :key="rowIndex">-->
<!--              <view class="keyboard-key" v-for="(key, keyIndex) in row" :key="keyIndex" @click="handleKeyClick(key)">-->
<!--                {{ key }}-->
<!--              </view>-->
<!--            </view>-->
<!--          </view>-->
<!--        </uni-popup>-->
        <view class="buttons">
          <button class="cancel-button" @click="closePopup">{{ $t("退出") }}</button>
          <button class="confirm-button" @click="confirmAmount">{{ $t("确认") }}</button>
        </view>
      </view>
    </view>
  </view>
</template>


<script>
// #ifdef MP || APP-PLUS
import NavBar from '@/components/NavBar.vue';
// #endif
import footerPage from '../components/footerPage/index.vue';
import {
  HTTP_REQUEST_URL
} from '@/config/app';
import {
  userInfo,
  staffStaging,
  orderVerific,
  deliveryInfo, cashVerific, offlinePayorder, cashList, statisticsOrderSumApi,
} from '@/api/admin.js';

export default {
  components: {
    // #ifdef MP || APP-PLUS
    NavBar,
    // #endif
    footerPage,
  },
  computed: {
    isManager() {
      let manager = parseInt(this.staffInfo.is_manager) && !this.current;
      return manager ? 1 : 0
    },
    totalPrice(){
      return parseFloat(this.amount) + parseFloat(this.offline_money);
    },
    refund_money(){
      return this.statistics[5]?this.statistics[5].value:0;
    }
  },
  data() {
    return {
      isShow:false,
      isAndroid:false,
      imgHost: HTTP_REQUEST_URL,
      isPopupVisible: false, // 控制弹框显示隐藏
      order_id: 0,
      coupon_id: 0,
      amount: 0, // 输入的金额
      merList: [
        {name: '店长'},
        {name: '店员'}
      ],
      current: 0,
      marShow: 0,
      merId: this.$t('店长'),
      staffInfo: {},
      statistics: [],
      outofstock: 0,
      policeforce: 0,
      unshipped_count: 0,
      refunding_count: 0,
      // #ifdef MP || APP-PLUS
      iconColor: '#FFFFFF',
      isScrolling: false,
      // #endif
      todayPrice: 0, // 今日销售额
      getHeight: this.$util.getWXStatusHeight(),
      verify_code: '',
      isWeixin: '',
      rawValue: '',    // 存储原始数字字符串
      formattedValue: '',// 存储格式化后的显示值
      offline_money:0,
      where: {
        page: 1,
        limit: 10,
      },
      // refund_money:0,
      store_yue:0,
      store_total:0,
      store_today_total:0,
      store_today_total_order:0,
      store_today_total_user:0,
    }
  },
  onLoad() {
    this.getInfo();
    this.getCashList();
    this.getofflineordersum();
    this.$store.commit('SET_STORE', 0);
    // #ifdef H5
    this.isWeixin = this.$wechat.isWeixin()
    // #endif
  },
  mounted() {
    this.isAndroid = uni.getSystemInfoSync().platform.toLowerCase() === 'android';
  },
  methods: {
    scanCashCode() {
      // cashVerific({offline_money:100,qrcode:'TkJMG4YaVJUO',cid:17898}).then(res=>{
      //   console.log(res)
      // })
      // offlinePayorder({oderid:"of_hgQ3VLfFjrzP",qrcode:"TkJMG4YaVJUO"}).then(res=>{
      //   console.log(111,res)
      // })
      // return
      var self = this;
      // #ifdef MP || APP
      uni.scanCode({
        success(res) {
          self.isPopupVisible = true
          self.verify_code = res.result || '';
          if (res.result) {
            let path = decodeURIComponent(res.result);
            const params = self.parseUrlParams(path);
            self.verify_code = params.code;
            self.coupon_id = params.cid;
          }

        },
      })

      // #endif
    },
    parseUrlParams(url) {
      const params = {};
      const queryString = url.split('?')[1];
      if (queryString) {
        queryString.split('&').forEach((param) => {
          const [key, value] = param.split('=');
          params[key] = decodeURIComponent(value);
        });
      }
      return params;
    },
    cashVerificCode(money, code, coupon_id) {
      let self = this;
      console.log(money,code,coupon_id)
      cashVerific({offline_money: money, qrcode: code, cid: coupon_id}).then(res => {

        if (res.status === 200) {
          let order_id = res.data.oderid
          self.offlinePayorderHandler(order_id, self.verify_code)
        } else {
          self.$util.Tips({
            title: res.msg
          });
        }
      }).catch(res => {
        self.$util.Tips({
          title: res
        });
      });
    },
    offlinePayorderHandler(order_id, code) {
      let self = this
      offlinePayorder({oderid: order_id, qrcode: code}).then(res => {
        self.getInfo();
        self.getCashList();
        self.getofflineordersum();
        self.isPopupVisible = false;
        self.$util.Tips({
          title: res.msg
        });
      }).catch(res => {
        self.$util.Tips({
          title: res
        });
      });
    },
    // 扫码核
    scanCode() {

      var self = this;
      // #ifdef MP || APP
      uni.scanCode({
        success(res) {
          console.log(res)
          self.verify_code = res.result || '';
          console.log(res.path)
          if (res.path) {
            let path = decodeURIComponent(res.path);
            self.verify_code = path.split('code=')[1];

          }
          self.codeChange();
        },
      })
      // #endif
      //#ifdef H5
      this.$wechat.wechatEvevt('scanQRCode', {
        needResult: 1,
        scanType: ["qrCode", "barCode"]
      }).then(res => {
        let result = res.resultStr;
        if (result.includes(',')) {
          result = result.split(",")[1]
        }
        this.verify_code = result
        this.codeChange();
      });
      //#endif
    },
    // 立即核销
    codeChange() {
      let self = this
      self.$util.Tips({
        title: this.$t('查询中')
      });
      setTimeout(() => {
        orderVerific(this.verify_code, 4)
            .then(res => {
              let auth = res.data.auth;
              if (res.data.is_order_code) {
                if (res.data.product_type) {
                  uni.navigateTo({
                    url: '/pages/admin/writeOffCard/index?auth=' + auth + '&id=' + res.data.data[0].id + '&storeNum=0'
                  })
                } else {
                  if (res.data.data[0].status == 2) {
                    uni.navigateTo({
                      url: '/pages/admin/offOrderResult/index?id=' + res.data.data[0].order_id + '&storeNum=0'
                    })
                  } else {
                    uni.navigateTo({
                      url: '/pages/admin/distribution/scanning/detail/index?auth=' + auth + '&id=' + res.data.data[0].id + '&let=' + res.data.data.length +
                          '&code=' + this.verify_code + '&storeNum=0'
                    })
                  }
                }
              } else {
                if (!res.data.product_type) {
                  if (res.data.data.length) {
                    // 跳转多订单核销页
                    uni.navigateTo({
                      url: '/pages/admin/distribution/scanning/index?auth=' + auth + '&code=' + this.verify_code
                    })
                  } else {
                    // 跳转结果页
                    uni.navigateTo({
                      url: '/pages/admin/offOrderResult/index&storeNum=' + this.storeNum
                    })
                  }
                }
              }
            })
            .catch(res => {
              self.verify_code = ''
              return self.$util.Tips({
                title: res
              });
            });
      }, 800);
    },
    marTap() {
      this.marShow = !this.marShow;
    },
    merSwitch(index, item) {
      this.current = index;
      this.merId = item.name;
      this.getStaffStaging(!index ? 1 : 0)
    },
    // 获取店员信息
    getInfo() {
      userInfo().then(res => {
        this.staffInfo = res.data
        this.getStaffStaging(res.data.is_manager);
        this.offline_money = res.data.store_info.offline_money;
        this.$store.commit('SET_STORE_STAFF_INFO', res.data.store_info);

      })
    },
   getCashList(){
     cashList(this.where).then(res=>{
       this.amount = res.data.extract_statistics.price_not;
     })
   },
    getofflineordersum(){
      statisticsOrderSumApi().then(res=>{
        this.store_yue = res.data.store_yue
        this.store_today_total = res.data.store_today_total
        this.store_today_total_order = res.data.store_today_total_order
        this.store_today_total_user = res.data.store_today_total_user
        this.store_total = res.data.store_total
      })
    },
   getStaffStaging(manager) {
      staffStaging({
        is_manager: manager
      }).then(res => {
        this.statistics = res.data.statistics;
        this.todayPrice = res.data.todayPrice;
        const {
          outofstock,
          policeforce,
          unshipped_count,
          refunding_count,
        } = res.data.staging;
        this.outofstock = Number(outofstock);
        this.policeforce = Number(policeforce);
        this.unshipped_count = Number(unshipped_count);
        this.refunding_count = Number(refunding_count);
      })
    },
    closePopup() {
      this.isPopupVisible = false;
    },
    confirmAmount() {
      let  that = this;
      if (this.rawValue) {
        if (!this.verify_code) {
          this.$util.Tips({
            title: this.$t('付款码不存在')
          });
        }

        uni.showModal({
          title: this.$t('提示'),
          content: this.$t('请确认收款金额'),
          confirmText: this.$t('确定'),
          cancelText: this.$t('取消'),
          success: function (res) {
            if (res.confirm) {
              // 执行确认后的逻辑
              that.cashVerificCode(that.rawValue, that.verify_code, that.coupon_id)
            } else if (res.cancel) {
              // 执行取消后的逻辑
            }
          }
        });


      } else {
        // 提示用户输入金额
        uni.showToast({
          title: this.$t('请输入金额'),
          icon: 'none'
        });
      }
    },

    // 输入事件处理
    onInput(event) {
      const input = this.$refs.inputRef;
      const cursorPos = input.selectionStart; // 获取当前光标位置
      const oldValue = this.formattedValue;    // 保存旧值

      // 清理输入内容（去除非数字字符）
      const cleanValue = event.detail.value.replace(/[^0-9]/g, '');
      this.rawValue = cleanValue;

      // 格式化显示（添加千位分隔符）
      this.formattedValue = this.addCommas(cleanValue);

      // 计算并设置新光标位置
      this.$nextTick(() => {
        const newCursorPos = this.calculateCursorPos(oldValue, cursorPos);
        input.selectionStart = newCursorPos;
        input.selectionEnd = newCursorPos;
      });
    },

    // 添加千位分隔符
    addCommas(numStr) {
      return numStr.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    },

    // 计算新光标位置
    calculateCursorPos(oldFormatted, oldCursorPos) {
      // 1. 计算旧值中的有效数字位数（去除逗号）
      const numericCountBefore = this.countNumericChars(oldFormatted, oldCursorPos);

      // 2. 在新值中找到对应位置
      let newCursorPos = 0;
      let count = 0;

      for (let i = 0; i < this.formattedValue.length; i++) {
        if (count >= numericCountBefore) break;
        if (this.formattedValue[i] !== ',') count++;
        newCursorPos++;
      }

      return newCursorPos;
    },

    // 计算指定位置前的有效数字个数
    countNumericChars(str, maxPos) {
      let count = 0;
      for (let i = 0; i < Math.min(str.length, maxPos); i++) {
        if (str[i] !== ',') count++;
      }
      return count;
    }
  }
}
</script>

<style lang="scss" scoped>
.pagebox {
  position: relative;
  overflow: hidden;
}

.headerBg {
  position: absolute;
  top: 0;
  left: -25%;
  width: 150%;
  height: 600rpx;
  border-bottom-right-radius: 100%;
  border-bottom-left-radius: 100%;
  background: linear-gradient(270deg, #01ABF8 0%, #2A7EFB 100%);

  .inner {
    height: 356rpx;
  }
}

.page-content {
  position: relative;
  padding: 0 20rpx;

  .header {
    padding: 22rpx 20rpx 32rpx 12rpx;

    .avatar {
      width: 80rpx;
      height: 80rpx;
      border-radius: 50%;
    }

    .text-box {
      flex: 1;
      padding-left: 16rpx;
      color: #FFFFFF;

      .manager {
        width: 140rpx;
        height: 34rpx;
        line-height: 34rpx;
        background: #FFFFFF;
        border-radius: 18rpx;
        text-align: center;
        font-size: 22rpx;
        color: #2A7EFB;
        margin-left: 16rpx;
        position: relative;

        .icon-ic_downarrow {
          font-size: 24rpx;
          color: #2A7EFB;
        }

        .arrow-down {
          position: absolute;
          right: 8rpx;
          top: 48rpx;
          width: 0;
          height: 0;
          border-left: 10rpx solid transparent;
          border-right: 10rpx solid transparent;
          border-bottom: 16rpx solid #fff;
        }

        .marList {
          position: absolute;
          width: 120rpx;
          height: 152rpx;
          background-color: #fff;
          padding: 8rpx 0;
          box-shadow: 0px 0px 16px 0px rgba(0, 0, 0, 0.08);
          border-radius: 10rpx;
          left: 50%;
          margin-left: -60rpx;
          top: 62rpx;

          .item {
            font-size: 28rpx;
            color: #333;
            font-weight: 400;
            padding: 16rpx 0;

            &.on {
              color: #2A7EFB;
            }
          }
        }
      }
    }

    .name {
      font-weight: 500;
      font-size: 32rpx;
      line-height: 44rpx;
      max-width: 310rpx;
    }

    .phone {
      margin-top: 4rpx;
      font-size: 22rpx;
      line-height: 30rpx;
      color: rgba(255, 255, 255, 0.6);
    }

    .iconfont {
      color: #FFFFFF;
    }
  }

  .today {
    border-radius: 24rpx;
    background: #FFFFFF;

    .title-box {
      padding: 40rpx 0 52rpx 40rpx;
    }

    .link {
      display: inline-block;
      vertical-align: middle;
      font-size: 24rpx;
      line-height: 34rpx;
      color: #999999;
    }

    .iconfont {
      margin-left: 4rpx;
      font-size: 24rpx;
    }

    .money {
      margin-top: 16rpx;
      font-family: SemiBold;
      font-size: 56rpx;
      line-height: 56rpx;
      color: #FF7E00;
    }

    .item {
      padding-bottom: 20rpx;
      text-align: center;
      font-size: 24rpx;
      line-height: 34rpx;
      color: #999999;
      width: 30%;
      margin-right: 32rpx;

      &:nth-of-type(3n) {
        margin-right: 0;
      }
    }

    .num {
      margin-bottom: 12rpx;
      font-family: SemiBold;
      font-size: 36rpx;
      line-height: 36rpx;
      color: #2A7EFB;
    }
  }

  .goods {
    border-radius: 24rpx;
    margin-top: 20rpx;
    background: #FFFFFF;

    .item {
      flex: 1;
      padding: 30rpx 0 26rpx;
      text-align: center;
      font-size: 26rpx;
      line-height: 36rpx;
      color: #333333;
    }

    .img-box {
      position: relative;
      width: 76rpx;
      height: 76rpx;
      border-radius: 50%;
      margin: 0 auto 12rpx;
      // background: #F9A833;
      // text-align: center;
      // line-height: 76rpx;
    }

    .img {
      width: 100%;
      height: 100%;
      // border-radius: 50%;
      // background: rgba(255, 255, 255, 0.8);
    }

    .num {
      position: absolute;
      top: -6rpx;
      left: 58rpx;
      z-index: 2;
      min-width: 24rpx;
      height: 24rpx;
      padding: 0 8rpx;
      border-radius: 12rpx;
      background: #FF7E00;
      font-weight: 500;
      font-size: 18rpx;
      line-height: 24rpx;
      color: #FFFFFF;
    }

    image {
      width: 100%;
      height: 100%;
      // font-size: 38rpx;
      // color: #FF7E00;
    }
  }

  .manage {
    padding-bottom: 60rpx;
    border-radius: 24rpx;
    margin-top: 20rpx;
    background: #FFFFFF;

    .title-box {
      padding: 34rpx 0 11rpx 28rpx;
      font-weight: 500;
      font-size: 30rpx;
      line-height: 42rpx;
      color: #333333;
    }

    .item {
      flex: 0 0 25%;
      padding: 27rpx 0;
      text-align: center;
      font-size: 26rpx;
      line-height: 26rpx;
      color: #333333;

      .icon {
        width: 48rpx;
        height: 48rpx;
        margin: 0 auto 20rpx;
      }
    }

    image {
      width: 48rpx;
      height: 48rpx;
    }
  }
}

.popup {

  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5); /* 半透明背景 */
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 4;
}

.popup-content {
  width: 80%;
  height: 200px;
  max-width: 300px;
  background-color: #fff;
  border-radius: 10px;
  padding: 20px;
  text-align: center;

}

.title {
  font-size: 18px;
  margin-bottom: 20px;
}

.amount-input {

  box-sizing: border-box;
  position: relative;
  /* Auto layout */
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  padding: 12px 8px;
  gap: 8px;
  margin: 20px 0;
  width: 271px;
  height: 50px;
  left: calc(50% - 271px / 2);

  background: #F5F5F5;
  border: 0.5px solid rgba(0, 0, 0, 0.1);
  border-radius: 24px;

}

.buttons {
  display: flex;
  justify-content: space-between;
}

.cancel-button, .confirm-button {
  width: 45%;
  padding: 10px;
  border: none;
  border-radius: 5px;
  color: white;
}

.cancel-button {
  background-color: #ccc;
}

.confirm-button {
  background-color: #007aff;
}
.keyboard {
  padding: 10px;
}
.keyboard-row {
  display: flex;
  justify-content: space-between;
}
.keyboard-key {
  width: 20%;
  text-align: center;
  padding: 10px;
  background-color: #fff;
  border: 1px solid #ddd;
  border-radius: 5px;
  margin: 5px;
}
</style>
