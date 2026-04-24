<template>
  <div class="panel">
    <template v-for="item in datas" :key="item.id">
      <div class="p-left">
        <div class="left">
          <div class="title">{{item.title}}</div>
          <div :id="'num'+item.id">{{item.totalNum}}
          </div>
          <span class="unit">{{item.unit}}</span>
        </div>
        <div :class="['right', item.isUp ? 'upColor' : 'downColor']">
          <span class="up"></span>
          <span :id="'percent'+item.id">{{item.percentage}}</span>
        </div>
      </div>   
    </template>
  </div>
</template>
<script setup>
  import { CountUp } from 'countup.js';
  import { onMounted,watch, nextTick } from 'vue';
  const Props = defineProps({
    datas: {
      type: Array,
      default: () => []
    }
  })

  watch(()=>Props.datas,()=> {
    nextTick(()=> {
      useCountup()
    })
  })

  onMounted(()=> {
    nextTick(()=> {
      useCountup()
    })
  })
  function useCountup() {
    let options = {
      duration: 2, // 引入时看看参数值有无错,再看其他
      useGrouping: true,
      decimalPlaces: 1,
    }
    if(!Props.datas || Props.datas.length === 0){
      return
    }
    Props.datas.forEach(item => {
      console.log(item.id)
      new CountUp(`num${item.id}`,item.totalNum,options).start()
      new CountUp(`percent${item.id}`,item.percentage,options).start()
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

  .p-left #num1,#num2,#num3 {
    color: blue;
    font-size: 30px;
    font-weight: bold;
  }

  .p-left .unit {
    position: absolute;
    bottom: 3px;
    right: -20px;
    color: blue;
    font-size: 16px;
    
  }

  .p-left .left {
    position: relative;
  }


  /* panel的右侧的右边 */
  .p-left .right {
    display: flex;
    margin-left: 55px;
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