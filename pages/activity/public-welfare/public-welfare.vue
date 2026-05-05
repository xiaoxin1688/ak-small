<template>
	<view class="public-welfare">
		<b-navbar title="爱心公益" :title-style="{
			color: 'white'
		}" icon-color="#ffffff"></b-navbar>
		<image class="public-welfare-bg2" src="/static/img/public-welfare/bg-2.png" mode="widthFix"></image>
		<image class="public-welfare-bg1" src="/static/img/public-welfare/bg-1.png" mode="widthFix" v-if="!isProject" @click="showR()"></image>
		<image class="public-welfare-bg3" src="/static/img/public-welfare/bg-3.png" mode="widthFix" v-if="!isProject"></image>
		<view class="public-welfare-box" v-if="!isProject">
			<view class="public-welfare-box-l1">
				<text>Rp</text>
				<text class="public-welfare-box-l1-amount">3,405,299,003</text>
			</view>
			<view class="public-welfare-box-l2">TOS慈善总额</view>
			<view class="public-welfare-box-l3" @click="handleDonate()">我要捐赠</view>
		</view>
		<view class="public-welfare-box2" v-if="!isProject">
			<view class="public-welfare-box2-t1">公益机构:</view>
			<image class="public-welfare-box2-logo" src="/static/img/public-welfare/bg-logo.png"></image>
			<view>TOS慈善基金会</view>
		</view>
		<view class="public-welfare-box3" v-if="!isProject">
			<view class="btn">会员捐赠列表</view>
			<view class="btn">公益项目列表</view>
		</view>
		<view class="public-welfare-box4" v-if="!isProject">
			<view class="btn">我的捐赠历史</view>
		</view>
		
		<view class="public-welfare-box5" v-if="isProject">
			<view>Rp </view>
			<view class="public-welfare-box5-value">3,405,299,003</view>
		</view>
		<view class="public-welfare-box6" v-if="isProject">
			TOS慈善总额
		</view>
		<view class="public-welfare-box7">
			<view class="public-welfare-box7-rev">
				<view class="public-welfare-box7-rev-item" v-for="(item, index) in 2" :key="index">
					<image class="public-welfare-box7-rev-item-cover" src="/static/img/public-welfare/tmp.jpg"></image>
					<view class="public-welfare-box7-rev-item-label">TOS关爱老人计划</view>
					<view class="public-welfare-box7-rev-item-btn">捐款</view>
				</view>
			</view>
			<view class="public-welfare-box7-title">更多项目</view>
			<view class="public-welfare-box7-list">
				<view class="public-welfare-box7-list-item" v-for="(item, index) in 8" :key="index">
					<image src="/static/img/public-welfare/tmp.jpg" class="public-welfare-box7-list-item-cover"></image>
					<view class="public-welfare-box7-list-item-body">
						<view class="public-welfare-box7-list-item-body-label">TOS孤儿院计划</view>
						<view class="public-welfare-box7-list-item-body-count">
							<view class="public-welfare-box7-list-item-body-count-value">1000</view>
							<view>人已捐</view>
						</view>
					</view>
				</view>
			</view>
		</view>
		
		<uni-popup ref="popup" type="bottom" border-radius="24px 24px 0 0">
			<view class="popup-box">
				<view class="popup-box-p">
					<view class="popup-box-p-btn" @click="closeDonate()"></view>
				</view>
				<view class="popup-box-main">
					<view class="popup-box-main-title">捐款金额</view>
					<view class="popup-box-main-ops">
						<view class="popup-box-main-ops-item"
							v-for="(item, index) in ops" :key="index"
							:class="opsIndex === index ? 'popup-box-main-ops-item-ss' : ''"
							@click="handleOps(item, index)"
						>
							<text>₹ </text>
							<text class="popup-box-main-ops-item-value">{{ item.value }}</text>
							<view class="popup-box-main-ops-item-selected" v-if="opsIndex === index">
								<image class="popup-box-main-ops-item-selected-icon" src="/static/img/public-welfare/selected-icon.svg"></image>
							</view>
						</view>
					</view>
					<view class="popup-box-main-form">
						<view class="popup-box-main-form-title">自定义捐款</view>
						<view class="popup-box-main-form-item">
							<text>₹</text>
							<input class="popup-box-main-form-item-input" type="text" v-model="form.value" placeholder="请输入金额">
						</view>
						<view class="popup-box-main-form-line"></view>
						<view class="popup-box-main-form-tip">最大金额不能超过1000000元</view>
					</view>
					<view class="popup-box-main-submit">立即捐款</view>
				</view>
			</view>
		</uni-popup>
		
		<uni-popup ref="rPopup" type="center">
			<view class="pw-result">
				<view class="pw-result-user">亲爱的XXXX用户</view>
				<view class="pw-result-desc">感谢您为 <text class="pw-result-desc-t">TOS关爱老人计划</text> 公益项目捐赠支持 <text class="pw-result-desc-t">₹ 10,000</text></view>
				<view class="pw-result-tk">感谢您让这个世界更温暖！</view>
				<image class="pw-result-rz" src="/static/img/public-welfare/r-z.png" mode="heightFix"></image>
			</view>
		</uni-popup>
	</view>
</template>

<script>
	import BNavbar from '@/uni_modules/base/components/b-navbar/b-navbar.vue'
	
	export default {
		components: { BNavbar },
		data() {
			return {
				isProject: false,
				ops: [
					{ value: 5000 },
					{ value: 10000 },
					{ value: 50000 }
				],
				opsIndex: 0,
				form: {
					value: null
				}
			}
		},
		onLoad(e) {
			this.isProject = e.p == 1
		},
		methods: {
			handleDonate() {
				this.$refs.popup.open();
			},
			closeDonate() {
				this.$refs.popup.close();
			},
			handleOps(item, index) {
				this.opsIndex = index
			},
			showR() {
				this.$refs.rPopup.open()
			},
			closeR() {
				this.$refs.rPopup.close()
			}
		}
	}
</script>

<style lang="scss" scoped>
.public-welfare {
	background-image: url('/static/img/public-welfare/bg.png');
	background-repeat: repeat;
	min-height: 100vh;
	position: relative;
	
	&-bg2 {
		width: 100%;
		position: absolute;
		top: -50rpx;
		left: 0;
	}
	
	&-bg1 {
		width: 100%;
		padding: 48rpx 32rpx;
	}
	
	&-bg3 {
		width: 100%;
		position: absolute;
		bottom: 50rpx;
		left: 0;
	}
	
	&-box {
		border: 1rpx solid rgba(255, 255, 255, 1);
		height: 314rpx;
		margin: 0 52rpx;
		border-radius: 32rpx;
		background: rgba(0, 0, 0, 0.1);
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		z-index: 2;
		position: relative;
		
		&-l1 {
			font-size: 32rpx;
			color: white;
			
			&-amount {
				font-size: 64rpx;
				margin-left: 8rpx;
			}
		}
		
		&-l2 {
			font-size: 26rpx;
			margin-top: 12rpx;
			color: white;
		}
		
		&-l3 {
			background: linear-gradient(90deg, #F27926 0%, #FF4100 100%);
			font-size: 22rpx;
			color: white;
			display: flex;
			justify-content: center;
			align-items: center;
			height: 68rpx;
			width: 558rpx;
			border-radius: 34rpx;
			margin-top: 40rpx;
		}
	}
	
	&-box2 {
		display: flex;
		justify-content: center;
		align-items: center;
		font-size: 26rpx;
		color: white;
		margin-top: 50rpx;
		
		&-t1 {
			color: rgba(255, 255, 255, 0.7);
		}
		
		&-logo {
			height: 40rpx;
			width: 40rpx;
			margin: 0 12rpx 0 18rpx;
		}
		
		&-t2 {
			font-weight: 600;
		}
	}
	
	&-box3 {
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 18rpx;
		padding: 48rpx 32rpx 16rpx 32rpx;
	}
	
	&-box4 {
		margin-top: 16rpx;
		padding: 0 32rpx;
	}
	
	&-box5 {
		position: relative;
		margin-top: 32rpx;
		padding: 0 32rpx;
		display: flex;
		justify-content: flex-start;
		align-items: flex-end;
		font-size: 32rpx;
		font-weight: 700;
		color: white;
		z-index: 2;
		
		&-value {
			font-size: 64rpx;
			line-height: 1;
			margin-left: 10rpx;
		}
	}
	
	&-box6 {
		margin-top: 18rpx;
		font-size: 26rpx;
		color: rgba(255, 255, 255, 1);
		padding: 0 32rpx;
	}
	
	&-box7 {
		position: relative;
		border-radius: 32rpx 32rpx 0 0;
		background-color: rgba(245, 245, 245, 1);
		margin-top: 130rpx;
		
	    &-rev {
			position: relative;
			top: -100rpx;
			display: flex;
			justify-content: space-between;
			align-items: center;
			margin: 0 32rpx;
			
	        &-item {
				width: 328rpx;
				border-radius: 32rpx;
				background-color: white;
				padding: 16rpx 16rpx 24rpx 16rpx;
				display: flex;
				flex-direction: column;
				align-items: center;
				
	            &-cover {
					height: 200rpx;
					width: 100%;
					border-radius: 16rpx;
	            }
				
	            &-label {
					margin: 24rpx 0 16rpx 0;
					font-size: 26rpx;
					font-weight: 500;
	            }
				
	            &-btn {
					background: linear-gradient(90deg, #F27926 0%, #FF4100 100%);
					width: 200rpx;
					height: 48rpx;
					border-radius: 24rpx;
					line-height: 48rpx;
					text-align: center;
					font-size: 22rpx;
					color: white;
	            }
	        }
	    }
		
		&-title {
			font-size: 32rpx;
			position: relative;
			padding-left: 20rpx;
			height: 44rpx;
			font-size: 32rpx;
			line-height: 44rpx;
			font-weight: 600;
			margin: 32rpx;
			position: relative;
			top: -100rpx;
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
		
		&-list {
			margin: 0 32rpx;
			position: relative;
			top: -100rpx;
			display: flex;
			justify-content: space-between;
			align-items: center;
			flex-wrap: wrap;
			
		    &-item {
				width: 328rpx;
				border-radius: 16rpx;
				background-color: white;
				margin-bottom: 24rpx;
				
		        &-cover {
					width: 328rpx;
					height: 200rpx;
					border-radius: 16rpx 16rpx 0 0;
		        }
				
		        &-body {
					padding: 24rpx;
					
		            &-label {
						font-size: 26rpx;
						font-weight: 500;
		            }
					
		            &-count {
						margin-top: 16rpx;
						display: flex;
						justify-content: flex-start;
						align-items: center;
						font-size: 22rpx;
						
		                &-value {
							color: rgba(255, 65, 0, 1);
		                }
		            }
		        }
		    }
		}
	}
}

.btn {
	height: 100rpx;
	width: 100%;
	border: 1rpx solid rgba(255, 255, 255, 1);
	background: rgba(255, 214, 214, 1);
	font-size: 26rpx;
	display: flex;
	justify-content: center;
	align-items: center;
	border-radius: 16rpx;
}

.popup-box {
	background-color: rgba(245, 245, 245, 1);
	border-radius: 24px 24px 0 0;
	padding-bottom: 100rpx;
	
	&-p {
		display: flex;
		justify-content: center;
		
		&-btn {
			width: 96rpx;
			height: 8rpx;
			border-radius: 4rpx;
			background: black;
			margin: 32rpx 0 20rpx 0;
		}
	}
	
	&-main {
		padding: 0 32rpx;
		
		&-title {
			font-size: 32rpx;
			position: relative;
			padding-left: 20rpx;
			height: 44rpx;
			font-size: 32rpx;
			line-height: 44rpx;
			font-weight: 600;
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
		
		&-ops {
			display: flex;
			justify-content: space-between;
			align-items: center;
			margin-top: 30rpx;
			
			&-item {
				border: 2rpx solid rgba(238, 238, 238, 1);
				font-size: 26rpx;
				font-weight: 600;
				width: 218rpx;
				height: 120rpx;
				display: flex;
				justify-content: center;
				align-items: center;
				background: white;
				border-radius: 16rpx;
				overflow: hidden;
				position: relative;
				color: black;
				
				&-value {
					font-size: 40rpx;
				}
				
				&-selected {
					width: 60rpx;
					height: 60rpx;
					border-radius: 50%;
					background-color: rgba(255, 65, 0, 1);
					position: absolute;
					bottom: -26rpx;
					right: -26rpx;
					
					&-icon {
						height: 24rpx;
						width: 24rpx;
						position: absolute;
						top: 10rpx;
						left: 10rpx;
					}
				}
			}
			
			&-item-ss {
				border: 2rpx solid rgba(255, 65, 0, 1);
				color: rgba(255, 65, 0, 1);
				background: rgba(255, 65, 0, 0.1);
			}
		}
		
		&-form {
			background-color: rgba(255, 255, 255, 1);
			border-radius: 16rpx;
			padding: 32rpx;
			margin-top: 32rpx;
			
		    &-title {
				font-size: 26rpx;
				margin-bottom: 40rpx;
		    }
			
		    &-item {
				display: flex;
				justify-content: flex-start;
				align-items: center;
				font-size: 48rpx;
				
				&-label {
					font-weight: 600;
				}
				
		        &-input {
					margin-left: 22rpx;
		        }
		    }
			
		    &-line {
				margin: 26rpx 0;
				height: 1rpx;
				background-color: rgba(244, 244, 244, 1);
		    }
			
		    &-tip {
				font-size: 22rpx;
				color: rgba(153, 153, 153, 1);
		    }
		}
		
		&-submit {
			margin-top: 32rpx;
			height: 80rpx;
			border-radius: 40rpx;
			background: linear-gradient(90deg, #F27926 0%, #FF4100 100%);
			font-size: 26rpx;
			line-height: 80rpx;
			text-align: center;
			color: white;
		}
	}
}

.pw-result {
	background-image: url('/static/img/public-welfare/r-bg.png');
	background-repeat: no-repeat;
	background-size: 100% auto;
	width: 716rpx;
	height: 1102rpx;
	display: flex;
	flex-direction: column;
	align-items: center;
	
	&-user {
		margin: 460rpx 32rpx 0 32rpx;
		font-size: 32rpx;
		font-weight: 500;
	}
	
	&-desc {
		margin-top: 40rpx;
		padding: 0 100rpx;
		font-size: 26rpx;
		text-align: left;
		
		&-t {
			color: rgba(255, 65, 0, 1);
		}
	}
	
	&-tk {
		margin-top: 32rpx;
		padding: 0 100rpx;
		text-align: left;
	}
	
	&-rz {
		height: 160rpx;
		margin-top: 78rpx;
	}
}
</style>
