<template>
  <!-- 我的优惠券模块 -->
  <view :style="colorStyle">
    <view class="header">
      <!-- #ifdef H5 -->
      <view class="bg-top" >
        <view class="w-full bg-opacity" >
          <view class="w-full px-20 pl-20 h-80 flex-between-center">
            <text class="iconfont icon-ic_leftarrow fs-40" @tap="goPage('',3)"></text>
            <text class="fs-34 fw-500">{{ $t('优惠券') }}</text>
            <text></text>
          </view>
        </view>
      </view>
      <!-- #endif -->
      <view class="navbar acea-row">
        <view class="item acea-row row-center-wrapper" :class="{ on: navOn === 0 }" @click="onNav(0)">
          <view>{{$t("待使用")}}</view>
          <view>({{ not_used }} {{$t("张")}})</view>
        </view>
        <view class="item acea-row row-center-wrapper" :class="{ on: navOn === 1 }" @click="onNav(1)">
          <view>{{$t("已使用")}}</view>
          <view>({{ used }} {{$t("张")}})</view>
        </view>
        <view class="item acea-row row-center-wrapper" :class="{ on: navOn === 2 }" @click="onNav(2)">
          <view>{{$t("已失效")}}</view>
          <view>({{ expired }} {{$t("张")}})</view>
        </view>
      </view>
      <view class="subnavbar acea-row">
        <view class="shade">
          <image v-if="shadeLeft" src="../static/shade.png" class="img1"></image>
        </view>
        <scroll-view scroll-x="true" class="scroll-view acea-row row-middle" @scrolltolower="scrolltolower" @scrolltoupper="scrolltoupper" @scroll="scroll">
          <view class="acea-row row-middle" style="flex-wrap: nowrap;height: 100%;">
            <view class="item" :class="{ on: type === '' }" @click="onSubNav('')">
              <view class="inner flex-center">{{$t("全部")}}</view>
            </view>
            <view v-if="navOn == 0" class="item" :class="{ on: type == -1 }" @click="onSubNav(-1)">
              <view class="inner flex-center">{{$t("快过期")}}</view>
            </view>
            <view class="item" :class="{ on: type === 0 }" @click="onSubNav(0)">
              <view class="inner flex-center">{{$t("通用券")}}</view>
            </view>
            <view class="item" :class="{ on: type == 1 }" @click="onSubNav(1)">
              <view class="inner flex-center">{{$t("品类券")}}</view>
            </view>
            <view class="item" :class="{ on: type == 2 }" @click="onSubNav(2)">
              <view class="inner flex-center">{{$t("商品券")}}</view>
            </view>
            <view class="item" :class="{ on: type == 3 }" @click="onSubNav(3)">
              <view class="inner flex-center">{{$t("品牌券")}}</view>
            </view>
          </view>
        </scroll-view>
        <view class="shade">
          <image v-if="shadeRight" src="../static/shade.png" class="img"></image>
        </view>
      </view>
    </view>
    <view class="header-shadow"></view>
    <view class='coupon-list'>
      <view class="item" :class="{ gray: navOn }" v-for='(item,index) in couponsList' :key="index">
        <view class="item-box acea-row" :class="{svip: item.receive_type === 4}">
          <view class="moneyCon acea-row row-center-wrapper">
            <view class='money'>

              <BaseMoney v-if="item.coupon_type===1||item.coupon_type===3" :money="item.coupon_price" symbolSize="20" integerSize="36" isCoupon
                         :color="item.is_use ? '#cccccc' : item.receive_type === 4 ? '#FACC7D' : '#ffffff'"></BaseMoney>
              <view v-else-if="item.coupon_type===2" class="SemiBold">{{ parseFloat(item.coupon_price)/10 }}
                <text class="fs-28 pingfang pl-4">{{$t("折")}}</text></view>
              <view class="pic-num" v-if="item.use_min_price > 0">
                {{$t("满")}}{{item.use_min_price}}{{$t("可用")}}</view>
              <view class="pic-num" v-else>{{$t("无门槛券")}}</view>
            </view>
          </view>
          <view class="text acea-row row-column row-center">
            <view class='condition'>
              <view class="name line1">{{ item.coupon_title }}</view>
            </view>
            <view class='data acea-row row-between-wrapper' style="font-size: 18rpx">
              <view>{{item.add_time}}-{{item.end_time}}</view>
            </view>
            <view class="text-bottom acea-row row-middle">
              <view v-if="item.applicable_type === 0">{{$t("通用优惠券")}}</view>
              <view v-else-if="item.applicable_type === 1">{{$t("品类优惠券")}}</view>
              <view v-else-if="item.applicable_type === 3">{{$t("品牌优惠券")}}</view>
              <view v-else>{{$t("商品优惠券")}}</view>
              <view v-show="item.rule">丨</view>
              <view class="" v-show="item.rule" @click="openRule(index)">{{$t("查看用券规则")}}<text class="iconfont icon-ic_downarrow"></text></view>
            </view>
          </view>
          <view class="btn-box row-middle">

            <view class="btn disabled" v-if="navOn == 1">{{$t("已使用")}}</view>
            <view class="btn disabled" v-else-if="navOn == 2">{{$t("已失效")}}</view>
            <view class="btn" v-else @click="useCoupon(item)">{{$t("去使用")}}</view>
            <view class="btn "  v-if="item.coupon_type === 3  && item.status===' Not used ' "  @click="cashCoupon(item.id)">{{$t("提现")}}</view>
          </view>
        </view>
        <view class="rule-desc" v-if="item.ruleShow">
          <view v-for="(ruleItem, idx) in item.rules" :key="idx">{{ ruleItem }}</view>
        </view>
      </view>
    </view>
    <view class='px-20' v-if="!couponsList.length && !loading">
      <emptyPage :title="$t('暂无优惠券，去看点别的吧～')"></emptyPage>
    </view>
<!--    <view class="h-96 pl-32 pr-20 flex-between-center bg&#45;&#45;w111-fff fixed-bottom">-->
<!--      <checkbox-group @change="checkboxAllChange">-->
<!--        <checkbox value="all" :checked="!!isAllSelect" />-->
<!--        <text class="fs-26 text&#45;&#45;w111-333 lh-36rpx">{{$t("全选")}}</text>-->
<!--      </checkbox-group>-->
<!--      <view class="flex-y-center">-->
<!--        <view>-->
<!--          <view class="lh-40rpx text&#45;&#45;w111-333 fs-28">{{$t("合计")}}: <text class="fs-32 fw-600">￥1000</text>-->
<!--          </view>-->
<!--        </view>-->
<!--        <form @submit="subOrder">-->
<!--          <button class="w-186 h-72 rd-36rpx flex-center bg-color text&#45;&#45;w111-fff fs-26 fw-500 ml-20" formType="submit">{{$t("提现")}}</button>-->
<!--        </form>-->
<!--      </view>-->
<!--    </view>-->
    <home :isHide="homeHide" @homehide="onhomehide"></home>
  </view>
</template>

<script>
	import {
		getCouponsNum,
		getUserCoupons
	} from '@/api/api.js';
	import {
		toLogin
	} from '@/libs/login.js';
	import {
		mapGetters
	} from "vuex";
	import colors from '@/mixins/color.js';
	import emptyPage from '@/components/emptyPage.vue';
	import home from '@/components/home/index.vue';
	import {
		HTTP_REQUEST_URL
	} from '@/config/app';
	export default {
		components: {
			emptyPage,
			home
		},
		mixins: [colors],
		data() {
			return {
        isAllSelect: false, //全选
				couponsList: [],
				loading: false,
				isAuto: false, //没有授权的不会自动授权
				isShowAuth: false, //是否隐藏授权
				navOn: 0,
				type: '',
				page: 1,
				limit: 15,
				finished: false,
				imgHost: HTTP_REQUEST_URL,
				expired: 0,
				not_used: 0,
				used: 0,
				shadeRight: true,
				shadeLeft: true,
        homeHide: false,
        isCash:false,
			};
		},
		computed: mapGetters(['isLogin']),
		watch: {
			isLogin: {
				handler: function(newV, oldV) {
					if (newV) {
						// #ifdef H5 || APP-PLUS
						this.getUseCoupons();
						// #endif
					}
				},
				deep: true
			}
		},
		onLoad() {
			if (this.isLogin) {
				this.getCouponsNum();
				this.getUseCoupons();
			} else {
				toLogin()
			}
		},
		onShow() {
			uni.removeStorageSync('form_type_cart');
		},
		onReachBottom() {
			this.getUseCoupons();
		},
    onPageScroll() {
			this.homeHide = true;
		},
		methods: {
      goPage(url, type){
        if(type == 1){
          uni.navigateTo({
            url
          })
        }else if(type == 3){
          this.$util.backPage();
        }
      },
      cashCoupon: function (id) {
        if (this.isCash) {
          return; // 防止重复点击
        }

        this.isCash = true; // 锁定按钮

        uni.showToast({
          title: 'Processing...',
          icon: 'loading',
          duration: 2000,
        });

        getCouponsNum(id)
            .then((res) => {
              if (res.status === 200) {
                uni.showToast({
                  title: res.msg,
                  icon: 'success',
                });

                setTimeout(() => {
                  window.location.reload();

                  this.getCouponsNum();
                  this.getUseCoupons();
                }, 1000);
              } else {
                uni.showToast({
                  title: res.msg,
                  icon: 'none',
                });

                // 延迟恢复按钮状态
                setTimeout(() => {
                  this.isCash = false;
                }, 2000); // 2秒后解锁
              }
            })
            .catch((error) => {
              console.error('Error:', error);

              uni.showToast({
                title: 'Network error. Please try again.',
                icon: 'none',
              });

              // 延迟恢复按钮状态
              setTimeout(() => {
                this.isCash = false;
              }, 2000); // 2秒后解锁
            });
      },


      subOrder:function (event){

      },
      checkboxAllChange: function(event) {
        // let value = event.detail.value;
        // if (value.length > 0) {
        //   this.setAllSelectValue(1)
        // } else {
        //   this.setAllSelectValue(0)
        // }
      },
			getCouponsNum() {
				getCouponsNum().then(res => {
					this.used = res.data.used;
					this.not_used = res.data.not_used;
					this.expired = res.data.expired;
				});
			},
			onNav: function(type) {
				this.navOn = type;
				this.onSubNav('')
			},
			onSubNav(type) {
				this.type = type;
				this.couponsList = [];
				this.page = 1;
				this.finished = false;
				this.getUseCoupons();
			},
			useCoupon(item) {
				let url = '';
				// 通用券
				if (item.category_id == 0 && item.product_id == '' && item.brand_id == 0) {
					url = '/pages/goods/goods_list/index?title=Default'
				}
				// 品类券
				if (item.category_id != 0) {
					if (item.category_type == 1) {
						url = '/pages/goods/goods_list/index?cid=' + item.category_id + '&title=' + item.category_name
					} else {
						url = '/pages/goods/goods_list/index?sid=' + item.category_id + '&title=' + item.category_name
					}
				}
				//商品券
				if (item.product_id != '') {
					let arr = item.product_id.split(',');
					let num = arr.length;
					if (num == 1) {
						url = '/pages/goods_details/index?id=' + item.product_id
					} else {
						url = '/pages/goods/goods_list/index?productId=' + item.product_id + '&title=Default'
					}
				}
				//品牌券
				if (item.brand_id != 0) {
					url = '/pages/goods/goods_list/index?brandId=' + item.brand_id + '&title=Default'
				}
        url ='/pages/store_list/index'
        uni.reLaunch({url:url});
				// uni.navigateTo({
				// 	url: url
				// });
			},
			/**
			 * 授权回调
			 */
			onLoadFun: function() {
				this.getUseCoupons();
				this.isShowAuth = false;
			},
			// 授权关闭
			authColse: function(e) {
				this.isShowAuth = e
			},
			/**
			 * 获取领取优惠券列表
			 */
			getUseCoupons: function() {
				let that = this;
				if (that.loading || that.finished) {
					return;
				}
				that.loading = true;
				uni.showLoading({
					title: this.$t('正在加载')
				});
				getUserCoupons(this.navOn, {
					type: this.type,
					page: this.page,
					limit: this.limit
				}).then(res => {
					that.loading = false;
					uni.hideLoading();
					res.data.forEach(item => {
						item.ruleShow = false;
						item.rules = item.rule ? item.rule.split('\n') : [];
					});

					that.couponsList = that.couponsList.concat(res.data);
					that.finished = res.data.length < that.limit;
					that.page += 1;
				}).catch(err => {
					that.loading = false;
					uni.showToast({
						title: err,
						icon: 'none'
					});
				});
			},
			openRule(index) {
				this.couponsList[index].ruleShow = !this.couponsList[index].ruleShow
			},
			scrolltolower() {
				this.$nextTick(() => {
					this.shadeRight = false
				})
			},
			scrolltoupper() {
				this.$nextTick(() => {
					this.shadeLeft = false
				})
			},
			scroll(event) {
				this.$nextTick(() => {
					this.shadeRight = true
					this.shadeLeft = true
				})
			},
      onhomehide() {
				this.homeHide = false;
			}
		}
	}
</script>


<style lang="scss" scoped>
	.money {
		display: flex;
		flex-direction: column;
		justify-content: center;
	}

	.pic-num {
		color: #ffffff;
		font-size: 24rpx;
	}

	.coupon-list .item .text .condition {
		display: flex;
		align-items: center;
	}

	.coupon-list .item .text .condition .name {
		font-size: 28rpx;
		line-height: 40rpx;
		font-weight: 500;
		width: 210rpx;
	}

	.coupon-list .item .text .condition .pic {
		width: 30rpx;
		height: 30rpx;
		display: block;
		margin-right: 10rpx;
		display: inline-block;
		vertical-align: sub;
	}

	.condition .line-title {
		/* width: 70rpx; */
		padding: 0 12rpx;
		height: 32rpx !important;
		/* #ifndef APP */
		line-height: 28rpx;
		/* #endif */
		/* #ifdef APP */
		line-height: 30rpx;
		/* #endif */
		text-align: center;
		box-sizing: border-box;
		background: var(--view-minorColorT);
		border: 1px solid var(--view-theme);
		opacity: 1;
		border-radius: 20rpx;
		font-size: 18rpx !important;
		color: var(--view-theme);
		margin-right: 12rpx;
		text-align: center;
		display: inline-block;
		vertical-align: middle;
	}

	.condition .title {
		vertical-align: middle;
	}

	.condition .line-title.bg-color-huic {
		border-color: #BBB !important;
		color: #bbb !important;
		background-color: #F5F5F5 !important;
	}

	.header-shadow {
		height: 194rpx;
	}

	.header {
		position: fixed;
		top: 0;
		left: 0;
		width: 100%;
		background-color: #FFFFFF;
		z-index: 9;
	}

	.subnavbar {
		height: 92rpx;

		.scroll-view {
			flex: 1;
			min-width: 0;
			white-space: nowrap;
		}

		.shade {
			position: relative;
			width: 40rpx;

			.img {
				position: absolute;
				top: 0;
				left: 0;
				width: 18rpx;
				height: 100%;
				transform: translateX(-50%);
			}

			.img1 {
				position: absolute;
				top: 0;
				right: 0;
				width: 18rpx;
				height: 100%;
				transform: translateX(50%);
			}
		}

		.item {
			flex-shrink: 0;
			width: 120rpx;
			height: 52rpx;
			border-radius: 26rpx;
			margin-left: 22rpx;
			background: #F5F5F5;
			text-align: center;
			font-size: 16rpx;
			color: #666666;

			&:first-child {
				margin-left: 0;
			}

			.inner {
				height: 52rpx;
				border: 1rpx solid transparent;
				border-radius: 26rpx;
				background: rgba(255, 255, 255, 0);
				background-clip: content-box;
				transform: rotateZ(360deg);
			}

			&.on {
				background: var(--view-theme);
				color: var(--view-theme);

				.inner {
					background-color: rgba(255, 255, 255, 0.9);
				}
			}
		}
	}

	.navbar {
		height: 82rpx;

		.item {
			flex: 1;
			position: relative;
			font-size: 26rpx;
			color: #666666;

			.number {
				height: 34rpx;
				padding: 0 16rpx;
				border-radius: 17rpx;
				margin-top: 8rpx;
				background-color: transparent;
				font-size: 24rpx;
				line-height: 34rpx;
				color: #666666;
			}

			&.on {
				font-weight: 500;
				font-size: 28rpx;
				color: var(--view-theme);

				.number {
					background-color: var(--view-theme);
					color: #FFFFFF;
				}
			}
		}
	}

	.coupon-list {
		padding: 0 20rpx;
		margin-top: 80rpx;

		.item {
			height: auto;
			background: none;
		}

		.item-box {
			height: 170rpx;
			border-radius: 24rpx;
			background: #FFFFFF;
		}

		.moneyCon {
			border-radius: 24rpx 0 0 24rpx;
			background: linear-gradient(270deg, var(--view-gradient) 0%, var(--view-theme) 100%);
			color: #FFFFFF;
		}

		.money {
			position: relative;
			background-image: radial-gradient(circle at left, #F5F5F5 16rpx, transparent 0);
			color: #FFFFFF;
			font-size: 52rpx;
			font-family: Regular;

			&::after {
				content: "";
				position: absolute;
				top: 0;
				bottom: 0;
				right: 0;
				width: 6rpx;
				background-image: radial-gradient(circle at 6rpx, #FFFFFF 6rpx, transparent 6rpx);
				background-size: 6rpx 18rpx;
			}
		}

		.pic-num {
			margin-top: 8rpx;
			font-weight: 400;
			font-size: 22rpx;
			line-height: 28rpx;
		}

		.text-bottom {
			margin-top: 20rpx;
			font-size: 20rpx;
			line-height: 28rpx;
			color: #999999;

			.iconfont {
				margin-left: 6rpx;
				font-size: 20rpx;
			}
		}

		.btn-box {
			padding: 0 20rpx;
		}

		.btn {
      margin: 10px;
			height: 52rpx;
			padding: 0 24rpx;
			border-radius: 26rpx;
			background-color: var(--view-minorColorT);
			font-weight: 500;
			font-size: 18rpx;
			line-height: 52rpx;
			color: var(--view-theme);
		}

		.disabled {
			background-color: #ccc;
			color: #fff;
		}

		.rule-desc {
			padding: 42rpx 24rpx 24rpx;
			border-radius: 0 0 24rpx 24rpx;
			background: linear-gradient(180deg, #F7F7F7 0%, #FFFFFF 100%);
			font-size: 20rpx;
			line-height: 28rpx;
			color: #999999;
		}

		.gray {
			.moneyCon {
				background: #CCCCCC;
			}

			.item-right {
				background-color: #CCCCCC;
				color: #FFFFFF;
			}
		}
	}

	.svip .btn {
		background: linear-gradient(90deg, #584834 0%, #32302D 100%);
		color: #FACC7D;
	}

	.svip .moneyCon {
		background: linear-gradient(90deg, #584834 0%, #32302D 100%);
		color: #FACC7D;
	}

	.svip .pic-num {
		color: #FACC7D;
	}
  .fixed-bottom {
    position: fixed;
    bottom: 0;
    left: 0;
    width: 100%;
    padding-left: 32px; /* 与 pl-32 类一致 */
    padding-right: 20px; /* 与 pr-20 类一致 */
    background-color: #ffffff; /* 与 bg--w111-fff 类一致 */
    display: flex;
    align-items: center;
    justify-content: space-between;
    z-index: 10; /* 确保位于其他内容之上 */
    box-shadow: 0 -2px 10px rgba(0, 0, 0, 0.1); /* 底部阴影 */
  }
</style>
