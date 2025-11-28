<template>
  <dv-full-screen-container>
    <div class="container">
      <div class="row">
        <div class="cell"><dv-border-box-12>
          <RingChart />
        </dv-border-box-12></div>
        <div class="cell"><dv-border-box-12>dv-border-box-12</dv-border-box-12></div>
        <div class="cell"><dv-border-box-12>dv-border-box-12</dv-border-box-12></div>
      </div>
      <div class="row">
        <div class="cell"><dv-border-box-12>dv-border-box-12</dv-border-box-12></div>
        <div class="cell"><dv-border-box-12>dv-border-box-12</dv-border-box-12></div>
        <div class="cell"><dv-border-box-12>dv-border-box-12</dv-border-box-12></div>
      </div>
    </div>
  </dv-full-screen-container>
</template>

<script>
import RingChart from './components/RingChart.vue';


export default {
    name: 'App',
    components: { RingChart }
}
</script>

<style lang="less">
*{
  padding: 0;
  margin: 0;
  list-style: none;
  box-sizing: border-box;
}
.container {
  height: 100vh;
  display: flex;
  flex-direction: column;
  background-color: #000;
  .row {
    flex: 1;
    width: 100%;
    height: 50%;
    display: flex;
    .cell {
      flex: 1;
    }
  }
}

</style>
