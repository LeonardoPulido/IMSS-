<template>
  <div class="min-h-screen flex flex-col">
    <ImssHeader />
    <AdminUsersComponent />
    <ImssFooter />
  </div>
</template>

<script setup>
import ImssHeader from '~/components/ImssHeader.vue'
import AdminUsersComponent from '~/components/AdminUsersComponent.vue'
import ImssFooter from '~/components/ImssFooter.vue'
</script>

<style scoped>
/* Additional styles if needed */
</style>