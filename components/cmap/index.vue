<template>
  <view class="container">
    <!-- 使用 iframe 嵌入 Google Maps -->
    <iframe :src="mapUrl" class="map-iframe" frameborder="0" style="width: 100%; height: 100%;"></iframe>
  </view>
</template>

<script>
export default {
  props: {
    latitude: {
      type: [Number, String], // 允许字符串和数字类型
      required: true
    },
    longitude: {
      type: [Number, String], // 允许字符串和数字类型
      required: true
    }
  },
  data() {
    return {
      mapUrl: this.generateMapUrl(Number(this.latitude), Number(this.longitude)),  // 转换为数字
    };
  },
  methods: {
    generateMapUrl(latitude, longitude) {
      return `https://www.google.com/maps/embed/v1/view?key=AIzaSyBWhl1neyjM8GNYFGvoR4DjXRUVZ2E2o_o&center=${latitude},${longitude}&zoom=10`;
    }
  }
};
</script>

<style>
.container {
  margin: 0;
  padding: 0;
  height: 100%;
  width: 100%;
}

.map-iframe {
  width: 100%;
  height: 100%;
  margin: 0;
  padding: 0;
}
</style>
