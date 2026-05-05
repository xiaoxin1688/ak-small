<template>
  <view :style="colorStyle">
    <view class="cash-withdrawal">
      <!-- #ifdef H5 -->
      <text class="iconfont icon-ic_leftarrow fs-40" style="padding-left: 10px" @tap="goPage('',3)" >

        <text style="padding-left: 100px;text-align: center">
          {{ $t('充值') }}
        </text>
      </text>
      <!-- #endif -->
      <view class="wrapper">
        <view class="list">
          <form @submit="subCash">
            <!-- 充值通道（固定选择框） -->
            <view class="item acea-row row-between-wrapper">
              <view class="name">{{ $t('充值通道') }}</view>
              <view class="input">
                <select v-model="selectedBankId" @change="updateBankInfo">
                  <option v-for="bank in banks" :key="bank.id" :value="bank.id">
                    {{ bank.bank_name }}
                  </option>
                </select>
              </view>
            </view>
            <!-- 收款卡号 -->
            <view class="item acea-row row-between-wrapper">
              <view class="name">{{ $t('银行名称') }}</view>
              <view class="input">
                <input type="text" :value="selectedBank.bank_name" disabled placeholder-class="placeholder" />
              </view>
            </view>
            <!-- 收款卡号 -->
            <view class="item acea-row row-between-wrapper">
              <view class="name">{{ $t('收款人姓名') }}</view>
              <view class="input">
                <input type="text" :value="selectedBank.bank_uname" disabled placeholder-class="placeholder" />
              </view>
            </view>

            <!-- 姓名 -->
            <view class="item acea-row row-between-wrapper">
              <view class="name">{{ $t('银行账户') }}</view>
              <view class="input">
                <input type="text" :value="selectedBank.bank_code" disabled placeholder-class="placeholder" />
              </view>
            </view>

            <!-- 身份证 -->
<!--            <view class="item acea-row row-between-wrapper" v-show="site_name==='gsa'">-->
<!--              <view class="name">IFSC</view>-->
<!--              <view class="input">-->
<!--                <input type="text" :value="selectedBank.ifsc" disabled placeholder-class="placeholder" />-->
<!--              </view>-->
<!--            </view>-->

            <!-- 金额 -->
            <view class="item acea-row row-between-wrapper">
              <view class="name">{{ $t('金额') }}</view>
              <view class="input">
                <input type="number" v-model="show_money" placeholder-class="placeholder" name="money" />
              </view>
            </view>

            <!-- 凭证 -->
            <view class="item acea-row row-top row-between">
              <view class="name">{{ $t('凭证') }}</view>
              <view class="input acea-row">
                <view class="picEwm" v-if="qrcodeUrlW">
                  <image :src="qrcodeUrlW"></image>
                  <text class="iconfont icon-guanbi1 fontcolor" @click="DelPicW"></text>
                </view>
                <view class="pictrue acea-row row-center-wrapper row-column" @click="uploadpic('W')" v-else>
                  <text class="iconfont icon-icon25201"></text>
                  <view>{{ $t('上传图片') }}</view>
                </view>
              </view>
            </view>

            <!-- 提交按钮 -->
            <button formType="submit" class="btn bg-color">{{ $t('提交') }}</button>
          </form>
        </view>
      </view>
    </view>
  </view>
</template>



<script>
import {
  rechargeBank,
  rechargeAPi, offlineRechargeAPi
} from '@/api/user.js';
	import {
		toLogin
	} from '@/libs/login.js';
	import {
		mapGetters
	} from "vuex";
	import colors from '@/mixins/color.js';
import {SITE_NAME} from '@/config/app';
	export default {
		components: {},
		mixins:[colors],
		data() {
			return {
        site_name:SITE_NAME,
        banks: [
          {
            bank_name: '',
            bank_code:"",
            bank_uname: ''
          }
        ],
        recharge_id:'',
        selectedBankId: 0, // 默认选择的银行 ID
        show_money: 0, // 金额
        qrcodeUrlW: "", // 凭证图片地址
        type:0
			};
		},
		computed:{
      ...mapGetters(['isLogin']),
      selectedBank() {

        if(!this.selectedBankId){
          if(this.banks){
            return this.banks[0]
          }

        }
        return this.banks.find((bank) => bank.id === this.selectedBankId) || {};
      },
    },
		watch: {
			isLogin: {
				handler: function(newV, oldV) {
					if (newV) {
					//	 this.getRechargeBank();
					}
				},
				deep: true
			}
		},
		onLoad(options) {
			if (this.isLogin) {
				this.getRechargeBank();
        if (options.order_id) this.recharge_id = options.order_id;
        if (options.price) this.show_money = options.price;
        if (options.type) this.type = options.type;
			} else {
				toLogin()
			}
		},
		onShow() {
			uni.removeStorageSync('form_type_cart');
		},
		methods: {
      goPage(url, type){
        uni.redirectTo({
          url: `/pages/users/user_money/index`
        })
      },
      getRechargeBank(){
        rechargeBank().then(res=>{
          this.banks = res.data.list
        })
      },
      updateBankInfo() {
        console.log("Selected Bank:", this.selectedBank);
      },

      DelPicW() {
        this.qrcodeUrlW = ""; // 删除凭证图片
      },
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
      subCash(event) {

        event.preventDefault();
        if (!this.qrcodeUrlW) return this.$util.Tips({
          title: this.$t('请上传图片')
        });
        if (!this.show_money) return this.$util.Tips({
          title: this.$t('充值金额不能为空')
        });
        let param={
              bank_uname:this.selectedBank.bank_uname,
              bank_name:this.selectedBank.bank_name,
              bank_code:this.selectedBank.bank_code,
              ifsc:this.selectedBank.ifsc,
              price:this.show_money,
              recharge_type:"tobank",
              voucher_url:this.qrcodeUrlW,
              rechar_id:this.recharge_id,
        };

       if(this.type==8){
         offlineRechargeAPi(param).then(res=>{
           this.$util.Tips({
             title: res.msg
           });
           setTimeout(function() {
             uni.navigateTo({
               url: `/pages/goods/lottery/grids/record`
             })
           }, 2000);

         })
       }else {

         rechargeAPi(param).then(res=>{
           this.$util.Tips({
             title: res.msg
           });
           setTimeout(function() {
             uni.navigateTo({
               url: `/pages/users/user_money/index`
             })
           }, 2000);

         })
       }


      },
    }
	}
</script>

<style lang="scss">
	page {
		background-color: #fff !important;
	}
	.fontcolor{
		color: var(--view-theme) !important;
	}
	.cash-withdrawal .nav {
		height: 130rpx;
		box-shadow: 0 10rpx 10rpx #f8f8f8;
	}

	.cash-withdrawal .nav .item {
		font-size: 26rpx;
		flex: 1;
		text-align: center;
	}

	.cash-withdrawal .nav .item~.item {
		border-left: 1px solid #f0f0f0;
	}

	.cash-withdrawal .nav .item .iconfont {
		width: 40rpx;
		height: 40rpx;
		border-radius: 50%;
		border: 2rpx solid var(--view-theme);
		text-align: center;
		line-height: 37rpx;
		margin: 0 auto 6rpx auto;
		font-size: 22rpx;
		box-sizing: border-box;
	}

	.cash-withdrawal .nav .item .iconfont.on {
		background-color: var(--view-theme);
		color: #fff;
		border-color: var(--view-theme);
	}

	.cash-withdrawal .nav .item .line {
		width: 2rpx;
		height: 20rpx;
		margin: 0 auto;
		transition: height 0.3s;
	}

	.cash-withdrawal .nav .item .line.on {
		height: 39rpx;
	}

	.cash-withdrawal .wrapper .list {
		padding: 0 30rpx;
	}

	.cash-withdrawal .wrapper .list .item {
		border-bottom: 1rpx solid #eee;
		min-height: 28rpx;
		font-size: 25rpx;
		color: #333;
		padding: 39rpx 0;
	}

	.cash-withdrawal .wrapper .list .item .name {
		width: 130rpx;
	}

	.cash-withdrawal .wrapper .list .item .input {
		width: 505rpx;
	}

	.cash-withdrawal .wrapper .list .item .input .placeholder {
    font-size: 23rpx;
		color: #bbb;
	}

	.cash-withdrawal .wrapper .list .item .picEwm,
	.cash-withdrawal .wrapper .list .item .pictrue {
		width: 140rpx;
		height: 140rpx;
		border-radius: 3rpx;
		position: relative;
		margin-right: 23rpx;
    text-align: center;
	}

	.cash-withdrawal .wrapper .list .item .picEwm image {
		width: 100%;
		height: 100%;
		border-radius: 3rpx;
	}

	.cash-withdrawal .wrapper .list .item .picEwm .icon-guanbi1 {
		position: absolute;
		right: -14rpx;
		top: -16rpx;
		font-size: 40rpx;
	}

	.cash-withdrawal .wrapper .list .item .pictrue {
		border: 1px solid rgba(221, 221, 221, 1);
		font-size: 22rpx;
		color: #BBBBBB;
	}

	.cash-withdrawal .wrapper .list .item .pictrue .icon-icon25201 {
		font-size: 47rpx;
		color: #DDDDDD;
		margin-bottom: 3px;
	}

	.cash-withdrawal .wrapper .list .tip {
		font-size: 26rpx;
		color: #999;
		margin-top: 25rpx;
	}

	.cash-withdrawal .wrapper .list .bnt {
		font-size: 32rpx;
		color: #fff;
		width: 690rpx;
		height: 90rpx;
		text-align: center;
		border-radius: 50rpx;
		line-height: 90rpx;
		margin: 64rpx auto;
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

	.price {
		color: var(--view-priceColor);
	}
  .cash-withdrawal {
    padding: 16px;
    background-color: #fff;
  }

  .item {
    margin-bottom: 12px;
  }

  .name {
    font-weight: bold;
    color: #333;
  }

  .input {
    flex: 1;
    margin-left: 10px;
  }

  select {
    width: 100%;
    padding: 8px 12px;
    font-size: 16px;
    border: 1px solid #ddd;
    border-radius: 8px;
    background-color: #fff;
  }

  select:focus {
    outline: none;
    border-color: #007bff;
  }

  .btn {
    width: 100%;
    padding: 12px;
    background-color: #007bff;
    color: #fff;
    border: none;
    border-radius: 8px;
    font-size: 16px;
    cursor: pointer;
  }

  .btn:hover {
    background-color: #0056b3;
  }

  .picEwm image {
    width: 50px;
    height: 50px;
    border-radius: 8px;
  }

  .pictrue {
    border: 1px dashed #ccc;
    border-radius: 8px;
    padding: 16px;
    text-align: center;
    cursor: pointer;
  }
</style>
