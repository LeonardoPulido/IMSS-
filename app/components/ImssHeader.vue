<template>
  <header class="bg-white shadow-md">
    <!-- Top bar with government info -->
    <div class="bg-red-900 text-white py-2">
      <div class="container mx-auto px-4 flex justify-between items-center text-sm">
        <div class="flex items-center space-x-4">
          <img src="/imagenes/gobierno_mexico.png" alt="Gobierno de México" class="h-8">
          <span>Gobierno de Mexico</span>
        </div>
        <div class="flex items-center space-x-4">
          <a href="#" class="hover:text-red-200">Accesibilidad</a>
          <a href="#" class="hover:text-red-200">Mapa del sitio</a>
          <a href="#" class="hover:text-red-200">Contacto</a>
        </div>
      </div>
    </div>

    <!-- Main header -->
    <div class="container mx-auto px-4 py-4">
      <div class="flex justify-between items-center">
        <div class="flex items-center space-x-4">
          <img src="/imagenes/imss_logo.png" alt="IMSS Logo" class="h-16">
          <div>
            <h1 class="text-2xl font-bold text-red-900">Instituto Mexicano del Seguro Social</h1>
            <p class="text-sm text-gray-600">Protegiendo la salud de los mexicanos</p>
          </div>
        </div>
        <div class="flex items-center space-x-4">
          <NuxtLink to="/login" class="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700">
            Iniciar Sesión
          </NuxtLink>
          <div class="text-right">
            <div class="text-sm text-gray-600">Línea de la Vida</div>
            <div class="text-lg font-bold text-red-900">800 623 2323</div>
          </div>
        </div>
      </div>
    </div>

    <!-- Navigation -->
    <nav class="bg-red-800 text-white">
      <div class="container mx-auto px-4">
        <ul class="flex space-x-6 py-3">
          <li><NuxtLink to="/" class="hover:text-red-200 font-medium">Inicio</NuxtLink></li>
          <li><NuxtLink to="/procedures" class="hover:text-red-200 font-medium">Trámites</NuxtLink></li>
          <li><NuxtLink to="/hospitals" class="hover:text-red-200 font-medium">Directorio</NuxtLink></li>
          <li><NuxtLink to="/transparency" class="hover:text-red-200 font-medium">Transparencia</NuxtLink></li>
        </ul>
      </div>
    </nav>
  </header>
</template>

<script setup>
// Component logic here
</script>

<style scoped>
/* Additional styles if needed */
</style>