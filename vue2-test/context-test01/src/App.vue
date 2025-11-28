


<template>
  <div id="app">
      <p @contextmenu.prevent="$refs.menu.open">
          Right click on me
      </p>

      <vue-context ref="menu">
          <li>
              <a @click.prevent="onClick($event.target.innerText)">
                  Option 1
              </a>
          </li>
          <li>
              <a @click.prevent="onClick($event.target.innerText)">
                  Option 2
              </a>
          </li>
      </vue-context>
  </div>
</template>

<script>
  import VueContext from 'vue-context';
  import 'vue-context/src/sass/vue-context.scss'; // Alternatively import into a stylesheet instead

  export default {
    name: 'App',
      components: { VueContext },

      methods: {
          onClick(text) {
              alert(`You clicked "${text}"!`);
          },
      },
  };
</script>
