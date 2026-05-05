<template>
	<view class="container">
		<!-- 顶部导航 -->
		<view class="header">
			<view class="back-icon cursor-pointer">
				<uni-icons type="left" size="20" color="#333" @click="handleBack()"></uni-icons>
			</view>
			<view class="title">{{ $t("基金详情") }}</view>
			<view class="placeholder"></view>
		</view>
		<!-- 基金信息卡片 -->
		<view class="fund-card" :style="{
			maskImage: `linear-gradient(to bottom, black, black), radial-gradient(circle 19rpx at 0rpx ${lineTop}px, transparent 0, transparent 19rpx, black 19rpx), radial-gradient(circle 19rpx at 100% ${lineTop}px, transparent 0, transparent 19rpx, black 19rpx)`
		}">
			<view class="fund-title">{{info.title}}</view>
			<view class="fund-tags">
				<view class="tag tag-primary">{{$t("稳健型")}}</view>
				<view class="tag tag-primary">{{info.buyers_amount}} {{$t("人已参与")}}</view>
				<view class="tag tag-platform">
					<image class="tag-icon" src="/static/img/fund/icon-1.svg" mode="aspectFill"></image>
					<text>{{ info.level_name }}</text>
				</view>
			</view>
			<view class="fund-stats">
				<view class="stat-item">
					<view class="stat-label">{{$t("利率")}}</view>
					<view class="stat-value highlight">{{ info.interest_rate }}%</view>
				</view>
				<view class="stat-item">
					<view class="stat-label">{{$t("最低购买额度")}}</view>
					<view class="stat-value">{{ info.limit_quota }}</view>
				</view>
			</view>
			<view class="fund-period">
				<view class="period-label">{{$t("初始和结束周期")}}</view>
				<view class="period-value">{{ startDateFormatted }} {{ $t("到") }} {{ endDateFormatted }} ({{$t("锁仓")}} {{info.days}} {{$t('天')}})</view>
			</view>
			<view class="fund-progress">
				<view class="progress-header">
					<text>{{$t("已完成进度")}}: {{ info.progress }}%</text>
				</view>
				<view class="progress-bar">
					<view class="progress-inner" :style="{width: info.progress+'%'}"></view>
				</view>
			</view>
			<view class="fund-amount">
				<view class="amount-item">
					<view class="amount-label">{{$t("总额度")}}</view>
					<view class="amount-value">{{ info.total_quota }}</view>
				</view>
				<view class="amount-item">
					<view class="amount-label">{{$t("已募集额")}}</view>
					<view class="amount-value">{{ info.purchased_quota }}</view>
				</view>
			</view>
			<view class="fund-line" id="fundLine">
				<view class="fund-line-item" v-for="(item, index) in 30" :key="index"></view>
				<view class="fund-line-left" v-if="lineTop">
					<view class="fund-line-left-in"></view>
				</view>
				<view class="fund-line-right" v-if="lineTop">
					<view class="fund-line-right-in"></view>
				</view>
			</view>
			<view class="fund-org">
				<view class="fund-org-label">{{$t("项目来源")}}</view>
				<view class="fund-org-value">{{ info.remark }}</view>
				<view class="fund-org-label">{{$t("回报方式")}}</view>
				<view class="fund-org-value">
          <text v-if="info.type===1">{{$t("利息每日到账")}} · {{$t("到期释放本金")}}</text>
          <text v-if="info.type===2">{{$t("到期返本返息")}}</text>
          <text v-if="info.type===3">{{$t("按工作日")}} · {{$t("到期释放本金")}}</text>
        </view>
				<view class="fund-org-label">{{$t("保障机制")}}</view>
				<view class="fund-org-value">{{$t("平台系统锁仓管理")}}</view>
			</view>
		</view>


<!--		<view class="fund-section-box">-->
<!--			<view class="fund-section-box-round">-->
<!--				<view class="fund-section-box-round-in"></view>-->
<!--			</view>-->

<!--			<view class="fund-section">-->
<!--				<view class="section-header-box">-->
<!--					<view class="section-header">-->
<!--						<image class="section-header-icon" src="/static/img/fund/ask-icon.svg"></image>-->
<!--						<text class="section-title">{{ $t("常见问题") }}</text>-->
<!--					</view>-->
<!--				</view>-->

<!--				&lt;!&ndash; 常见问题 &ndash;&gt;-->
<!--				<view class="faq-section">-->
<!--					<view class="faq-list">-->
<!--						<view class="faq-item cursor-pointer" @click="toggleFaq(0)">-->
<!--							<view class="faq-question">-->
<!--								<text>Q: {{$t("是否可中途提出")}}?</text>-->
<!--								<uni-icons :type="activeFaq === 0 ? 'top' : 'bottom'" size="16"-->
<!--									color="#999"></uni-icons>-->
<!--							</view>-->
<!--							<view class="faq-answer" v-if="activeFaq === 0">-->
<!--								<text>{{$t("锁仓期间不可赎回")}}!</text>-->
<!--							</view>-->
<!--						</view>-->
<!--						<view class="faq-item cursor-pointer" @click="toggleFaq(1)">-->
<!--							<view class="faq-question">-->
<!--								<text>Q: {{$t("是否保本")}}?</text>-->
<!--								<uni-icons :type="activeFaq === 1 ? 'top' : 'bottom'" size="16"-->
<!--									color="#999"></uni-icons>-->
<!--							</view>-->
<!--							<view class="faq-answer" v-if="activeFaq === 1">-->
<!--								<text> {{$t("本产品为保本型理财产品，到期返还本金")}}</text>-->
<!--							</view>-->
<!--						</view>-->
<!--						<view class="faq-item cursor-pointer" @click="toggleFaq(2)">-->
<!--							<view class="faq-question">-->
<!--								<text>Q: {{$t("收益如何到账")}}</text>-->
<!--								<uni-icons :type="activeFaq === 2 ? 'top' : 'bottom'" size="16"-->
<!--									color="#999"></uni-icons>-->
<!--							</view>-->
<!--							<view class="faq-answer" v-if="activeFaq === 2">-->
<!--								<text>{{$t("每日结算收益，到期后本金和收益自动返还至您的账户")}}</text>-->
<!--							</view>-->
<!--						</view>-->
<!--						<view class="faq-item cursor-pointer" @click="toggleFaq(3)">-->
<!--							<view class="faq-question">-->
<!--								<text>Q: {{$t("有哪些参与条件")}}</text>-->
<!--								<uni-icons :type="activeFaq === 3 ? 'top' : 'bottom'" size="16"-->
<!--									color="#999"></uni-icons>-->
<!--							</view>-->
<!--							<view class="faq-answer" v-if="activeFaq === 3">-->
<!--								<text>{{$t("最低投资金额为")}} {{info.low_purchase_quota}}，{{$t("需要完成实名认证")}}</text>-->
<!--							</view>-->
<!--						</view>-->
<!--					</view>-->
<!--				</view>-->
<!--			</view>-->
<!--		</view>-->

		<!-- 底部购买按钮 -->
		<view class="bottom-button-container">
			<view class="bottom-button cursor-pointer" @click="handleOrder()">
				<text>{{$t("立即申购")}}</text>
			<!-- 	<text class="countdown">（{{$t("剩余购买时间")}}: 59h41m13s）</text> -->
			</view>
		</view>
	</view>
</template>
<script>
	import {
		depositDetail
	} from '@/api/fund.js'

	export default {
		data() {
			return {
				activeFaq: -1,
				id: null,
				info: {},
				lineTop: 0
			}
		},
		onLoad(e) {
			this.id = e.id
			this.getData()
		},
    computed:{
      startDateFormatted(){
        return this.formatDate(this.info.start_date);
      },
      endDateFormatted(){
        return this.formatDate(this.info.end_date);
      }
    },
		methods: {
      formatDate(date) {
        if(date){
          return date.split(' ')[0];
        }

      },
			handleBack() {
        uni.navigateTo({
          url: `/pages/fund/index`
        })
			},
			toggleFaq(index) {
				if (this.activeFaq === index) {
					this.activeFaq = -1;
				} else {
					this.activeFaq = index;
				}
			},
			getData() {
				depositDetail(this.id).then(res => {
					if (res.status === 200) {
						this.info = res.data
						// this.$nextTick(() => {
						// 	const query = uni.createSelectorQuery().in(this)
						// 	query.select('#fundLine').boundingClientRect(data => {
						// 		this.lineTop = data.top - 55
						// 	}).exec()
						// })
					}
				})
			},
			handleOrder() {
				uni.navigateTo({
					url: `/pages/fund/order?id=${this.id}`
				})
			}
		}
	}
</script>

<style scoped>
	page {
		height: 100%;
		background: #FCDFC5;
	}
</style>

<style lang="scss">
	.cursor-pointer {
		cursor: pointer;
	}

	.container {
		display: flex;
		flex-direction: column;
		min-height: 100%;
		padding-bottom: 180rpx;
		background-image: url('/static/img/fund/bg.png');
		background-repeat: no-repeat;
		background-size: 100% auto;
	}

	/* 顶部导航 */
	.header {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 20rpx 30rpx;
		height: 102rpx;
		background-color: transparent;
	}

	.back-icon {
		width: 32px;
		height: 32px;
		display: flex;
		align-items: center;
		justify-content: center;
		flex-shrink: 0;
		border-radius: 16px;
		background-color: white;
	}

	.title {
		font-size: 18px;
		font-weight: 600;
		color: #333;
	}

	.placeholder {
		width: 60rpx;
	}

	/* 基金卡片 */
	.fund-card {
		margin: 30rpx;
		padding: 48rpx 40rpx;
		background: rgba(255, 255, 255, 0.3);
		border-radius: 32rpx;
		backdrop-filter: blur(10px);
		/* 毛玻璃效果 */
		-webkit-backdrop-filter: blur(10px);
		/* 兼容 Safari */
		border: 1rpx solid #EFD8C7;
		// mask-image:
		// 	linear-gradient(to bottom, black, black),
		// 	/* 第一个圆孔 */
		// 	radial-gradient(circle 20rpx at 0rpx 389px, transparent 0, transparent 20rpx, black 20rpx),
		// 	/* 第二个圆孔 */
		// 	radial-gradient(circle 20rpx at 100% 389px, transparent 0, transparent 20rpx, black 20rpx);
		mask-composite: exclude;
	}

	.fund-title {
		font-size: 18px;
		font-weight: 600;
		color: #333;
		margin-bottom: 20rpx;
	}

	.fund-tags {
		display: flex;
		flex-wrap: wrap;
		gap: 16rpx;
		margin-bottom: 30rpx;
	}

	.tag {
		height: 38rpx;
		padding: 0 16rpx;
		border-radius: 19rpx;
		font-size: 22rpx;
		display: flex;
		align-items: center;
		justify-content: center;
		line-height: 38rpx;

		&-icon {
			height: 20rpx;
			width: 20rpx;
		}
	}

	.tag-primary {
		background: linear-gradient(180deg, #C76423 0%, #9F450A 100%);
		color: #ffffff;
	}

	.tag-count {
		background-color: #f8e8d8;
		color: #b85c2a;
	}

	.tag-platform {
		background: linear-gradient(180deg, #C76423 0%, #9F450A 100%);
		color: #ffffff;
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 4rpx;
	}

	.fund-stats {
		display: flex;
		justify-content: space-between;
		margin-bottom: 30rpx;
	}

	.stat-item {
		flex: 1;
	}

	.stat-label {
		font-size: 12px;
		color: #999;
		margin-bottom: 8rpx;
	}

	.stat-value {
		font-size: 16px;
		color: #333;
		font-weight: 500;
	}

	.highlight {
		color: #ff6a33;
		font-size: 24px;
		font-weight: 600;
	}

	.fund-period {
		margin-bottom: 30rpx;
	}

	.period-label {
		font-size: 12px;
		color: #999;
		margin-bottom: 8rpx;
	}

	.period-value {
		font-size: 14px;
		color: #b85c2a;
	}

	.fund-progress {
		margin-bottom: 30rpx;
	}

	.progress-header {
		display: flex;
		justify-content: space-between;
		margin-bottom: 10rpx;
		font-size: 14px;
		color: #666;
	}

	.progress-bar {
		height: 10rpx;
		background-color: #f0f0f0;
		border-radius: 10rpx;
		overflow: hidden;
	}

	.progress-inner {
		height: 100%;
		background-color: #ff6a33;
		border-radius: 10rpx;
	}

	.fund-amount {
		display: flex;
		justify-content: space-between;
	}

	.fund-test {
		border: 1rpx solid red;
		height: 40rpx;
		width: 40rpx;
		border-radius: 50%;
		clip-path: circle(50% at 50% 50%);
	}

	.fund-line {
		margin: 48rpx 0;
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 8rpx;
		position: relative;
		width: calc(100% + 80rpx);
		margin-left: -40rpx;
		padding: 0 40rpx;

		&-item {
			background-color: rgba(0, 0, 0, 0.1);
			width: 12rpx;
			height: 2rpx;
		}

		&-left {
			position: absolute;
			height: 40rpx;
			width: 20rpx;
			top: -20rpx;
			left: -1rpx;
			z-index: 2;
			overflow: hidden;

			&-in {
				position: absolute;
				height: 40rpx;
				width: 40rpx;
				border: 1rpx solid #EFD8C7;
				border-radius: 50%;
				top: 0;
				left: -20rpx;
			}
		}

		&-right {
			position: absolute;
			height: 40rpx;
			width: 20rpx;
			top: -20rpx;
			right: 0rpx;
			z-index: 2;
			overflow: hidden;

			&-in {
				position: absolute;
				height: 40rpx;
				width: 40rpx;
				border: 1rpx solid #EFD8C7;
				border-radius: 50%;
				top: 0;
				right: -20rpx;
			}
		}
	}

	.fund-org {

		&-label {
			font-size: 22rpx;
			color: rgba(0, 0, 0, 0.3);
			margin-bottom: 4rpx;
		}

		&-value {
			font-size: 26rpx;
			color: black;
			font-weight: bold;
		}

		&-value:not(:last-child) {
			margin-bottom: 24rpx;
		}
	}

	.fund-org {}

	.amount-item {
		flex: 1;
	}

	.amount-label {
		font-size: 12px;
		color: #999;
		margin-bottom: 8rpx;
	}

	.amount-value {
		font-size: 14px;
		color: #333;
		font-weight: 500;
	}

	/* 项目详情 */
	.project-details {
		margin: 20rpx 30rpx;
		padding: 30rpx;
		background-color: #ffffff;
		border-radius: 20rpx;
		box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
	}

	.detail-title {
		font-size: 14px;
		color: #999;
		margin-bottom: 10rpx;
	}

	.detail-content {
		font-size: 14px;
		color: #333;
		margin-bottom: 30rpx;
	}

	.detail-content:last-child {
		margin-bottom: 0;
	}

	/* 常见问题 */
	.faq-section {
		padding: 60rpx 0 0 0;
	}

	.faq-header {
		display: flex;
		align-items: center;
		gap: 10rpx;
		margin-bottom: 30rpx;
		color: #ff6a33;
		font-size: 16px;
		font-weight: 600;
	}

	.faq-item {
		border-bottom: 1px solid #f0f0f0;
		padding: 20rpx 0;
	}

	.faq-item:last-child {
		border-bottom: none;
	}

	.faq-question {
		display: flex;
		justify-content: space-between;
		align-items: center;
		font-size: 14px;
		color: #333;
		padding: 10rpx 0;
	}

	.faq-answer {
		font-size: 14px;
		color: #666;
		padding: 20rpx 0 10rpx;
		line-height: 1.5;
	}

	/* 底部按钮容器 */
	.bottom-button-container {
		position: fixed;
		bottom: 0;
		left: 0;
		right: 0;
		background-color: #ffffff;
		padding: 20rpx 30rpx;
		z-index: 9;
	}

	/* 底部按钮 */
	.bottom-button {
		background-color: #ff6a33;
		color: #ffffff;
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
		font-size: 16px;
		font-weight: 600;
		height: 98rpx;
		border-radius: 49rpx;
	}

	.countdown {
		font-size: 12px;
		font-weight: normal;
		margin-top: 4rpx;
	}

	.fund-section-box {
		border: 1rpx solid white;
		border-radius: 32rpx;
		box-sizing: border-box;
		padding: 15rpx;
		position: relative;
		z-index: 1;
		margin-bottom: 32rpx;
		margin: 24rpx 36rpx;

		&-round {
			position: absolute;
			top: 0;
			right: 0;
			z-index: 0;
			height: 200rpx;
			width: 200rpx;
			overflow: hidden;
			border-radius: 0 32rpx 0 0;

			&-in {
				position: absolute;
				top: 0;
				right: 0;
				z-index: 0;
				border-radius: 50%;
				background: transparent;
				box-shadow:
					0 0 50rpx 50rpx rgba(246, 182, 151, 1),
					0 0 100rpx 100rpx rgba(246, 182, 151, 0.5),
					0 0 150rpx 150rpx rgba(246, 182, 151, 0.3),
					0 0 200rpx 200rpx rgba(246, 182, 151, 0.1);
			}
		}
	}

	.fund-section {
		box-sizing: border-box;
		padding: 0 32rpx 32rpx 32rpx;
		background-color: white;
		border: 2rpx solid rgba(206, 133, 85, 1);
		border-radius: 32rpx;
		z-index: 2;
		position: relative;
	}

	.section-header-box {
		position: absolute;
		top: -40rpx;
		left: 0;
		width: 100%;
		display: flex;
		justify-content: center;
	}

	.section-header {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 10rpx;
		width: 540rpx;
		height: 80rpx;
		background: linear-gradient(90deg, rgba(242, 121, 38, 1), rgba(255, 65, 0, 1));
		border-radius: 16rpx;

		&-icon {
			height: 40rpx;
			width: 40rpx;
		}
	}

	.section-title {
		font-size: 16px;
		font-weight: bold;
		color: white;
	}
</style>
