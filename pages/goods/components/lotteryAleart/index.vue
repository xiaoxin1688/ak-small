<template>
  <!-- 抽奖结果弹窗 -->
  <view class="aleart flex-col flex-center" v-if="aleartStatus" @touchmove.stop.prevent>
    <!-- 显示图片 -->
    <image :src="alData.image" class="w-180 h-180"></image>

    <!-- 显示中奖类型或奖品名称 -->
    <view class="fs-34 font-red fw-500 lh-48rpx mt-24"
          :class="theme ? 'font-num' : 'font-red'">
      {{ alData.type > 1 ? $t('恭喜你获得') : alData.name }}
    </view>

    <!-- 显示弹窗消息 -->
    <view class="fs-26 text--w111-333 lh-36rpx mt-24">{{ aleartData.msg }}</view>

    <!-- 领取按钮或确认按钮 -->
    <view class="btn flex-center fs-28 text--w111-fff mt-32" @tap="posterImageClose"
          :class="theme ? 'bg-gradient1' : 'bg-red-g'">
      {{ alData.type > 1 ? $t('立即领取') : $t('我知道了') }}
    </view>

    <!-- 关闭按钮 -->
    <text class="close iconfont icon-ic_close1" @click="posterImageClose"></text>

    <!-- 插槽，允许自定义底部内容 -->
    <slot name="bottom"></slot>
  </view>
</template>


<script>
	export default {
		data() {
			return {
				aleartData: {}
			}
		},
		props: {
			aleartType: {
				type: Number,
				default:0
			},
			alData: {
				type: Object,
				default:()=>{}
			},
			aleartStatus: {
				type: Boolean,
				default: false
			},
			theme:{
				type: Boolean,
				default: false
			}
		},
    watch: {
      // 监听aleartType的变化
      aleartType(type) {
        if (type === 1) {
          // 类型为1时，设置"暂无抽奖资格"的提示信息
          this.aleartData = {
            title: this.$t('暂无抽奖资格'),
            msg: "You do not have VIP privileges. Ways to get VIP",
            btn: this.$t('我知道了')
          };
        } else if (type === 2) {
          // 类型为2时，设置抽奖结果的提示信息
          this.aleartData = {
            title: this.$t('抽奖结果'),
            img: this.alData.image,
            msg: this.alData.prompt,
            btn: this.$t('好的'),
            type: this.alData.type
          };
        }
      },
			aleartStatus(status) {
				if (!status) {
					this.aleartData = {}
				}
			}
		},
		methods: {
			//隐藏弹窗
			posterImageClose(type) {
				this.$emit("close", false)
			},
		}

	}
</script>

<style lang="scss" scoped>
	.aleart {
		width: 480rpx;
		height: 544rpx;
		position: fixed;
		left: 50%;
		top: 50%;
		transform: translate(-50%,-50%);
		z-index: 9999;
		background-color: #fff;
		border-radius: 48rpx;
		background-image:url('../../static/alert_modal_bg.png');
		background-size:100%;
		background-repeat: no-repeat;
	}
	.aleart .close{
		position: absolute;
		left:50%;
		bottom:-100rpx;
		transform: translateX(-50%);
		color: #fff;
		font-size:50rpx;

	}
	.font-red{
		color: #e93323;
	}
	.btn{
		width: 280rpx;
		height: 80rpx;
		border-radius: 50rpx;
		color: #fff;
	}
	.bg-red-g{
		background: linear-gradient(90deg, #FF7931 0%, #E93323 100%);
	}
  .fs-34{
    font-size: 24rpx;
  }
</style>
