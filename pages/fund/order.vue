<template>
	<view class="fund-purchase-page">
		<!-- 顶部导航 -->
		<view class="header">
			<view class="back-button" @click="handleBack()">
				<uni-icons type="left" size="20" color="#333"></uni-icons>
			</view>
			<view class="title">{{$t("购买基金")}}</view>
			<view class="placeholder"></view>
		</view>

		<!-- 产品名称 -->
		<view class="product-name-container">
			<view class="product-name">{{info.title}}</view>
			<view class="tag">
				<image class="tag-icon" src="/static/img/fund/icon-1.svg"></image>
				<text>{{ info.level_name }}</text>
				<uni-icons type="checkmarkempty" size="14" color="#ffffff"></uni-icons>
			</view>
		</view>

		<!-- 投资信息 -->
		<view class="investment-info">
			<view class="section">
				<view class="section-title">{{$t("投资金额")}}</view>
				<view class="amount-container">
					<text class="currency"></text>
					<input class="amount-container-input"  @input="handleInput" type="number" v-model="formData.amount" :placeholder="$t('请输入投资金额')">
				</view>
<!--				<view class="estimated-return">{{$t("预估可获得总收益")}} Rp15142.41</view>-->
			</view>
      <view class="section payment-section">
        <view class="section-title">{{$t("预期收益")}}</view>
        <view class="section-value payment-value cursor-pointer">
          <view class="estimated-return">
            {{interest}}</view>
        </view>
      </view>
			<view class="section payment-section">
				<view class="section-title">{{$t("支付账户")}}</view>
        <view class="uni-list">
          <view class="uni-list-cell">

            <view class="uni-list-cell-db" style="display: flex">
              <picker @change="bindPickerChange" :value="index" :range="array"  >
                <view class="uni-input">{{array[index]}}</view>

              </picker>
              <uni-icons type="right" size="16" color="#999"></uni-icons>
            </view>

          </view>

        </view>
<!--        <view class="section-value payment-value cursor-pointer" @click="showPicker = true">-->
<!--          <text>{{ selectedPaymentMethod || $t('请选择支付方式') }}</text>-->
<!--          <uni-icons type="right" size="16" color="#999"></uni-icons>-->
<!--        </view>-->
<!--        <picker mode="selector" :range="paymentMethods" :value="paymentIndex" @change="onPaymentMethodChange" v-if="showPicker" @cancel="showPicker = false" class="picker">-->
<!--          <view class="picker"></view>-->
<!--        </picker>-->
			</view>

			<view class="section" style="display: grid">
				<view class="section-title">{{$t("投资周期")}}</view>
				<view class="section-value period-value">
					<text class="period-date">{{ startDateFormatted }} {{$t('到')}} {{ endDateFormatted }}</text>
					<text class="period-days">({{$t("锁仓")}} {{info.days}} {{$t('天')}})</text>
				</view>
			</view>

			<view class="section">
				<view class="section-title">{{$t("预估年化")}}</view>
				<view class="section-value rate-value">
					<text class="rate">{{info.interest_rate}}%</text>
				</view>
			</view>

			<view class="section">
				<view class="section-title">{{$t("到账方式")}}</view>
				<view class="section-value payment-method">
					<text v-if="info.type===1">{{$t("利息每日到账")}} · {{$t("到期释放本金")}}</text>
          <text v-if="info.type===2">{{$t("到期返本返息")}}</text>
          <text v-if="info.type===3">{{$t("按交易日")}} · {{$t("到期释放本金")}}</text>
				</view>
			</view>

<!--			<view class="section auto-invest-section">-->
<!--				<view class="auto-invest-title">定期参与计划</view>-->
<!--				<switch class="auto-invest-switch" color="#FF6E21" style="transform:scale(0.7); transform-origin: right;" />-->
<!--			</view>-->
<!--			<view class="auto-invest-desc">开启后立即扣款一笔款，到期自动购买</view>-->

			<!-- 风险提示 -->
      <view class="risk-tips">
        <view class="risk-title">{{$t("风险提示")}}</view>
        <view class="risk-content">
          {{$t("本次参与资金将锁定")}}{{info.days}} {{$t("天")}}，
          <text v-if="info.type===1">{{$t("利息每日到账")}} · {{$t("到期释放本金")}}</text>
          <text v-if="info.type===2">{{$t("到期返本返息")}}</text>
          <text v-if="info.type===3">{{$t("按工作日")}} · {{$t("到期释放本金")}}</text>.
          {{$t("所有项目来源真实，平台资金全程监管限定名额，售完即止")}}！
        </view>
      </view>
		</view>

		<!-- 底部按钮 -->
		<view class="bottom-button-container">
			<!-- 协议确认 -->
      <view class="agreement-container">
        <view class="checkbox-container cursor-pointer">
          <view class="checkbox checked">
            <uni-icons type="checkbox-filled" size="18" color="#FF6E21"></uni-icons>
          </view>
        </view>
        <view class="agreement-text">
          {{$t("请阅读并同意参与项目相关用户协议")}}：
          <text class="agreement-link cursor-pointer">《{{$t("项目规则")}}》</text>
          <text class="agreement-link cursor-pointer">《{{$t("用户协议")}}》</text>
          <text class="agreement-link cursor-pointer">《{{$t("风险说明")}}》</text>
          {{$t("购买后即表示您阅读并同意参与相关风险及回报机制")}}
        </view>
      </view>

			<button class="submit-button cursor-pointer" @click="handleOrder()">
				{{$t("立即参与计划")}}
<!--				<text class="button-desc">（限量项目，剩余13%名额）</text>-->
			</button>
		</view>
	</view>
</template>
<script>
import {
  depositCreate,
  depositDetail
} from '@/api/fund.js'
import info from "@/pages/store/info/index.vue";

	export default {
		data() {
			const currentDate = new Date();
			const endDate = new Date(currentDate);
			endDate.setDate(currentDate.getDate() + 30);
			return {
				currentDate,
				endDate,
				// startDateFormatted: '',
				// endDateFormatted: '',
				id: null,
				info: {},
        formData:{
          pay_type:'yue',
          deposit_id:'',
          amount:''
        },
        interest:0,
        array: [ this.$t('余额支付'), this.$t('钱包支付')],
        index: 0,
			};
		},
		onLoad(e) {
			this.id = e.id
      this.formData.deposit_id =e.id;
			this.getData()
		},
		methods: {
      bindPickerChange: function(e) {

        this.index = e.detail.value
        if(this.index===0){
          this.formData.pay_type = 'yue'
        }else{
          this.formData.pay_type = 'wallet'
        }
      },
      handleInput(event){
        // if(parseFloat(this.info.low_purchase_quota)<=event.target.value){
          this.interest = (this.info.interest_rate*event.target.value*this.info.days)/100
        // }else {
        //   this.interest=0
        // }
      },
			// 格式化日期为 YYYY.M.D 格式
			formatDate(date) {
        if(date){
          return date.split(' ')[0];
        }

			},
			getData() {
				depositDetail(this.id).then(res => {
					if (res.status === 200) {
						this.info = res.data
					}
				})
			},
			handleOrder() {

        if(!this.formData.amount){
          this.$util.Tips({
            title: this.$t("请输入投资金额")
          });
          return;
        }
        if(!this.formData.deposit_id){
          this.$util.Tips({
            title: this.$t("该项目不存在")
          });
          return;
        }
        depositCreate(this.formData).then(res=>{
          let info = res.data.data
          if(info){
            uni.navigateTo({
            	url: `/pages/fund/success?type=${info.type}&rate=${info.interest_rate}&days=${info.days}&start=${info.start_date}&end=${info.end_date}`
            })
          }
        }).catch(res=>{
          this.$util.Tips({
            title: res
          });
        })

			},
			handleBack() {
        uni.navigateTo({
        	url: `/pages/fund/plan?id=${this.id}`
        })
			}
		},
    computed:{
      startDateFormatted(){
        return this.formatDate(this.info.start_date);
      },
      endDateFormatted(){
        return this.formatDate(this.info.end_date);
      }
    },

		created() {
			// this.startDateFormatted = this.formatDate(this.info.start_date);
			// this.endDateFormatted = this.formatDate(this.info.end_date);
		}
	};
</script>

<style>
	page {
		height: 100%;
		background-color: #F5F5F5;
	}
</style>

<style lang="scss" scoped>

	.fund-purchase-page {
		display: flex;
		flex-direction: column;
		min-height: 100%;
		font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
		padding-bottom: 440rpx;
	}

	.header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		height: 102rpx;
		padding: 0 30rpx;
		background-color: #ffffff;
	}

	.back-button {
		width: 32px;
		height: 32px;
		display: flex;
		align-items: center;
		justify-content: center;
		flex-shrink: 0;
		border-radius: 16px;
		background-color: rgba(245, 245, 245, 1);
	}

	.title {
		font-size: 18px;
		font-weight: 500;
		color: #333333;
	}

	.placeholder {
		width: 32rpx;
	}

	.product-name-container {
		display: flex;
		align-items: center;
		padding: 30rpx;
		background-color: #ffffff;
		border-bottom: 16rpx solid #f0f0f0;
	}

	.product-name {
		font-size: 16px;
		font-weight: 500;
		color: #333333;
		flex: 1;
	}

	.tag {
		display: flex;
		align-items: center;
		background: linear-gradient(180deg, #C76423 0%, #9F450A 100%);
		padding: 0 24rpx;
		border-radius: 27rpx 0 0 27rpx;
		margin-right: -13px;
		height: 54rpx;

		&-icon {
			height: 24rpx;
			width: 24rpx;
			margin-right: 4rpx;
		}
	}

	.tag text {
		color: #ffffff;
		font-size: 12px;
		margin-left: 6rpx;
	}

	.investment-info {
		flex: 1;
		padding: 0 30rpx;
		background-color: #ffffff;
		padding-bottom: 32rpx;
	}

	.section {
		padding: 30rpx 0;
		display: flex;
		justify-content: space-between;
		align-items: center;
	}

	.section-title {
		font-size: 13px;
		color: #666666;
    width: 220rpx;
	}

	.amount-container {
		display: flex;
		align-items: baseline;
		//margin-bottom: 20rpx;
	}

	.amount-container-input {
		font-size: 16px;
		margin-left: 10rpx;
    width: 500rpx;
	}

	.currency {
		font-size: 20px;
		color: #333333;
		margin-right: 10rpx;
	}

	.amount {
		font-size: 32px;
		color: #333333;
		font-weight: 500;
	}

	.suffix {
		font-size: 14px;
		color: #999999;
		margin-left: 10rpx;
	}

	.estimated-return {
		font-size: 22rpx;
		color: rgba(153, 153, 153, 1);
	}

	.section-value {
		font-size: 13px;
		color: #333333;
    padding: 20rpx 0;
	}

	.payment-value {
		display: flex;
		justify-content: space-between;
		align-items: center;
	}

	.period-date {
		color: #ff6e21;
	}

	.period-days {
		color: #666666;
		margin-left: 10rpx;
	}

	.rate {
		color: #ff6e21;
		font-weight: 500;
	}

	.auto-invest-section {
		display: flex;
		justify-content: space-between;
		align-items: center;
		border-bottom: none;
	}

	.auto-invest-title {
		font-size: 13px;
		color: #333333;
		margin-bottom: 0;
	}

	.auto-invest-desc {
		font-size: 13px;
		color: #999999;
		padding-bottom: 30rpx;
		border-bottom: 1px solid #f0f0f0;
	}

	.risk-tips {
		margin-top: 30rpx;
		border-radius: 8rpx;
		color: rgba(153, 153, 153, 1);
		font-size: 13px;
	}

	.risk-title {
		font-size: 16px;
		color: #333333;
		margin-bottom: 20rpx;
	}

	.risk-content {
		font-size: 14px;
		color: #666666;
		line-height: 1.6;
	}

	.agreement-container {
		display: flex;
		margin-top: 30rpx;
		padding-bottom: 30rpx;
	}

	.checkbox-container {
		margin-right: 10rpx;
		padding-top: 4rpx;
	}

	.agreement-text {
		flex: 1;
		font-size: 12px;
		color: #666666;
		line-height: 1.6;
	}

	.agreement-link {
		color: #ff6e21;
	}

	.bottom-button-container {
		padding: 30rpx;
		background-color: #ffffff;
		position: fixed;
		bottom: 0;
		left: 0;
		box-shadow: 0 -10rpx 10rpx -10rpx rgba(0, 0, 0, 0.1);
	}

	.submit-button {
		background-color: #ff6e21;
		color: #ffffff;
		border-radius: 40rpx;
		font-size: 32rpx;
		font-weight: 500;
		height: 98rpx;
		border: none;
		width: 100%;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
	}

	.button-desc {
		font-size: 11px;
		font-weight: normal;
		margin-top: 6rpx;
		opacity: 0.7;
	}

	.cursor-pointer {
		cursor: pointer;
	}

	.payment-section {
		display: flex;
		justify-content: space-between;
		align-items: center;
		font-size: 26rpx;
	}
  .picker {
    display: none;
  }
</style>
