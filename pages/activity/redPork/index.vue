<template>
  <!-- 砍价列表模块 -->
  <view class="box">
    <view class="bargain-list">
<!--      <view class="header" v-show="SITE_NAME==='tos'" :style="'background-image: url(https://yajiada-01.oss-ap-southeast-5.aliyuncs.com/attach/2025/03/efadc202503062150458782.jpeg);'">-->
      <view class="header" :style="headerStyle">
        <!-- #ifndef MP -->
        <text class="iconfont icon-ic_leftarrow" @click="goarrow"></text>
        <!-- #endif -->
        <!-- #ifdef MP -->
        <view class="bargainTitle">
          <view :style="{height: getHeight.barTop + 'px'}"></view>
          <view class="sysTitle acea-row row-center-wrapper" :style="{height: getHeight.barHeight + 'px'}">
            <text class="iconfont icon-ic_leftarrow" @click="goarrow"></text>
          </view>
        </view>
        <!-- #endif -->
      </view>

      <view class="list" >

      <view
          class="item flex justify-between relative"

      >
        <view v-if="status===1">
          <image class="w-240 h-240 rd-16rpx" :src="closeStyle"></image>
        </view>
        <view v-else>
          <image class="w-240 h-240 rd-16rpx"  :src="openStyle"></image>
        </view>
        <view class="w-410 fs-28 flex-col justify-between">

          <view class="flex-between-center">
            <view>
              <view class="brand-tag" v-if="redPorkData.type===2">{{$t("固定红包")}} {{$t("元")}} 1000</view>
              <view class="otPrice" v-else>{{$t("随机红包")}}</view>
            </view>
            <view class="cutBnt w-144 h-56 rd-30rpx flex-center fs-24 text--w111-fff" v-if="status===0">
              {{ $t('领取') }}
            </view>
            <view class="cutBnted w-144 h-56 rd-30rpx flex-center fs-24 text--w111-fff" v-else>
              {{ $t('已领取') }}
            </view>
          </view>
        </view>
      </view>
    </view>

        <view class="list" v-if="rankList.length" style="margin-top: 15px ;padding: 10px 10px">
          <view class="item acea-row row-between-wrapper" style="margin-top: 0px">
            <view class="acea-row row-middle">
              <view class="num" >
                {{ $t('领取用户') }}

              </view>
              <view class="pictrue">
              </view>
              <view class="text line1" >

                {{ $t('领取金额') }}
              </view>
            </view>
            <view class="people"> {{ $t('领取时间') }}</view>
          </view>
          <view class="item acea-row row-between-wrapper" v-for="(item,index) in rankList" :key="index" style="margin-top: 0px">
            <view class="acea-row row-middle">
              <view class="num" >

                {{maskedAccount(item.account)}}
              </view>
              <view class="pictrue">
              </view>
              <view class="text line1" style="text-align: center">   {{item.amount}}</view>
            </view>
            <view class="people">{{ item.addtime|dateFormat }}</view>
          </view>
        </view>
        <view v-if="!rankList.length" style="margin-top: 10px;padding: 0 10px 10px 10px;">
          <emptyPage :title="$t('暂无数据～')"></emptyPage>
        </view>
      </view>
    <home :isHide="homeHide"></home>
    <!-- 红包弹框 -->
    <view v-if="showRedPackModal" class="red-pack-modal">
      <view class="modal-content">
        <view class="background" :style="'background-image: url(' + backgroundImage + ');'" @click="claimRedPack">
          <view  :class="SITE_NAME==='cheet'?'center-text-1':'center-text'"   v-if="clam_status===1">
<!--            {{$t("元")}} {{shagun_amount}}-->
            <baseMoney  :money="shagun_amount" symbolSize="36" integerSize="48" decimalSize="36" color="#e93323" weight></baseMoney>
          </view>
          <view v-if="tip_status===0" style=" color:#fff ; font-size: 26px;margin-bottom: -100px;
              margin-left: 25px;">
            {{redPorkData.Blessings}}
          </view>

        </view>

      </view>
      <!-- 关闭按钮放在最底部 -->
      <view class="close-btn" @click="closeRedPackModal">
        <text class="iconfont icon-ic_close1 fs-60 text--w111-fff"></text>
      </view>
    </view>
  </view>
</template>

<script>
	import emptyPage from "@/components/emptyPage.vue";

  let app = getApp();
	import { HTTP_REQUEST_URL,SITE_NAME } from '@/config/app';
	import { getRedPorkList } from '@/api/activity.js';
	import { openBargainSubscribe } from '@/utils/SubscribeMessage.js';
	import { getUserInfo,	memberCard } from '@/api/user.js';
	import { toLogin } from '@/libs/login.js';
	import { mapGetters } from "vuex";
	import home from '@/components/home/index.vue';
  import dayjs from '@/plugin/dayjs/dayjs.min.js';
	export default {
		components: {
      emptyPage,
			home
		},
		data() {
			return {
        SITE_NAME: SITE_NAME,
        totalAmount:100000,
        quantity:10000,
        claimedAmount:100000,
        shagun_amount:0,
        backgroundImage: '', // 初始背景图
        // 控制红包弹框是否显示
        showRedPackModal: false,
        redId:'',
        rankList:[
        ],
        recordList:[],
				homeHide: false,
        redPorkData:{},
        status:0,
        clam_status:0,
        tip_status:0,
				page: 1,
				limit: 20,
				loading: false,
				loadend: false,
				userInfo: {},
				isAuto: false, //没有授权的不会自动授权
				isShowAuth: false, //是否隐藏授权
				imgHost:HTTP_REQUEST_URL,
				// #ifdef MP
				getHeight: this.$util.getWXStatusHeight()
				// #endif
			};
		},
		computed:{
      ...mapGetters(['isLogin']),
      headerStyle() {
        if (this.SITE_NAME === 'cheet') {
          return {
            backgroundImage: 'url(https://oss-kpd-flkf-0803-2025.oss-eu-central-1.aliyuncs.com/attach/2025/10/36c37202510010739355587.jpg)'
          };
        } else {
          return {
            backgroundImage: 'url(../static/redpack/background.jpeg)'
          };
        }
        return {};
      },
      openStyle() {
        if (this.SITE_NAME === 'cheet') {
          return 'https://oss-kpd-flkf-0803-2025.oss-eu-central-1.aliyuncs.com/attach/2025/10/85255202510010750047039.png';
        } else {
          return 'https://yajiada-01.oss-ap-southeast-5.aliyuncs.com/attach/2025/03/42fa6202503062204442775.jpg'

        }
        return '';
      },
      closeStyle() {
        if (this.SITE_NAME === 'cheet') {
          return 'https://oss-kpd-flkf-0803-2025.oss-eu-central-1.aliyuncs.com/attach/2025/10/460bc20251001074223910.png';
        } else {
          return 'https://yajiada-01.oss-ap-southeast-5.aliyuncs.com/attach/2025/03/a4ae5202503062203313752.jpg';
        }
        return '';
      }
    },
    filters: {
      dateFormat: function (value) {
        return dayjs(value * 1000).format('YYYY-MM-DD');
      },
    },
		watch: {
			isLogin: {
				handler: function(newV, oldV) {
					if (newV) {
						// #ifndef MP
						this.getUserInfo();
						// #endif
					}
				},
				deep: true
			}
		},
		onLoad: function(options) {

			uni.setNavigationBarTitle({
				title: this.$t("红包")
			})
      if (options.id) {
        this.redId = options.id;
      }
			//this.getBargainList();
      this.getRedPork();
			if (this.isLogin) {
				this.getUserInfo();
       // this.getMemberCard();
			}
     this.SITE_NAME = SITE_NAME
		},
		onShow(){
			uni.removeStorageSync('form_type_cart');
		},
		onPageScroll(object) {
			uni.$emit('scroll');
      this.homeHide = true;
		},
		methods: {
      redPorkBackground(){
        let images=[
            '/statics/images/redPack.jpeg',
            '/statics/images/tos-redPack.jpeg'
        ]
        return images[1];
      },
      closeRedPackModal() {
        // 隐藏弹框
        this.showRedPackModal = false;
      },
      maskedAccount(account) {
        //let account = this.item.account;
        // 保留第一位和最后四位，其他部分替换为 *
        return account.charAt(0) + "*".repeat(account.length - 5) + account.slice(-4);
      },
      getRedPork(){

        let that=this;

        let params = {
         type:1,
          id:this.redId
        }
        getRedPorkList(params).then(res=>{
          that.redPorkData =  res.data.envelope
          console.log( that.redPorkData.receive,that.redPorkData.number)
          if(  that.redPorkData.receive ===that.redPorkData.number){

            that.backgroundImage =  that.SITE_NAME!=='cheet'? '../static/redpack/finish.png':'https://oss-kpd-flkf-0803-2025.oss-eu-central-1.aliyuncs.com/attach/2025/10/eaf98202510010816416080.png';
            that.showRedPackModal = true;
            that.tip_status = 1;
          }else{
            that.backgroundImage =that.SITE_NAME!=='cheet'?'../static/redpack/marte_redpack_1.png':"https://oss-kpd-flkf-0803-2025.oss-eu-central-1.aliyuncs.com/attach/2025/10/ff19f202510010804466272.png";
            that.showRedPackModal = (res.data.status === 0);

          }

          //this.redId = this.redPorkData.id;
          that.rankList = res.data.record
          that.status =  res.data.status

          // this.clam_status =1;
        })
      },
			// 授权关闭
			authColse: function(e) {
				this.isShowAuth = e
			},
			goarrow(){
				this.$util.backPage();
			},
			/*
			 * 获取用户信息
			 */
			getUserInfo: function() {
				let that = this;
				getUserInfo().then(res => {
					that.$set(that, 'userInfo', res.data);
				});
			},
      claimRedPack: function(e) {


         let  that = this;

        if(that.clam_status===1){
          that.getRedPork();
          this.showRedPackModal = false;
          return
        }
        if(that.status ===1){
          return;
        }

     //   return;
				if(that.isLogin){

          if(!that.redId){
            that.$util.Tips({
              title: that.$t("请输入正确的红包地址")
            });
          }
          let params = {
            type:2,
            id:that.redId
          }
          getRedPorkList(params).then(res=>{

            if(res.status===200){
              // that.$util.Tips({
              //   title: this.$t("领取成功")
              // });
              if(res.data.redamount){

                // 点击后更换背景图
                that.tip_status =1;
                that.backgroundImage = this.SITE_NAME==='cheet'? 'https://oss-kpd-flkf-0803-2025.oss-eu-central-1.aliyuncs.com/attach/2025/10/ea409202510010800373675.png':'../static/redpack/choujiang.png'; // 更换背景图路径
                that.shagun_amount = res.data.redamount;
                that.clam_status = 1;
                // setTimeout(() => {
                //   that.shagun_amount = res.data.redamount;
                //   that.clam_status = 1;
                // }, 2000);  // 延迟 2 秒（2000 毫秒）

              }


            }else{
              that.$util.Tips({
                title: res.msg
              });
            }


          }).catch(res=>{
            that.$util.Tips({
              title: res
            });
          })
				}else{
					toLogin()
				}
			},
		},
		onReachBottom: function() {
		//	this.getBargainList();
		},
	}
</script>

<style lang="scss">
	.brand-tag {
		background: #E93323 !important;
	}
	.bargainTitle{
		position: fixed;
		left:0;
		top:0;
		width: 100%;
		z-index: 99;
		.sysTitle{
			width: 100%;
			position: relative;
			.iconfont{
				position: absolute;
				font-size: 36rpx;
				left:11rpx;
				width: 80rpx;
				color:#fff;
			}
		}
	}
	.no-goods{
		text-align: center;
		padding-bottom: 60rpx!important;
		color: #999;
		image{
			width: 440rpx;
			height: 360rpx;
			margin: 40rpx auto 0 auto;
			display: block;
		}
	}

	.bargain-list .header {
		background-repeat: no-repeat;
		background-size: 100% 100%;
		width: 750rpx;
		height: 926rpx;
		padding-top: 55rpx;
		box-sizing: border-box;

		.iconfont{
			color: #fff;
			font-size: 40rpx;
			margin-left: 15rpx;
		}
	}

	.bargain-list .list {
		background-color: #fff;
		border-radius: 24rpx;
		margin: -429rpx 20rpx 0rpx 20rpx;
		padding: 20rpx 0;
	}

	.item~.item{
		margin-top: 40rpx;
	}

	.red{
		color: #E93323;
	}

	.otPrice{
		font-size: 26rpx;
		font-family: Regular;
		color: #999;
		text-decoration: line-through;
		margin-top: 4rpx;
	}

	.cutBnt {
		background: linear-gradient(90deg, #FF7931 0%, #E93323 100%);
	}

	.bargain-list .list .load {
		font-size: 24rpx;
		height: 85rpx;
		text-align: center;
		line-height: 85rpx;
	}
  .list{
    padding: 0 44rpx 72rpx 28rpx;
    .item{
      margin-top: 48rpx;
      .num{
        font-weight: 400;
        color: #999;
        font-size: 28rpx;
        width: 80px;
        height: 64rpx;
        text-align: center;
        line-height: 64rpx;

        image{
          width: 100%;
          height: 100%;
          display: block;
        }
      }
      .pictrue{
        width: 60px;
        height: 80rpx;
        //margin-left: 28rpx;
        image{
          width: 100%;
          height: 100%;
          border-radius: 50%;
        }
      }
      .text{
        font-weight: 400;
        color: #999;
        font-size: 28rpx;
        //margin-left: 24rpx;
        width: 185rpx;
      }
      .people{
        color: #999;
      }
    }
  }
  .w-144 {
    width: 75px;

  }
  .fs-24, .text-24rpx {
    font-size: 9px;
  }
  .cutBnted{
    background: linear-gradient(90deg, #eae3df 0%, #e1d6d5 100%);
  }

  /* 弹框的样式 */
  .red-pack-modal {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.5);  /* 半透明背景 */
    display: flex;
    justify-content: center;
    align-items: center;
  }

  .modal-content {
    padding: 80px 10px;
    position: relative;
    width: 100%;
    height: 62%;
    //background: white;
    border-radius: 10px;
    overflow: hidden;
    text-align: center;
    display: flex;
    justify-content: center;
    align-items: center;
  }

  @media (width: 375px) and (height: 667px) {
    .modal-content {
      padding: 35px 10px;
    }
  }
  /* 背景图 */
  .background {
    //width: 100%;
    //height: 100%;
    //background-size: cover;
    //background-position: center;
    width: 100%;
    height: 100%;
    background-size: cover; /* 背景图自适应 */
    background-position: center; /* 背景图居中 */
    display: flex;
    justify-content: center;
    align-items: center;  /* 居中内容 */
    position: relative;
    cursor: pointer;
  }

  /* 关闭按钮样式 */
  .close-btn {
    position: absolute;
    //bottom: 465px;
    bottom: 70vh;  /* 视口高度的 10% */
    left:88vw;
    transform: translateX(-50%);  /* 水平居中 */
    display: flex;
    justify-content: center;
    align-items: center;
  }

  .close-btn .iconfont {
    font-size: 30px;  /* 图标大小 */
    color: white;
  }
  /* 文字内容居中 */
  .center-text {
    font-size: 24px;
    color: #df1b1b;
    font-weight: bold;
    margin-bottom: 240rpx;
    padding-left: 15px;
  }
  /* 文字内容居中 */
  .center-text-1 {
    font-size: 24px;
    color: #df1b1b;
    font-weight: bold;
    margin-bottom: -120rpx;
    padding-left: 15px;
  }
  .shagun-background{
    height: 200px;
    width: 100%;
    background-size: cover; /* 背景图自适应 */
    background-position: center; /* 背景图居中 */
    display: flex;
    justify-content: center;
    align-items: center;  /* 居中内容 */
    position: relative;
  }
  /* 总金额居中显示 */
  .total-amount {
    position: absolute;
    top: 90rpx; /* 调整垂直位置，靠近背景顶部 */
    left: 50%;
    transform: translateX(-50%); /* 水平居中 */
    font-size: 24px;
    color: #df1b1b; /* 设置字体颜色为白色 */
    font-weight: bold;
  }

  /* 左下方显示数量 */
  .quantity {
    position: absolute;
    left: 60rpx; /* 左边距 */
    bottom: 60rpx; /* 底边距 */
    font-size: 18px;
    color:  #df1b1b;
    font-weight: bold;
  }

  /* 右下方显示已领取金额 */
  .claimed-amount {
    position: absolute;
    right: 225rpx; /* 右边距 */
    bottom: 60rpx; /* 底边距 */
    font-size: 18px;
    color:  #df1b1b;
    font-weight: bold;
  }
</style>
