<script>
import { HTTP_REQUEST_URL,SITE_NAME } from '@/config/app';
import dayjs from "@/plugin/dayjs/dayjs.min.js";
import {setVisit} from "@/api/user";
export default {
	inject: ['intoPage', 'tapQrCode', 'goMenuPage', 'goEdit', 'bindPhone'],
	props: {
    vipBrokerage: {
      type: Number,
      default: 0
    },
    brokeragePrice: {
      type: Number,
      default: 0
    },
    isShowMember: {
      type: Number,
      default: 0
    },
		userInfo: {
			type: Object,
			default: () => {}
		},
		property: {
			type: Array,
			default: () => []
		},
		// perShowType 0 手机号 1 ID
		perShowType: {
			type: Number,
			default: 0
		}
	},
  filters: {
    dateFormat: function(value) {
      return dayjs(value * 1000).format('YYYY-MM-DD HH:mm:ss');
    }
  },
	data() {
		return{
      site_name:SITE_NAME,
      localIsShowMember:this.isShowMember,
      localVipBrokerage:this.vipBrokerage,
      localBrokeragePrice:this.brokeragePrice,
      isShow:0,
			imgHost: HTTP_REQUEST_URL,
		}
	},
  methods: {
    jumpPromoter:function (){
      uni.navigateTo({
        url: '/pages/users/promoter-list/index?type=2'
      });
    },
    grapBrokerage:function (){
      uni.navigateTo({
        url: '/pages/activity/task/index'
      });
      return;
	 if(this.userInfo.is_task_work){

			  uni.navigateTo({
				url: '/pages/activity/promotion/index'
			  });
		  }else{
			  setVisit({
				url: '/pages/user/index',
				type:2
			  }).then((res) => {
				 if(res.status===200){

				   this.isShow = 1;
				   this.$util.Tips({
					 title: this.$t("领取成功")
				   });
				 }
			  });
		  }
      // uni.navigateTo({
      //   url: '/pages/activity/promotion/index'
      // });
      // setVisit({
      //   url: '/pages/user/index',
      //   type:2
      // }).then((res) => {
      //    if(res.status===200){
      //
      //      this.isShow = 1;
      //      this.$util.Tips({
      //        title: this.$t("领取成功")
      //      });
      //    }
      // });
    }
  },
};
</script>

<template>
  <view class="">
    <view class="acea-row row-middle user-wrapper relative">
      <!-- 头像 -->

      <image class="avatar" :class='userInfo.is_money_level?"border-F1BB0D":""' :src="userInfo.avatar" @click="goEdit"></image>
      <image src="@/static/images/king.png" class="w-36 h-36 absolute top-18 left-106" v-if="userInfo.is_money_level"></image>
      <view class="name-wrap">
        <view class="acea-row row-middle">
          <view class="name pl-12">{{ userInfo.nickname }}</view>
          <view v-if="userInfo.vip_name" class="flex-center min-w-52 pl-12 pr-12 h-26 bg-w111-FEF0D9 rd-50rpx fs-18 fw-500 text-w111-DFA541 ml-10 border-facc7d">
            <text class="iconfont icon-huiyuandengji fs-20 mr-4"></text>
            {{userInfo.vip_name}}
          </view>
        </view>

        <view class="bind-phone pl-12" v-if="!userInfo.phone" @tap="bindPhone">{{$t("绑定手机号")}}</view>
        <view class="phone pl-12" v-else>{{ perShowType ? 'ID：' + userInfo.uid : userInfo.phone }}</view>
        <view class="acea-row row-middle">
<!--          <view class="name">{{ userInfo.group_name_owner }}</view>-->
          <view @click="jumpPromoter" v-if="userInfo.group_name_owner" class="flex-center min-w-52 pl-12 pr-12 h-52 bg-w111-FEF0D9 rd-50rpx fs-24 fw-500 text-w111-DFA541 border-facc7d" >
<!--            <text class="iconfont icon-huiyuandengji fs-20 mr-4"></text>-->

            <image  src="../../../../static/images/group.png" style="width: 20px;height: 20px" ></image>
            {{userInfo.group_name_owner}}
          </view>
        </view>
      </view>
      <text class="iconfont icon-a-ic_QRcode fs-40" @click="tapQrCode"><text class="tips">{{$t("会员码")}}</text></text>
      <text class="iconfont icon-a-ic_setup1 fs-40 mx-34" @click="intoPage('/pages/users/user_set/index')"></text>
      <view class="iconfont icon-ic_message3 fs-40" @click="intoPage('/pages/users/message_center/index')">
        <uni-badge v-if="userInfo.service_num" absolute="rightTop" :custom-style="{background: 'var(--view-theme)',top:'-56rpx'}" :text="userInfo.service_num"></uni-badge>
      </view>
    </view>
    <view class="acea-row row-between promotion-wrapper">
      <view class="acea-row row-middle" v-for="(item, index) in property" @click="goMenuPage(item.url)" :key="index">
        <text>{{ $t(item.label) }}</text>
        <text class="value num-fa-semi" v-if="item.k==='now_money'">
          <baseMoney :symbol="false"  :money="item.value" symbolSize="20" integerSize="24" decimalSize="20" weight ></baseMoney>
<!--          <baseMoney v-if="site_name==='cheet'" :money="item.value" symbolSize="20" integerSize="24" decimalSize="20" weight ></baseMoney>-->
<!--          <view v-else style="color:#e0a558">-->
<!--             L{{item.value}}-->
<!--          </view>-->
        </text>
        <text class="value num-fa-semi" style="color: #ff448f" v-else>
          {{item.value}}
        </text>
      </view>
    </view>

    <!-- 会员 -->
    <view class="member-wrapper" v-show="userInfo.level_name">
      <view class="card">
        <view class="acea-row row-middle top">
          <view class="name-wrap">
            <view class="name">
              <text class="iconfont icon-ic_crown fs-31"></text>
              {{ userInfo.level_name }}
            </view>
            <view class="acea-row row-middle">
              <text class="number num-fa-semi">{{ userInfo.overdue_time|dateFormat }}</text>
            </view>
          </view>
          <text class="iconfont icon-ic_rightarrow fs-24 ml-20"></text>
        </view>

        <view class="acea-row row-middle row-between bottom" v-show="isShowMember===1">
<!--          <view class="acea-row">-->
<!--            <view class="text" v-if="this.userInfo.is_task_work===1">{{$t("可领取每日佣金")}}-->
<!--              -->
<!--              <baseMoney :money="localBrokeragePrice" symbolSize="16" integerSize="32" decimalSize="16" color="#7E4B06" weight></baseMoney> </view>-->
<!--            <view v-else>-->
<!--              {{$t("开启探索权限")}} <baseMoney money="7500" symbolSize="16" integerSize="32" decimalSize="16" color="#7E4B06" weight></baseMoney>  -->
<!--              {{$t("每日领取")}}-->
<!--            </view>-->
<!--          </view>-->
          <view class="button" v-show="isShow===1">{{$t("已领取")}}</view>
          <view class="button" @click="grapBrokerage" v-show="isShow===0&&this.userInfo.is_task_work===1">{{$t("领取")}}</view>
        </view>
      </view>
    </view>
  </view>
</template>


<style lang="scss" scoped>
.user-wrapper {
	padding: 40rpx 40rpx 40rpx 32rpx;

	.avatar {
		width: 136rpx;
		height: 136rpx;
		border-radius: 50%;
	}

	.name-wrap {
		flex: 1;
		padding: 0 24rpx;
		color: #333333;
		.iconfont{
			position: unset;
			margin-top: 0;
		}
	}
	.bind-phone {
		margin-top: 12rpx;
		background: #fff;
		border-radius: 30px;
		width: max-content;
		text-align: center;
		font-size: 20rpx;
		font-weight: 400;
		color: #333333;
		line-height: 28rpx;
		padding: 6rpx 16rpx;
	}
	.name {
		font-weight: 500;
		font-size: 32rpx;
		line-height: 44rpx;
	}

	.phone {
		margin-top: 10rpx;
		font-size: 24rpx;
		line-height: 34rpx;
    margin-bottom: 10rpx;
	}
	.tips::before {
		content: '';
		position: absolute;
		bottom: -6rpx;
		left: calc(50% - 6rpx);
		width: 0;
		height: 0;
		border-left: 6rpx solid transparent;
		border-right: 6rpx solid transparent;
		border-top: 6rpx solid #ffd89c; /* 修改颜色以改变三角形颜色 */
	}
	.tips {
		position: absolute;
		bottom: 100%;
		left: 50%;
		height: 28rpx;
		padding: 0 14rpx;
		border-radius: 14rpx;
		margin-bottom: 4rpx;
		background-color: #ffd89c;
		transform: translateX(-50%);
		white-space: nowrap;
		font-size: 16rpx;
		line-height: 28rpx;
		color: #9e5e1a;
	}

	.number {
		position: absolute;
		top: -8rpx;
		right: 0;
		min-width: 10rpx;
		height: 24rpx;
		padding: 0 6rpx;
		border: 2rpx solid var(--view-theme);
		border-radius: 12rpx;
		background-color: #ffffff;
		transform: translateX(50%);
		font-weight: 500;
		font-size: 18rpx;
		line-height: 24rpx;
		color: var(--view-theme);
	}
	.iconfont {
		position: relative;
		align-self: flex-start;
		margin-top: 22rpx;
	}
}
.promotion-wrapper {
	padding: 0 48rpx;
	font-size: 26rpx;
	line-height: 36rpx;
	color: #999999;

	.value {
		margin-left: 8rpx;
		font-family: SemiBold;
		font-size: 28rpx;
		color: #333333;
	}
}
.member-wrapper {
	margin: 28rpx 20rpx 20rpx;
	color: #7e4b06;

	.card {
		position: relative;
		border-radius: 32rpx;
		// margin-bottom: -28rpx; // 公告模块
		background: linear-gradient(-270deg, #f4dfaf 0%, #d0a15b 100%);

		.top {
			padding: 25rpx 35rpx;
		}

		.name-wrap {
			flex: 1;
			font-size: 19rpx;
			line-height: 26rpx;
		}

		.name {
			margin-bottom: 4rpx;
			font-weight: 700;
			font-size: 34rpx;
			line-height: 48rpx;

			.iconfont {
				margin-right: 12rpx;
				font-size: 36rpx;
			}
		}

		.icon-wrap {
			font-size: 18rpx;
			line-height: 26rpx;

			+ .icon-wrap {
				margin-left: 32rpx;
			}
		}

		.icon {
			width: 40rpx;
			height: 40rpx;
			border-radius: 50%;
			margin: 0 auto 6rpx;
			background-color: #eccd8b;
			text-align: center;
			line-height: 40rpx;

			.iconfont {
				font-size: 24rpx;
			}
		}

		.bottom {
			position: relative;
			padding: 17rpx 35rpx;
			font-size: 24rpx;
			.icon-list {
				display: flex;
				align-items: center;
				justify-content: center;
				margin-right: 22rpx;
				.img {
					width: 86rpx;
					height: 32rpx;
				}
			}
			&::before {
				content: '';
				position: absolute;
				top: 0;
				right: 35rpx;
				left: 35rpx;
				height: 1rpx;
				background-color: rgba(0, 0, 0, 0.08);
			}
		}

		.text {
		}

		.button {
			height: 48rpx;
			padding: 0 24rpx;
			border-radius: 24rpx;
			background-color: #eccd8b;
			font-weight: 500;
			line-height: 48rpx;
		}
	}

	.grow {
		padding: 50rpx 40rpx 20rpx;
		border-radius: 32rpx;
		background: linear-gradient(180deg, #faeed9 0%, #ffffff 100%);

		.text {
			flex: 1;
			padding-left: 16rpx;
		}
	}
}
</style>
