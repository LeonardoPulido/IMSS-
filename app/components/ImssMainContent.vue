<template>
  <main class="flex-1 bg-gray-50">
    <!-- Hero section -->
    <section class="bg-gradient-to-r from-red-600 to-red-800 text-white py-16">
      <div class="container mx-auto px-4">
        <div class="max-w-4xl mx-auto text-center">
          <h2 class="text-4xl font-bold mb-4">Bienvenido al IMSS</h2>
          <p class="text-xl mb-8">Tu seguridad social al alcance de tu mano</p>
          <div class="flex flex-wrap justify-center gap-4">
            <a href="https://www.imss.gob.mx/tramites/imss02008" target="_blank" class="bg-white text-red-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition inline-block">
              Consulta tu NSS
            </a>
            <NuxtLink to="/register" class="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-red-600 transition inline-block">
              Crear cuenta
            </NuxtLink>
          </div>
        </div>
      </div>
    </section>

    <!-- Services section -->
    <section class="py-16">
      <div class="container mx-auto px-4">
        <h3 class="text-3xl font-bold text-center text-gray-800 mb-12">Servicios Principales</h3>
        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <!-- Service Card 1 -->
          <div class="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
            <div class="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-4">
              <svg class="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
              </svg>
            </div>
            <h4 class="text-xl font-semibold text-gray-800 mb-2">Trámites en Línea</h4>
            <p class="text-gray-600 mb-4">Realiza tus trámites de manera rápida y segura desde tu hogar.</p>
            <NuxtLink to="/procedures" class="text-red-600 hover:text-red-800 font-medium">Saber más →</NuxtLink>
          </div>

          <!-- Service Card 2 -->
          <div class="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
            <div class="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
              <svg class="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3a2 2 0 012-2h4a2 2 0 012 2v4m-6 4v10a2 2 0 002 2h4a2 2 0 002-2V11m-8 0H4a2 2 0 00-2 2v6a2 2 0 002 2h12a2 2 0 002-2v-6a2 2 0 00-2-2h-4"></path>
              </svg>
            </div>
            <h4 class="text-xl font-semibold text-gray-800 mb-2">Citas Médicas</h4>
            <p class="text-gray-600 mb-4">Agenda tus consultas médicas y especialidades de forma fácil.</p>
            <button @click="showAppointmentModal = true" class="text-green-600 hover:text-green-800 font-medium bg-transparent border-none cursor-pointer">Agendar cita →</button>
          </div>

          <!-- Service Card 3 -->
          <div class="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
            <div class="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mb-4">
              <svg class="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path>
              </svg>
            </div>
            <h4 class="text-xl font-semibold text-gray-800 mb-2">Estadísticas</h4>
            <p class="text-gray-600 mb-4">Información estadística sobre servicios y cobertura del IMSS.</p>
            <a href="https://www.imss.gob.mx/conoce-al-imss/informes-estadisticas" target="_blank" class="text-purple-600 hover:text-purple-800 font-medium">Ver estadísticas →</a>
          </div>
        </div>
      </div>
    </section>

    <!-- News section -->
    <section class="bg-white py-16">
      <div class="container mx-auto px-4">
        <h3 class="text-3xl font-bold text-center text-gray-800 mb-12">Noticias y Comunicados</h3>
        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <!-- News Card 1 -->
          <div class="bg-gray-50 rounded-lg p-6">
            <div class="text-sm text-red-600 mb-2">15 Nov 2024</div>
            <h4 class="text-lg font-semibold text-gray-800 mb-3">Nuevo programa de vacunación contra COVID-19</h4>
            <p class="text-gray-600 text-sm mb-4">El IMSS amplía su campaña de vacunación con nuevas dosis disponibles en todas las unidades médicas.</p>
            <a href="#" class="text-red-600 hover:text-red-800 text-sm font-medium">Leer más →</a>
          </div>

          <!-- News Card 2 -->
          <div class="bg-gray-50 rounded-lg p-6">
            <div class="text-sm text-red-600 mb-2">12 Nov 2024</div>
            <h4 class="text-lg font-semibold text-gray-800 mb-3">Resultados del programa IMSS-Bienestar</h4>
            <p class="text-gray-600 text-sm mb-4">Más de 10 millones de personas han sido atendidas en el programa de salud rural.</p>
            <a href="#" class="text-red-600 hover:text-red-800 text-sm font-medium">Leer más →</a>
          </div>

          <!-- News Card 3 -->
          <div class="bg-gray-50 rounded-lg p-6">
            <div class="text-sm text-red-600 mb-2">10 Nov 2024</div>
            <h4 class="text-lg font-semibold text-gray-800 mb-3">Convenio con universidades para formación médica</h4>
            <p class="text-gray-600 text-sm mb-4">Nuevo acuerdo para capacitar a residentes en especialidades médicas prioritarias.</p>
            <a href="#" class="text-red-600 hover:text-red-800 text-sm font-medium">Leer más →</a>
          </div>
        </div>
      </div>
    </section>

    <!-- Appointment Modal -->
    <div v-if="showAppointmentModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div class="bg-white p-6 rounded-lg shadow-lg max-w-md w-full">
        <h3 class="text-lg font-semibold mb-4">Acceso Requerido</h3>
        <p class="text-gray-700 mb-4">
          Para agendar una cita médica, necesitas crear una cuenta o iniciar sesión en el IMSS.
        </p>
        <div class="flex gap-4">
          <NuxtLink to="/register" class="bg-red-800 text-white px-4 py-2 rounded-lg hover:bg-red-900 transition">
            Crear Cuenta
          </NuxtLink>
          <NuxtLink to="/login" class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
            Iniciar Sesión
          </NuxtLink>
          <button @click="closeAppointmentModal" class="bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition">
            Cancelar
          </button>
        </div>
      </div>
    </div>
  </main>
</template>

<script setup>
const showAppointmentModal = ref(false)

const closeAppointmentModal = () => {
  showAppointmentModal.value = false
}
</script>

<style scoped>
/* Additional styles if needed */
</style>