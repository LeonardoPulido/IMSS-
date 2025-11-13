<template>
  <div class="min-h-screen bg-gray-50">
    <ImssHeader />
    <div class="container mx-auto px-4 py-8">
      <h1 class="text-3xl font-bold text-red-900 mb-8">Administración de Medicamentos - Enfermería</h1>

      <MedicationPatientsComponent />
    </div>
    <ImssFooter />
  </div>
</template>

<script setup>
import ImssHeader from '~/components/ImssHeader.vue'
import ImssFooter from '~/components/ImssFooter.vue'
import MedicationPatientsComponent from '~/components/Patients/MedicationPatientsComponent.vue'
</script>

<style scoped>
/* Additional styles if needed */
</style>