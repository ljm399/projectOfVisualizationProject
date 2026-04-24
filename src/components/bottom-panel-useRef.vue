<template>
  <div class="panel">
    <template v-for="(item, index) in datas" :key="item.id">
      <div class="p-left">
        <div class="left">
          <div class="title">{{item.title}}</div>
          <div class="num" :ref="el => numRefs[index] = el">{{item.totalNum}}
            <span class="unit">{{item.unit}}</span>
          </div>
        </div>
        <div :class="['right', item.isUp ? 'upColor' : 'downColor']">
          <span class="up"></span>
          <span class="percent" :ref="el => percentRefs[index] = el">{{item.percentage}}</span>
        </div>
      </div>   
    </template>
  </div>
</template>
<script setup>
  import { CountUp } from 'countup.js';
  import { onMounted, watch, ref } from 'vue';

  const Props = defineProps({
    datas: {
      type: Array,
      default: () => []
    }
  })

  const numRefs = ref([]);
  const percentRefs = ref([]);

  watch(() => Props.datas, () => {
    useCountup();
  }, { immediate: true, deep: true });

  onMounted(()=> {
    useCountup()
  })

  function useCountup() {
    let numOptions = {
      duration: 2,
      useGrouping: true,
    }
    let percentOptions = {
      duration: 2,
      useGrouping: true,
      suffix: '%'
    }
    
    Props.datas.forEach((item, index) => {
      if (numRefs.value[index]) {
        new CountUp(numRefs.value[index], item.totalNum, numOptions).start();
      }
      if (percentRefs.value[index]) {
        new CountUp(percentRefs.value[index], item.percentage, percentOptions).start();
      }
    })
  }
</script>
<style scoped>
  .panel {
    display: flex;
    justify-content: space-around;
    padding-top: 20px;
  }

  .p-left {
    display: flex;
    justify-content: center;
    align-items: center;
    padding-left: 25px;
    width: 200px;
    height: 200px;
  }

  /* panel的左侧的左边 */
  .p-left .title{
    color: #fff;
    margin-bottom: 10px;
  }

  .p-left .num {
    color: blue;
    font-size: 30px;
    font-weight: bold;
  }

  .p-left .num>.unit {
    font-size: 16px;
    
  }



  /* panel的右侧的右边 */
  .p-left .right {
    display: flex;
    margin-left: 20px;
    align-items: end;
    height: 60px;
  }

  .right.downColor {
    color: green
  }

  .right.upColor {
    color: red
  }

  /* 向上的箭头 */
  .right.upColor>.up {
    display: inline-block;
    margin-bottom: 4px;
    width: 0;
    height: 0;
    border-bottom: 8px solid #c70013;
    border-left: 8px solid transparent;
    border-right: 8px solid transparent;
  }

  .right.downColor>.up {
    display: inline-block;
    margin-bottom: 4px;
    width: 0;
    height: 0;
    border-top: 8px solid green;
    border-left: 8px solid transparent;
    border-right: 8px solid transparent;
  }
  
  
</style>