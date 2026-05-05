<template>
  <view :style="colorStyle">
    <view class='cash-withdrawal'>
      <!-- #ifdef H5 -->
      <text class="iconfont icon-ic_leftarrow fs-40" style="padding-left: 10px" @tap="goPage('',3)" >

        <text style="padding-left: 130px;text-align: center">
          {{ $t('提现') }}
        </text>
      </text>
      <!-- #endif -->
      <!-- #ifdef MP -->
      <view class="accountTitle">
        <view :style="{height:getHeight.barTop+'px'}"></view>
        <view class="sysTitle acea-row row-center-wrapper" :style="{height:getHeight.barHeight+'px'}">
          <view>{{ $t('提现') }}</view>
          <text class="iconfont icon-ic_leftarrow" @click="goarrow"></text>
        </view>
      </view>
      <view :style="{height:(getHeight.barTop+getHeight.barHeight)+'px'}"></view>
      <!-- #endif -->
      <view class="header">
        <view class="headerCon">
          <view class="money">
            <baseMoney :symbol="false" :money="userInfo.now_money" color='#fff' symbolSize="24" integerSize="40" decimalSize="24" weight></baseMoney>
<!--            <baseMoney v-if="SITE_NAME==='cheet'" :money="userInfo.now_money" color='#fff' symbolSize="24" integerSize="40" decimalSize="24" weight></baseMoney>-->
<!--            <view v-else style="color:white;font-size: 18px;">-->
<!--              L{{userInfo.now_money||'0.00'}}-->
<!--            </view>-->
          </view>
          <view>{{ $t('可提现金额') }}</view>
<!--          <view class="rule-btn w-72 flex-center fs-24 text&#45;&#45;w111-fff z-999"-->
<!--                :style="{top: 60  + 'px'}"-->
<!--                @tap="goRecord">{{ $t('记录') }}</view>-->
        </view>
      </view>
      <view class='wrapper'>
        <view class="nav acea-row" v-if="navList.length == 4">
          <view class="item" :class="[currentIndex==0?'on6':currentIndex==1?'on7':currentIndex==2?'on8':'on9',currentIndex==index?'items':'']"
                v-for="(item,index) in navList" :key="index" @click="swichNav(item.id,index)">
            {{item.name}}
          </view>
          <view class="navBg" :class="currentIndex==0?'on6':currentIndex==1?'on7':currentIndex==2?'on8':'on9'"></view>
        </view>
        <view class="nav acea-row" v-if="navList.length == 3">
          <view class="item" :class="[currentIndex==0?'on1':currentIndex==1?'on2':'on3',currentIndex==index?'items':'']"
                v-for="(item,index) in navList" :key="index" @click="swichNav(item.id,index)">
            {{item.name}}
          </view>
          <view class="navBg" :class="currentIndex==0?'on1':currentIndex==1?'on2':'on3'"></view>
        </view>
        <view class="nav acea-row" v-if="navList.length == 2">
          <view class="item on" :class="currentTab == item.id ? 'ons':''"
                v-for="(item,index) in navList" :key="index" @click="swichNav(item.id,index)">
            {{item.name}}
          </view>
          <view class="navBg" :class="currentIndex==0?'on4':'on5'"></view>
        </view>
        <view class="nav on" v-if="navList.length == 1">
          <view class="item" v-for="(item,index) in navList" :key="index">
            {{ item.id==0 ? $t('银行卡') : item.id==1 ? $t('提现至余额') : item.id==2 ? $t('提现至微信') : $t('提现至支付宝') }}
          </view>
        </view>
        <view :hidden='currentTab != 0'>
          <form @submit="subCash">
            <view class='list'>
              <view class="itemCon">
                <view class='item acea-row row-between-wrapper'>
                  <view class='name'>{{ $t('收款人姓名') }}</view>
                  <view class='input'><input v-model="cardholder" disabled="" :placeholder="$t('请输入持卡人姓名')" placeholder-class='placeholder'
                    name="name" onKeypress="javascript:if(event.keyCode == 32)event.returnValue = false;"></input></view>
                </view>
                <view class='item acea-row row-between-wrapper'>
                  <view class='name'>{{ $t('银行名称') }}</view>
                  <view class='input'>
                    <input v-model="bank_name" type='text' disabled="" :placeholder="$t('请输入')" placeholder-class='placeholder'
                           name="bank_name"></input></view>

                </view>
                <view class='item acea-row row-between-wrapper'>
                  <view class='name'>{{ $t('银行账户') }}</view>
                  <view class='input'><input v-model="bank_code" disabled="" type='number' :placeholder="$t('请输入卡号')" placeholder-class='placeholder'
                    name="cardnum"></input></view>
                </view>
                <view class='item acea-row row-between-wrapper'>
                  <view class='name'>{{ $t('账户类型') }}</view>
                   <view class='input'>

                                      <picker @change="bindPickerChange" :value="index" :range="accountType" >
                                        <view class="acea-row row-between-wrapper">
                                          <text class='Bank'>{{accountType[index]}}</text>
                                          <text class='iconfont icon-ic_rightarrow'></text>
                                        </view>
                                      </picker>
                   </view>
                </view>
                <view class='item acea-row row-between-wrapper'>
                  <view class='name'>{{$t("金额")}}</view>
                  <view class='input acea-row row-between-wrapper'>
                    <baseMoney v-if="is_flex_withdraw==='1'" :money="cashVal"  symbolSize="24" integerSize="40" decimalSize="24" weight></baseMoney>
                    <input v-if="is_flex_withdraw==='0'" style="font-size: 14px"   @input='inputNum' v-model='cashVal' :maxlength="moneyMaxLeng" :placeholder="$t('最低提现金额') +minPrice" placeholder-class='placeholder'
                    name="money" type='digit'></input>

                    <view class="all" v-if="is_flex_withdraw==='0'" @click="allCash">{{ $t('全部提现') }}</view>
                  </view>
                </view>
                <view class="cash-info" v-if="is_flex_withdraw=='1'" >
                  <view class="title">
                    <text>{{$t("快捷金额")}}</text>
                  </view>
                  <view class="money-list">
                    <view v-for="(item, val) in money_arr" :key="item" class="money-item"  :class="{'on': selectedIndex === item
                    , 'disabled': (Number(item) < Number(minWithdrawalAmount)||Number(minWithdrawalAmount)===0)}"
                          @click="choose_money(item)">
                      <text>{{ val }}</text>
                    </view>
                  </view>
                </view>

              </view>
              <view class='item acea-row row-between-wrapper'>
                <view class='name'>{{ $t('提现密码') }}</view>
                <view class='input'><input v-model="withdraw_pwd" type='password' :placeholder="$t('请输入密码')" placeholder-class='placeholder'
                                           name="withdraw_pwd"></input></view>
              </view>
              <view class='tip'>
                <text class="num">   {{ $t('当前可提现金额') }}:<text class="price">
<!--                  {{$t("元")}}{{userInfo.now_money}}-->
                  <baseMoney v-if="SITE_NAME==='cheet'" :money="userInfo.now_money"  symbolSize="24" integerSize="30" decimalSize="24" weight></baseMoney>
                  <span v-else style="color:#e0a558">
                    {{userInfo.now_money}}
                  </span>
                </text></text>,{{ $t('冻结佣金') }}：<text class="price">{{$t("元")}}{{userInfo.broken_commission||0}}</text>
              </view>
              <view class='tip'>
                <text class="num">  {{ $t('提现手续费') }}:<text class="price">{{withdraw_fee}}%</text></text>,{{ $t('实际到账') }}:<text class="price">{{$t("元")}}{{true_money}}</text>
              </view>
              <view class='tip'>
                <text class="num">
                  {{ $t('说明') }}:
                </text>
              </view>
<!--              <view class='tip'>-->
<!--                <text class="num">-->
<!--                1.  {{$t("非会员只允许提现一次")}}.-->
<!--                 </text>-->
<!--                </view>-->
              <view class='tip'>
                <text class="num">
                   {{$t("严格禁止一个人拥有多个账户")}}
                </text>
              </view>
            </view>

            <!-- bg-gray -->
            <button formType="submit" class='bnt bg-color'>{{ $t('立即提现') }}</button>
          </form>
        </view>
        <view :hidden='currentTab != 1'>
          <form @submit="subCash">
            <view class="list">
              <view class="itemCon">
                <view class='item acea-row row-between-wrapper'>
                  <view class='name'>{{ $t('提现') }}</view>
                  <view class='input acea-row row-between-wrapper'>
                    <input @input='inputNum'   :maxlength="moneyMaxLeng" :placeholder="$t('最低提现金额：¥') +minPrice" placeholder-class='placeholder'
                    name="money" type='digit'></input>
<!--                    <view class="all" @click="allCash">{{ $t('全部提现') }}</view>-->
                  </view>
                </view>
              </view>
              <view class='tip'>
                {{ $t('当前可提现金额') }}: <text class="price">{{$t("元")}}{{userInfo.commissionCount}}</text>,{{ $t('冻结佣金') }}：{{$t("元")}}{{userInfo.broken_commission}}
              </view>
              <view class='tip'>
                {{ $t('说明') }}: <text class="num">{{ $t('每笔佣金的冻结期为') }}{{userInfo.broken_day}}{{ $t('天，到期后可提现') }}</text>
              </view>
            </view>
            <button formType="submit" class='bnt bg-color'>{{ $t('立即提现') }}</button>
          </form>
        </view>
        <view :hidden='currentTab != 2'>
          <form @submit="subCash">
            <view class='list'>
              <view class="itemCon">
                <view class='item acea-row row-between-wrapper' v-if="extract_wechat_type == 0">
                  <view class='name'>{{ $t('账号') }}</view>
                  <view class='input'><input v-model="wechat_account" :placeholder="$t('请输入您的微信账号')" placeholder-class='placeholder'
                    name="weixin" onKeypress="javascript:if(event.keyCode == 32)event.returnValue = false;"></input></view>
                </view>
                <view class='item acea-row row-between-wrapper'>
                  <view class='name'>{{ $t('提现') }}</view>
                  <view class='input acea-row row-between-wrapper'>
                    <input @input='inputNum'   :value='cashVal' :maxlength="moneyMaxLeng" :placeholder="$t('最低提现金额：¥')+minPrice" placeholder-class='placeholder'
                    name="money" type='text'></input>
                    <view class="all" @click="allCash">{{ $t('全部提现') }}</view>
                  </view>
                </view>
              </view>
              <view class='tip'>
                {{ $t('当前可提现金额') }}: <text class="price">{{$t("元")}}{{userInfo.commissionCount}}</text>,{{ $t('冻结佣金') }}：{{$t("元")}}{{userInfo.broken_commission}}
              </view>
              <view class='tip'>
                {{ $t('提现手续费') }}: <text class="price">{{withdraw_fee}}%</text>,{{ $t('实际到账') }}:<text class="price">￥{{true_money}}</text>
              </view>
            </view>
            <button formType="submit" class='bnt bg-color'>{{ $t('立即提现') }}</button>
          </form>
        </view>
      </view>
    </view>
    <home :isHide="homeHide"></home>
  </view>
</template>


<script>
import {
  extractCash,
  extractBank,
  getUserInfo,
  getBank, userInfo
} from '@/api/user.js';
	import {
		toLogin
	} from '@/libs/login.js';
	import {
		mapGetters
	} from "vuex";
	import colors from '@/mixins/color.js';
  import home from "@/components/home/index.vue";
  import {SITE_NAME} from "@/config/app";
	export default {
		components: {home},
		mixins:[colors],
		data() {
			return {
        selectedIndex:0,
        SITE_NAME:SITE_NAME,
        homeHide:true,
				// #ifdef MP
				getHeight: this.$util.getWXStatusHeight(),
				// #endif
				navList: [],
				currentTab: '', //当前支付方式编号；
				currentIndex:0, //索引值；
				index: 0,

        accountType:[
            this.$t("储蓄账户"),
            this.$t("活期账户"),
            this.$t("支票账户")
        ],
				array: [], //提现银行
				minPrice: 0.00, //最低提现金额
				userInfo: [],
        withdraw_pwd:'',
        money_arr:{
          // '40rb':40000,
          // '100rb':100000,
          // '300rb':300000,
          // '600rb':600000,
          // '2jt':2000000,
          // '10jt':10000000,
          // '20jt':20000000,
          // '30jt':30000000,
          // '60jt':60000000
        },
        is_flex_withdraw:0,
        minWithdrawalAmount:0,
				isClone: false,
				isAuto: false, //没有授权的不会自动授权
				isShowAuth: false, //是否隐藏授权
				qrcodeUrlW: "",
				qrcodeUrlZ: "",
				prevent: true, //避免重复提交成功多次
				moneyMaxLeng: 8,
				withdraw_fee: '0',
				true_money: 0,
				extract_wechat_type:0,
				cashVal: '',
				cardholder: '',
				bank_code: '',
        ifsc:"",
        bank_name:'',
				wechat_account: '',
				alipay_name: '',
				alipay_account: '',
        is_bink_bank:false
			};
		},
		computed: {
			...mapGetters(['isLogin']),
			disabled(){
				return true
			},
      // 计算属性，用于格式化显示
      formattedNumber: {
        get() {
          // 当获取值时，将数字格式化为三位数字法
          return this.number ? this.number.toLocaleString() : '';
        },
        set(newValue) {
          // 当设置值时，移除千位分隔符并更新 number
          this.number = parseFloat(newValue.replace(/\s*,\s*/g, ''));
        },
      },
		},
		onLoad() {

			uni.removeStorageSync('form_type_cart');
			if (this.isLogin) {
				const app = getApp();
				if (app.globalData.isUploading) return;
				this.navList = [];
				this.currentIndex = 0;
				this.prevent = true;
				this.cashVal = 0;
				this.$nextTick(()=>{
					this.cashVal = '';
				})
        this.getUserBank();
				this.getUserInfo();
				this.getUserExtractBank();
			} else {
				toLogin()
			}
		},
		methods: {
      choose_money(item){

        if (item >= this.minWithdrawalAmount && this.minWithdrawalAmount!==0) {
          this.selectedIndex = item
          this.cashVal = '';
          this.$nextTick(()=>{
            this.cashVal = item;
            // this.inputNum();
          })
        }

      },
      goRecord(){

        uni.reLaunch({url:"/pages/users/extract_list/index"});
      },
      goPage(url, type){
        if(type == 1){
          uni.navigateTo({
            url
          })
        }else if(type == 3){
          this.$util.backPage();
        }
      },
			goarrow(){
				uni.navigateBack()
			},
			allCash(){
			//	this.cashVal = '';
				this.$nextTick(()=>{
					this.cashVal = this.userInfo.now_money;
					this.inputNum(this.cashVal);
				})
			},
			inputNum: function(val) {
		//		let value = e?e.detail.value:this.cashVal;
        // 处理输入事件，确保输入的是数字
        //const value = event.target.value
         //this.cashVal =val
				// let dot = val.indexOf('.');
				// if(dot>-1){
				// 	this.moneyMaxLeng = dot+3;
				// }else{
				// 	this.moneyMaxLeng = 8
				// }
				this.true_money = Math.floor((this.$util.$h.Mul(val,this.$util.$h.Div(this.$util.$h.Sub(100,this.withdraw_fee),100)))*100)/100 || 0;
			},
			/**
			 * 上传文件
			 *
			 */
			uploadpic: function(type) {
				let that = this;
				that.$util.uploadImageOne('upload/image', function(res) {
					if (type === 'W') {
						that.qrcodeUrlW = res.data.url;
					} else {
						that.qrcodeUrlZ = res.data.url;
					}
				});
			},
			/**
			 * 删除图片
			 *
			 */
			DelPicW: function() {
				this.qrcodeUrlW = "";
			},
			DelPicZ: function() {
				this.qrcodeUrlZ = "";
			},
			onLoadFun: function() {
				this.getUserInfo();
			this.getUserExtractBank();
				this.isShowAuth = false;
			},
			// 授权关闭
			authColse: function(e) {
				this.isShowAuth = e
			},
      getUserBank:function (){
        getBank().then(res=>{
          if(res.status===200){
                this.is_bink_bank = true;
                this.cardholder = res.data.cardholder;
                this.bank_code = res.data.cardnumber;
                this.bank_name = res.data.bank;
                this.ifsc = res.data.ifsc;
          }
        }).catch(err => {
          return this.$util.Tips({
            title: err
          }, {
            url: '/pages/users/user_bank/index',
            tab: 2
          });
        });
      },
			getUserExtractBank: function() {
				let that = this;
				extractBank().then(res => {
          that.money_arr = res.data.withdraw_amount_list;
          that.is_flex_withdraw = res.data.is_flex_withdraw;
					// let array = res.data.extractBank;
					// array.unshift(this.$t("请选择银行"));
					// that.$set(that, 'array', array);
					that.minPrice = res.data.withdraw_limit;
					that.withdraw_fee = res.data.withdraw_fee;
          that.minWithdrawalAmount = res.data.withdraw_limit
					// that.extract_wechat_type = res.data.extract_wechat_type;
					// that.cardholder = res.data.cardholder;
					// that.bank_code = res.data.bank_code;
					// that.wechat_account = res.data.wechat_account;
					// that.alipay_name = res.data.alipay_name;
					// that.alipay_account = res.data.alipay_account;
				});
			},
			/**
			 * 获取个人用户信息
			 */
			getUserInfo: function() {
				let that = this;
        userInfo().then(res => {
          that.userInfo = res.data;
        })
				// getUserInfo().then(res => {
				// 	that.userInfo = res.data;
				// 	if(res.data.user_extract_bank_status){
				// 		this.navList.push(
				// 			  {
				// 				'name': '银行卡',
				// 				'id': 0
				// 			  }
				// 		)
				// 	}
				// 	if(res.data.user_extract_balance_status){
				// 		this.navList.push(
				// 			{
				// 				'name': '余额',
				// 				'id': 1
				// 			}
				// 		)
				// 	}
				// 	if(res.data.user_extract_wechat_status){
				// 		this.navList.push(
				// 			{
				// 				'name': '微信',
				// 				'id': 2
				// 			}
				// 		)
				// 	}
				// 	if(res.data.user_extract_alipay_status){
				// 		this.navList.push(
				// 			{
				// 				'name': '支付宝',
				// 				'id': 3
				// 			}
				// 		)
				// 	}
				// 	this.currentTab = this.navList[0].id;
				// })


			},
			swichNav: function(current,index) {
				this.currentTab = current;
				this.currentIndex = index;
			},
			bindPickerChange: function(e) {
				this.index = e.detail.value;
			},
      subCash: function(e) {
        let that = this,

            value = e.detail.value;
        // if(!that.is_bink_bank)return this.$util.Tips({
        //   title: this.$t('请绑定的银行卡')
        // });
        if (that.currentTab == 0) { //银行卡
          if (value.name.length == 0) return this.$util.Tips({
            title: this.$t('请填写持卡人姓名')
          });
          if (value.cardnum.length == 0) return this.$util.Tips({
            title: this.$t('请填写卡号')
          });
          // if (that.index == 0) return this.$util.Tips({
          //   title: this.$t("请选择银行")
          // });
          if ( SITE_NAME ==='gsa' && that.ifsc.length == 0) return this.$util.Tips({
            title: this.$t('请填写')+" ifsc"
          });
          value.extract_type = 'bank';
          value.bankname = that.array[that.index];
        } else if (that.currentTab == 1) { //余额
          value.extract_type = 'balance';
        } else if (that.currentTab == 2) { //微信
          value.extract_type = 'weixin';
          if (that.extract_wechat_type == 0) {
            if (value.weixin.length == 0) return this.$util.Tips({
              title: this.$t('请填写微信号')
            });
            if (that.qrcodeUrlW == '') return this.$util.Tips({
              title: this.$t('请上传图片')
            });
            value.qrcode_url = that.qrcodeUrlW;
          }
        } else if (that.currentTab == 3) { //支付宝
          value.extract_type = 'alipay';
          if (value.name.length == 0) return this.$util.Tips({
            title: this.$t('请填写姓名')
          });
          if (value.alipay_code.length == 0) return this.$util.Tips({
            title: this.$t('请填写账号')
          });
          if (that.qrcodeUrlZ == '') return this.$util.Tips({
            title: this.$t('请上传图片')
          });
          value.qrcode_url = that.qrcodeUrlZ;
        }
        value.money = that.cashVal
        if (value.money.length == 0) return this.$util.Tips({
          title: this.$t('请填写提现金额')
        });
        if (Number(value.money) < Number(that.minPrice)) return this.$util.Tips({
          title: this.$t('提现金额不能低于') +this.$t("元")+ that.minPrice
        });
        if (value.withdraw_pwd.length == 0) return this.$util.Tips({
          title: this.$t('请输入密码')
        });
        const regex = /^\d{6}$/;
        if (!regex.test(value.withdraw_pwd)) {
          return this.$util.Tips({
            title: this.$t('请输入6位数字密码')
          });
        }
        value.ifsc = that.ifsc;
        value.bankname = that.bank_name
        value.account_type = this.accountType[this.index]
        if (this.prevent) {
          this.prevent = false;
        } else {
          return;
        }

      extractCash('money',value).then(res => {
         // if(that.userInfo['on_group']===0 && that.userInfo['svip_id']===8){
         //   uni.showModal({
         //     title: that.$t('提示'),
         //     content: res.msg+"<\n>"+that.$t("加入WhatsApp群组即可提现确定跳转吗"),
         //     showCancel: false, // 是否显示取消按钮
         //     success(res1) {
         //       if (res1.confirm) {
         //         // 用户点击了确定按钮
         //         const whatsappLink = that.userInfo['whatsapp_link']; // WhatsApp 群组链接
         //         // #ifdef APP-PLUS
         //         // 在 App 环境下使用 plus.runtime.launchApplication
         //         plus.runtime.launchApplication({
         //           action: whatsappLink
         //         }, function(e) {
         //
         //         });
         //         // #endif
         //
         //         // #ifndef APP-PLUS
         //         // 在非 App 环境下（如 H5 或小程序）直接跳转到链接
         //         window.location.href = whatsappLink;
         //         // #endif
         //       }
         //     }
         //   });
         //   return;
         // }

					if(that.currentTab == 1){
						return this.$util.Tips({
							title: res.msg,
							icon: 'success'
						}, {
							url: '/pages/users/user_money/index',
							tab: 2
						});
					}else{
						return this.$util.Tips({
							title: res.msg,
							icon: 'success'
						}, {
							url: '/pages/users/user_cash/status',
							tab: 2
						});
					}
				}).catch(err => {
					setTimeout(e => {
						this.prevent = true
					}, 1500)
					return this.$util.Tips({
						title: err
					});
				});
			}
		}
	}
</script>

<style lang="scss">
.rule-btn{
  width: 140rpx;
  height: 48rpx;
  background: rgba(0,0,0,0.3);
  border-radius: 24rpx 0 0 24rpx;
  position: fixed;
  right: 0;
  z-index: 20;
}
	.cash-withdrawal{
		.accountTitle{
			background: linear-gradient(90deg, var(--view-theme) 0%, var(--view-gradient) 100%);
			position: fixed;
			left:0;
			top:0;
			width: 100%;
			z-index: 99;
			.sysTitle{
				width: 100%;
				position: relative;
				font-weight: 500;
				color: #fff;
				font-size: 30rpx;
				.iconfont{
					position: absolute;
					font-size: 36rpx;
					left:11rpx;
					width: 60rpx;
				}
			}
		}
		.header{
			width: 100%;
			height: 380rpx;
			background: linear-gradient(90deg, var(--view-theme) 0%, var(--view-gradient) 100%);
			font-size: 30rpx;
			font-weight: 400;
			color: #F5F5F5;
			text-align: center;
			padding-top: 88rpx;
			position: relative;

			&::after{
				position: absolute;
				content: ' ';
				width: 50%;
				height: 160rpx;
				background: linear-gradient(180deg, var(--view-theme) 0%, #F5F5F5 100%);
				left: 0;
			}

			&:before{
				position: absolute;
				content: ' ';
				width: 50%;
				height: 160rpx;
				background: linear-gradient(180deg, var(--view-gradient) 0%, #F5F5F5 100%);
				right: 0;
				bottom: -146rpx;
			}

			.headerCon{
				background-image: url('../static/cashBg.png');
				background-repeat: no-repeat;
				background-size: 100% 100%;
				width: 100%;
				height: 278rpx;
			}

			.money{
				font-size: 76rpx;
				font-weight: 600;
				color: #FFFFFF;
				font-family: 'Regular';
				margin-bottom: 16rpx;
			}
		}
	}

	.cash-withdrawal .wrapper{
		width: 710rpx;
		margin: -100rpx auto 0 auto;
		position: relative;
		z-index: 9;

		.nav{
			width: 100%;
			height: 110rpx;
			background-color: rgba(255, 255, 255, 0.9);
			border-radius: 24rpx 24rpx 0 0;
			position: relative;
			z-index: 9;

			&.on{
				height: unset;
				padding: 18rpx 0 8rpx 0;
				background-color: #fff;

				.item{
					padding-top: 0;
					padding-left: 30rpx;
					font-weight: 500;
					color: #333;
				}
			}

			.item{
				width: 33.33%;
				height: 84rpx;
				line-height: 84rpx;
				color: #666666;
				font-size: 26rpx;
				position: relative;
				z-index: 9;

				&.items{
					font-size: 28rpx;
					color: var(--view-theme);
					font-weight: 500 !important;
				}

				&.on{
					width: 50%;
					padding-left: 0;
					text-align: center;
				}

				&.ons{
					color: var(--view-theme);
					font-weight: 500;
					font-size: 28rpx;
				}

				&.on1,&.on2,&.on3{
					font-weight: 400;
					padding-left: 0;
					text-align: center;
				}
				&.on6,&.on7,&.on8,&.on9{
					width: 25%;
					font-weight: 400;
					padding-left: 0;
					text-align: center;
				}
			}
			.navBg{
				position: absolute;
				background-repeat: no-repeat;
				background-size: 100% 100%;
				width: 710rpx;
				height: 122rpx;
				left:0;
				bottom: 0;
				box-sizing: border-box;

				&.on1{
					background-image: url('../static/tixian01.png');
				}

				&.on2{
					background-image: url('../static/tixian02.png');
				}

				&.on3{
					background-image: url('../static/tixian03.png');
				}

				&.on4{
					background-image: url('../static/tixian04.png');
				}

				&.on5{
					background-image: url('../static/tixian05.png');
				}

				&.on6{
					background-image: url('../static/tixian06.png');
				}

				&.on7{
					background-image: url('../static/tixian07.png');
				}

				&.on8{
					background-image: url('../static/tixian08.png');
				}

				&.on9{
					background-image: url('../static/tixian09.png');
				}
			}
		}

		.bnt {
			font-size: 28rpx;
			color: #fff;
			width: 710rpx;
			height: 88rpx;
			text-align: center;
			border-radius: 50rpx;
			line-height: 88rpx;
			margin: 48rpx auto;
		}
	}

	.cash-withdrawal .wrapper .list {
		padding: 0 30rpx 48rpx 30rpx;
		background-color: #fff;
		border-radius: 0 0 24rpx 24rpx;

		.itemCon{
			border-bottom: 1px solid #EEEEEE;
			padding-bottom: 15rpx;
			margin-bottom: 42rpx;
		}
	}

	.cash-withdrawal .wrapper .list .item {
		font-size: 28rpx;
		color: #333;
		padding: 28rpx 0;
	}

	.cash-withdrawal .wrapper .list .item .name {
		width: 130rpx;
	}

	.cash-withdrawal .wrapper .list .item .input {
		width: 480rpx;

		input{
			font-size: 28rpx;
		}

		.iconfont{
			color: #ccc;
		}

		.icon-ic_camera{
			font-size: 38rpx;
			margin-bottom: 6rpx;
		}

		.all{
			font-size: 26rpx;
			color: var(--view-theme);
		}
	}

	.cash-withdrawal .wrapper .list .item .input .placeholder {
		color: #ccc;
	}

	.cash-withdrawal .wrapper .list .item .picEwm,
	.cash-withdrawal .wrapper .list .item .pictrue {
		width: 128rpx;
		height: 128rpx;
		border-radius: 14rpx;
		position: relative;
		margin-right: 23rpx;
		background: #F5F5F5;
	}

	.cash-withdrawal .wrapper .list .item .picEwm image {
		width: 100%;
		height: 100%;
		border-radius: 3rpx;
	}

	.cash-withdrawal .wrapper .list .item .picEwm .icon-ic_close {
		position: absolute;
		right: 0;
		top: 0;
		font-size: 24rpx;
		width: 32rpx;
		height: 32rpx;
		background: #999999;
		border-radius: 0 16rpx 0 16rpx;
		color: #fff;
		text-align: center;
		line-height: 32rpx;
	}

	.cash-withdrawal .wrapper .list .item .pictrue {
		font-size: 22rpx;
		color: #BBBBBB;
	}

	.cash-withdrawal .wrapper .list .item .pictrue .icon-icon25201 {
		font-size: 47rpx;
		color: #DDDDDD;
		margin-bottom: 3px;
	}

	.cash-withdrawal .wrapper .list .tip {
		font-size: 20rpx;
		color: #999;
		margin-top: 16rpx;

		.price{
			color: var(--view-theme);
			margin: 0 16rpx;
		}

		.num{
			margin-left: 16rpx;
		}
	}

	.cash-withdrawal .wrapper .list .tip2 {
		font-size: 26rpx;
		color: #999;
		text-align: center;
		margin: 44rpx 0 20rpx 0;
	}

	.cash-withdrawal .wrapper .list .value {
		height: 135rpx;
		line-height: 135rpx;
		border-bottom: 1rpx solid #eee;
		width: 690rpx;
		margin: 0 auto;
	}

	.cash-withdrawal .wrapper .list .value input {
		font-size: 80rpx;
		color: #282828;
		height: 135rpx;
		text-align: center;
	}

	.cash-withdrawal .wrapper .list .value .placeholder2 {
		color: #bbb;
	}
	.bg-gray{
		background-color: var(--view-theme);
		opacity: 0.4;
	}
.cash-info {
  display: flex;
  flex-direction: column;
}

.title {
  margin-bottom: 10px;
}

.money-list {
  display: flex;
  flex-wrap: wrap;
  gap: 10px; /* 设置列间距 */
}

.money-item {
  flex: 1 1 20%; /* 每个项占 25% 的宽度，实现四列布局 */
  text-align: center;
  padding: 10px;
  border: 1px solid #ccc; /* 可选：添加边框以区分每个项 */
  border-radius: 8px;
  border-width: 1px;
  &.on {
    border: 1px solid #FF4100;
   background: linear-gradient(180deg, #FFFFFF 0%, #FEF5E6 100%);
 }
}
.money-item.disabled {
  background-color: #f0f0f0;
  color: #aaa;
  cursor: not-allowed;
}

.money-item.disabled:hover {
  background-color: #f0f0f0;
}
</style>
