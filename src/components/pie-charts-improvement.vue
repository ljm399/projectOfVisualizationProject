<template>
  <div ref="divRef" :style="{width: width, height: height}"></div>
</template>

<script setup>
  import { ref,onMounted, watch } from 'vue'
  import useEcharts from '@/hooks/useEcharts.js'
  const props =defineProps({
    width: {
      type: String,
      default: '100%'
    },
    height: {
      type: String,
      default: '100%'
    },
    datas: {
      type: Array,
      default: () => []
    }
  })
  
  watch(()=>props.datas,(newVal,oldVal)=>{
    setEcharts(newVal)
  })

  let divRef = ref(null)
  let myChart = null
  onMounted(() => {    
    setEcharts(props.datas)
  })
  
  // 再次封装: 因为watch 和 onMounted 都需要调用 setEcharts，所以将 setEcharts 封装
  function setEcharts(datas = []) {
    if(!myChart){
      myChart = useEcharts(divRef.value)
    }
    let option = getOption(datas)
    myChart.setOption(getOption(datas))
  }

  function getOption(datas = []) {
      const data = datas
      const total = data.reduce((pre,cur)=>pre+cur.value,0)
      let option = {
        backgroundColor: 'transparent',
        tooltip: {
          trigger: 'item',
          position: [10,10] // 设置提示框的位置
        },

        title: {
          show:true,
          text: '充电桩总数',
          left: '25%',
          top: '55%',
          textStyle: {
            color: 'white',
            fontSize: 20
          },
          subtext: '{totalStyle|' + total + '}',
          subtextStyle: {
            rich: {
              totalStyle: {
                fontSize: 20,
                color: 'white',
                //设padding使其位置居中
                padding: [0,0,0,20]
              }
            }
          }
        },

        legend: {
          orient: 'vertical', // 垂直vertical,水平horizontal
          top: 'center',
          right: '8%',
          itemGap: 20,

          //设置图例的宽度
          itemWidth: 30,
          itemHeight: 20,
          icon: 'rect',

          formatter: function (name) {
            var item = data.find(item => item.name === name)
            return (
              '{nameStyle|' + name + '}\n' +
              '{valueStyle|' + item.value + '}' +
              '{percentStyle|' + item.percentage + '}'
            )
          },

          textStyle: {
            color: 'white',
            fontSize: 20,
            padding:[0,0,0,20],
            rich: {
              nameStyle: {
                color: 'white',
                fontSize: 20,
                padding: [0,0,10,0]
              },
              valueStyle: {
                color: 'blue',
                fontSize: 18,
                padding: [0,10,0,0]
              },
              percentStyle: {
                color: 'blue',
                fontSize: 16
              }
            }
          },

        },
        series: [
          {
            name: '城市占比',
            type: 'pie',
            roseType: 'area',
            center: ['35%', '60%'],
            radius: ['40%', '70%'],
            avoidLabelOverlap: false,
            itemStyle: {
              borderRadius: 10,
              borderColor: '#fff',
              borderWidth: 2
            },
            label: {
              show: false,
              position: 'center'
            },
            labelLine: {
              show: false
            },
            emphasis: {
              label: {
                show: true,
                fontSize: 20,
                position:['50%','50%'],
                fontWeight: 'bold'
              }
            },
            data
          }
        ]
      };
      return option
  }
</script>

<style scoped>

</style>