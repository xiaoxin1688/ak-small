<template>
	<view class="page">
		<view class="header">
			<view class="back-btn" @click="handleReturn">
				<uni-icons type="left" size="24" color="#333"></uni-icons>
			</view>
			<view class="title-container">
				<text class="title">{{$t("资金名称")}}</text>
			</view>
			<image class="header-bg" src="/static/img/fund/index-bg.png"></image>
		</view>

		<view class="content-container">
			<view class="notice-banner">
				<image class="notice-banner-icon" src="/static/img/fund/p-right.svg"></image>
				<text class="notice-text">{{ $t("仅限认证会员使用") }}</text>
			</view>

			<view class="fund-section-box" v-if="fundList.length > 0">
				<view class="fund-section-box-round">
					<view class="fund-section-box-round-in"></view>
				</view>

				<view class="fund-section">
					<view class="section-header-box">
						<view class="section-header">
							<image class="section-header-icon" src="/static/img/fund/title-icon.svg"></image>
							<text class="section-title">{{$t("优质基金")}}</text>
						</view>
					</view>

					<view class="fund-cards">
						<view class="fund-card" v-for="(item, index) in fundList" :key="index"
							@click="handleFund(item)">

							<image v-if="item.image" class="fund-image" :src="item.image" mode="aspectFill"></image>
							<view class="fund-title">{{ item.title }}</view>
							<view class="fund-info-row">

								<view class="fund-rate">
									<text class="rate-value">{{item.interest_rate}}%</text>
									<text class="rate-desc">{{$t("锁仓")}} {{item.days}} {{$t('天')}}</text>
								</view>
								<view class="fund-amount">
									<text class="amount-value">{{item.low_purchase_quota}}</text>
									<text class="amount-desc">{{$t("最低购买额度")}}</text>
								</view>
							</view>

							<view class="progress-container">
								<text class="progress-text">{{$t("已完成进度")}}: {{item.progress}}%</text>
								<view class="progress-bar">
									<view class="progress-fill" :style="{width: item.progress+'%'}"></view>
								</view>
							</view>

							<view class="fund-range">
								<view class="min-amount">
									<text class="range-label">{{$t("总募资额")}}</text>
									<text class="range-value">{{ item.total_quota }}</text>
								</view>
								<view class="max-amount">
									<text class="range-label">{{$t("已募资金额")}}</text>
									<text class="range-value">{{ item.purchased_quota }}</text>
								</view>
							</view>

							<button class="fund-action-btn cursor-pointer">{{ $t("查看") }} ({{$t("剩余募资时间")}}: {{ item.timeLeft }})</button>
						</view>
					</view>
				</view>
			</view>

			<view class="fund-section-box">
				<view class="fund-section-box-round">
					<view class="fund-section-box-round-in"></view>
				</view>

				<view class="fund-section">
					<view class="section-header-box">
						<view class="section-header">
							<image class="section-header-icon" src="/static/img/fund/ask-icon.svg"></image>
							<text class="section-title">{{$t("常见问题")}}</text>
						</view>
					</view>

					<view class="fund-cards">
						<view class="faq-list">
							<view v-for="(item, index) in faqList" :key="index" class="faq-item cursor-pointer"
								@click="toggleFaq(index)">
								<view class="faq-question">
									<text class="question-text">{{ $t(item.question)}}</text>
									<uni-icons :type="item.isOpen ? 'top' : 'bottom'" size="16"
										color="#999"></uni-icons>
								</view>
								<view v-if="item.isOpen" class="faq-answer">
									<text class="answer-text">{{ $t(item.answer) }}</text>
								</view>
							</view>
						</view>
					</view>
				</view>
			</view>
		</view>
	</view>
</template>
<script>
	import {
		depositList
	} from '@/api/fund.js'
	import {
		dayjs
	} from '@/uni_modules/iRainna-dayjs/js_sdk/dayjs.min.js'

	export default {
		data() {
			return {
				Dayjs: dayjs,
				faqList: [
					// {
					// 	question: '这个项目主要是什么？',
					// 	answer: '本计划由TOS公司 Tosca Debt Capital LLP (TDC LLP) 提供发起，分红资金来自于TOS在印尼运营的资管物流网络。在确定这是符合您投资需求前，平台定期提取项目盈余过立"LogiBonus内部池"，以限时提醒的方式返还给合格等级会员。',
					// 	isOpen: true
					// },
					{
						question: '回报率是多少',
						answer: '回报率将根据您购买的物流分红产品的期限进行结算。不同的周期对应不同收益，收益规则清晰透明，让您清楚每一笔投资的收益情况。',
						isOpen: false
					},
					{
						question: '项目资金安全问题？',
						answer: '您的资金在公司受到严格保护，采用完善的资金管理和安全机制，确保资金安全可靠，并有保障措施防止任何风险',
						isOpen: false
					},
					{
						question: '是否有认证费？',
						answer: '购买项目无需支付任何额外费用或认证费，操作简便，零隐性成本，让您安心投资。',
						isOpen: false
					},
					{
						question: '我们什么时候可以提现？',
						answer: '您可以随时申请提现：若物流分红周期尚未结束，可申请提取本金到期后，可将本金与收益一并提取。提现流程透明，操作便捷。',
						isOpen: false
					},
					{
						question: '我可以提前退出吗？',
						answer: '完全可以！您可在任何时间申请提前退出，无需等待周期结束。提前退出仅影响未结算收益，本金仍可安全返还。',
						isOpen: false
					},
					{
						question: '有合同期限吗？',
						answer: '购买物流分红产品没有固定合同期限，您可以随时申请取出资金，灵活管理自己的投资。',
						isOpen: false
					},
					{
						question: '我的资金安全吗？',
						answer: '您的资金非常安全，公司保障资金可随时提取，无任何冻结或限制，让您安心使用自己的资金。',
						isOpen: false
					}
				],
				fundList: []
			};
		},
		onShow() {
			this.getList()
		},
		deactivated() {
			this.fundList.forEach(i => {
				if (i.timer) {
					clearInterval(i.timer)
				}
			})
		},
		methods: {
      handleReturn(){
        uni.redirectTo({
          url: `/pages/fund/wallet`
        })
      },
			getList() {
				depositList().then(res => {
					if (res.status === 200) {
						this.fundList = res.data.list;
						// this.fundList.forEach(i => {
						// 	i.timer = setInterval(() => {
						// 		const now = Dayjs()
						// 		// const h = now.diff(Dayjs(item.end_date))
						// 		i.timeLeft = `${0}小时${0}分`
						// 	}, 1000)
						// })
					}
				})
			},
			toggleFaq(index) {
				this.faqList[index].isOpen = !this.faqList[index].isOpen;
			},
			handleFund(item) {
				uni.navigateTo({
					url: `/pages/fund/plan?id=${item.id}`
				})
			}
		}
	};
</script>

<style scoped>
	page {
		height: 100%;
		background: #FCDFC5;
	}
</style>

<style lang="scss" scoped>
	.page {
		min-height: 100%;
		padding: 0 30rpx;
		background-image: url('/static/img/fund/bg.png');
		background-repeat: no-repeat;
		background-size: 100% auto;
	}

	.header {
		display: flex;
		align-items: center;
		padding: 20rpx 0;
		margin-bottom: 20rpx;
		position: relative;

		&-bg {
			position: absolute;
			right: 0;
			top: 0;
			width: 608rpx;
			height: 410rpx;
			z-index: 1;
		}
	}

	.back-btn {
		width: 32px;
		height: 32px;
		display: flex;
		align-items: center;
		justify-content: center;
		flex-shrink: 0;
		border-radius: 16px;
		background-color: white;
	}

	/*  */
	.title-container {
		flex: 1;
		display: flex;
		justify-content: center;
		margin-right: 40px;
		position: absolute;
		left: 0;
		top: 140rpx;
		background: linear-gradient(180deg, #C76423 0%, #9F450A 100%);
		-webkit-background-clip: text;
		-webkit-text-fill-color: transparent;
		z-index: 2;
	}

	.title {
		font-size: 32px;
		font-weight: bold;
	}

	.content-container {
		display: flex;
		flex-direction: column;
		gap: 30rpx;
		margin-top: 240rpx;
	}

	.notice-banner {
		display: flex;
		align-items: center;
		gap: 10rpx;
		padding: 20rpx;
		border-radius: 10rpx;

		&-icon {
			height: 60rpx;
			width: 58rpx;
			margin-right: 10rpx;
		}
	}

	.notice-text {
		font-size: 14px;
		color: rgba(204, 107, 45, 1);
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

	.section-header::before {
		content: "";
		position: absolute;
		top: 0;
		left: 0;
		width: 100%;
		height: 100%;
		background-color: inherit;
		transform: skewX(-10deg);
		/* 斜切角度 */
		transform-origin: bottom left;
		border-radius: inherit;
		/* 继承父元素的圆角 */
		z-index: -1;
	}

	.section-title {
		font-size: 16px;
		font-weight: bold;
		color: white;
	}

	.fund-cards {
		display: flex;
		flex-direction: column;
		gap: 30rpx;
		padding-top: 40rpx;
	}

	.fund-card {
		background: linear-gradient(180deg, #FFFAF2 0%, #FEF3E2 100%);
		border-radius: 20rpx;
		padding: 30rpx;
		box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.05);
	}

	.fund-image {
		width: 100%;
		height: 400rpx;
		border-radius: 16rpx;
		margin-bottom: 20rpx;
		display: block;
	}

	.fund-title {
		font-size: 16px;
		font-weight: bold;
		color: #333333;
		margin-bottom: 20rpx;
	}

	.fund-info-row {
		display: flex;
		justify-content: space-between;
		margin-bottom: 30rpx;
	}

	.fund-rate,
	.fund-amount {
		display: flex;
		flex-direction: column;
	}

	.rate-value,
	.amount-value {
		font-size: 18px;
		font-weight: bold;
		color: #ff6b35;
	}

	.rate-desc,
	.amount-desc {
		font-size: 12px;
		color: #999999;
		margin-top: 5rpx;
	}

	.progress-container {
		margin-bottom: 20rpx;
	}

	.progress-text {
		font-size: 14px;
		color: #666666;
		margin-bottom: 10rpx;
	}

	.progress-bar {
		height: 10rpx;
		background-color: #eeeeee;
		border-radius: 10rpx;
		overflow: hidden;
	}

	.progress-fill {
		height: 100%;
		background-color: #ff6b35;
		border-radius: 10rpx;
	}

	.fund-range {
		display: flex;
		justify-content: space-between;
		margin-bottom: 30rpx;
	}

	.range-label {
		font-size: 12px;
		color: #999999;
		display: block;
		margin-bottom: 5rpx;
	}

	.range-value {
		font-size: 14px;
		color: #333333;
		font-weight: 500;
	}

	.fund-action-btn {
		background-color: #ff6b35;
		color: #ffffff;
		font-size: 22rpx;
		border-radius: 10rpx;
		height: 68rpx;
		width: 100%;
		text-align: center;
		border: none;
		border-radius: 34rpx;
		line-height: 68rpx;
	}

	.faq-section {
		margin-bottom: 40rpx;
	}

	.faq-list {
		background-color: #ffffff;
		border-radius: 20rpx;
		overflow: hidden;
	}

	.faq-item {
		border-bottom: 1px solid #eeeeee;
	}

	.faq-item:last-child {
		border-bottom: none;
	}

	.faq-question {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 30rpx;
	}

	.question-text {
		font-size: 14px;
		color: #333333;
		flex: 1;
	}

	.faq-answer {
		padding: 0 30rpx 30rpx;
		background-color: #fafafa;
	}

	.answer-text {
		font-size: 14px;
		color: #666666;
		line-height: 1.5;
	}

	.cursor-pointer {
		cursor: pointer;
	}

	.fund-section-box {
		border: 1rpx solid white;
		border-radius: 32rpx;
		box-sizing: border-box;
		padding: 15rpx;
		position: relative;
		z-index: 1;
		margin-bottom: 32rpx;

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
</style>
