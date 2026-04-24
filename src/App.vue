<template>
  <power-view></power-view>
</template>

<script setup>
import { onMounted, onUnmounted } from 'vue';
import PowerView from './views/power-view.vue'

onMounted(() => {
  console.log('App mounted');
  window.addEventListener('resize', triggerScale)
})

onUnmounted(() => {
  window.removeEventListener('resize', triggerScale)
})


function triggerScale() {
  let targetX = 1920;
  let targetY = 1080;
  let targetRatio = 16 / 9; //设计稿的宽高比

  // 2.拿到当前设备的宽高
  let currentX = document.documentElement.clientWidth || document.body.clientWidth //前者是ie8以下的写法，后者是ie8以上的写法,目的：兼容ie8
  let currentY = document.documentElement.clientHeight || document.body.clientHeight

  // 3. 计算缩放比例
  let scaleRatio = currentX / targetX; // 参照宽度进行缩放(默认)
  let currentRatio = currentX / currentY; // 拿到当前设备的宽高比

  // 核心: 设置缩放的原点,设在style,因为可能被覆盖
  // document.body.style.transformOrigin = `0 0`;


  // console.log(currentRatio >= targetRatio);
  if (currentRatio > targetRatio) {
    // 当前窗口比设计稿更“宽”，以高度的缩放比为基准缩放
    scaleRatio = currentY / targetY;
    document.body.style = `
        width:${targetX}px;
        height:${targetY}px;
        transform:scale(${scaleRatio}) translateX(-50%);
        left:50%; 
        `
  } else {
    // 当前窗口比设计稿更“窄”，以宽度的缩放比为基准缩放
    document.body.style = `
        width:${targetX}px;
        height:${targetY}px;
        transform:scale(${scaleRatio})`;
  }
}
</script>


<style scoped>

</style>
