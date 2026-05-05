<template>
	<scroll-view class="scroll-view" scroll-y="true" @scroll="scrollView">
		<!-- #ifdef MP -->
		<NavBar :titleText="$t('会员码')"  :iconColor="iconColor" :textColor="iconColor" showBack :isScrolling="isScrolling">
		</NavBar>
		<!-- #endif -->
		<view class="wrapper">
			<view class="wrapper-content">
				<view class="header acea-row row-column row-center" :style="[headerStyle]"
					v-if="userInfo.member_func_status">
					<template v-if="userInfo.level_status">
						<view class="title" :style="{ color: currentLevel.color }">{{ $t('尊敬的') }} {{userInfo.level_name}} {{ $t('会员') }}</view>
<!--						<view class="progress-wrap acea-row row-center-wrapper" :style="{-->
<!--							color: colorToRgba(currentLevel.color||'', 0.8)-->
<!--						}">-->
<!--							<view class="">V{{currentLevel.grade || 0}}</view>-->
<!--							<view class="progress">-->
<!--								<view class="inner" :style="{-->
<!--									width: `${nextLevel > 0 ? (nowLevel.exp / nextLevel.exp_num * 100) : 100}%`,-->
<!--									background: colorToRgba(currentLevel.color||'', 0.8)-->
<!--								}"></view>-->
<!--							</view>-->
<!--							<view v-if="nextLevel">V{{nextLevel.grade}}</view>-->
<!--						</view>-->
<!--						<view class="info acea-row row-center-wrapper" :style="{-->
<!--							color: currentLevel.color-->
<!--						}">-->
<!--							<template v-if="nextLevel">-->
<!--                {{ 			$t('还需') }}-->
<!--								<text class="number" :style="{color: colorToRgba(currentLevel.color||'', 0.8)}">-->
<!--									{{nextLevel.exp_num >= nowLevel.exp ? $util.$h.Sub(nextLevel.exp_num, nowLevel.exp) : 0}}-->
<!--								</text>-->
<!--                {{$t('经验到下一级') }}-->

<!--							</template>-->
<!--							<template v-else>             {{$t('您已经是最高等级') }}</template>-->
<!--						</view>-->
					</template>
					<template v-else>
						<view class="title" :style="{ color: currentLevel.color }">{{ $t('尊敬的') }}{{userInfo.nickname}}</view>
						<navigator url="/pages/annex/vip_grade_active/index" hover-class="none" class="btn"
							:style="{ color: currentLevel.color }">
              {{ $t('免费激活等级，享更多权益') }}<text class="iconfont icon-ic_rightarrow"></text>
						</navigator>
					</template>
				</view>
				<view class="content relative">
					<!-- #ifdef H5 || MP -->
					<view v-if="toggleButtonShow"
						class="flex-center pr-16 pl-16 abs-rt top-44 fs-24 lh-50rpx toggle-btn" @click="toggleQRCode" style="right: 30%">
						<text class="iconfont icon-ic_switch mr-8 fs-26"></text>
						{{ isPay ? $t('会员码') : $t('付款码') }}

					</view>
          <view class="acea-row row-left-wrapper" style="margin-left: 20rpx" @click="toggleReflesh">
            <text class="iconfont icon-ic_Refresh"></text>
          </view>
					<!-- #endif -->
					<view class="acea-row row-center-wrapper h-380" style="margin-top: 100rpx;">
						<!-- #ifdef H5 -->

						<image v-if="isWeixin" v-show="!isPay" :src="qrc" class="qrcode"></image>
						<w-qrcode v-if="!isWeixin || isPay" :options="config.qrc"></w-qrcode>
						<!-- #endif -->
						<!-- #ifdef MP -->
						<w-qrcode v-if="isPay" :options="config.qrc"></w-qrcode>
						<image v-show="!isPay" :src="qrc" class="qrcode"></image>
						<!-- #endif -->
						<!-- #ifdef APP-PLUS -->
            <image  v-show="!isPay" :src="qrc" class="qrcode"></image>

            <w-qrcode v-if="isPay" :options="config.qrc"></w-qrcode>
<!--						<w-qrcode :options="config.qrc"></w-qrcode>-->
						<!-- #endif -->
					</view>

					<view class="codeNum acea-row row-center-wrapper">{{config.bar.code}}</view>
					<view class="balance-wrapper">
						<view class="balance acea-row row-column row-center-wrapper">
							<view class="">{{ $t('当前余额') }}<text class="iconfont" :class="[isEye?'icon-ic_Eyes':'icon-ic_eye']"
									@click="toggleEye"></text></view>
							<view class="number" v-if="isEye">
<!--                {{$t("元")}}{{userInfo.now_money}}-->
                <baseMoney :money="userInfo.now_money" symbolSize="48" integerSize="64" decimalSize="48" weight ></baseMoney>
              </view>
							<view class="number" v-else style="font-weight: 500;font-size: 48rpx;">******</view>
						</view>
						<view class="attribute acea-row row-center-wrapper" >
<!--							<view class="item" @click="goDetail(1)">-->
                <view class="item" @click="togglePopup" style="    margin-left: 60px;display: flex; align-items: center; padding: 5px;border:2px solid #996526 ">
                  <image src="../static/coupon.png" class="logo"  style="width: 30px;height: 30px;"/>
<!--								<view class="iconfont icon-ic_daituikuan1">-->

<!--                </view>-->
							  	<view style="padding-left: 10px">{{userInfo.couponCount}}{{ $t('张券') }}</view>
                  <baseMoney   style="padding-left: 10px" color="#e0a558" :money="couponPrice" symbolSize="32" integerSize="48" decimalSize="32" weight ></baseMoney>
							</view>
              <view class="item" >

<!--                <view class="">{{couponPrice}}</view>-->
              </view>
<!--							<view class="item" @click="goDetail(2)">-->
<!--								<view class="iconfont icon-ic_gold1"></view>-->
<!--								<view class="">{{userInfo.integral}} {{ $t('积分') }}</view>-->
<!--							</view>-->
							<view class="item" @click="goDetail(3)" v-if="userInfo.member_func_status">
								<view class="iconfont icon-ic_sale"></view>
								<view v-if="userInfo.level_status" class="">{{userInfo.vip_discount}} {{ $t('折') }}</view>
								<view v-else class="">{{ $t('暂无折扣') }}</view>
							</view>
						</view>
					</view>
				</view>
        <uni-popup ref="popup"  type="bottom" :show="showPopup" @close="togglePopup" >
          <view class="coupon-popup">
            <view class="coupon-detail" v-for='(item,index) in couponsList' :key="index">
              <view class="coupon-value">
                <text class="amount">
                  <BaseMoney v-if="item.coupon_type===1||item.coupon_type===3" :money="item.coupon_price" symbolSize="20" integerSize="36" isCoupon
                                                 :color="item.is_use ? '#cccccc' : item.receive_type === 4 ? '#FACC7D' : '#ffffff'"></BaseMoney></text>
                <text class="coupon-type">
                  <view v-if="item.coupon_type===2" class="SemiBold">{{ parseFloat(item.coupon_price)/10 }}
                    <text class="fs-28 pingfang pl-4">{{$t("折")}}</text></view>
                  <view class="pic-num" v-if="item.use_min_price > 0">
                    {{$t("满")}}{{item.use_min_price}}{{$t("可用")}}</view>
                  <view class="pic-num" v-else>{{$t("无门槛券")}}</view>
                </text>
              </view>
              <view class="coupon-info">
                <text class="title">{{ item.coupon_title }}</text>
                <text class="date-range">{{item.add_time}}-{{item.end_time}}</text>
                <text class="coupon-type">
                  <view v-if="item.applicable_type === 0">{{$t("通用优惠券")}}</view>
                  <view v-else-if="item.applicable_type === 1">{{$t("品类优惠券")}}</view>
                  <view v-else-if="item.applicable_type === 3">{{$t("品牌优惠券")}}</view>
                  <view v-else>{{$t("商品优惠券")}}</view>
                </text>
              </view>
              <view class="coupon-selection">
<!--                <view class="checkmark">-->
                  <view class="flex-center  fs-24 text--w111-999">
                    <text class="mr-10 fs-32 iconfont"
                          :class="[isUse===index ? 'icon-a-ic_CompleteSelect' : 'icon-ic_unselect']"
                          @click="toggleIsUseCoupon(item,index)"></text>
                  </view>️
<!--                </view>-->
              </view>
            </view>

            </view>
        </uni-popup>
			</view>

		</view>
	</scroll-view>
</template>

<script>
	// #ifdef MP
	import NavBar from '@/components/NavBar.vue'
	// #endif
	import {
		getUserInfo,
		getlevelInfo,
		getRandCode,
    userInfo
	} from '@/api/user.js';
  import {
    activityCodeApi, qrCodeApi
  } from '@/api/activity.js';
  import {getUserCoupons} from "@/api/api";
	export default {
		components: {
			// #ifdef MP
			NavBar,
			// #endif
		},
		data() {
			return {
				iconColor: '#FFFFFF',
				isScrolling: false,
				userInfo: {},
        couponPrice:0,
				VipList: [],
				currentLevel: {},
				nextLevel: null,
				nowLevel: {},
				isEye: true,
				config: {
					bar: {
						code: '',
						color: ['#000'],
						bgColor: '#FFFFFF', // 背景色
						width: 480, // 宽度
						height: 110 // 高度
					},
					qrc: {
						code: '',
						size: 380, // 二维码大小
						level: 3, //等级 0～4
						bgColor: '#FFFFFF', //二维码背景色 默认白色
						border: {
							color: ['#eee', '#eee'], //边框颜色支持渐变色
							lineWidth: 3, //边框宽度
						},
						color: ['#333', '#333'], //边框颜色支持渐变色
					}
				},
				qrc: '',
				isPay: false,
				isWeixin: true,
				//toggleButtonShow: false,
        toggleButtonShow: true,

        showPopup: false,
        couponsList:[],
        isUse:-1
			}
		},
		computed: {
			headerStyle() {
				let styleObject = {};
				if (this.nextLevel) {
					styleObject['background'] =
						`linear-gradient(91deg, ${this.colorToRgba(this.currentLevel.color||'', 0.05)} 0%, ${this.colorToRgba(this.currentLevel.color||'', 0.4)} 100%)`;
				}
				return styleObject;
			}
		},
		onLoad() {
			// #ifdef H5
		//	this.isWeixin = this.$wechat.isWeixin();
			//this.toggleButtonShow = this.isWeixin;
			// #endif
			// #ifdef MP
			this.toggleButtonShow = true;
			// #endif
			this.getCode();
			this.getUserInfo();
			this.activityCodeApi(0);
      this.getUseCoupons();
		},
		methods: {
      toggleReflesh(){
        this.activityCodeApi(0);
      },
      toggleIsUseCoupon(item,index) {
        console.log(item)
        this.isUse = index;
        this.couponPrice = item.coupon_price
        this.activityCodeApi(item.id);
        this.$refs.popup.close();
      },
      /**
       * 获取领取优惠券列表
       */
      getUseCoupons: function() {
        let that = this;

        getUserCoupons(0, {
          type: '',
          page: 1,
          limit: 100
        }).then(res => {
          res.data.forEach(item => {
            item.ruleShow = false;
            item.rules = item.rule ? item.rule.split('\n') : [];
          });

          that.couponsList = that.couponsList.concat(res.data);

        }).catch(err => {
        });
      },
      togglePopup() {
        this.isUse=-1;
        this.$refs.popup.open();
      },
      handleSelect(couponIndex) {
        this.selectedCoupon = couponIndex;
      },
			activityCodeApi(cid) {
        qrCodeApi({type:92,id:0,cid:cid}).then(res => {
					const {
						routineUrl,
						wechatUrl
					} = res.data;
					// #ifdef MP
					this.qrc = routineUrl;
					// #endif
					// #ifdef H5
					if (this.isWeixin) {
						this.qrc = wechatUrl;
					}
					// #endif
          // #ifdef APP-PLUS

            this.qrc = wechatUrl;
          // #endif
				});
			},
			goDetail(val) {
				if (val == 1) {
					uni.navigateTo({
						url: '/pages/users/user_coupon/index'
					})
				} else if (val == 2) {
					uni.navigateTo({
						url: '/pages/users/user_integral/index'
					})
				} else if (val == 3) {
					if (this.userInfo.level_status) {
						uni.navigateTo({
							url: '/pages/users/user_vip/index'
						})
					} else {
						uni.navigateTo({
							url: '/pages/annex/vip_grade_active/index'
						})
					}
				}
			},
			scrollView(e) {
				// #ifdef MP
				if (e.detail.scrollTop > 50) {
					this.isScrolling = true;
					this.iconColor = '#333333';
				} else if (e.detail.scrollTop < 50) {
					this.isScrolling = false;
					this.iconColor = '#FFFFFF';
				}
				// #endif
			},
			getCode() {
				getRandCode().then(res => {
					let code = res.data.code;
					this.config.bar.code = code;
					this.config.qrc.code = code;
				}).catch(err => {
					return this.$util.Tips(err);
				})
			},
			getUserInfo: function() {
				let that = this;
				userInfo().then(res => {
					that.userInfo = res.data
					that.config.bar.code = that.userInfo.bar_code;
					that.config.qrc.code = that.userInfo.bar_code;
					if (that.userInfo.member_func_status) {
						this.getlevelInfo();
					}
				});
			},
			getlevelInfo: function() {
				getlevelInfo().then(res => {
					const {
						level_info,
						level_list,
						task,
						user
					} = res.data;
					this.levelInfo = level_info;
					level_list.forEach(item => {
						switch (item.grade) {
							case 1:
								item.background = ['#091D2B', '#000F18'];
								break;
							case 2:
								item.background = ['#131A1D', '#040809'];
								break;
							case 3:
								item.background = ['#4B351C', '#14100C'];
								break;
							case 4:
								item.background = ['#1D172B', '#17151E'];
								break;
							case 5:
								item.background = ['#0F0D07', '#0F0D07'];
								break;
							default:
								break;
						}
					})
					this.VipList = level_list;
					const index = level_list.findIndex(item => item.grade == level_info.grade);
					if (index !== -1) {
						this.currentLevel = level_list[index];
					}
					this.nextLevel = level_list[index + 1];
					this.nowLevel = level_info;
				});
			},
			toggleEye() {
				this.isEye = !this.isEye;
			},
			colorToRgba(str, n) {
				// 十六进制颜色值的正则表达式
				const reg = /^#([0-9a-fA-f]{3}|[0-9a-fA-f]{6})$/;
				let sColor = str.toLowerCase();
				// 十六进制颜色转换为RGB格式
				if (sColor && reg.test(sColor)) {
					if (sColor.length === 4) {
						let sColorNew = '#';
						for (let i = 1; i < 4; i += 1) {
							sColorNew += sColor.slice(i, i + 1).concat(sColor.slice(i, i + 1));
						}
						sColor = sColorNew;
					}
					// 处理六位颜色值
					const sColorChange = [];
					for (let k = 1; k < 7; k += 2) {
						sColorChange.push(parseInt(`0x${sColor.slice(k, k + 2)}`, 16));
					}
					return `rgba(${sColorChange.join(',')}, ${n})`;
				}
				return sColor;
			},
			toggleQRCode() {
				this.isPay = !this.isPay;
			}

		},
	}
</script>

<style lang="scss" scoped>
	.scroll-view {
		position: absolute;
		top: 0;
		right: 0;
		bottom: 0;
		left: 0;
		background: linear-gradient(180deg, #1B1A17 0%, #141414 100%);

		.wrapper {
			padding: 94rpx 32rpx;
		}

		.wrapper-content {
			border-radius: 32rpx;
			background: #FFFFFF;
			overflow: hidden;
		}

		.header {
			height: 234rpx;
			border-radius: 32rpx 32rpx 0 0;
			background: linear-gradient(91deg, rgba(255, 162, 0, 0.05) 0%, rgba(255, 162, 0, 0.4) 100%);

			.title {
				text-align: center;
				font-weight: 600;
				font-size: 44rpx;
				line-height: 62rpx;
				color: rgba(128, 68, 0, 0.8);
			}

			.progress-wrap {
				margin-top: 14rpx;
				font-size: 22rpx;
				line-height: 30rpx;
				color: rgba(126, 75, 6, 0.8);
			}

			.progress {
				width: 360rpx;
				height: 8rpx;
				border-radius: 4rpx;
				margin: 0 16rpx;
				background: rgba(255, 255, 255, 0.4);
			}

			.inner {
				height: 8rpx;
				border-radius: 4rpx;
				background: rgba(126, 75, 6, 0.8);
			}

			.info {
				margin-top: 24rpx;
				font-size: 24rpx;
				line-height: 34rpx;
				color: #7E4B06;
			}

			.number {
				margin: 0 4rpx;
				font-family: SemiBold;
				font-size: 28rpx;
				color: rgba(126, 75, 6, 0.8);
			}

			.btn {
				margin-top: 18rpx;
				text-align: center;
				font-size: 30rpx;
				line-height: 42rpx;
				color: rgba(153, 101, 39, 0.7);

				.iconfont {
					margin-left: 4rpx;
					font-size: 32rpx;
				}
			}
		}

		.content {
			padding: 28rpx 0 0;
		}

		.codeNum {
			margin-top: 12rpx;
			letter-spacing: 3px;
			font-weight: 500;
			font-size: 28rpx;
			line-height: 40rpx;
			color: #333333;
		}

		.balance-wrapper {
			margin-top: 40rpx;
			background: #F9F9F9;
		}

		.balance {
			padding: 20rpx 0 20rpx;
			font-size: 24rpx;
			line-height: 34rpx;
			color: #999999;

			.iconfont {
				margin-left: 8rpx;
				font-size: 28rpx;
			}

			.number {
				margin-top: 20rpx;
				font-family: SemiBold;
				font-size: 56rpx;
				line-height: 56rpx;
				color: #333333;
			}
		}

		.attribute {
			padding-bottom: 48rpx;
			text-align: center;
			font-size: 24rpx;
			line-height: 34rpx;
			color: #666666;

			.item {
				margin-right: 123rpx;

				&:last-child {
					margin-right: 0;
				}
			}

			.iconfont {
				margin-bottom: 16rpx;
				font-size: 48rpx;
				color: #444444;
			}
		}
	}

	.qrcode {
		width: 380rpx;
		height: 380rpx;
	}

	.toggle-btn {
		border-radius: 25rpx 0 0 25rpx;
		background: #FFF3DC;
		color: #996526;
	}


  .coupon-popup {
    width: 100%;
    background-color: #F5F5F5;
    padding: 40rpx;
     height: 500rpx;

    border-top-left-radius: 48rpx;
    border-top-right-radius: 48rpx;
    gap: 20rpx;
    overflow-y: auto; /* 内容超出时垂直方向可滚动 */

  }
  .coupon-detail {

    /* Inside auto layout */
    flex: none;
    order: 2;

    width: 100%;
    background-color: #fff;
    padding: 10rpx;
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin: 20rpx 0 ;
    border-radius: 16rpx;
  }

  .coupon-value {
    width: 200rpx;
    background-color: #FACC7D;
    color: #fff;
    padding: 20rpx;
    border-radius: 20rpx;
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  .currency {
    font-size: 14px;
  }

  .amount {
    font-size: 24px;
    font-weight: bold;
  }

  .coupon-type {
    font-size: 20rpx;
    //color: #999999;
  }

  .coupon-info {
    display: grid;
    flex-grow: 1;
    margin-left: 20px;
    color: #333;

  }



  .date-range {

    font-size: 20rpx;
    color: #666666;
  }

  .coupon-selection {
    display: flex;
    align-items: center;
  }

  .checkmark {
    font-size: 24px;
    color: #ff4081;
    margin-left: 10px;
  }
</style>
