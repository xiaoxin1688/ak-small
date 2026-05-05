<template>
	<view :style="colorStyle">
		<view class='bill-details'>
				    <!-- #ifdef H5 -->
			<view class='nav acea-row'>
               <view class='item'>{{$t("任务记录")}}</view>
<!--				<view class='item' :class='type==0 ? "on":""' @click='changeType(0)'>全部</view>-->
<!--				<view class='item' :class='type==1 ? "on":""' @click='changeType(1)'>消费</view>-->
<!--				<view class='item' :class='type==2 ? "on":""' @click='changeType(2)'>充值</view>-->
			</view>
			  <!-- #endif -->
			<view class='sign-record' >
				<view class='list'>
					<view class='item' v-for="(vo,indexn) in userBillList" :key="indexn">
<!--						<view class='data'>{{item.time}}</view>-->
						<view class='listn' style="    margin: 10px;">
							<view class='itemn acea-row row-between-wrapper' >
								<view style="width: 250px;padding: 10px 10px">
                  <view class='name line1'>
                    {{$t("任务名称")}}: {{vo.taskname}}
                  </view>

                  <view class='name line1'>
                    {{$t("任务说明")}}: {{vo.mission}}

                  </view>
                  <view class='name line1'>  {{$t("完成时间")}}: {{vo.end_time}}</view>
                </view>
								<view class='num' >+
                  <baseMoney :money="vo.award" color='#00B42A' symbolSize="24" integerSize="40" decimalSize="24" weight></baseMoney>

                </view>

							</view>
						</view>
					</view>
				</view>
				<view class='loadingicon acea-row row-center-wrapper' v-if="userBillList.length>0">
					<text class='loading iconfont icon-jiazai' :hidden='loading==false'></text>{{loadTitle}}
				</view>
				<view class="px-20 mt-20" v-if="userBillList.length == 0">
          <emptyPage :title="$t('暂无记录～')" src="/statics/images/noOrder.gif"></emptyPage>
				</view>
			</view>
		</view>
		<home :isHide="homeHide" @homehide="onhomehide"></home>

  </view>
</template>

<script>
	import {
		getCommissionInfo,
		moneyList
	} from '@/api/user.js';
	import {
		toLogin
	} from '@/libs/login.js';
	import {
		mapGetters
	} from "vuex";
	import emptyPage from '@/components/emptyPage.vue';
	import colors from "@/mixins/color";
	import home from '@/components/home/index.vue';
  import dayjs from "@/plugin/dayjs/dayjs.min.js";
  import {getMissionTaskListApi} from "@/api/task";
	export default {
		components: {
			emptyPage,
			home
		},
		mixins: [colors],
    filters: {
      dateFormat: function(value) {
        return dayjs(value * 1000).format('YYYY-MM-DD');
      }
    },
		data() {
			return {
        uid:0,
				loadTitle: this.$t('加载更多'),
				loading: false,
				loadend: false,
				page: 1,
				limit: 10,
				type: 0,
				userBillList: [],
				times:[],
				isAuto: false, //没有授权的不会自动授权
				isShowAuth: false, //是否隐藏授权
        homeHide: false
			};
		},
		computed: mapGetters(['isLogin']),
		onShow() {
			uni.removeStorageSync('form_type_cart');
			if (this.isLogin) {
				this.getUserBillList();
			} else {
				toLogin()
			}
		},
		/**
		 * 生命周期函数--监听页面加载
		 */
		onLoad: function(options) {
			this.type = options.type || 0;
		},
		/**
		 * 页面上拉触底事件的处理函数
		 */
		onReachBottom: function() {
			this.getUserBillList();
		},
    onPageScroll() {
			this.homeHide = true;

		},
		methods: {
			/**
			 * 授权回调
			 */
			onLoadFun: function() {
				this.getUserBillList();
				this.isShowAuth = false;
			},
			// 授权关闭
			authColse: function(e) {
				this.isShowAuth = e
			},
			/**
			 * 获取账户明细
			 */
			getUserBillList: function() {

				let that = this;
				let page = that.page;
				let limit = that.limit;
				if (that.loading) return;
				if (that.loadend) return;
				that.loading = true;
				that.loadTitle = '';
				getMissionTaskListApi({
					page: page,
					limit: limit
				},that.type).then(res => {

          that.userBillList = that.$util.SplitArray(res.data.data, that.userBillList);
          that.$set(that, 'userBillList', that.userBillList);
					let loadend = res.data.data.length < that.limit;
					that.loadend = loadend;
					that.loadTitle = loadend ? this.$t('没有更多内容啦~') : this.$t('加载更多');
					that.page =that.page+ 1;
					that.loading = false;
				}).catch(err=>{
					that.loading = false;
					that.loadTitle =this.$t('加载更多');
				})
			},
			// getUserBillList: function() {
			// 	let that = this;
			// 	if (that.loadend) return;
			// 	if (that.loading) return;
			// 	that.loading = true;
			// 	that.loadTitle = "";
			// 	let data = {
			// 		page: that.page,
			// 		limit: that.limit
			// 	}
			// 	getCommissionInfo(data, that.type).then(function(res) {
			// 		let list = res.data,
			// 			loadend = list.length < that.limit;
			// 		that.userBillList = that.$util.SplitArray(list, that.userBillList);
			// 		that.$set(that, 'userBillList', that.userBillList);
			// 		that.loadend = loadend;
			// 		that.loading = false;
			// 		that.loadTitle = loadend ? "没有更多内容啦~" : "加载更多";
			// 		that.page = that.page + 1;
			// 	}, function(res) {
			// 		that.loading = false;
			// 		that.loadTitle = '加载更多';
			// 	});
			// },
			/**
			 * 切换导航
			 */
			changeType: function(type) {
				this.type = type;
				this.loadend = false;
				this.page = 1;
				this.times = [];
				this.$set(this, 'userBillList', []);
				this.getUserBillList();
			},
      onhomehide() {
				this.homeHide = false;
			}
		}
	}
</script>

<style scoped lang='scss'>
	.sign-record .list .item .data{
		color: #999;
	}
	.sign-record .list .item .listn{
		width: 710rpx;
		margin: 0 auto;
		border-radius: 24rpx;
	}
	.sign-record .list .item .listn .itemn{
		padding: 0;
		margin: 0 10rpx;
		height: 200rpx;

	}
	.sign-record .list .item .listn .itemn:nth-last-child(1){
		border-bottom: 0;
	}
	.sign-record .list .item .listn .itemn .name{
    width: 220px;
		color: #333;
    font-size: 24rpx;
	}
	.sign-record .list .item .listn .itemn .num{
		color: #333333;
		font-family: 'Regular';
	}
	.bill-details .nav {
		background-color: #fff;
		height: 80rpx;
		width: 100%;
		line-height: 80rpx;
	}

	.bill-details .nav .item {
		flex: 1;
		text-align: center;
		font-size: 20rpx;
		color: #333;
	}

	.bill-details .nav .item.on {
		color: var(--view-theme);
		/* border-bottom: 3rpx solid var(--view-theme); */
		font-size: 20rpx;
		position: relative;
	}
	.bill-details .nav .item.on::after{
		position: absolute;
		width: 64rpx;
		height: 6rpx;
		border-radius: 20px;
		content: ' ';
		background: var(--view-theme);
		bottom: 0;
		left:50%;
		margin-left: -32rpx;
	}
</style>
