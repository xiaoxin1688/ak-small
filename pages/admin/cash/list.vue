<template>
  <view class="user-list">

    <view class='nav acea-row'>

      <text class="iconfont icon-ic_leftarrow fs-40" style="padding-left: 10px" @tap="goPage('/pages/admin/cash/index',1)"></text>

      <view class='item'>{{$t("提现记录")}}</view>
    </view>
    <!--    <text class="iconfont icon-ic_leftarrow fs-40" style="padding-left: 10px" @tap="goPage('/pages/admin/cash/index',1)">-->

    <!--    </text>-->
    <!--    <view class='item'>{{$t("收款记录")}}</view>-->
    <view class="searchCon acea-row row-between-wrapper">
<!--      <view class="search acea-row row-middle">-->
<!--        <text class="iconfont icon-ic_search"></text>-->
<!--        <input class="inputs" :placeholder="$t('请输入用户昵称/ID')" placeholder-class='placeholder' confirm-type='search' name="search"-->
<!--               v-model="keyword" @confirm="searchSubmit"></input>-->
<!--      </view>-->
<!--      <view v-if="storeNum">-->
<!--        <view @click="manageTap" v-if="administer">{{ $t('取消') }}</view>-->
<!--        <view class="edit on acea-row row-center-wrapper" @click="manageTap" v-else>-->
<!--          <text class="iconfont icon-ic_batch"></text>-->
<!--        </view>-->
<!--      </view>-->
<!--      <view class="edit acea-row row-center-wrapper" @click="filterTap" v-if="!administer">-->
<!--        <text class="iconfont icon-ic_sort"></text>-->
<!--      </view>-->
    </view>
    <view class="list" v-if="userLists.length">
      <checkbox-group @change="checkboxChange">
        <view class="acea-row row-middle" v-for="(item, index) in userLists" :key="index">

          <view class="item acea-row row-center-wrapper">
<!--            <view class="pictrue">-->
<!--              <image :src="item.avatar"></image>-->
<!--            </view>-->
            <view class="text">
              <view class="info acea-row row-middle" style="display: block">
                <view>{{ $t('提现到') }}：<text><span v-if="item.type===1">{{$t('余额')}}</span><span v-else>{{$t('佣金')}}</span></text></view>
                <view>{{ $t('持卡人') }}：<text>{{item.bank_name}}</text></view>
                <view>{{ $t('卡号') }}：<text>{{item.bank_code}}</text></view>
                <view>{{ $t('银行') }}：<text>{{item.bank_address}}</text></view>
                <view>{{ $t('金额') }}：<text>{{item.extract_price}}</text></view>
                <view>{{ $t('提现时间') }}：<text>{{item.add_time}}</text></view>
                <view>{{ $t('状态') }}：<text>
                  <span v-if="item.status===0">{{$t('审核中')}}</span><span v-else-if="item.status===1">{{$t('通过')}}</span><span v-else>{{$t('拒绝')}}</span>
                </text></view>
                <view>{{ $t('转账状态') }}：<text>
                  <span v-if="item.pay_status==0">{{$t('未转账')}}</span><span v-else>{{$t('已转账')}}</span>
                </text></view>
              </view>
            </view>
          </view>
        </view>
      </checkbox-group>
    </view>
    <block v-if="userLists.length == 0 && !loading">
      <emptyPage :title="$t('暂无用户信息～')" src="/statics/images/empty-box.gif"></emptyPage>
    </block>
    <Loading :loaded="loadend" :loading="loading"></Loading>

  </view>
</template>


<script>
import Loading from '@/components/Loading/index'
import emptyPage from '@/components/emptyPage.vue';
import footerPage from '../components/footerPage/index.vue';
import {
  getUserList,
  getStoreUserList,
  getGroupList,
  getStoreGroupList,
  postUserUpdate,
  getLevelList,
  getStoreLevelList, cashList
} from "@/api/admin";
import {
  mapGetters
} from "vuex";
export default {
  components: {
    footerPage,
    emptyPage,
    Loading
  },
  computed: mapGetters(["storeNum"]),
  data() {
    return {
      getHeight: this.$util.getWXStatusHeight(),

      administer:0,
      isAllSelect: false,
      userLists:[],
      visible:false,
      visibleLable:false, //标签是否显示
      loadTitle: this.$t('加载更多'),
      loading: false,
      loadend: false,
      limit: 20,
      page: 1,
      keyword:'', //搜索字段
      visibleBalance: false,
      type: 0,
      visibleMember:false,
      visibleCoupon:false,
      uid: 0,
      groupArray:[],
      userInfo:{},
      levelArray:[],
      visibleFilter:false,
      filterData:{
        labelIds:'',
        groupIds:0,
        levelIds:0
      }
    }
  },
  onShow() {
  },
  onLoad() {
    this.userList();
   // this.groupList();
  },
  methods: {
    goPage(url,type){
      console.log()
      uni.navigateTo({
        url:url
      })
      return
      if(type == 1){
        uni.navigateTo({
         url:url
        })
      }else if(type == 2){
        uni.switchTab({
          url
        })
      }else if(type == 3){
        this.$util.backPage();
      }
    },
    goarrow(){
      uni.navigateBack()
    },
    filterChange(data){
      this.visibleFilter = false
      this.filterData = data
      this.init();
    },
    filterCloseDrawer(){
      this.visibleFilter = false
    },
    filterTap(){
      this.visibleFilter = true;
      this.$refs.filter.productLabel();
      this.levelList();
      // this.groupList();
    },
    sendCoupon(){
      if(!this.getIds().length){
        this.$util.Tips({
          title: this.$t('请选择商品')
        });
        return
      }
      this.visibleCoupon = true;
      this.$refs.coupon.userCoupon(1,this.getIds());
    },
    levelList(){
      let funApi = '';
      if(this.storeNum){
        funApi = getLevelList;
      }else{
        funApi = getStoreLevelList;
      }
      funApi().then(res=>{
        this.levelArray = res.data.list;
      }).catch(err=>{
        this.$util.Tips({
          title: err
        });
      })
    },
    groupList(){
      let funApi = '';
      if(this.storeNum){
        funApi = getGroupList;
      }else{
        funApi = getStoreGroupList;
      }
      funApi().then(res=>{
        this.groupArray = res.data;
      }).catch(err=>{
        this.$util.Tips({
          title: err
        });
      })
    },
    userUpdate(data){
      postUserUpdate(data).then(res=>{
        this.$util.Tips({
          title: res.msg
        });
      }).catch(err=>{
        this.$util.Tips({
          title: err
        });
      })
    },
    bindLevelChange(e){
      this.userUpdate({
        type:1,
        uid:this.uid,
        level:this.levelArray[e.detail.value].id
      })
      this.init();
    },
    bindPickerChange(e){
      if(!this.getIds().length){
        this.$util.Tips({
          title: this.$t('请选择商品')
        });
        return
      }
      this.userUpdate({
        type:4,
        uid:this.getIds(),
        group_id:this.groupArray[e.detail.value].id
      })
    },
    goDetails(item){
      uni.navigateTo({
        url: '/pages/admin/user/index?uid='+item.uid+'&types='+this.storeNum
      })
    },
    couponCloseDrawer(){
      this.visibleCoupon = false
    },
    memberCloseDrawer(){
      this.visibleMember = false
    },
    balanceCloseDrawer(){
      this.visibleBalance = false
    },
    successChange(){
      this.visibleMember = false
      this.visibleBalance = false
      this.init();
    },
    //批量编辑标签
    editLabels(){
      if(!this.getIds().length){
        this.$util.Tips({
          title: this.$t('请选择商品')
        });
        return
      }
      this.visibleLable = true
      this.visible = false
      this.$refs.lable.productLabel({},1,this.getIds());
    },
    //批量获取id集合
    getIds(){
      let ids = []
      this.userLists.forEach(item=>{
        if(item.checked){
          ids.push(item.uid)
        }
      })
      ids.slice(0, 100)
      return ids
    },
    init(){
      this.userLists = [];
      this.page = 1;
      this.loadend = false;
      this.loading = false;
      this.userList();
    },
    searchSubmit(){
      this.init();
    },
    userList(){
      let that = this;
      if (this.loading) return;
      if (this.loadend) return;
      that.loading = true;
      that.loadTitle = "";
      cashList({
        page: that.page,
        limit: that.limit,
      }).then(res=>{
        let userLists =  res.data.list.list;
        userLists.forEach(item => {
          item.checked = false;
        })
        this.isAllSelect = false
        let loadend = userLists.length < that.limit;
        that.userLists = that.$util.SplitArray(userLists, that.userLists);
        that.$set(that, 'userLists', that.userLists);
        that.loadend = loadend;
        that.loadTitle = loadend ? this.$t('没有更多内容啦～') : this.$t('加载更多');
        that.page = that.page + 1;
        that.loading = false;
      }).catch(err=>{
        that.loading = false;
        that.loadTitle = this.$t("加载更多");
      })
    },
    editInfo(index){
      switch (index) {
        case 0:
          this.visible = false
          this.visibleBalance = true
          this.type = 0
          break;
        case 1:
          this.visible = false
          this.visibleBalance = true
          this.type = 1
          break;
        case 2:
          this.visible = false
          break;
        case 3:
          this.visible = false
          this.visibleMember = true
          break;
        case 4:
          this.visible = false
          this.visibleCoupon = true
          break;
      }
    },
    lableCloseDrawer(){
      this.visibleLable = false
    },
    openDrawer(item){
      this.visible = true
      this.uid = item.uid
      this.userInfo = item;
      this.levelList();
      this.$refs.coupon.userCoupon(0);
    },
    closeDrawer(){
      this.visible = false
    },
    manageTap() {
      this.administer = !this.administer;
    },
    checkboxChange(event) {
      let idList = event.detail.value;
      this.userLists.forEach((item) => {
        if (idList.indexOf(item.uid + '') !== -1) {
          item.checked = true;
        } else {
          item.checked = false;
        }
      })
      if (idList.length == this.userLists.length) {
        this.isAllSelect = true;
      } else {
        this.isAllSelect = false;
      }
    },
    forGoods(val) {
      let that = this;
      if (!that.userLists.length) return
      that.userLists.forEach((item) => {
        if (val) {
          item.checked = true;
        } else {
          item.checked = false;
        }
      })
    },
    checkboxAllChange(event) {
      let value = event.detail.value;
      if (value.length) {
        if(this.userLists.length>100){
          this.$util.Tips({
            title: this.$t('每次最多只提交100条数据')
          });
        }
        this.isAllSelect = true;
        this.forGoods(1)
      } else {
        this.isAllSelect = false;
        this.forGoods(0)
      }
    },
  },
  onReachBottom(){
    this.userList();
  }
}
</script>

<style lang="scss" >
/deep/checkbox .uni-checkbox-input.uni-checkbox-input-checked {
  border-color: #2A7EFB !important;
  background-color: #2A7EFB !important;
}
/deep/checkbox:not([disabled]) .uni-checkbox-input:hover {
  border-color: #d1d1d1 !important;
}
/deep/.empty-page{
  margin-top: 20rpx;
}
.accountTitle{
  background: #F5F5F5;
  position: fixed;
  left:0;
  top:0;
  width: 100%;
  z-index: 99;
  padding-bottom: 6rpx;
  .sysTitle{
    width: 100%;
    position: relative;
    font-weight: 500;
    color: #333333;
    font-size: 30rpx;
    .iconfont{
      position: absolute;
      font-size: 42rpx;
      left:20rpx;
      width: 60rpx;
      font-weight: 500;
    }
  }
}
.user-list{
  //padding: 20rpx 40rpx 0 40rpx;
  .searchCon{
    .search{
      // width: 526rpx;
      flex: 1;
      height: 72rpx;
      background: #FFFFFF;
      border-radius: 50rpx;
      padding: 0 34rpx;
      margin-right: 20rpx;

      .iconfont{
        color: #999;
        font-size: 32rpx;
        margin-right: 16rpx;
      }
      .inputs{
        font-size: 28rpx;
        width: 100%;
        height: 100%;
        flex: 1;
      }
      .placeholder{
        color: #ccc;
      }
    }
    .edit{
      width: 72rpx;
      height: 72rpx;
      background: #FFFFFF;
      border-radius: 50%;
      &.on{
        margin-right: 20rpx;
      }
      .iconfont {
        color: #666;
        font-size: 36rpx;
      }
    }
  }
  .list{
    padding: 0 40rpx;
    //padding-botto
    // m: 20rpx;
    margin-top: 32rpx;
    /deep/uni-checkbox .uni-checkbox-input{
      background-color: #f5f5f5;
      margin: 0 20rpx 20rpx 0;
    }
    /deep/wx-checkbox .wx-checkbox-input{
      background-color: #f5f5f5;
      margin: 0 20rpx 20rpx 0;
    }
    .item {
      width: 100%;
      background-color: #fff;
      padding: 30rpx 40rpx;
      box-sizing: border-box;
      margin-bottom: 20rpx;
      border-radius: 24rpx;
      position: relative;
      flex: 1;
      .icon-ic_more{
        position: absolute;
        right: 20rpx;
        top: 30rpx;
        color: #999;
        font-size: 40rpx;
      }
      .pictrue{
        width: 96rpx;
        height: 96rpx;
        margin-right: 24rpx;
        image {
          width: 100%;
          height: 100%;
          border-radius: 50%;
        }
      }
      .text{
        flex: 1;
        overflow: hidden;
        .top{
          .name {
            max-width: 230rpx;
            font-size: 28rpx;
            font-weight: 600;
            color: #333333;
            font-family: PingFang SC, PingFang SC;
          }
          .svip {
            width: 56rpx;
            height: 26rpx;
            background: linear-gradient(270deg, #484643 0%, #1F1B17 100%);
            border-radius: 100rpx;
            font-size: 18rpx;
            font-family: PingFang SC, PingFang SC;
            font-weight: 600;
            color: #FDDAA4;
            margin-left: 10rpx;
          }
          .vip{
            min-width: 64rpx;
            // height: 26rpx;
            padding: 0 10rpx;
            background: #FEF0D9;
            border: 1px solid #FACC7D;
            border-radius: 50rpx;
            font-size: 18rpx;
            font-family: PingFang SC, PingFang SC;
            font-weight: 500;
            color: #DFA541;
            margin-left: 10rpx;
            .iconfont {
              font-size: 20rpx;
              margin-right: 4rpx;
            }
          }
        }
        .phone{
          font-size: 24rpx;
          font-family: PingFang SC, PingFang SC;
          font-weight: 400;
          color: #999999;
          margin-top: 4rpx;
        }
        .info {
          font-size: 30rpx;
          font-weight: 400;
          color: #333333;
          margin-top: 4rpx;
          text {
            color: #999999;
            margin-right: 28rpx;
          }
        }
      }
      .bottom{
        margin-top: 26rpx;
        .bnt{
          width: 144rpx;
          height: 56rpx;
          border:1px solid #ccc;
          font-size: 24rpx;
          font-family: PingFang SC, PingFang SC;
          font-weight: 400;
          color: #333333;
          border-radius: 50rpx;
          &~.bnt{
            margin-left: 16rpx;
          }
          &.on{
            border-color: #2A7EFB;
            background-color: #2A7EFB;
            color: #fff;
          }
          &.up{
            border-color: #FF7E00;
            color: #FF7E00;
          }
        }
      }
    }
  }
  .footerH {
    height: calc(constant(safe-area-inset-bottom)); ///兼容 IOS<11.2/
    height: calc(env(safe-area-inset-bottom)); ///兼容 IOS>11.2/
  }
  .footer {
    box-sizing: border-box;
    padding: 0 32rpx;
    width: 100%;
    height: 96rpx;
    background-color: #fff;
    position: fixed;
    bottom: 0;
    z-index: 30;
    height: calc(96rpx + constant(safe-area-inset-bottom)); ///兼容 IOS<11.2/
    height: calc(96rpx + env(safe-area-inset-bottom)); ///兼容 IOS>11.2/
    padding-bottom: constant(safe-area-inset-bottom); ///兼容 IOS<11.2/
    padding-bottom: env(safe-area-inset-bottom); ///兼容 IOS>11.2/
    width: 100%;
    left: 0;

    /deep/uni-checkbox .uni-checkbox-input{
      margin-bottom: 6rpx;
    }

    .bnt {
      width: 160rpx;
      height: 64rpx;
      border-radius: 50rpx;
      border: 1rpx solid #2A7EFB;
      color: #2A7EFB;
      font-size: 24rpx;
      font-family: PingFang SC, PingFang SC;
      font-weight: 500;
      &~.bnt{
        margin-left: 16rpx;
      }
    }
  }
  .edit-list{
    background-color: #fff;
    padding: 45rpx 34rpx;
    .item{
      font-family: PingFang SC, PingFang SC;
      font-weight: 400;
      color: #333333;
      font-size: 32rpx;
      text-align: center;
      height: 106rpx;
      line-height: 106rpx;
    }
  }
}
.info view{
  padding: 5px 0;
}
.nav {
  background-color: #fff;
  height: 80rpx;
  width: 100%;
  line-height: 80rpx;
  margin-top: 20px;
}

.nav .item {
  flex: 1;
  text-align: center;
  font-size: 28rpx;
  color: #333;
}

.nav .item.on {
  color: var(--view-theme);
  /* border-bottom: 3rpx solid var(--view-theme); */
  font-size: 30rpx;
  position: relative;
}
.nav .item.on::after{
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
