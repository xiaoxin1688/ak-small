<template>
  <div class="customer-service-container">
    <!-- #ifdef H5 -->
    <div class="header">
      <text class="iconfont icon-ic_leftarrow fs-40" @tap="goBack('',3)" >
        <span style="padding-left: 30px"> Contact Customer Support</span>
      </text>
    </div>
    <!-- #endif -->

    <div class="service-list">
      <div
          class="service-item"
          @click="openLink('online')"
      >
        <image src="../static/customer-service.png" alt="Online" class="service-icon" />
        <span class="service-name">Online</span>
        <span class="service-time">(00:00 - 24:00)</span>
      </div>
      <div
          class="service-item"
      >

        <image src="../static/online.gif" style=" width: 100%;"  />
      </div>
      <div
          class="service-item"
          @click="openLink('whatsapp')"
      >
        <image src="../static/whatsapp.png" alt="WhatsApp" class="service-icon" />
        <span class="service-name">WhatsApp</span>
        <span class="service-time">(00:00 - 24:00)</span>
      </div>
      <div
          class="service-item"
      >
        <image src="../static/Platform.gif" style=" width: 100%;" />
      </div>
    </div>
  </div>
</template>

<script>
import {getCustomerList} from "@/api/public";

let app = getApp();
import {
  mapGetters
} from "vuex";
import {string} from "@/plugin/clipboard/clipboard";
import {logout} from "@/api/api";
export default {
  name: 'CustomerService',
  props: {
    ids: {
      type: Number,
      default: 0
    },
    storeInfo: {
      type: Object,
      default() {
        return {};
      }
    },
  },
  data() {
    return {
      serviceLinks: {
        telegram: '',
        whatsapp: '',
        facebook: '',
      },
    };
  },
  computed: mapGetters(['userInfo']),
  onLoad() {
    this.getCustomers();
  },
  methods: {
    goBack(url, type){
      if(type == 1){
        uni.navigateTo({
          url
        })
      }else if(type == 3){
        this.$util.backPage();
      }
    },
    getCustomers(){
      getCustomerList().then(res=>{
         this.serviceLinks.facebook=res.data.facebook_url
        this.serviceLinks.telegram=res.data.telegram_url
        this.serviceLinks.whatsapp="https://wa.me/"+res.data.whatsapp_url;
      })
    },
    openLink(service) {

      if(service==="online"){
        let userInfo = {}
        if (typeof this.userInfo === 'string') {
          userInfo = JSON.parse(this.userInfo)
        } else {
          userInfo = this.userInfo
        }
        let url = `/pages/extension/customer_list/chat?productId=${this.ids}`
        let obj = {
          store_name: this.storeInfo.store_name,
          path: `/pages/goods_details/index?id=${this.storeInfo.id}`,
          image: this.storeInfo.image
        }
        this.$util.getCustomer(userInfo, url, obj, 1)
      }else{

        window.open(this.serviceLinks[service], '_blank'); // 打开新标签页
      }
    },
  },
};
</script>

<style scoped>
.customer-service-container {
  padding: 20px;
  background-color: #f9f9f9;
  border-radius: 10px;
}

.header {
  //text-align: center;
  margin-bottom: 20px;
}

.page-title {
  font-size: 20px;
  font-weight: bold;
  color: #333;
}

.service-list {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  //padding-left: 20px;
}

.service-item {
  display: flex;
  align-items: center;
  margin: 5px 0;
  font-size: 18px;
  background-color: #fff;
  border-radius: 8px;
  padding: 12px 15px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  width: 100%;
  cursor: pointer;
  transition: transform 0.2s ease-in-out;
}

.service-item:hover {
  transform: translateX(10px);
}

.service-icon {
  width: 40px;
  height: 40px;
  margin-right: 15px;
  object-fit: contain;
}

.service-name {
  font-size: 18px;
  font-weight: 600;
  color: #333;
  flex-grow: 1;
}

.service-time {
  font-size: 14px;
  color: #888;
  text-align: right;
}
.service-gif {
  width: 100%;
  height: auto;
  border-radius: 5px;
}
</style>
