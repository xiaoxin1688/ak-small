<template>
	<view>
    <view class="bg-top h-644" :style="{'background-image' : headerBg}">
      <view class="w-full bg-opacity" :style="{'padding-top': sysHeight + 'px'}">
        <view class="w-full px-20 pl-20 h-80 flex-between-center">

          <text class="iconfont icon-ic_leftarrow fs-40" @tap="goPage('',3)"></text>
          <text class="fs-34 fw-500">{{ $t('新人礼') }}</text>
          <text></text>
        </view>
      </view>
<!--      <view class="rule-btn w-72 flex-center fs-24 text&#45;&#45;w111-fff z-999"-->
<!--            :style="{top: 110 + sysHeight + 'px'}"-->
<!--            @tap="goAgree">{{ $t('规则') }}-->
<!--      </view>-->
      <view class="money-btn">
        <text class="money-title">{{$t("总余额")}}</text>
        <view class="money-balance">
<!--            <image></image>-->
            <text>
              <baseMoney Color="#FF4100"  :money="userInfo.now_money" symbolSize="20" integerSize="32" decimalSize="20" color="#e93323" weight></baseMoney>
            </text>
        </view>
      </view>
    </view>
		<view class="px-20">
			<view class="bg--w111-fff rd-24rpx pt-32 pr-24 pl-24 relative top200 mt-20">
				<view class="flex-center_title">
					<image src="../static/new_person_star.png" class="star"></image>
					<text class="fs-32 lh-44rpx fw-500 px-16">{{ $t('新人任务') }}</text>
					<image src="../static/new_person_star.png" class="star star-right"></image>
          <text style="font-size: 22rpx;margin-left: 50rpx;color: #999999">
            {{ $t('已领取') }}:
            <baseMoney Color="#FF4100"  :money="taskMoney" symbolSize="20" integerSize="36" decimalSize="20" color="#e93323" weight></baseMoney>
          </text>
				</view>
				<view class="mt-10">

          <view class="cell flex-between-center py-32" v-for="(item,index) in taskList" :key="index" >
            <view class="flex-y-center">
              <image :src="item.icon" class="w-72 h-72"></image>
              <view class="flex-col ml-24">
                <text class="fs-28 fw-500 lh-40rpx">{{ item.taskname}}</text>
                <text class="fs-28 fw-500 lh-40rpx">{{ item.mission}}</text>
                <text class="fs-22 text--w111-999 lh-30rpx pt-6">{{ $t("金额") }}
                  <baseMoney Color="#FF4100"  :money="item.award" symbolSize="16" integerSize="24" decimalSize="16" color="#e93323" weight></baseMoney></text>
              </view>
            </view>
            <view class="w-120 h-56 rd-28rpx flex-center bg-jianbian text--w111-fff fs-22" v-if="item.state===1"
                  @click="goTask(item.id,item.type)">
              {{ $t('待领取') }}
            </view>
            <view class="w-120 h-56 rd-28rpx flex-center bg-status-ing text--w111-fff fs-22" v-if="item.state===2"
                  @click="jumpTask(item.url,item.type)">
              {{ $t('已领取') }}
            </view>
            <view class="w-120 h-56 rd-28rpx flex-center bg-status-finish text--w111-fff fs-22" v-if="item.state===3">
              {{ $t('已完成') }}
            </view>
          </view>
				</view>
			</view>
		</view>

	</view>
</template>
<script>
import {getTaskApi, getTaskListApi} from "@/api/task";
import {SITE_NAME} from "@/config/app";
  let sysHeight = uni.getSystemInfoSync().statusBarHeight;
	import countDown from '@/components/countDown';
	import {
		newcomerInfo,
		newcomerList
	} from '@/api/activity.js';
import {getUserAgreement, userInfo} from "@/api/user.js"
	import {HTTP_REQUEST_URL} from '@/config/app';
import store from "@/store";
	export default {
		components: {
			countDown,
		},
		data() {
			return {
				sysHeight:sysHeight,
				imgHost:HTTP_REQUEST_URL,
				info: {},
				newList:[],
				loading: false,
				loadend: false,
				loadTitle: this.$t('加载更多'),
				page: 1,
				limit: 9,
				showMore: false,
				rule:'',
				showDrawer:false,
        taskList:[],
        userInfo:{},
        deferredPrompt: null,    // 保存 Android 安装事件
			};
		},
		filters:{
			typeFilter(val){
				let obj = {
					0: '通用券',
					1: '品类券',
					2: '商品券',
					3: '品牌券',
				};
				return obj[val]
			}
		},
		computed:{
			headerBg(){
        if(SITE_NAME!=="cheet"){
          return 'url("../static/task/task-header.png")'
        }else{
          return 'url("../static/task/task-header.jpg")'
        }

			},
      taskMoney(){

        return  this.taskList
            .filter(task => task.state === 3) // 筛选出 state == 3 的任务
            .reduce((sum, task) => sum + task.award, 0); // 累加金额
      }
		},
		onLoad() {
      this.getTaskList();
		  this.getUserInfo();

		},
    watch: {
      "$route": {
        handler() {
         // this.getTaskList();
       //   this.getUserInfo();
        },
        immediate: true // 立即执行一次
      }
    },
    mounted() {

      },

		methods: {

      /**
       * 获取个人用户信息
       */
      getUserInfo() {
        let that = this;
        userInfo().then((res) => {
          that.userInfo = res.data;
        });
      },
      goPage(url, type){
        uni.reLaunch({
          url: '/pages/user/index' // 替换为你的目标页面路径s
        });
        // return
        // if(type == 1){
        //   uni.navigateTo({
        //     url
        //   })
        // }else if(type == 3){
        //   this.$util.backPage();
        // }
      },
      getTaskList(){
         getTaskListApi().then(res=>{
           if(res.status===400){
             this.$util.Tips({
               title: res.msg
             });
           }else{
             this.taskList = res.data
           }

         }).catch(res=>{
           this.$util.Tips({
             title: res
           });
         })
      },
			goAgree(){
				this.showDrawer = !this.showDrawer;
			},
			getAgreeContent(){
				getUserAgreement('newcomer_agreement').then((res) => {
					this.rule = res.data.content;
				}).catch((err) => {
					this.$util.Tips({
						title: err.msg
					});
				});
			},
			getNewcomerInfo() {
				newcomerInfo().then(res => {
					res.data.last_time = parseInt(res.data.last_time);
					this.info = res.data;
				}).catch(err => {
					this.$util.Tips({
						title: err
					});
				})
			},
			productList() {
				let that = this;
				if (that.loading) return;
				if (that.loadend) return;
				that.loading = true;
				that.loadTitle = '';
				newcomerList({
					page: that.page,
					limit: that.limit
				}).then(res=>{
					let list = res.data;
					let loadend = list.length < that.limit;
					that.newList = that.$util.SplitArray(list, that.newList);
					that.$set(that, 'newList', that.newList);
					that.loadend = loadend;
					that.loadTitle = loadend ? this.$t('没有更多内容啦') : this.$t('加载更多');
					that.page = that.page + 1;
					that.loading = false;
				}).catch(err=>{
					that.loading = false;
					that.loadTitle = this.$t('加载更多');
					this.$util.Tips({
						title: err
					});
				})
			},
      goTask(id,type){
        let  that = this
			  getTaskApi({id:id}).then(res=>{

          that.jumpTask(res.msg,type)
          // uni.navigateTo({
          //   url: res.msg+'&tk='+store.state.app.token
          // })
        }).catch(err=>{
          this.$util.Tips({
            title: err.msg
          });
        })
			},
      jumpTask(url,type){
        if(url){
          let newURL= url;
          if (url.includes('nvueSwiper')) {
            //#ifdef APP
            url = newURL.replace('nvueSwiper', 'appSwiper');
            // #endif
          }

          if(type===9){
            let jump_url=url+'&tk='+store.state.app.token;
            window.location.href = jump_url;
          }else{
            uni.navigateTo({
              url: url
            })
          }
        }
      },
			showMoreChange(){
				this.showMore = !this.showMore;
			}
		},
		onReachBottom() {
			this.productList();
		}
	}
</script>

<style lang="scss">
	.rule-btn{
		height: 48rpx;
		background: rgba(0,0,0,0.3);
		border-radius: 24rpx 0 0 24rpx;
		position: fixed;
		right: 0;
		z-index: 20;
	}
	.close{
		position: absolute;
		right: 32rpx;
		top: 36rpx;
		width: 36rpx;
		height: 36rpx;
		border-radius: 50%;
		background-color: #eee;
	}
	.SemiBold {
		font-family: 'SemiBold';
	}
	.bg-top{
		background-size: cover;
	}
	.bg-opacity{
		background: transparent;
	}
	.top200{
		top: -200rpx;
	}
	.star{
		width: 54rpx;
		height: 24rpx;
	}
	.star-right{
		display: block;
		transform: scaleX(-1);
	}
	.coupon-item{
		height: 186rpx;
		padding: 20rpx 0 18rpx;
		background-image: url('../static/coupon_item_bg.png');
		background-size: cover;
	}
	.font-red{
		color: #E93323;
	}
	.bg-jianbian{
		background: linear-gradient(90deg, #F27926 0%, #FF4100 100%);
	}
  .bg-status-finish{

    background: linear-gradient(90deg, #ded6d0 0%, #ded6d0 100%);
  }
  .bg-status-ing{

    background: linear-gradient(90deg, #FF5E7C 0%, #FF292B 100%);
  }
	.cell ~ .cell{
		border-top: 1px solid #eee;
	}
  .w-120{
    width: 160px;
  }
  .w-72{
    width: 80rpx;
  }
  .fs-28{
    font-size: 11px;
  }

  .ml-24{
    width: 400rpx;
  }
  .fs-22{
    font-size: 9px;
    //padding: 0 5px;
  }

  .h-72{
    height: 80rpx;
  }
  .flex-center_title{
    display: flex;
    align-items: center;
  }
  .money-btn{
    position: relative;
    top:10px;
    left: 20px;
    width: 125px;
    height: 45px;
    border-radius: 21px;
    //border-width: 0.5px;
    background-image: url("../static/task/money-bg.png");
     text-align: center;
    /* Rectangle 6886235 */

    box-sizing: border-box;

    border: 0.5px solid #FFFFFF;
    box-shadow: inset 13px 13px 13px #FFFFFF;
    backdrop-filter: blur(2px);
    //padding: 2px;
  }
  .money-title{
    font-size: 9px;
    color: #999999
  }
  .pt-32{
    padding: 10px;
  }

  .add-desktop-btn {
	  position: fixed;
	  bottom: 120px;
	  right: 20px;
	  height: 40px;
	  padding: 0 12px;
	  background-color: #FF5E7C;
	  color: white;
	  font-size: 16px;
	  line-height: 40px;
	  border-radius: 20px;
  }
</style>
