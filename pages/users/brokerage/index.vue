<template>
	<view :style="colorStyle">
		<view class='bill-details'>
				    <!-- #ifdef H5 -->
			<view class='nav acea-row'>
               <view class='item'>{{$t("佣金记录")}}</view>
<!--				<view class='item' :class='type==0 ? "on":""' @click='changeType(0)'>全部</view>-->
<!--				<view class='item' :class='type==1 ? "on":""' @click='changeType(1)'>消费</view>-->
<!--				<view class='item' :class='type==2 ? "on":""' @click='changeType(2)'>充值</view>-->
			</view>
			  <!-- #endif -->
			<view class='sign-record' style="    margin-top: 10px;">
				<view class='list'>
					<view class='item'>
<!--						<view class='data'>{{item.time}}</view>-->
						<view class='listn'>
							<view class='itemn acea-row row-between-wrapper' v-for="(vo,indexn) in userBillList" :key="indexn">
								<view style="width: 250px;padding: 0 10px">
<!--									<view class='name line1' v-if="vo.uid===uid">-->
<!--                    每日佣金-->
<!--                  </view>-->
                  <view class='name line1' v-if="vo.brokerage_type===1">
                    {{$t("下级会员")}} {{vo.nickname}}   {{$t("购买会员返佣金")}}
                  </view>
                  <view class='name line1' v-else-if="vo.brokerage_type===2">
                    {{$t("下级群成员")}} {{vo.nickname}} {{$t("购买会员返佣金")}}
                  </view>
                  <view class='name line1' v-else-if="vo.brokerage_type===3">
                    {{$t("下级群成员")}} {{vo.nickname}} {{$t("购买产品返佣金")}}
                  </view>
                  <view class='name line1' v-else-if="vo.brokerage_type===4">
                     {{vo.nickname}} {{$t("下级完成任务返用")}}
                  </view>
                  <view class='name line1' v-else>
                    <view class='name line1' v-if="vo.uid===uid"> {{$t("每日佣金返佣")}}</view>
                    <view class='name line1' v-else>
                      {{$t("下级会员")}} {{vo.nickname}} {{$t("每日佣金返佣")}}
                    </view>
                  </view>

									<view>{{vo.update_member_time}}</view>
                </view>
								<view class='num' v-if="vo.uid===uid">+{{vo.brokerage_pice}}</view>
                <view class='num' v-if="vo.one_uid===uid">+{{vo.one_brokerage}}</view>
                <view class='num' v-if="vo.two_uid===uid">+{{vo.two_brokerage}}</view>
                <view class='num' v-if="vo.three_uid===uid">+{{vo.three_brokerage}}</view>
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
				limit: 15,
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
				moneyList({
					page: page,
					limit: limit
				},that.type).then(res => {
          that.uid = res.data.uid
          that.userBillList = that.$util.SplitArray(res.data.list, that.userBillList);
					let loadend = res.data.list.length < that.limit;
					that.loadend = loadend;
					that.loadTitle = loadend ? this.$t('没有更多内容啦~') : this.$t('加载更多');
					that.page += 1;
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
		margin: 0 30rpx;
		height: 150rpx;

	}
	.sign-record .list .item .listn .itemn:nth-last-child(1){
		border-bottom: 0;
	}
	.sign-record .list .item .listn .itemn .name{
    width: 220px;
		color: #333;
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
		font-size: 28rpx;
		color: #333;
	}

	.bill-details .nav .item.on {
		color: var(--view-theme);
		/* border-bottom: 3rpx solid var(--view-theme); */
		font-size: 30rpx;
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
