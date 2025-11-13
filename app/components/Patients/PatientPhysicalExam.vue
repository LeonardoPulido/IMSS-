<template>
  <!-- ANTECEDENTES PERSONALES -->
  <div class="bg-white rounded-lg shadow-md p-6 mb-8">
    <h2 class="text-2xl font-semibold text-red-900 mb-6">ANTECEDENTES PERSONALES</h2>

    <!-- Perinatales -->
    <div class="mb-6">
      <h3 class="text-lg font-semibold text-gray-800 mb-4">Perinatales</h3>
      <div class="grid md:grid-cols-3 gap-4 mb-4">
        <div>
          <label class="block text-gray-700 text-sm font-bold mb-2">Embarazo num</label>
          <p class="text-gray-900">{{ medicalHistory.embarazoNum }}</p>
        </div>
        <div>
          <label class="block text-gray-700 text-sm font-bold mb-2">Curso normal</label>
          <p class="text-gray-900">{{ medicalHistory.cursoNormal ? 'Sí' : 'No' }}</p>
        </div>
        <div>
          <label class="block text-gray-700 text-sm font-bold mb-2">Causa</label>
          <p class="text-gray-900">{{ medicalHistory.cursoNormalCausa }}</p>
        </div>
        <div>
          <label class="block text-gray-700 text-sm font-bold mb-2">Gestación</label>
          <p class="text-gray-900">{{ medicalHistory.gestacion }} semanas</p>
        </div>
        <div class="md:col-span-2">
          <label class="block text-gray-700 text-sm font-bold mb-2">Sitio de atención del parto</label>
          <p class="text-gray-900">{{ medicalHistory.sitioAtencionParto }}</p>
        </div>
        <div>
          <label class="block text-gray-700 text-sm font-bold mb-2">Parto eutócico</label>
          <p class="text-gray-900">{{ medicalHistory.partoEutocico ? 'Sí' : 'No' }}</p>
        </div>
        <div>
          <label class="block text-gray-700 text-sm font-bold mb-2">Causa</label>
          <p class="text-gray-900">{{ medicalHistory.partoEutocicoCausa }}</p>
        </div>
        <div>
          <label class="block text-gray-700 text-sm font-bold mb-2">Peso</label>
          <p class="text-gray-900">{{ medicalHistory.peso }} Kg</p>
        </div>
        <div>
          <label class="block text-gray-700 text-sm font-bold mb-2">Talla</label>
          <p class="text-gray-900">{{ medicalHistory.talla }} cm</p>
        </div>
        <div>
          <label class="block text-gray-700 text-sm font-bold mb-2">Rup. Pret. membran.</label>
          <p class="text-gray-900">{{ medicalHistory.rupturaPretMembrana }} horas</p>
        </div>
        <div>
          <label class="block text-gray-700 text-sm font-bold mb-2">Anestesia</label>
          <p class="text-gray-900">{{ medicalHistory.anestesia ? medicalHistory.anestesiaTipo : 'No' }}</p>
        </div>
      </div>

      <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
        <div class="flex items-center">
          <input type="checkbox" :checked="medicalHistory.apneaNeonatal" disabled class="mr-2">
          <label class="text-gray-700">Apnea neonatal</label>
        </div>
        <div class="flex items-center">
          <input type="checkbox" :checked="medicalHistory.convulsiones" disabled class="mr-2">
          <label class="text-gray-700">Convulsiones</label>
        </div>
        <div class="flex items-center">
          <input type="checkbox" :checked="medicalHistory.hemorragias" disabled class="mr-2">
          <label class="text-gray-700">Hemorragias</label>
        </div>
        <div class="flex items-center">
          <input type="checkbox" :checked="medicalHistory.ictericia" disabled class="mr-2">
          <label class="text-gray-700">Ictericia</label>
        </div>
        <div class="flex items-center">
          <input type="checkbox" :checked="medicalHistory.cianosis" disabled class="mr-2">
          <label class="text-gray-700">Cianosis</label>
        </div>
      </div>

      <div>
        <label class="block text-gray-700 text-sm font-bold mb-2">Otros</label>
        <p class="text-gray-900 bg-gray-50 p-4 rounded">{{ medicalHistory.otrosPerinatales }}</p>
      </div>

      <div class="mt-4">
        <label class="block text-gray-700 text-sm font-bold mb-2">Información adicional</label>
        <p class="text-gray-900 bg-gray-50 p-4 rounded">{{ medicalHistory.informacionAdicional }}</p>
      </div>
    </div>

    <!-- Personales no patológicos -->
    <div class="mb-6">
      <h3 class="text-lg font-semibold text-gray-800 mb-4">Personales no patológicos</h3>

      <div class="mb-4">
        <label class="block text-gray-700 text-sm font-bold mb-2">Alimentación</label>
        <p class="text-gray-900 bg-gray-50 p-4 rounded">{{ medicalHistory.alimentacion }}</p>
      </div>

      <div class="grid md:grid-cols-3 gap-4 mb-4">
        <div>
          <label class="block text-gray-700 text-sm font-bold mb-2">Pecho materno</label>
          <p class="text-gray-900">{{ medicalHistory.pechoMaterno ? `${medicalHistory.pechoMaternoDuracion} meses` : 'No' }}</p>
        </div>
        <div>
          <label class="block text-gray-700 text-sm font-bold mb-2">Ablactación</label>
          <p class="text-gray-900">{{ medicalHistory.ablactacion }} meses</p>
        </div>
        <div>
          <label class="block text-gray-700 text-sm font-bold mb-2">Destete</label>
          <p class="text-gray-900">{{ medicalHistory.destete }} meses</p>
        </div>
      </div>

      <div class="mb-4">
        <label class="block text-gray-700 text-sm font-bold mb-2">Alimentación actual (no. de días por semana)</label>
        <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div>
            <label class="block text-gray-700 text-sm mb-1">Carne</label>
            <p class="text-gray-900">{{ medicalHistory.carne }} días</p>
          </div>
          <div>
            <label class="block text-gray-700 text-sm mb-1">Leche</label>
            <p class="text-gray-900">{{ medicalHistory.leche }} días</p>
          </div>
          <div>
            <label class="block text-gray-700 text-sm mb-1">Huevo</label>
            <p class="text-gray-900">{{ medicalHistory.huevo }} días</p>
          </div>
          <div>
            <label class="block text-gray-700 text-sm mb-1">Frutas</label>
            <p class="text-gray-900">{{ medicalHistory.frutas }} días</p>
          </div>
          <div>
            <label class="block text-gray-700 text-sm mb-1">Cereales</label>
            <p class="text-gray-900">{{ medicalHistory.cereales }} días</p>
          </div>
          <div>
            <label class="block text-gray-700 text-sm mb-1">Verduras</label>
            <p class="text-gray-900">{{ medicalHistory.verduras }} días</p>
          </div>
          <div>
            <label class="block text-gray-700 text-sm mb-1">Leguminosas</label>
            <p class="text-gray-900">{{ medicalHistory.leguminosas }} días</p>
          </div>
        </div>
      </div>
    </div>

    <!-- INMUNIZACIONES -->
    <div class="mb-6">
      <h3 class="text-lg font-semibold text-gray-800 mb-4">INMUNIZACIONES</h3>
      <p class="text-gray-700 mb-4">DOSIS Y EDAD AL MOMENTO DE APLICACIÓN. Marque con una cruz</p>

      <div class="space-y-4">
        <div>
          <label class="block text-gray-700 text-sm font-bold mb-2">BCG al nacer</label>
          <div class="flex space-x-4">
            <label class="flex items-center">
              <input type="checkbox" :checked="medicalHistory.bcgNacer" disabled class="mr-2">
              BCG al nacer
            </label>
          </div>
        </div>

        <div>
          <label class="block text-gray-700 text-sm font-bold mb-2">Sabin</label>
          <div class="flex space-x-4">
            <label class="flex items-center">
              <input type="checkbox" :checked="medicalHistory.sabinNacer" disabled class="mr-2">
              al nacer
            </label>
            <label class="flex items-center">
              <input type="checkbox" :checked="medicalHistory.sabin2m" disabled class="mr-2">
              2 m
            </label>
            <label class="flex items-center">
              <input type="checkbox" :checked="medicalHistory.sabin4m" disabled class="mr-2">
              4 m
            </label>
            <label class="flex items-center">
              <input type="checkbox" :checked="medicalHistory.sabin6m" disabled class="mr-2">
              6 m
            </label>
            <label class="flex items-center">
              <input type="checkbox" :checked="medicalHistory.sabinAdicionales" disabled class="mr-2">
              Dosis adicionales campañas
            </label>
          </div>
        </div>

        <div>
          <label class="block text-gray-700 text-sm font-bold mb-2">Hepatitis B</label>
          <div class="flex space-x-4">
            <label class="flex items-center">
              <input type="checkbox" :checked="medicalHistory.hepatitisBNacer" disabled class="mr-2">
              al nacer
            </label>
            <label class="flex items-center">
              <input type="checkbox" :checked="medicalHistory.hepatitisB2m" disabled class="mr-2">
              2 meses
            </label>
            <label class="flex items-center">
              <input type="checkbox" :checked="medicalHistory.hepatitisB6m" disabled class="mr-2">
              6 meses
            </label>
            <label class="flex items-center">
              <input type="checkbox" :checked="medicalHistory.hepatitisBRefuerzos" disabled class="mr-2">
              Refuerzos
            </label>
          </div>
        </div>

        <div>
          <label class="block text-gray-700 text-sm font-bold mb-2">Pentavalente acelular: DPaT+VPI+Hib</label>
          <div class="flex space-x-4">
            <label class="flex items-center">
              <input type="checkbox" :checked="medicalHistory.pentavalente2m" disabled class="mr-2">
              2 m
            </label>
            <label class="flex items-center">
              <input type="checkbox" :checked="medicalHistory.pentavalente4m" disabled class="mr-2">
              4 m
            </label>
            <label class="flex items-center">
              <input type="checkbox" :checked="medicalHistory.pentavalente6m" disabled class="mr-2">
              6 m
            </label>
            <label class="flex items-center">
              <input type="checkbox" :checked="medicalHistory.pentavalente18m" disabled class="mr-2">
              Refuerzo 18 m
            </label>
          </div>
        </div>

        <div>
          <label class="block text-gray-700 text-sm font-bold mb-2">Rotavirus</label>
          <div class="flex space-x-4">
            <label class="flex items-center">
              <input type="checkbox" :checked="medicalHistory.rotavirus2m" disabled class="mr-2">
              2 m
            </label>
            <label class="flex items-center">
              <input type="checkbox" :checked="medicalHistory.rotavirus4m" disabled class="mr-2">
              4 m
            </label>
          </div>
        </div>

        <div>
          <label class="block text-gray-700 text-sm font-bold mb-2">Antineumocóccica conjugada</label>
          <div class="flex space-x-4">
            <label class="flex items-center">
              <input type="checkbox" :checked="medicalHistory.antineumococica2m" disabled class="mr-2">
              2 m
            </label>
            <label class="flex items-center">
              <input type="checkbox" :checked="medicalHistory.antineumococica4m" disabled class="mr-2">
              4 m
            </label>
            <label class="flex items-center">
              <input type="checkbox" :checked="medicalHistory.antineumococica12m" disabled class="mr-2">
              Refuerzo 12 m
            </label>
          </div>
        </div>

        <div>
          <label class="block text-gray-700 text-sm font-bold mb-2">Pentavalente esquema previo DPT+HB+Hib</label>
          <div class="flex space-x-4">
            <label class="flex items-center">
              <input type="checkbox" :checked="medicalHistory.pentavalentePrevio2m" disabled class="mr-2">
              2 m
            </label>
            <label class="flex items-center">
              <input type="checkbox" :checked="medicalHistory.pentavalentePrevio4m" disabled class="mr-2">
              4 m
            </label>
            <label class="flex items-center">
              <input type="checkbox" :checked="medicalHistory.pentavalentePrevio6m" disabled class="mr-2">
              6 m
            </label>
            <label class="flex items-center">
              <input type="checkbox" :checked="medicalHistory.pentavalentePrevio18m" disabled class="mr-2">
              Refuerzo 18 m
            </label>
          </div>
        </div>

        <div>
          <label class="block text-gray-700 text-sm font-bold mb-2">Influenza</label>
          <div class="flex space-x-4">
            <label class="flex items-center">
              <input type="checkbox" :checked="medicalHistory.influenza6m" disabled class="mr-2">
              6 m
            </label>
            <label class="flex items-center">
              <input type="checkbox" :checked="medicalHistory.influenza7m" disabled class="mr-2">
              7 m
            </label>
            <label class="flex items-center">
              <input type="checkbox" :checked="medicalHistory.influenzaAnual" disabled class="mr-2">
              anual
            </label>
          </div>
          <div class="mt-2">
            <label class="block text-gray-700 text-sm mb-1">Fecha última aplicación</label>
            <p class="text-gray-900">{{ medicalHistory.influenzaUltimaAplicacion }}</p>
          </div>
        </div>

        <div>
          <label class="block text-gray-700 text-sm font-bold mb-2">DPT REFUERZO</label>
          <div class="flex space-x-4">
            <label class="flex items-center">
              <input type="checkbox" :checked="medicalHistory.dptRefuerzo4a" disabled class="mr-2">
              4 a
            </label>
          </div>
        </div>

        <div>
          <label class="block text-gray-700 text-sm font-bold mb-2">Sarampión, rubéola, parotiditis</label>
          <div class="flex space-x-4">
            <label class="flex items-center">
              <input type="checkbox" :checked="medicalHistory.sarampion1a" disabled class="mr-2">
              1 a
            </label>
            <label class="flex items-center">
              <input type="checkbox" :checked="medicalHistory.sarampion6a" disabled class="mr-2">
              Refuerzo 6 a
            </label>
          </div>
        </div>

        <div>
          <label class="block text-gray-700 text-sm font-bold mb-2">Vacunas adicionales</label>
          <p class="text-gray-900 bg-gray-50 p-4 rounded">{{ medicalHistory.vacunasAdicionales }}</p>
        </div>
      </div>
    </div>

    <!-- Desarrollo psicomotor -->
    <div class="mb-6">
      <h3 class="text-lg font-semibold text-gray-800 mb-4">Desarrollo psicomotor (precisar la edad en meses)</h3>
      <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div>
          <label class="block text-gray-700 text-sm font-bold mb-2">Siguió objetos</label>
          <p class="text-gray-900">{{ medicalHistory.siguioObjetos }} meses</p>
        </div>
        <div>
          <label class="block text-gray-700 text-sm font-bold mb-2">Sonrió</label>
          <p class="text-gray-900">{{ medicalHistory.sonrio }} meses</p>
        </div>
        <div>
          <label class="block text-gray-700 text-sm font-bold mb-2">Sostuvo la cabeza</label>
          <p class="text-gray-900">{{ medicalHistory.sostuvoCabeza }} meses</p>
        </div>
        <div>
          <label class="block text-gray-700 text-sm font-bold mb-2">Se sentó</label>
          <p class="text-gray-900">{{ medicalHistory.seSento }} meses</p>
        </div>
        <div>
          <label class="block text-gray-700 text-sm font-bold mb-2">Caminó</label>
          <p class="text-gray-900">{{ medicalHistory.camino }} meses</p>
        </div>
        <div>
          <label class="block text-gray-700 text-sm font-bold mb-2">Control de esfínteres Vesical</label>
          <p class="text-gray-900">{{ medicalHistory.controlEsfinteresVesical }} meses</p>
        </div>
        <div>
          <label class="block text-gray-700 text-sm font-bold mb-2">Anal</label>
          <p class="text-gray-900">{{ medicalHistory.controlEsfinteresAnal }} meses</p>
        </div>
      </div>

      <div class="mt-4">
        <label class="block text-gray-700 text-sm font-bold mb-2">Escolaridad actual</label>
        <p class="text-gray-900">{{ medicalHistory.escolaridadActual }} años escolares</p>
      </div>

      <div class="mt-4">
        <label class="block text-gray-700 text-sm font-bold mb-2">Años escolares reprobados</label>
        <p class="text-gray-900">{{ medicalHistory.anosReprobados }}</p>
      </div>

      <div class="mt-4">
        <label class="block text-gray-700 text-sm font-bold mb-2">Datos anormales en el desarrollo</label>
        <p class="text-gray-900 bg-gray-50 p-4 rounded">{{ medicalHistory.datosAnormalesDesarrollo }}</p>
      </div>
    </div>

    <!-- Desarrollo puberal -->
    <div class="mb-6">
      <h3 class="text-lg font-semibold text-gray-800 mb-4">Desarrollo puberal</h3>
      <div class="grid md:grid-cols-3 gap-4">
        <div>
          <label class="block text-gray-700 text-sm font-bold mb-2">Inicio de Telarca</label>
          <p class="text-gray-900">{{ medicalHistory.telarca }}</p>
        </div>
        <div>
          <label class="block text-gray-700 text-sm font-bold mb-2">Pubarca</label>
          <p class="text-gray-900">{{ medicalHistory.pubarca }}</p>
        </div>
        <div>
          <label class="block text-gray-700 text-sm font-bold mb-2">Adrenarca</label>
          <p class="text-gray-900">{{ medicalHistory.adrenarca }}</p>
        </div>
        <div>
          <label class="block text-gray-700 text-sm font-bold mb-2">Edad de espermaquia</label>
          <p class="text-gray-900">{{ medicalHistory.espermaquia }}</p>
        </div>
      </div>

      <div class="mt-4">
        <label class="block text-gray-700 text-sm font-bold mb-2">Ciclos Menstruales</label>
        <div class="grid md:grid-cols-3 gap-4">
          <div>
            <label class="block text-gray-700 text-sm mb-1">Frecuencia</label>
            <p class="text-gray-900">{{ medicalHistory.ciclosMenstrualesFrecuencia }}</p>
          </div>
          <div>
            <label class="block text-gray-700 text-sm mb-1">Duración</label>
            <p class="text-gray-900">{{ medicalHistory.ciclosMenstrualesDuracion }}</p>
          </div>
          <div>
            <label class="block text-gray-700 text-sm mb-1">Cantidad (num. toallas promedio/día)</label>
            <p class="text-gray-900">{{ medicalHistory.ciclosMenstrualesCantidad }}</p>
          </div>
        </div>
      </div>

      <div class="mt-4">
        <label class="block text-gray-700 text-sm font-bold mb-2">Dismenorrea</label>
        <p class="text-gray-900">{{ medicalHistory.dismenorrea ? 'Sí' : 'No' }}</p>
      </div>
    </div>

    <!-- Habitación -->
    <div class="mb-6">
      <h3 class="text-lg font-semibold text-gray-800 mb-4">Habitación</h3>
      <div class="grid md:grid-cols-2 gap-4">
        <div>
          <label class="block text-gray-700 text-sm font-bold mb-2">Eliminación de excretas</label>
          <p class="text-gray-900">{{ medicalHistory.eliminacionExcretas }}</p>
        </div>
        <div>
          <label class="block text-gray-700 text-sm font-bold mb-2">Agua intradomiciliaria</label>
          <p class="text-gray-900">{{ medicalHistory.aguaIntradomiciliaria ? 'Sí' : 'No' }}</p>
        </div>
        <div>
          <label class="block text-gray-700 text-sm font-bold mb-2">Baño</label>
          <p class="text-gray-900">{{ medicalHistory.bano }}</p>
        </div>
        <div>
          <label class="block text-gray-700 text-sm font-bold mb-2">Convivencia con animales</label>
          <p class="text-gray-900">{{ medicalHistory.convivenciaAnimales ? medicalHistory.animalesEspecificar : 'No' }}</p>
        </div>
        <div>
          <label class="block text-gray-700 text-sm font-bold mb-2">Piso de la casa</label>
          <p class="text-gray-900">{{ medicalHistory.pisoCasa }}</p>
        </div>
        <div>
          <label class="block text-gray-700 text-sm font-bold mb-2">Número de cuartos en la casa</label>
          <p class="text-gray-900">{{ medicalHistory.numeroCuartos }}</p>
        </div>
        <div>
          <label class="block text-gray-700 text-sm font-bold mb-2">Número de personas que duermen en la casa</label>
          <p class="text-gray-900">{{ medicalHistory.numeroPersonasDuermen }}</p>
        </div>
      </div>

      <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
        <div class="flex items-center">
          <input type="checkbox" :checked="medicalHistory.refrigerador" disabled class="mr-2">
          <label class="text-gray-700">Refrigerador</label>
        </div>
        <div class="flex items-center">
          <input type="checkbox" :checked="medicalHistory.telefono" disabled class="mr-2">
          <label class="text-gray-700">Teléfono</label>
        </div>
        <div class="flex items-center">
          <input type="checkbox" :checked="medicalHistory.automovil" disabled class="mr-2">
          <label class="text-gray-700">Automóvil</label>
        </div>
      </div>

      <div class="mt-4">
        <label class="block text-gray-700 text-sm font-bold mb-2">Exposición a substancias tóxicas</label>
        <p class="text-gray-900">{{ medicalHistory.exposicionToxicas ? medicalHistory.toxicasEspecificar : 'No' }}</p>
      </div>
    </div>

    <!-- Personales patológicos -->
    <div class="mb-6">
      <h3 class="text-lg font-semibold text-gray-800 mb-4">Personales patológicos (especifique todas las enfermedades que ha padecido)</h3>
      <p class="text-gray-900 bg-gray-50 p-4 rounded">{{ medicalHistory.enfermedadesPadecidas }}</p>
    </div>
  </div>

  <!-- EXPLORACION FISICA -->
  <div class="bg-white rounded-lg shadow-md p-6 mb-8">
    <h2 class="text-2xl font-semibold text-red-900 mb-6">EXPLORACION FISICA</h2>

    <div class="grid md:grid-cols-4 gap-4 mb-6">
      <div>
        <label class="block text-gray-700 text-sm font-bold mb-2">Peso</label>
        <p class="text-gray-900">{{ medicalHistory.pesoActual }} Kg</p>
      </div>
      <div>
        <label class="block text-gray-700 text-sm font-bold mb-2">Talla</label>
        <p class="text-gray-900">{{ medicalHistory.tallaActual }} cm</p>
      </div>
      <div>
        <label class="block text-gray-700 text-sm font-bold mb-2">P. cef</label>
        <p class="text-gray-900">{{ medicalHistory.perimetroCefalico }} cm</p>
      </div>
      <div>
        <label class="block text-gray-700 text-sm font-bold mb-2">P. Brazo</label>
        <p class="text-gray-900">{{ medicalHistory.perimetroBrazo }} cm</p>
      </div>
      <div>
        <label class="block text-gray-700 text-sm font-bold mb-2">P. pierna</label>
        <p class="text-gray-900">{{ medicalHistory.perimetroPierna }} cm</p>
      </div>
      <div>
        <label class="block text-gray-700 text-sm font-bold mb-2">Seg. sup</label>
        <p class="text-gray-900">{{ medicalHistory.segunSuperior }} cm</p>
      </div>
      <div>
        <label class="block text-gray-700 text-sm font-bold mb-2">Seg. inf</label>
        <p class="text-gray-900">{{ medicalHistory.segunInferior }} cm</p>
      </div>
      <div>
        <label class="block text-gray-700 text-sm font-bold mb-2">F.C.</label>
        <p class="text-gray-900">{{ medicalHistory.frecuenciaCardiaca }} x'</p>
      </div>
      <div>
        <label class="block text-gray-700 text-sm font-bold mb-2">F.R.</label>
        <p class="text-gray-900">{{ medicalHistory.frecuenciaRespiratoria }} x'</p>
      </div>
      <div>
        <label class="block text-gray-700 text-sm font-bold mb-2">Temp</label>
        <p class="text-gray-900">{{ medicalHistory.temperatura }} °C</p>
      </div>
      <div>
        <label class="block text-gray-700 text-sm font-bold mb-2">C. T.A.</label>
        <p class="text-gray-900">{{ medicalHistory.tensionArterial }}</p>
      </div>
    </div>

    <div class="space-y-4">
      <div>
        <label class="block text-gray-700 text-sm font-bold mb-2">Aspecto General</label>
        <p class="text-gray-900 bg-gray-50 p-4 rounded">{{ medicalHistory.aspectoGeneral }}</p>
      </div>

      <div>
        <label class="block text-gray-700 text-sm font-bold mb-2">Piel y faneras</label>
        <p class="text-gray-900 bg-gray-50 p-4 rounded">{{ medicalHistory.pielFaneras }}</p>
      </div>

      <div>
        <label class="block text-gray-700 text-sm font-bold mb-2">Cabeza</label>
        <p class="text-gray-900 bg-gray-50 p-4 rounded">{{ medicalHistory.cabeza }}</p>
      </div>

      <div>
        <label class="block text-gray-700 text-sm font-bold mb-2">Ojos</label>
        <p class="text-gray-900 bg-gray-50 p-4 rounded">{{ medicalHistory.ojos }}</p>
      </div>

      <div>
        <label class="block text-gray-700 text-sm font-bold mb-2">Oídos</label>
        <p class="text-gray-900 bg-gray-50 p-4 rounded">{{ medicalHistory.oidos }}</p>
      </div>

      <div>
        <label class="block text-gray-700 text-sm font-bold mb-2">Boca y faringe</label>
        <p class="text-gray-900 bg-gray-50 p-4 rounded">{{ medicalHistory.bocaFaringe }}</p>
      </div>

      <div>
        <label class="block text-gray-700 text-sm font-bold mb-2">Cuello</label>
        <p class="text-gray-900 bg-gray-50 p-4 rounded">{{ medicalHistory.cuello }}</p>
      </div>

      <div>
        <label class="block text-gray-700 text-sm font-bold mb-2">Tórax</label>
        <div class="grid md:grid-cols-2 gap-4">
          <div>
            <label class="block text-gray-700 text-sm mb-1">Ap. Resp.</label>
            <p class="text-gray-900 bg-gray-50 p-4 rounded">{{ medicalHistory.toraxRespiratorio }}</p>
          </div>
          <div>
            <label class="block text-gray-700 text-sm mb-1">Ap. Card.</label>
            <p class="text-gray-900 bg-gray-50 p-4 rounded">{{ medicalHistory.toraxCardiaco }}</p>
          </div>
        </div>
      </div>

      <div>
        <label class="block text-gray-700 text-sm font-bold mb-2">Tanner mamario</label>
        <p class="text-gray-900 bg-gray-50 p-4 rounded">{{ medicalHistory.tannerMamario }}</p>
      </div>

      <div>
        <label class="block text-gray-700 text-sm font-bold mb-2">Abdomen</label>
        <p class="text-gray-900 bg-gray-50 p-4 rounded">{{ medicalHistory.abdomen }}</p>
      </div>

      <div>
        <label class="block text-gray-700 text-sm font-bold mb-2">Extremidades</label>
        <p class="text-gray-900 bg-gray-50 p-4 rounded">{{ medicalHistory.extremidades }}</p>
      </div>

      <div>
        <label class="block text-gray-700 text-sm font-bold mb-2">Genitales</label>
        <p class="text-gray-900 bg-gray-50 p-4 rounded">{{ medicalHistory.genitales }}</p>
      </div>

      <div>
        <label class="block text-gray-700 text-sm font-bold mb-2">Tanner genital</label>
        <p class="text-gray-900 bg-gray-50 p-4 rounded">{{ medicalHistory.tannerGenital }}</p>
      </div>

      <div>
        <label class="block text-gray-700 text-sm font-bold mb-2">Ano y recto</label>
        <p class="text-gray-900 bg-gray-50 p-4 rounded">{{ medicalHistory.anoRecto }}</p>
      </div>

      <div>
        <label class="block text-gray-700 text-sm font-bold mb-2">Tanner púbico</label>
        <p class="text-gray-900 bg-gray-50 p-4 rounded">{{ medicalHistory.tannerPubico }}</p>
      </div>

      <div>
        <label class="block text-gray-700 text-sm font-bold mb-2">Vas. Periférico</label>
        <p class="text-gray-900 bg-gray-50 p-4 rounded">{{ medicalHistory.vasosPerifericos }}</p>
      </div>

      <div>
        <label class="block text-gray-700 text-sm font-bold mb-2">Neurológico</label>
        <p class="text-gray-900 bg-gray-50 p-4 rounded">{{ medicalHistory.neurologico }}</p>
      </div>

      <div>
        <label class="block text-gray-700 text-sm font-bold mb-2">Col. Vertebral</label>
        <p class="text-gray-900 bg-gray-50 p-4 rounded">{{ medicalHistory.columnaVertebral }}</p>
      </div>
    </div>

    <!-- Signatures -->
    <div class="mt-8 pt-6 border-t border-gray-200">
      <div class="grid md:grid-cols-2 gap-6">
        <div>
          <label class="block text-gray-700 text-sm font-bold mb-2">Nombre del médico que realizó la historia</label>
          <p class="text-gray-900">{{ medicalHistory.medicoRealizo }}</p>
        </div>
        <div>
          <label class="block text-gray-700 text-sm font-bold mb-2">Nombre y firma del médico que revisó la historia</label>
          <p class="text-gray-900">{{ medicalHistory.medicoReviso }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  medicalHistory: {
    type: Object,
    required: true
  }
})
</script>

<style scoped>
/* Additional styles if needed */
</style>