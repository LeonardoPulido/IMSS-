<template>
  <div class="bg-white rounded-lg shadow-md p-6">
    <h2 class="text-2xl font-semibold text-red-900 mb-6">Documento de Alta Médica</h2>

    <!-- Discharge Information -->
    <div class="grid md:grid-cols-2 gap-6 mb-8">
      <div>
        <label class="block text-gray-700 text-sm font-bold mb-2">Nombre del Paciente</label>
        <p class="text-gray-900 text-lg">{{ dischargeInfo.patientName }}</p>
      </div>
      <div>
        <label class="block text-gray-700 text-sm font-bold mb-2">Tratamiento</label>
        <p class="text-gray-900">{{ dischargeInfo.treatment }}</p>
      </div>
      <div>
        <label class="block text-gray-700 text-sm font-bold mb-2">Fecha de Hospitalización</label>
        <p class="text-gray-900">{{ dischargeInfo.hospitalizationDate }}</p>
      </div>
      <div>
        <label class="block text-gray-700 text-sm font-bold mb-2">Motivo de Hospitalización</label>
        <p class="text-gray-900">{{ dischargeInfo.hospitalizationReason }}</p>
      </div>
      <div>
        <label class="block text-gray-700 text-sm font-bold mb-2">Lesiones Tratadas</label>
        <p class="text-gray-900">{{ dischargeInfo.treatedInjuries }}</p>
      </div>
      <div>
        <label class="block text-gray-700 text-sm font-bold mb-2">Enfermedades Tratadas</label>
        <p class="text-gray-900">{{ dischargeInfo.treatedIllness }}</p>
      </div>
      <div>
        <label class="block text-gray-700 text-sm font-bold mb-2">Fecha de Alta Médica</label>
        <p class="text-gray-900">{{ dischargeInfo.medicalDischargeDate }}</p>
      </div>
      <div>
        <label class="block text-gray-700 text-sm font-bold mb-2">Hora de Alta</label>
        <p class="text-gray-900">{{ dischargeInfo.dischargeTime }}</p>
      </div>
    </div>

    <!-- Medical Recommendations -->
    <div class="mb-8">
      <h3 class="text-lg font-semibold text-gray-800 mb-4">Recomendaciones Médicas</h3>
      <div class="bg-gray-50 p-4 rounded-lg">
        <p class="text-gray-700">{{ dischargeInfo.medicalRecommendations }}</p>
      </div>
    </div>

    <!-- Follow-up Information -->
    <div class="mb-8">
      <h3 class="text-lg font-semibold text-gray-800 mb-4">Seguimiento</h3>
      <div class="grid md:grid-cols-2 gap-6">
        <div>
          <label class="block text-gray-700 text-sm font-bold mb-2">Próxima Cita</label>
          <p class="text-gray-900">{{ dischargeInfo.followUpDate }}</p>
        </div>
        <div>
          <label class="block text-gray-700 text-sm font-bold mb-2">Médico Tratante</label>
          <p class="text-gray-900">{{ dischargeInfo.attendingPhysician }}</p>
        </div>
      </div>
    </div>

    <!-- QR Code Section -->
    <div class="border-t border-gray-200 pt-6">
      <h3 class="text-lg font-semibold text-gray-800 mb-4">Código QR de Verificación</h3>
      <div class="flex flex-col md:flex-row items-center justify-between">
        <div class="mb-4 md:mb-0">
          <p class="text-gray-600 mb-4">
            Escanea el código QR con tu dispositivo móvil para verificar la autenticidad del documento de alta médica.
          </p>
          <button @click="generateQRCode" class="bg-red-800 text-white px-6 py-2 rounded-lg hover:bg-red-900 transition">
            Generar Código QR
          </button>
        </div>
        <div v-if="showQRCode" class="text-center">
          <div class="bg-gray-100 p-4 rounded-lg inline-block">
            <!-- Actual QR Code display -->
            <div class="w-32 h-32 bg-white border-2 border-gray-300 flex items-center justify-center">
              <img :src="qrCodeUrl" alt="QR Code" class="w-full h-full object-contain" v-if="qrCodeUrl">
              <div v-else class="text-xs text-gray-500 text-center">
                <div class="font-bold mb-1">QR CODE</div>
                <div>ESCANEAR</div>
                <div>PARA</div>
                <div>VERIFICAR</div>
              </div>
            </div>
          </div>
          <p class="text-sm text-gray-500 mt-2">Código generado exitosamente</p>
          <p class="text-xs text-gray-400 mt-1">Escanea para verificar el documento</p>
        </div>
      </div>
    </div>

    <!-- Medical Signatures -->
    <div class="border-t border-gray-200 pt-6 mt-8">
      <div class="grid md:grid-cols-2 gap-8">
        <div>
          <label class="block text-gray-700 text-sm font-bold mb-2">Médico Tratante</label>
          <div class="border-b border-gray-400 w-full h-12 flex items-end pb-2">
            <span class="text-gray-900">{{ dischargeInfo.attendingPhysician }}</span>
          </div>
          <p class="text-xs text-gray-500 mt-1">Firma y sello</p>
        </div>
        <div>
          <label class="block text-gray-700 text-sm font-bold mb-2">Jefe de Servicio</label>
          <div class="border-b border-gray-400 w-full h-12 flex items-end pb-2">
            <span class="text-gray-900">{{ dischargeInfo.serviceChief }}</span>
          </div>
          <p class="text-xs text-gray-500 mt-1">Firma y sello</p>
        </div>
      </div>
    </div>

    <!-- Hospital Information -->
    <div class="border-t border-gray-200 pt-6 mt-8 text-center">
      <h4 class="text-lg font-semibold text-red-900 mb-2">Instituto Mexicano del Seguro Social</h4>
      <p class="text-gray-600">{{ dischargeInfo.hospitalName }}</p>
      <p class="text-sm text-gray-500">{{ dischargeInfo.hospitalAddress }}</p>
      <p class="text-sm text-gray-500">Tel: {{ dischargeInfo.hospitalPhone }}</p>
    </div>
  </div>
</template>

<script setup>
const dischargeInfo = ref({
  patientName: 'Juan Pérez García',
  treatment: 'Tratamiento para hipertensión arterial esencial',
  hospitalizationDate: '15/10/2024',
  hospitalizationReason: 'Control de crisis hipertensiva',
  treatedInjuries: 'No aplica',
  treatedIllness: 'Hipertensión arterial grado 1',
  medicalDischargeDate: '22/10/2024',
  dischargeTime: '14:30',
  medicalRecommendations: 'Continuar tratamiento antihipertensivo. Control mensual de presión arterial. Dieta baja en sodio. Ejercicio moderado. Próxima cita en 30 días.',
  followUpDate: '22/11/2024',
  attendingPhysician: 'Dr. María López Hernández',
  serviceChief: 'Dr. Carlos Rodríguez Martínez',
  hospitalName: 'Hospital General Regional No. 1',
  hospitalAddress: 'Av. Cuauhtémoc 123, Col. Doctores, Ciudad de México',
  hospitalPhone: '(55) 1234-5678'
})

const showQRCode = ref(false)
const qrCodeUrl = ref('')

const generateQRCode = () => {
  // Create QR code data containing discharge information
  const qrData = {
    patientName: dischargeInfo.value.patientName,
    treatment: dischargeInfo.value.treatment,
    hospitalizationDate: dischargeInfo.value.hospitalizationDate,
    hospitalizationReason: dischargeInfo.value.hospitalizationReason,
    treatedInjuries: dischargeInfo.value.treatedInjuries,
    treatedIllness: dischargeInfo.value.treatedIllness,
    medicalDischargeDate: dischargeInfo.value.medicalDischargeDate,
    dischargeTime: dischargeInfo.value.dischargeTime,
    attendingPhysician: dischargeInfo.value.attendingPhysician,
    hospitalName: dischargeInfo.value.hospitalName,
    verificationCode: 'IMSS-' + Date.now() // Unique verification code
  }

  // Convert to JSON string for QR code
  const qrText = JSON.stringify(qrData)

  // Generate QR code using a simple API (you would use a proper QR library in production)
  // For demonstration, we'll use a public QR code API
  const qrApiUrl = `https://api.qrserver.com/v1/create-qr-code/?size=128x128&data=${encodeURIComponent(qrText)}`

  qrCodeUrl.value = qrApiUrl
  showQRCode.value = true

  console.log('QR Code generated with discharge data:', qrData)
}
</script>

<style scoped>
/* Additional styles if needed */
</style>