<template>
  <v-app-bar color="#8B0000" :elevation="2">
    
    <div class="d-flex align-center ml-4"> 
      
      <v-img 
        src="/imagenes/gobierno_mexico.png" 
        alt="Logo Gobierno de México"
        height="30"  
        width="140" 
        contain 
      />
      
      <v-img 
        src="/imagenes/imss_logo.png" 
        alt="Logo IMSS"
        height="35" 
        width="70" 
        contain 
        class="ml-4" />
    </div>

    <v-spacer></v-spacer>

    <div class="mr-2">
      <v-btn text>Iniciar Sesion</v-btn>
      <v-btn text>Registrarse</v-btn>
      <v-divider vertical inset class="mx-2"></v-divider>
      <v-btn text>Agenda</v-btn>
      <v-btn text>Tramites</v-btn>
      <v-btn text>Documentos</v-btn>
      <v-btn text>Contacto</v-btn>
    </div>

  </v-app-bar>
</template>

<script setup>

</script>

<style scoped>
.v-btn {
  text-transform: none;
  font-weight: 500;
  color: white; 
}
.v-divider {
  border-color: rgba(255, 255, 255, 0.4) !important; 
}
</style>