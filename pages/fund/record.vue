<template>
	<view class="page">
		<!-- 顶部导航栏 -->
		<view class="nav-bar">
			<view class="nav-left" @click="goBack()">
				<uni-icons type="back" size="16" color="#000" class="cursor-pointer"></uni-icons>
			</view>
			<view class="nav-title">{{$t("购买记录")}}</view>
			<view class="nav-right"></view>
		</view>

		<!-- 内容区域 -->
		<scroll-view scroll-y class="content-scroll">
			<!-- 2025.05.24 日期组 -->
			<view class="date-group">
<!--				<view class="date-header">-->
<!--					<view class="date-indicator"></view>-->
<!--					<text class="date-text">2025.05.24</text>-->
<!--				</view>-->

				<!-- 收益卡片列表 -->
				<view class="income-card cursor-pointer" v-for="(item, index) in interestList" :key="index">
					<view class="card-content">
						<view class="card-left">
							<view class="card-title">

                <text>{{ item.title }}</text>
                <text v-if="item.way===1" class="buy">{{$t("买入")}}</text>
                <text v-if="item.way===2" class="buy">{{$t("到期卖出")}}</text>
                <text v-if="item.way===3" class="buy">{{$t("追加")}}</text>
                <text v-if="item.way===4" class="buy">{{$t("结算")}}</text>
              </view>
							<view class="card-date">{{ item.created_at }}</view>
						</view>
						<view class="card-right">
							<text class="income-amount" v-if="item.way===1||item.way===2">{{ item.amount }}</text>
              <text class="income-amount-success" v-else>{{ item.amount }}</text>
						</view>
					</view>
				</view>
			</view>
      <view class="px-20 mt-20" v-if="interestList.length === 0">
        <emptyPage :title="$t('暂无记录～')" src="/statics/images/noOrder.gif"></emptyPage>
      </view>
		</scroll-view>

	</view>
</template>

<script>
	import {recordList} from "@/api/fund";
  import emptyPage from "@/components/emptyPage.vue";

  export default {
    components: {emptyPage},
		data() {
			return {
        deposit_id:'',
        page: 1,
        limit: 15,
        interestList:[]
			}
		},
    onLoad(e) {
      this.deposit_id = e.id
      this.getList()
    },
		methods: {
      getList(){
        recordList(this.deposit_id,{
          page:this.page,
          limit:this.limit
        }).then(res=>{
          this.interestList = res.data.list
        })
      },
			goBack() {
        uni.navigateTo({
          url: `/pages/fund/wallet`
        })
			}
		}
	}
</script>

<style scoped>
	page {
		height: 100%;
		background-color: #f5f5f5;
	}
</style>

<style lang="scss" scoped>
	.page {
		display: flex;
		flex-direction: column;
		height: 100%;
	}

	/* 导航栏样式 */
	.nav-bar {
		display: flex;
		align-items: center;
		height: 88rpx;
		padding: 0 30rpx;
		background-color: #f5f5f5;
	}

	.nav-left {
		width: 60rpx;
		display: flex;
		align-items: center;
	}

	.nav-title {
		flex: 1;
		text-align: center;
		font-size: 18px;
		font-weight: 500;
	}

	.nav-right {
		width: 60rpx;
	}

	/* 内容区域样式 */
	.content-scroll {
		flex: 1;
		overflow: auto;
	}

	/* 日期组样式 */
	.date-group {
		margin-bottom: 20rpx;
	}

	.date-header {
		display: flex;
		align-items: center;
		padding: 32rpx;
	}

	.date-indicator {
		width: 8rpx;
		height: 30rpx;
		background-color: #ff3b30;
		margin-right: 16rpx;
		border-radius: 4rpx;
	}

	.date-text {
		font-size: 16px;
		font-weight: 500;
		color: #333333;
	}

	/* 收益卡片样式 */
	.income-card {
		margin: 0 20rpx 20rpx;
		background-color: #ffffff;
		border-radius: 12rpx;
		overflow: hidden;
	}

	.card-content {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 30rpx;
	}

	.card-left {
		flex: 1;
	}

	.card-title {
		font-size: 11px;
		color: #333333;
		margin-bottom: 30rpx;
		font-weight: 400;
	}

	.card-date {
		font-size: 14px;
		color: #999999;
	}

	.card-right {
		display: flex;
		align-items: center;
	}

	.income-amount {
		font-size: 16px;
		color: #ff6b35;
		font-weight: 500;
	}
  .income-amount-success{
    font-size: 16px;
    color: #237a37e8;
    font-weight: 500;
  }
	.cursor-pointer {
		cursor: pointer;
	}
  .buy{

    justify-content: center;
    align-items: center;
    padding: 2px 10px;
    gap: 12px;
    width: 60px;
    height: 19px;
    color: #FFFFFF;
    //font-size: 12px;
    /* 渐变色1 主 */
    background: linear-gradient(90deg, #F27926 0%, #FF4100 100%);
    border-radius: 10px;
   margin-left: 10px;
  }
</style>
