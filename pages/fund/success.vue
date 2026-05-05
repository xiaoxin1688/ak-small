<template>
	<view class="container">
		<!-- 顶部导航 -->
		<view class="header">
			<view class="back-btn cursor-pointer" @click="handleBack()">
				<uni-icons type="back" size="24" color="#333"></uni-icons>
			</view>
			<view class="title">{{$t("购买结果")}}</view>
			<view class="placeholder"></view>
		</view>
		<!-- 成功状态 -->
		<view class="success-container">
			<view class="success-icon">
				<uni-icons type="checkmarkempty" size="60" color="#FFFFFF"></uni-icons>
			</view>
			<view class="success-title">{{$t("基金购买成功")}}</view>
			<view class="success-desc">{{$t("您已成功参与计划")}}</view>
			<view class="success-desc">{{$t("收益将自动发放至钱包")}}</view>
		</view>
		<!-- 时间轴信息 -->
		<view class="timeline-container">
			<view class="timeline-item">
				<view class="timeline-dot active">
					<uni-icons type="checkmarkempty" size="16" color="#FFFFFF"></uni-icons>
				</view>
				<view class="timeline-content">
					<view class="timeline-title">{{$t("首次买入时间")}} {{ buyDate }}</view>
					<view class="timeline-subtitle">{{$t("起息时间")}} {{ startDate }}</view>
				</view>
			</view>
			<view class="timeline-line"></view>
			<view class="timeline-item">
				<view class="timeline-dot"></view>
				<view class="timeline-content">
					<view class="timeline-title">{{$t("目标年化收益率")}} {{ rate }}%</view>
					<view class="timeline-subtitle">{{$t("资金锁定周期")}} {{ lockPeriod }} {{$t("天")}}</view>
				</view>
			</view>
			<view class="timeline-line"></view>
			<view class="timeline-item">
				<view class="timeline-dot"></view>
				<view class="timeline-content">
					<view class="timeline-title">{{$t("预计到期时间")}} {{ endDate }}</view>
					<view class="timeline-subtitle">
            <text v-if="type==1"> {{$t("系统自动每日返利息+到期返还本金")}}</text>
            <text v-if="type==2"> {{$t("到期后系统自动返还本金+利息")}}</text>
            <text v-if="type==3">{{$t("系统自动工作日返利息+到期返还本金")}}</text>

          </view>
				</view>
			</view>
		</view>
		<!-- 底部按钮 -->
		<view class="bottom-btn-container">
			<button class="complete-btn cursor-pointer" @click="handleComplete">{{$t("完成")}}</button>
		</view>
	</view>
</template>
<script>
	export default {
		data() {
			return {
				buyDate: '',
				startDate: '',
				rate: '',
				lockPeriod: '',
				endDate: '',
        type:''
			}
		},
    onLoad(option) {
      this.startDate = option.start;
      this.endDate = option.end;
      this.rate = option.rate;
      this.buyDate = option.start;
      this.lockPeriod = option.days;
      this.type =option.type
    },
		methods: {
			handleComplete() {
				uni.navigateTo({
					url: '/pages/fund/wallet'
				});
			},
			handleBack() {
        uni.navigateTo({
          url: '/pages/fund/index'
        });
			}
		}
	}
</script>
<style>
	page {
		height: 100%;
	}

	.container {
		display: flex;
		flex-direction: column;
		min-height: 100%;
		background-color: #ffffff;
		position: relative;
	}

	.cursor-pointer {
		cursor: pointer;
	}

	/* 顶部导航 */
	.header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		height: 88rpx;
		padding: 0 30rpx;
		position: relative;
	}

	.back-btn {
		width: 60rpx;
		height: 60rpx;
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.title {
		position: absolute;
		left: 50%;
		top: 50%;
		transform: translate(-50%, -50%);
		font-size: 18px;
		font-weight: 500;
		color: #333333;
	}

	.placeholder {
		width: 60rpx;
	}

	/* 成功状态 */
	.success-container {
		display: flex;
		flex-direction: column;
		align-items: center;
		margin-top: 60rpx;
		margin-bottom: 60rpx;
	}

	.success-icon {
		width: 150rpx;
		height: 150rpx;
		border-radius: 75rpx;
		background-color: #ff5722;
		display: flex;
		justify-content: center;
		align-items: center;
		margin-bottom: 48rpx;
	}

	.success-title {
		font-size: 20px;
		font-weight: 500;
		color: #333333;
		margin-bottom: 20rpx;
	}

	.success-desc {
		font-size: 14px;
		color: #999999;
		line-height: 40rpx;
	}

	/* 时间轴 */
	.timeline-container {
		padding: 0 60rpx;
		margin-bottom: 60rpx;
		position: relative;
	}

	.timeline-item {
		display: flex;
		position: relative;
		padding: 30rpx 0;
		z-index: 1;
	}

	.timeline-dot {
		width: 16rpx;
		height: 16rpx;
		border-radius: 24rpx;
		background-color: #dddddd;
		margin-right: 30rpx;
		flex-shrink: 0;
		display: flex;
		justify-content: center;
		align-items: center;
		margin-left: 16rpx;
	}

	.timeline-dot.active {
		background-color: #ff5722;
		width: 48rpx;
		height: 48rpx;
		margin-left: unset;
	}

	.timeline-line {
		width: 2rpx;
		height: calc(100% - 60rpx);
		background-color: #dddddd;
		position: absolute;
		left: 82rpx;
		top: 45rpx;
		z-index: 0;
	}

	.timeline-content {
		flex: 1;
	}

	.timeline-title {
		font-size: 13px;
		color: #333333;
		margin-bottom: 10rpx;
	}

	.timeline-subtitle {
		font-size: 13px;
		color: #999999;
	}

	/* 底部按钮 */
	.bottom-btn-container {
		padding: 30rpx;
	}

	.complete-btn {
		height: 90rpx;
		line-height: 90rpx;
		background: linear-gradient(to right, #ff5722, #ff7043);
		color: #ffffff;
		font-size: 11px;
		font-weight: 500;
		border-radius: 45rpx;
		border: none;
	}

	.complete-btn:active {
		opacity: 0.8;
	}
</style>
