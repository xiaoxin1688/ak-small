<template>
	<view class="pw-history">
		<b-navbar title="捐款列表" :nav-style="{
			background: '#F54105'
		}" :title-style="{
			color: 'white'
		}">
			<template v-slot:right>
				<view class="pw-history-right" @click="handleHistory()">
					<image class="pw-history-right-icon" src="/static/img/public-welfare/pw-history.svg"></image>
					<view>历史</view>
				</view>
			</template>
		</b-navbar>
		<view class="pw-history-ww"></view>
		<view class="pw-history-main">
			<view class="pw-history-main-title">6月捐款名单</view>
			<view class="pw-history-main-rank" v-if="!isHistory">
				<view class="pw-history-main-rank-item" v-for="(item, index) in rankList" :key="index"
					:class="`pw-history-main-rank-item${item.v}`">
					<view class="pw-history-main-rank-item-avatar">
						<view class="pw-history-main-rank-item-avatar-box">
							<image :src="item.avatarBg" :class="`pw-history-main-rank-item-avatar-box-bg${item.v}`">
							</image>
							<image src="/static/img/public-welfare/tmp.jpg"
								:class="`pw-history-main-rank-item-avatar-box-img${item.v}`"></image>
						</view>
					</view>
					<view class="pw-history-main-rank-item-body" :style="{
						borderImageSource: item.borderImageSource,
						background: item.background
					}">
						<view class="pw-history-main-rank-item-body-label">{{ item.label }}</view>
						<view class="pw-history-main-rank-item-body-name">{{ item.name }}</view>
						<view class="pw-history-main-rank-item-body-amount">{{ item.amount }}</view>
					</view>
				</view>
			</view>
			<view class="pw-history-main-rank-list" :class="isHistory ? 'pw-history-main-rank-list-h' : ''">
				<view class="pw-history-main-rank-list-item" v-for="(item, index) in list" :key="index">
					<view class="pw-history-main-rank-list-item-l1">
						<view>Men****123</view>
						<view class="pw-history-main-rank-list-item-l1-datetime">2025-10-10 12:00:00</view>
					</view>
					<view class="pw-history-main-rank-list-item-l2"> +50,000,000</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	import BNavbar from '@/uni_modules/base/components/b-navbar/b-navbar.vue';

	export default {
		components: {
			BNavbar
		},
		data() {
			return {
				isHistory: false,
				rankList: [{
						avatarBg: '/static/img/public-welfare/rank-2.png',
						label: 'TOP 2',
						v: 2,
						background: `linear-gradient(149.04deg, #8CE1FF 0%, #D0F3FF 47.57%, #8CE1FF 96.09%)`,
						borderImageSource: `linear-gradient(147.63deg, #41ACD1 0%, #D0F3FF 93.11%)`,
						name: 'Men****1123',
						amount: '₹234,213.512'
					},
					{
						avatarBg: '/static/img/public-welfare/rank-3.png',
						label: 'TOP 1',
						v: 1,
						background: `linear-gradient(149.04deg, #F8DA72 0%, #FEFFB1 47.57%, #F8DA72 96.09%)`,
						borderImageSource: `linear-gradient(147.63deg, #E2BF5C 0%, #FFEA76 93.11%)`,
						name: 'Men****1123',
						amount: '₹234,213.512'
					},
					{
						avatarBg: '/static/img/public-welfare/rank-1.png',
						label: 'TOP 3',
						v: 3,
						background: `linear-gradient(149.04deg, #F1B769 0%, #FFD59C 47.57%, #F1B769 96.09%)`,
						borderImageSource: `linear-gradient(147.63deg, #D6943C 0%, #FFDDB0 93.11%)`,
						name: 'Men****1123',
						amount: '₹234,213.512'
					}
				],
				list: [
					{},{},{},{},{},{},{},{}
				]
			}
		},
		onLoad(e) {
			this.isHistory = e.h == 1
		},
		methods: {
			handleHistory() {
				uni.navigateTo({
					url: `/pages/activity/public-welfare/history?h=1`
				})
			}
		}
	}
</script>

<style lang="scss">
	page {
		background-color: white;
	}
</style>

<style lang="scss" scoped>
	.pw-history {

		&-right {
			font-size: 22rpx;
			display: flex;
			justify-content: flex-start;
			align-items: center;
			color: white;

			&-icon {
				height: 32rpx;
				width: 32rpx;
				margin-right: 8rpx;
			}
		}

		&-ww {
			height: 64rpx;
			background-color: #F54105;
		}

		&-main {
			background-color: rgba(245, 245, 245, 1);
			margin-top: -32rpx;
			border-radius: 32rpx 32rpx 0 0;
			padding: 40rpx 32rpx;

			&-title {
				font-size: 32rpx;
				position: relative;
				padding-left: 20rpx;
				height: 44rpx;
				font-size: 32rpx;
				line-height: 44rpx;
				font-weight: 600;
				margin-bottom: 24rpx;
			}

			&-title::before {
				content: '';
				height: 32rpx;
				width: 8rpx;
				border-radius: 4rpx;
				background-color: rgba(255, 65, 0, 1);
				position: absolute;
				left: 0;
				top: 6rpx;
			}

			&-rank {
				display: flex;
				justify-content: space-between;

				&-item {
					width: 208rpx;
					position: relative;

					&-avatar {
						position: absolute;
						top: 0;
						left: 0;
						width: 100%;
						display: flex;
						justify-content: center;

						&-box {

							&-bg1 {
								position: absolute;
								top: -40rpx;
								left: 32rpx;
								height: 166rpx;
								width: 164rpx;
								z-index: 2;
							}

							&-bg2 {
								position: absolute;
								top: -10rpx;
								left: 32rpx;
								height: 122.5rpx;
								width: 140rpx;
								z-index: 2;
							}

							&-bg3 {
								position: absolute;
								top: -10rpx;
								left: 32rpx;
								height: 122.5rpx;
								width: 140rpx;
								z-index: 2;
							}

							&-img1 {
								position: absolute;
								top: -10rpx;
								left: 60rpx;
								height: 110rpx;
								width: 110rpx;
								border-radius: 50%;
								z-index: 1;
							}

							&-img2 {
								position: absolute;
								top: 8rpx;
								left: 62rpx;
								height: 84rpx;
								width: 84rpx;
								border-radius: 50%;
								z-index: 1;
							}

							&-img3 {
								position: absolute;
								top: 8rpx;
								left: 62rpx;
								height: 84rpx;
								width: 84rpx;
								border-radius: 50%;
								z-index: 1;
							}
						}
					}

					&-body {
						position: absolute;
						top: 60rpx;
						left: 0;
						border-radius: 32rpx;
						border: 2rpx solid;
						min-height: 50rpx;
						width: 100%;
						display: flex;
						flex-direction: column;
						align-items: center;
						padding-bottom: 60rpx;

						&-label {
							background: linear-gradient(90deg, #F27926 0%, #FF4100 100%);
							-webkit-background-clip: text;
							/* 为了兼容 Safari 和 Chrome */
							background-clip: text;
							color: transparent;
							font-size: 40rpx;
							line-height: 1.4;
							margin-top: 70rpx;
							font-family: YEFONTAoYeHei;
						}

						&-name {
							font-size: 26rpx;
							font-weight: 500;
							margin-top: 8rpx;
							line-height: 1.4;
						}

						&-amount {
							background: linear-gradient(90deg, #F27926 0%, #FF4100 100%);
							color: white;
							font-size: 22rpx;
							color: rgba(255, 255, 255, 1);
							height: 40rpx;
							border-radius: 20rpx;
							padding: 0 18rpx;
							line-height: 40rpx;
							margin-top: 14rpx;
						}
					}
				}

				&-item1 {
					width: 228rpx;
					margin-top: 30rpx;
				}

				&-item2 {
					margin-top: 60rpx;
				}

				&-item3 {
					margin-top: 60rpx;
				}
			}

			&-rank-list {
				margin-top: 380rpx;

				&-item {
					background: white;
					border-radius: 16rpx;
					padding: 32rpx;
					margin-bottom: 24rpx;

					&-l1 {
						display: flex;
						justify-content: space-between;
						align-items: center;
						font-size: 26rpx;
						font-weight: 600;

						&-datetime {
							font-size: 22rpx;
							color: rgba(0, 0, 0, 0.3);
							font-weight: 400;
						}
					}

					&-l2 {
						margin-top: 16rpx;
						color: rgba(255, 65, 0, 1);
						font-size: 32rpx;
						font-weight: 600;
					}
				}
			}

			&-rank-list-h {
				margin-top: 0;
			}
		}
	}
</style>
