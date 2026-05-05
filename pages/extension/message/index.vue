<template>
  <view class="container">
    <!-- Tab Navigation -->
    <view class="tabs">
      <view
          class="tab"
          :class="{ active: activeTab === 0 }"
          @click="switchTab(0)"
      >
        服务消息
      </view>
      <view
          class="tab"
          :class="{ active: activeTab === 1 }"
          @click="switchTab(1)"
      >
        支付消息
      </view>
    </view>
    <scroll-view
        class="message-list"
        :scroll-y="true"
        @scrolltolower="loadMore"
    >
    <!-- Message List -->
    <!-- 如果没有数据 -->
    <view v-if="displayedMessages.length === 0 && !loading" class="empty">
      暂无数据
    </view>
    <view v-else class="message-list">
      <view class="message-item" v-for="(item, index) in messages" :key="index">
        <!-- Header -->
        <view class="header">
          <image class="icon" :src="item.icon" />
          <view>
            <text class="title">{{ item.title }}</text>
            <text class="time">{{ item.time }}</text>
          </view>
        </view>

        <!-- Payment Details -->
        <view class="payment-details">
          <text class="status">付款成功</text>
          <text class="amount">{{$t("¥")}}{{ item.amount }}</text>
        </view>

        <!-- Transaction Details -->
        <view class="transaction-details">
          <view class="detail">
            <text class="label">付款方式：</text>
            <text class="value">{{ item.paymentMethod }}</text>
          </view>
          <view class="detail">
            <text class="label">交易对象：</text>
            <text class="value">{{ item.receiver }}</text>
          </view>
        </view>

        <!-- Reward Section -->
        <view class="reward-section">
          <text class="reward-label">本次奖励</text>
          <text class="reward-details">{{ item.reward }}</text>
          <text class="reward-action">去领取</text>
        </view>

        <!-- Footer Action -->
        <view class="footer-action">
          <text class="footer-link">去支付宝会员换积分</text>
        </view>
      </view>
    </view>
    <!-- Loading or No More Data -->
    <view class="loading">
      <view v-if="loading">加载中...</view>
      <view v-else-if="noMoreData">没有更多数据</view>
    </view>
  </scroll-view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      activeTab: 1, // 当前激活的 Tab
      displayedMessages: [], // 当前显示的消息列表
      page: 1, // 当前页码
      pageSize: 2, // 每页显示的消息数量
      loading: false, // 加载状态
      noMoreData: false, // 是否还有更多数据
      messages: [
        {
          icon: "https://example.com/store1.png",
          title: "伤心的猫妮🐱",
          time: "15:16",
          amount: 200.0,
          paymentMethod: "余额宝",
          receiver: "伤心的猫妮🐱",
          reward: "领取滴滴6元无门槛打车券",
        },
        {
          icon: "https://example.com/store2.png",
          title: "郑艺演小吃店",
          time: "14:23",
          amount: 17.0,
          paymentMethod: "余额宝",
          receiver: "郑艺演小吃店",
          reward: "领取滴滴6元无门槛打车券",
        },
        {
          icon: "https://example.com/store3.png",
          title: "彩意成长影像",
          time: "14:09",
          amount: 2.0,
          paymentMethod: "余额宝",
          receiver: "彩意成长影像",
          reward: "领取滴滴6元无门槛打车券",
        },
      ],
    };
  },
  onLoad() {
    this.loadMessages(); // 初始化加载
  },
  methods: {
    // 切换 Tab
    switchTab(tabIndex) {
      if (this.activeTab !== tabIndex) {
        this.activeTab = tabIndex;
        this.page = 1; // 重置页码
        this.displayedMessages = []; // 清空当前列表
        this.loadMessages(); // 重新加载数据
      }
    },
    // 加载消息
    loadMessages() {
      const start = (this.page - 1) * this.pageSize;
      const end = this.page * this.pageSize;
      const messages = this.messages.slice(start, end);

      if (messages.length) {
        this.loading = true;
        setTimeout(() => {
          this.displayedMessages = [...this.displayedMessages, ...messages];
          this.loading = false;
        }, 1000); // 模拟加载延迟
      }
    },

    // 下拉加载更多
    loadMore() {
      if (this.loading) return; // 防止重复加载
      this.page++;
      this.loadMessages();
    },
  }
};
</script>

<style scoped>
/* Container */
.container {
  background-color: #f5f5f5;
  padding: 10px;
}

/* Tabs */
.tabs {
  display: flex;
  justify-content: space-around;
  background-color: #fff;
  padding: 10px 0;
  margin-bottom: 10px;
  border-bottom: 1px solid #e5e5e5;
}
.tab {
  font-size: 14px;
  color: #888;
}
.tab.active {
  font-weight: bold;
  color: #000;
  border-bottom: 2px solid #ff6600;
}

/* Message List */
.message-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

/* Message Item */
.message-item {
  background-color: #fff;
  padding: 15px;
  border-radius: 10px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

/* Header */
.header {
  display: flex;
  align-items: center;
  margin-bottom: 10px;
}
.icon {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  margin-right: 10px;
}
.title {
  font-size: 16px;
  font-weight: bold;
}
.time {
  font-size: 12px;
  color: #888;
}

/* Payment Details */
.payment-details {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
}
.status {
  font-size: 14px;
  color: #888;
}
.amount {
  font-size: 20px;
  font-weight: bold;
  color: #000;
}

/* Transaction Details */
.transaction-details {
  margin-bottom: 10px;
}
.detail {
  display: flex;
  margin-bottom: 5px;
}
.label {
  font-size: 14px;
  color: #888;
}
.value {
  font-size: 14px;
  color: #000;
}

/* Reward Section */
.reward-section {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
}
.reward-label {
  font-size: 14px;
  color: #888;
}
.reward-details {
  font-size: 14px;
  color: #ff6600;
}
.reward-action {
  font-size: 14px;
  color: #ff6600;
  font-weight: bold;
}

/* Footer Action */
.footer-action {
  text-align: right;
}
.footer-link {
  font-size: 14px;
  color: #007aff;
  text-decoration: underline;
}
</style>
