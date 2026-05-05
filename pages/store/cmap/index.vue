<template>
  <view class="container">
    <!-- 使用 iframe 嵌入 Google Maps -->
    <iframe :src="mapUrl" class="map-iframe" frameborder="0" style="width: 100%; height: 100%;"></iframe>
  </view>
</template>

<script>
export default {
  data() {
    return {
      mapUrl: ''
    };
  },

  onLoad(options) {
    const latitude = parseFloat(options.latitude);
    const longitude = parseFloat(options.longitude);
    this.mapUrl = this.generateMapUrl(latitude, longitude);
  },

  methods: {
    // 生成 Google Maps 嵌入 URL
    generateMapUrl(latitude, longitude) {
      return `https://www.google.com/maps/embed/v1/view?key=AIzaSyDfVT9UOYXN-5LFhaRvTORCTQE_ZaNtJWc&center=${latitude},${longitude}&zoom=14`;
    }
  }
}
</script>

<style lang="scss" scoped>
/* 确保最外层容器充满整个页面 */
html, body {
  height: 100%;
  margin: 0;
  padding: 0;
}

.container {

  display: flex;
  justify-content: center;
  align-items: center;
  height: 80vh;
  width: 100%;
}

.map-iframe {
  width: 100%;  /* 使 iframe 宽度100% */
  height: 100%; /* 使 iframe 高度100% */
  border: none; /* 去除 iframe 边框 */
  margin: 0;
  padding: 0;
}
</style>
