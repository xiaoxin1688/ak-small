<template>
	<view class="svip">
    <!-- #ifdef H5 -->
    <view class="bg-top" >
      <view class="w-full bg-opacity" >
        <view class="w-full px-20 pl-20 h-80 flex-between-center" >
          <text class="iconfont icon-ic_leftarrow fs-40" style="color: #252222"  @tap="reback"></text>
          <text class="fs-34 fw-500">{{$t('SVIP会员')}}</text>
          <text></text>
        </view>
      </view>
    </view>
    <!-- #endif -->
<!--		<uni-nav-bar :border="false" left-icon="left" title="SVip Member" @clickLeft="reback" ></uni-nav-bar>-->
		<view class="svip-list">
			<view class="svip-list-item" v-for="(item, index) in list" :key="index" v-if="item.is_show">
				<view class="svip-list-item-info" >
          <image v-if="SITE_NAME!=='cheet'" class="svip-list-item-info-bg" :src="'/static/images/svip/'+(index+1)+'.png'"></image>
          <image v-else class="svip-list-item-info-bg" :src="'/static/images/svip/cheetah/'+(item.title==='Trial member'?'C1':item.title)+'.png'"></image>
					<view class="svip-list-item-info-box">
						<view class="svip-list-item-info-box-title">
							<view class="svip-list-item-info-box-title-text">
								<text class="svip-list-item-info-box-title-text-w0" v-if="index===0" :style="{
									backgroundImage: '-webkit-linear-gradient(128.66deg, #C6C8D3 4.44%, #768CB2 50%, #8B8DC7 95.56%)'
								}">{{ item.title }}</text>
                <text class="svip-list-item-info-box-title-text-w0" v-if="index===1" :style="{
									backgroundImage: '-webkit-linear-gradient(128.66deg, #F5D2AE 4.44%, #F09C39 50%, #F4CD55 95.56%)'
								}">{{ item.title }}</text>
                <text class="svip-list-item-info-box-title-text-w0" v-if="index===2" :style="{
									backgroundImage: '-webkit-linear-gradient(128.66deg, #F3C59B 4.44%, #FB8880 50%, #FEA6DD 95.56%)'
								}">{{ item.title }}</text>
                <text class="svip-list-item-info-box-title-text-w0" v-if="index===3" :style="{
									backgroundImage: '-webkit-linear-gradient(128.66deg, #84CCFA 4.44%, #6C9EE8 50%, #8EBDED 95.56%)'
								}">{{ item.title }}</text>
								<text class="svip-list-item-info-box-title-text-w">{{ item.title }}</text>
							</view>
              <view class="svip-list-item-info-box-title-desc" v-if="index===0" :style="{
    background: 'linear-gradient(to right, rgba(140, 159, 191, 0.5), rgba(154, 158, 206, 0.5))'
}">{{ $t("有效期(天)") }} {{item.vip_day}}</view>
              <view class="svip-list-item-info-box-title-desc" v-if="index===1" :style="{
    background: 'linear-gradient(to right, rgba(242, 172, 78, 0.5), rgba(245, 210, 96, 0.5))'
}">{{ $t("有效期(天)") }} {{item.vip_day}}</view>
              <view class="svip-list-item-info-box-title-desc" v-if="index===2" :style="{
    background: 'linear-gradient(to right, rgba(248, 154, 143, 0.5), rgba(250, 176, 216, 0.5))'
}">{{ $t("有效期(天)") }} {{item.vip_day}}</view>
              <view class="svip-list-item-info-box-title-desc" v-if="index===3" :style="{
    background: 'linear-gradient(to right, rgba(128, 173, 236, 0.5), rgba(155, 198, 240, 0.5))'
}">{{ $t("有效期(天)") }} {{item.vip_day}}</view>
						</view>
						<view class="svip-list-item-info-box-pro" style="display: table-row">
              <view style="display: flex">
                <view class="svip-list-item-info-box-pro-item">
                  <view class="svip-list-item-info-box-pro-item-value">
                    <baseMoney :money="item.rebate" symbolSize="30" integerSize="36" decimalSize="30" color="#7E4B06" weight></baseMoney>
                  </view>
                  <view class="svip-list-item-info-box-pro-item-label">{{$t("日收入")}}</view>
                </view>
                <view class="svip-list-item-info-box-pro-item">
                  <view class="svip-list-item-info-box-pro-item-value">
                    <baseMoney :money="item.coupon_price" symbolSize="30" integerSize="36" decimalSize="30" color="#7E4B06" weight></baseMoney></view>
                  <view class="svip-list-item-info-box-pro-item-label">{{$t("优惠券")}}</view>
                </view>
              </view>
						<view>
              <view class="svip-list-item-info-box-pro-item">
                <view class="svip-list-item-info-box-pro-item-value">
                  <baseMoney :money="item.total" symbolSize="30" integerSize="36" decimalSize="30" color="#7E4B06" weight></baseMoney></view>
                <view class="svip-list-item-info-box-pro-item-label">{{$t("总收入")}}</view>
              </view>
            </view>

						</view>
					</view>
				</view>
				<view class="svip-list-item-price" s>
					<view class="svip-list-item-price-info">
						<view class="svip-list-item-price-info-label">{{ item.title }} {{$t("会员的价格")}}</view>
						<view class="svip-list-item-price-info-value">
							<text>{{ $t("价格") }}</text>
							<text class="svip-list-item-price-info-value-text">

                <baseMoney :money="item.price" symbolSize="36" integerSize="48" decimalSize="36" color="#eea82f" weight></baseMoney>
              </text>
						</view>
					</view>
					<view class="svip-list-item-price-buy"  @tap="pay(item)" v-if="SITE_NAME!=='cheet'">{{$t("购买")}}</view>
          <view class="svip-list-item-price-buy"  @tap="pay(item)" v-else>{{$t("确定")}}</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
import {SITE_NAME} from "@/config/app"
import { memberShipApi,memberCardCreate,userInfo} from "@/api/user";

  export default {
		data() {
			return {
        SITE_NAME: SITE_NAME,
        is_purchase:true,
        list:[],
        svip: {},
        vip_upgrade:'',
        vip_data:{},
        user_info:{}
			}
		},
    onLoad() {
      this.getMemberCard();
      this.getUserInfo();
    },
		methods: {
      reback(){
         this.$util.backPage();
      },
      getUserInfo(){
        userInfo().then(res=>{
          this.user_info = res.data
        })
      },
      pay(item) {
        // if(!this.is_buy){
        //   return;
        // }
        this.svip = item;



        if(this.vip_upgrade==="1" && this.vip_data&&parseFloat(this.vip_data.member_price)>=parseFloat(this.svip.price)){
          uni.showToast({
            title: this.$t('只允许升级会员'),
            icon: 'none',
            duration: 2000
          })

          return;
        }
       // console.log(this.svip.price,this.user_info.now_money)
        if(parseFloat(this.svip.price)>parseFloat(this.user_info.now_money)){
          // uni.showToast({
          //   title: this.$t('余额不足'),
          //   icon: 'none',
          //   duration: 2000
          // })

          // // 延迟 2 秒后跳转
          // setTimeout(() => {
          //   uni.redirectTo({
          //     url: `/pages/users/user_payment/index`
          //   });
          // }, 2000);
          //
         // return;
        }
        this.createMemberCard('yue');

      },
      // 立即购买
      createMemberCard(type) {

        uni.showLoading({
          title: this.$t('正在加载')
        });
        let query = {
          pay_type: type ,
          type: '1',
          from: 'weixin',
          member_type: this.svip.id,
          coupon_on:this.coupon_on,
          price: this.svip.pre_price,
          money: this.svip.price,
          // #ifdef H5
          quitUrl: location.port ? location.protocol + '//' + location.hostname + ':' + location.port +
              '/pages/activity/svip/svip' : location.protocol + '//' + location.hostname +
              '/pages/activity/svip/svip'
          // #endif
        };

        memberCardCreate(query).then(res => {
          uni.hideLoading()
          uni.redirectTo({
            url: `/pages/goods/cashier/index?order_id=${res.data.order_id}&from_type=vip`
          })
        }).catch(err => {
          uni.showToast({
            title: err,
            icon: 'none',
            duration: 2500
          });

        });

      },
      // 付费会员数据
      getMemberCard() {
        uni.showLoading({
          title: this.$t('正在加载')
        });
        memberShipApi().then(res => {
          console.log(res)
          uni.hideLoading();
          this.list = res.data.list
          this.vip_upgrade = res.data.vip_upgrade;
          this.vip_data = res.data.vip_data;
        }).catch(err => {
          uni.showToast({
            title: err,
            icon: 'none'
          });
        });
      },
		}
	}
</script>

<style lang="scss">
page {
	background: #F5F5F5;
}
</style>

<style lang="scss" scoped>
.svip {

	&-list {
		padding: 24rpx 32rpx;

		&-item {
			width: 100%;
			margin-bottom: 24rpx;
			background-color: white;
			border-radius: 32rpx;

			&-info {
				width: 100%;
				height: 280rpx;
				position: relative;
				border-radius: 32rpx 32rpx 0 0;

			    &-bg {
					position: absolute;
					top: 0;
					left: 0;
					height: 100%;
					width: 100%;
					// display: none;
			    }

			    &-box {
					position: absolute;
					top: 0;
					left: 0;
					height: 100%;
					width: 100%;
					padding: 40rpx;
					box-sizing: border-box;
					border-radius: 32rpx 32rpx 0 0;
					z-index: 2;

					&-title {
						display: flex;
						justify-content: flex-start;
						align-items: center;

					    &-text {
							position: relative;
							height: 64rpx;
							width: 50rpx;

							&-w0 {
                width: 200rpx;
                font-size:30rpx ;
								//font-size: 48rpx;
								-webkit-background-clip: text;
								-webkit-text-fill-color: transparent;
								font-family: 'Arrakis', sans-serif;
								z-index: 2;
								position: absolute;
								top: 0;
								left: 0;
							}

							&-w {
                width: 200rpx;
								position: absolute;
								top: 2rpx;
								left: -2rpx;
                font-size: 30rpx;
								//font-size: 48rpx;
								color: white;
								font-family: 'Arrakis', sans-serif;
								z-index: 1;
							}
					    }

					    &-desc {
							color: white;
							padding: 0 16rpx;
							height: 40rpx;
							border-radius: 20rpx;
							margin-left: 160rpx;
							font-size: 28rpx;
							display: flex;
							align-items: center;
					    }
					}
					&-pro {
						display: flex;
						justify-content: flex-start;
						align-items: center;
						margin-top: 24rpx;

					    &-item {
							width: 200rpx;
              text-align: center;
					        &-value {
								font-size: 32rpx;
								font-weight: 700;
                    padding: 4rpx 0;
								//margin-bottom: 12rpx;
					        }

					        &-label {
								font-size: 20rpx;
					        }
					    }
					}
				}
			}
			&-price {
				padding: 24rpx 32rpx;
				box-sizing: border-box;
				display: flex;
				justify-content: space-between;
				align-items: center;

			    &-info {

			        &-label {
						font-size: 28rpx;
						font-weight: 500;
						color: black;
			        }

					&-value {
						margin-top: 20rpx;
						color: rgba(153, 153, 153, 1);
						font-weight: 500;

					    &-text {
							margin-left: 6rpx;
							color: rgba(27, 136, 201, 1);
					    }
					}
			    }

				&-buy {
					height: 56rpx;
					width: 154rpx;
					border-radius: 28rpx;
					background: linear-gradient(90deg, #1B88C9 0%, #013D93 100%);
					color: white;
					font-size: 26rpx;
					display: flex;
					justify-content: center;
					align-items: center;
				}
			}
		}
	}
}
</style>
