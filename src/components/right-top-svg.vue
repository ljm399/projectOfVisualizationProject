<template>
  <div class="right-top-svg">
    <div class="water-container">
      <div class="loading-text">Loading...</div>
      <svg class="wave" viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
        <!-- 第一层波浪 -->
        <path class="wave-path" d="M0,200 Q100,150 200,200 T400,200 L400,600 L0,600 Z">
          <animate attributeName="d" 
                  values="M0,200 Q100,150 200,200 T400,200 L400,600 L0,600 Z;
                          M0,200 Q100,250 200,200 T400,200 L400,600 L0,600 Z;
                          M0,200 Q100,150 200,200 T400,200 L400,600 L0,600 Z"
                  dur="0.5s" 
                  repeatCount="indefinite"/>
        </path>
        
        <!-- 第二层波浪 -->
        <path class="wave-path" d="M0,220 Q150,170 300,220 T600,220 L600,600 L0,600 Z">
          <animate attributeName="d" 
                  values="M0,220 Q150,170 300,220 T600,220 L600,600 L0,600 Z;
                          M0,220 Q150,270 300,220 T600,220 L600,600 L0,600 Z;
                          M0,220 Q150,170 300,220 T600,220 L600,600 L0,600 Z"
                  dur="1s" 
                  repeatCount="indefinite"/>
        </path>
      </svg>
    </div>
    <ul class="legend">
      <template v-for="(item,index) in datas" :key="item.id">
        <li class="item">
          <span class="circle" :style="{backgroundColor: colors[index]}"></span>
          <span class="text">{{item.name}}</span>
          <span class="percentage">{{item.percentage}}</span>
        </li>
      </template>
    </ul>
  </div>
</template>

<script setup>
  import {onMounted, ref} from 'vue'
  import randomColor from 'randomcolor'
  let colors = ref([])
   onMounted(() => {
      colors.value = randomColor({count: 5})
      console.log('colors.value',colors.value)

      let countEl = document.querySelector('.loading-text');
      let waterEl = document.querySelectorAll('.wave-path');
      let curCount = 0;
      let targetCount = 70;
      let timeId = null
      timeId = setInterval(() => {
        curCount++;
        countEl.textContent = curCount + '%';
        if(curCount >= targetCount) {
          clearInterval(timeId);
        }
        if(curCount <= 20) {
          let precentCount = 40 - curCount;
          waterEl.forEach(item => {
            item.style.transform = 'translateY(' + precentCount + '%)';
          })
          if(curCount == 20) {
            curCount = 40 
          }
        }
        if(curCount > 20 && curCount < 100) {
          let precentCount = 59 - curCount;
          waterEl.forEach(item => {
            item.style.transform = 'translateY(' + precentCount + '%)';
          })
        }
      }, 60);
   })

   const props = defineProps({
    datas: {
      type: Array,
      default: () => []
    }
   })


</script>

<style scoped>
  .right-top-svg {
    height: 100%;
    display: flex;
    justify-content: space-evenly;
    align-items: center;
    padding-top: 20px;
  }
   .water-container {
      width: 200px;
      height: 200px;
      border-radius: 50%;
      overflow: hidden;
      position: relative;
      background-color: #222;
    }

    .wave {
      position: absolute;
      width: 400px;
      height: 400px;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
    }

    .wave-path {
      fill: rgba(0,0,255,1);
    }

    .wave-path:nth-child(2) {
      fill: rgba(0, 0, 255, 1);
    }


    .loading-text {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      color: white;
      font-family: Arial, sans-serif;
      font-size: 18px;
      font-weight: bold;
      z-index: 10;
      text-shadow: 0 2px 4px rgba(0,0,0,0.3);
    }

    /* 右边legend(图例) */
    .legend {
      list-style: none;
      margin: 0; 
      padding:0;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      height: 70%;
    }
    .legend .item {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    .legend .item .circle {
      width: 20px;
      height: 20px;
      border-radius: 50%;
      margin-right: 10px;
      background-color: red;
    }
    .legend .item .text {
      color: white;
      font-size: 16px;
      margin-right: 10px;
    }
    .legend .item .percentage {
      color: blue;
      font-size: 16px;
    }
</style>