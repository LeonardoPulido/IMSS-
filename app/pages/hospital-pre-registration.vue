<template>
  <div class="min-h-screen flex flex-col">
    <ImssHeader />
    <main class="flex-1 bg-gray-50 py-16">
      <div class="container mx-auto px-4">
        <h1 class="text-3xl font-bold text-red-900 mb-8">Pre-Registro Hospitalario</h1>
        <p class="text-gray-700 mb-4">
          Este es el formulario preliminar para registrarte en un hospital.
        </p>
        <div class="bg-white rounded-lg shadow-md p-6">
          <p>Contenido del pre-registro hospitalario aquí.</p>
          <NuxtLink to="/procedures" class="text-red-600 hover:text-red-800 font-medium">
            Regresar a Procedimientos
          </NuxtLink>
        </div>
      </div>
    </main>
    <ImssFooter />
  </div>
</template>

<script setup>
import ImssHeader from '~/components/ImssHeader.vue'
import ImssFooter from '~/components/ImssFooter.vue'
</script>

<style scoped>
/* Additional styles if needed */
</style>