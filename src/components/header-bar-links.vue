<script lang="ts">
import { defineComponent } from 'vue';

export default defineComponent({
  name: 'HeaderBarLinks',
});
</script>

<template>
  <div class="navbar-menu">
    <div class="navbar-end">
      <div class="navbar-item">
        <div class="buttons">
          <a
            href="https://github.com/stayhardgreen/vue-simple"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i class="fab fa-github fa-2x" aria-hidden="true"></i>
          </a>
          <a
            href="https://twitter.com/gabriel_oliveira"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i class="fab fa-twitter fa-2x" aria-hidden="true"></i>
          </a>
        </div>
      </div>
    </div>
  </div>
</template>
