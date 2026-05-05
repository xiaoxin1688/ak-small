<template>
	<view class="b-navbar" :style="navStyle">
		<view class="b-navbar-back" @click="handleBack()">
			<uni-icons type="back" size="16" color="#000000"></uni-icons>
		</view>
		<view class="b-navbar-title" :style="titleStyle">{{ title }}</view>
		<view class="b-navbar-item">
			<slot name="right"></slot>
		</view>
	</view>
</template>

<script>
	export default {
		props: {
			navStyle: {
				type: Object,
				default: () => {}
			},
			title: {
				type: String,
				default: ''
			},
			titleStyle: {
				type: Object,
				default: () => {}
			}
		},
		data() {
			return {
				
			}
		},
		methods: {
			handleBack() {
				uni.navigateBack()
			}
		}
	}
</script>

<style lang="scss" scoped>
.b-navbar {
	display: flex;
	justify-content: space-between;
	align-items: center;
	height: 96rpx;
	padding: 0 32rpx;
	width: 750rpx;
	
	&-back {
		height: 64rpx;
		width: 64rpx;
		border-radius: 50%;
		background-color: white;
		display: flex;
		justify-content: center;
		align-items: center;
	}
	
	&-title {
		font-size: 32rpx;
	}
	
	&-item {
		min-width: 64rpx;
		height: 96rpx;
		display: flex;
		justify-content: flex-start;
		align-items: center;
	}
}
</style>
