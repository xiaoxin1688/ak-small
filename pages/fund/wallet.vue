<template>
	<view class="wallet-page">
		<!-- 顶部导航栏 -->
		<view class="header">
			<view class="back-icon cursor-pointer" @click="handleBack()">
				<uni-icons type="left" size="20" color="#000"></uni-icons>
			</view>
			<view class="title">{{$t("我的钱包")}}</view>
			<view class="switch-wallet cursor-pointer" @click="handleWallet()">
				<image class="switch-wallet-icon" src="/static/img/fund/wallet.svg"></image>
				<view>{{$t("切换钱包")}}</view>
			</view>
		</view>

		<!-- 资产卡片 -->
		<view class="asset-card">
			<view class="asset-top">
				<view class="asset-label">{{$t("钱包总资产")}}</view>
				<view class="action-buttons">
					<button class="btn-withdraw" @click="handleWalletCash()">{{$t("提现")}}</button>
					<button class="btn-deposit" @click="handleJump()">{{$t("转入")}}</button>
				</view>
			</view>
			<view class="asset-amount">
        <baseMoney :symbol="false" :money="totalAmount||0"  symbolSize="24" integerSize="40" decimalSize="24" weight style="width: 80%"></baseMoney>
       <button class="btn-deposit" @click="handleDeposit()">{{$t("基金")}}</button>
        </view>
<!--			<view class="asset-amount">{{totalAmount}}</view>-->
			<view class="asset-bottom">
				<view class="income-item" @click="handleInterest(0)">
					<view class="income-label">{{$t("昨日收益")}} ></view>
					<view class="income-value">
<!--            {{yesterdayEarnings}}-->
            <baseMoney :symbol="false" :money="yesterdayEarnings"  symbolSize="24" integerSize="40" decimalSize="24" weight></baseMoney>
          </view>
				</view>
				<view class="income-item">
					<view class="income-label">{{$t("预计收益")}}></view>
					<view class="income-value">
<!--            {{ expectedEarnings }}-->
            <baseMoney :symbol="false" :money="expectedEarnings"  symbolSize="24" integerSize="40" decimalSize="24" weight></baseMoney>
          </view>
				</view>
				<image src="/static/img/fund/wallet-bg.png" class="bull-image" mode="aspectFit"></image>
			</view>
		</view>
    <view class="fund-section-box">
      <view class="fund-section">
        <view class="fund-list">
          <!-- 钱包规则 -->
          <view class="fund-item">
            <view class="fund-item-top">
              <view class="fund-name">{{$t("钱包规则")}}</view>
              <button class="btn-add cursor-pointer" @click="showModalChange" >
                <image class="btn-add-append" src="/static/img/fund/append.svg"></image>
                {{$t("查看")}}
              </button>
            </view>
<!--            <view class="fund-rate-info">-->
<!--              <view class="lock-period">222</view>-->
<!--              <view class="lock-period">333</view>-->
<!--            </view>-->
          </view>
          <!-- 签到规则 -->
          <view class="fund-item">
            <view class="fund-item-top">
              <view class="fund-name">{{$t("签到")}}</view>
              <navigator class="btn-add cursor-pointer" url="/pages/users/user_sgin/index" >
                <image class="btn-add-append" src="/static/img/fund/append.svg"></image>
                {{$t("去签到")}}
              </navigator>
            </view>
            <view class="fund-rate-info">
              <view class="lock-period">{{ $t('新人每日签到送现金') }}</view>
            </view>
          </view>
        </view>
      </view>

    </view>
		<!-- 持有基金区域 -->
		<view class="fund-section-box">
			<view class="fund-section">
				<view class="fund-header">
					<view class="fund-title">{{$t("持有")}}<text class="fund-title-red">{{$t("基金")}}</text></view>
					<view class="history-btn cursor-pointer" @click="handleRecord(0)">
						<image class="history-btn-icon" src="/static/img/fund/history.svg"></image>
						<text>{{$t("历史")}}</text>
					</view>
				</view>

				<scroll-view scroll-y class="fund-list">
					<!-- 基金项目1 -->
					<view class="fund-item" v-for="(item,key) in depositList" :key="key">
						<view class="fund-item-top">
							<view class="fund-name">{{ item.title }}</view>
              <div>
				  <div  v-if="item.status==1">
					<!--  <button class="btn-add cursor-pointer" @click="handleAppend(item.id)">
					    <image class="btn-add-append" src="/static/img/fund/append.svg"></image>
					    {{$t("追加")}}
					  </button> -->
					  <button class="btn-add cursor-pointer" @click="handleSettlement(item.id)" style="margin-top: 20rpx;    background-color: #e93323;">
					    <image class="btn-add-append" src="/static/img/fund/append.svg"></image>
					    {{$t("结算")}}
					  </button>
				  </div>
               <div  v-else-if="item.status==2">
				   <button class="btn-add cursor-pointer" @click="handleFundCash(item.id)" style="margin-top: 20rpx;    background-color: #34cd47;">
				     <image class="btn-add-append" src="/static/img/fund/append.svg"></image>
				     {{$t("提现")}}
				   </button>
			   </div>
				
				<div v-else-if="item.status==3">
					<button class="btn-add cursor-pointer"  style="margin-top: 20rpx">
					  <image class="btn-add-append" src="/static/img/fund/append.svg"></image>
					  {{$t("提现中")}}
					</button>
					
				</div>
				<div v-else-if="item.status==0">
				
					  <button class="btn-add cursor-pointer" @click="handleFundCash(item.id)" style="margin-top: 20rpx;    background-color: #34cd47;">
					    <image class="btn-add-append" src="/static/img/fund/append.svg"></image>
					    {{$t("提现")}}
					  </button>
					    <span style="display: block;
    width: 100px;
    font-size: 8px;">
							{{item.remark}}
						</span>
					  	  
					</div>
			<div v-else>
				<button class="btn-add cursor-pointer"  style="margin-top: 20rpx;background-color:#c7beb8">
				  <image class="btn-add-append" src="/static/img/fund/append.svg"></image>
				  {{$t("审核通过")}}
				</button>
				
			</div>
              </div>

						</view>
						<view class="fund-rate-info">
							<view class="lock-period">{{item.interest_rate}}%</view>
							<view class="lock-period">{{$t("锁定")}} {{item.days}} {{$t("天")}}</view>
						</view>
						<view class="fund-data">
							<view class="data-item">
								<view class="data-label">{{$t("昨日收益")}}</view>
								<view class="data-value positive">+{{item.yesterday_earnings}}</view>
							</view>
							<view class="data-item" @click="handleInterest(item.id)">
								<view class="data-label">{{$t("累计收益")}} ></view>
								<view class="data-value positive">+{{item.total_earnings}}</view>
							</view>
							<view class="data-item"  @click="handleRecord(item.id)">
								<view class="data-label">{{$t("购买总额")}}></view>
								<view class="data-value">{{item.amount}}</view>
							</view>
						</view>
					</view>
				</scroll-view>
			</view>
		</view>
    <!-- 确认框 -->
    <tui-modal
        :show="showModal"
        :title="modalTitle"
        :content="modalContent"
        :maskClosable="false"
        @click="handleClick"
        @cancel="hideModal"></tui-modal>
	</view>
</template>

<script>
import {
  depositAppend,
  depositInterest, depositSettlement,
  depositUserList,fundCash
} from '@/api/fund.js'
import {extractBank, userInfo} from "@/api/user";
import {orderCancel, orderDel} from "@/api/order";
import TuiModal from "@/components/tui-modal/index.vue";

export default {
  components: {TuiModal},
		data() {
			return {
				currentDate: '2025-04-27',
        where:{
          //status:1,
          page: 1,
          limit: 20,
        },
        depositList:[],
        balance:0,
        //确认模态框
        showModal:false,
        modalTitle:'',
        modalContent:'',
        yesterdayEarnings:'',
			}
		},
    onLoad() {
      this.getDepositUserList()
      this.getUserInfo();
      this.getUserExtractBank();
      this.getInterest();
    },
  computed:{
      totalAmount(){
		  return parseFloat(this.balance);
        // return this.depositList.reduce((sum,item)=>sum+parseFloat(item.amount),0) +parseFloat(this.balance);//累计总资产
      },
      // yesterdayEarnings(){
      //   return this.depositList.reduce((sum, item) => sum + parseFloat(item.yesterday_earnings), 0); // 累加昨日收益;
      // },
      expectedEarnings(){
        return this.depositList.reduce((sum, item) => sum + parseFloat(item.expected_earnings), 0); // 累加期望收益;
       }
    },
		methods: {
      getUserInfo(){
        userInfo().then(res => {
           this.balance = res.data.balance
        })
      },
      getUserExtractBank: function() {
        let that = this;
        extractBank().then(res => {
          that.modalContent = res.data.wallet_rule;
        });
      },
      handleSettlement(id){
        depositSettlement({deposit_id:id}).then(res=>{
          this.$util.Tips({
            title: this.$t("结算成功")
          });
          setTimeout(() => {
            uni.navigateTo({
              url: `/pages/fund/wallet`
            });
          }, 2000); // 延迟 2000 毫秒（2 秒）后跳转
        }).catch(res=>{
          this.$util.Tips({
            title: res
          });
        })
      },
	  handleFundCash(id){
	    fundCash({deposit_id:id}).then(res=>{
	      this.$util.Tips({
	        title: this.$t("提现申请中")
	      });
	      setTimeout(() => {
	        uni.navigateTo({
	          url: `/pages/fund/wallet`
	        });
	      }, 2000); // 延迟 2000 毫秒（2 秒）后跳转
	    }).catch(res=>{
	      this.$util.Tips({
	        title: res
	      });
	    })
	  },
	  
      handleAppend(id){
        uni.redirectTo({
          url: `/pages/fund/append?id=`+id
        })
      },
      handleInterest(id){
        uni.redirectTo({
          url: `/pages/fund/income?id=`+id
        })
      },
      handleRecord(id){

        uni.redirectTo({
          url: `/pages/fund/record?id=`+id
        })
      },
      getDepositUserList(){
        depositUserList(this.where).then(res=>{
          this.depositList = res.data.list;
        })
      },
      getInterest(){
        depositInterest().then(res=>{
          console.log(res)
          this.yesterdayEarnings = res.msg;
        })
      },
      handleBack(){
        uni.reLaunch({
          url:"/pages/user/index"
        })
      },
			handleWallet() {
				uni.redirectTo({
					url: `/pages/users/user_money/index`
				})
			},
      handleJump() {
        uni.redirectTo({
          url: `/pages/fund/transfer`
        })
      },
      handleDeposit(){
        uni.redirectTo({
          url: `/pages/fund/index`
        })
      },
      handleWalletCash() {
        uni.redirectTo({
          url: `/pages/users/wallet_cash/index`
        })
      },

      showModalChange(){
        this.modalTitle = this.$t('钱包规则');
        this.showModal = true;
      },
      handleClick(){
        this.showModal = false;
      },
      hideModal(){
        this.showModal = false;
      },
		}
	}
</script>

<style scoped>
	page {
		background: rgba(243, 238, 232, 1);
	}
</style>

<style lang="scss" scoped>
	.header {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 20rpx 30rpx;
		position: relative;
		height: 102rpx;
	}

	.back-icon {
		width: 32px;
		height: 32px;
		display: flex;
		align-items: center;
		justify-content: center;
		flex-shrink: 0;
		border-radius: 16px;
		background-color: rgba(245, 245, 245, 1);
	}

	.title {
		font-size: 16px;
		color: #000;
	}

	.switch-wallet {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 4px;
		font-size: 11px;

		&-icon {
			height: 32rpx;
			width: 32rpx;
		}
	}

	.wallet-page {
		height: 100%;
		display: flex;
		flex-direction: column;
		padding: 0 30rpx 30rpx 30rpx;
	}

	.cursor-pointer {
		cursor: pointer;
	}

	/* 顶部导航栏 */
	.nav-bar {
		display: flex;
		align-items: center;
		justify-content: space-between;
		height: 88rpx;
		margin-top: 20rpx;
		margin-bottom: 20rpx;
	}

	.left {
		width: 60rpx;
	}

	.center {
		flex: 1;
		text-align: center;
		font-size: 18px;
		font-weight: 500;
	}

	.right {
		display: flex;
		align-items: center;
	}

	.switch-text {
		font-size: 14px;
		margin-left: 4rpx;
	}

	/* 资产卡片 */
	.asset-card {
		background: linear-gradient(135deg, #ff8c32 0%, #ff6b00 100%);
		border-radius: 16rpx;
		padding: 30rpx;
		color: #fff;
		position: relative;
		margin-bottom: 30rpx;
		flex-shrink: 0;
		margin-top: 24rpx;
	}

	.asset-top {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 20rpx;
	}

	.asset-label {
		font-size: 11px;
		opacity: 0.7;
	}

	.action-buttons {
		display: flex;
		gap: 20rpx;
	}

	.btn-withdraw,
	.btn-deposit {
		background-color: rgba(255, 237, 234, 1);
		color: rgba(255, 65, 0, 1);
		font-size: 9px;
		border-radius: 30rpx;
		padding: 0 40rpx;
		height: 56rpx;
		line-height: 56rpx;
		margin: 0;
	}

	.asset-amount {
		font-size: 48rpx;
		font-weight: bold;
		margin-bottom: 100rpx;
		//margin-top: -20rpx;
    display: flex;
	}

	.asset-bottom {
		display: flex;
		position: relative;
	}

	.income-item {
		//margin-right: 48rpx;
    width: 200rpx;
	}

	.income-label {
		font-size: 11px;
		opacity: 0.8;
		margin-bottom: 6rpx;
	}

	.income-value {
		font-size: 16px;
		font-weight: 500;
	}

	.bull-image {
		position: absolute;
		right: -13px;
		bottom: -13px;
		width: 272rpx;
		height: 240rpx;
	}

	/* 持有基金区域 */
	.fund-section-box {
		border-radius: 32rpx;
		background-color: white;
    margin-bottom: 30rpx;
	}

	.fund-section {
		margin: 8rpx;
		flex: 1;
		display: flex;
		flex-direction: column;
		overflow: hidden;
		border-radius: 32rpx;
		background: linear-gradient(180deg, rgba(255, 65, 0, 0.1) 0%, rgba(243, 238, 232, 0.1) 20%, #F3EEE8 100%);
		padding: 32rpx 20rpx;
	}

	.fund-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 20rpx;
	}

	.fund-title {
		font-size: 16px;
		font-weight: 500;

		&-red {
			color: #F54105;
		}
	}

	.fund-title::before {
		content: '';
		display: inline-block;
		width: 4px;
		height: 16px;
		// background-color: #ff6b00;
		margin-right: 10rpx;
		vertical-align: middle;
	}

	.history-btn {
		display: flex;
		align-items: center;
		color: #8b5a2b;
		font-size: 13px;

		&-icon {
			height: 32rpx;
			width: 32rpx;
			margin-right: 6rpx;
		}
	}

	.fund-list {
		flex: 1;
		overflow: auto;
	}

	.fund-item {
		background-color: #fff;
		border-radius: 16rpx;
		padding: 32rpx 40rpx;
		margin-bottom: 20rpx;
		border: 0.5px solid rgba(249, 93, 19, 0.3)
	}

	.fund-item-top {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 20rpx;
	}

	.fund-name {
		font-size: 13px;
		font-weight: 500;
	}

	.btn-add {
		background-color: #ff6b00;
		color: #fff;
		font-size: 10px;
		border-radius: 19rpx;
		padding: 0 20rpx;
		height: 38rpx;
		line-height: 38rpx;
		display: flex;
		align-items: center;
		margin: 0;

		&-append {
			height: 24rpx;
			width: 24rpx;
			margin-right: 6rpx;
		}
	}

	.fund-rate-info {
		display: flex;
		margin-bottom: 20rpx;
	}

	.rate {
		color: #ff6b00;
		font-size: 16px;
		font-weight: bold;
		margin-right: 20rpx;
	}

	.lock-period {
		background: linear-gradient(180deg, #C76423 0%, #9F450A 100%);
		color: white;
		font-size: 11px;
		padding: 0 16rpx;
		border-radius: 19rpx;
		height: 38rpx;
		display: flex;
		align-items: center;
	}

	.lock-period:not(:last-child) {
		margin-right: 8rpx;
	}

	.fund-data {
		display: flex;
		justify-content: space-between;
	}

	.data-item {
		flex: 1;
	}

	.data-label {
		font-size: 11px;
		color: rgba(0, 0, 0, 0.3);
		margin-bottom: 10rpx;
	}

	.data-value {
		font-size: 14px;
		font-weight: 500;
	}

	.positive {
		color: #ff5722;
	}
  .tui-modal-content{
    text-align: left;
    text-indent: 2em;
    color: #666;
    font-size: 12px;
    line-height: 22px;
    height: 500px;
    margin: 12px auto 20px;
    overflow-y: auto;
  }
</style>
