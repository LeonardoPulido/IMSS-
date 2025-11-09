<template>
  <div class="min-h-screen flex flex-col">
    <ImssHeader />
    <ImssMainContent />
    <ImssFooter />
  </div>
</template>

<script setup>
import ImssHeader from '~/components/ImssHeader.vue'
import ImssMainContent from '~/components/ImssMainContent.vue'
import ImssFooter from '~/components/ImssFooter.vue'
</script>

<style scoped>
/* Additional global styles if needed */
</style>