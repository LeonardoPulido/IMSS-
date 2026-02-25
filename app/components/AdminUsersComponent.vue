<template>
  <div class="container mx-auto p-4">
    <h1 class="text-2xl font-bold mb-4">Administrar Usuarios</h1>

    <button @click="showAddForm" class="bg-blue-500 text-white px-4 py-2 rounded mb-4">Agregar Usuario</button>

    <table class="min-w-full bg-white border border-gray-300">
      <thead>
        <tr>
          <th class="border px-4 py-2">Nombre</th>
          <th class="border px-4 py-2">Correo Electrónico</th>
          <th class="border px-4 py-2">Rol</th>
          <th class="border px-4 py-2">Acciones</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="user in users" :key="user.id">
          <td class="border px-4 py-2">{{ user.name }}</td>
          <td class="border px-4 py-2">{{ user.email }}</td>
          <td class="border px-4 py-2">{{ user.role }}</td>
          <td class="border px-4 py-2">
            <button @click="editUser(user)" class="bg-blue-600 text-white px-4 py-2 rounded mr-2 hover:bg-blue-700 border border-blue-600">Editar</button>
            <button @click="deleteUser(user.id)" class="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 border border-red-600">Eliminar</button>
          </td>
        </tr>
      </tbody>
    </table>

    <div v-if="isFormVisible" class="mt-4 p-4 bg-gray-100 rounded">
      <h2 class="text-xl font-bold mb-2">{{ isEditing ? 'Editar Usuario' : 'Agregar Usuario' }}</h2>
      <form @submit.prevent="saveUser">
        <div class="mb-4">
          <label class="block text-gray-700">Nombre</label>
          <input v-model="form.name" type="text" class="w-full px-3 py-2 border rounded" required>
        </div>
        <div class="mb-4">
          <label class="block text-gray-700">Correo Electrónico</label>
          <input v-model="form.email" type="email" class="w-full px-3 py-2 border rounded" required>
        </div>
        <div class="mb-4">
          <label class="block text-gray-700">Rol</label>
          <select v-model="form.role" class="w-full px-3 py-2 border rounded" required>
            <option value="">Selecciona un rol</option>
            <option value="doctor">Doctor</option>
            <option value="nurse">Enfermera</option>
            <option value="patient">Paciente</option>
          </select>
        </div>
        <button type="submit" class="bg-green-500 text-white px-4 py-2 rounded mr-2">Guardar</button>
        <button @click="cancelForm" class="bg-gray-500 text-white px-4 py-2 rounded">Cancelar</button>
      </form>
    </div>
  </div>
</template>

<script setup>
const users = ref([])

const config = useRuntimeConfig()

const isFormVisible = ref(false)
const isEditing = ref(false)
const editingId = ref(null)
const form = ref({
  name: '',
  email: '',
  role: ''
})

const getAuthHeader = () => {
  if (!process.client) return {}
  const token = localStorage.getItem('auth_token')
  return token ? { Authorization: `Bearer ${token}` } : {}
}

const loadUsers = async () => {
  users.value = await $fetch(`${config.public.apiBase}/api/users`, {
    headers: getAuthHeader(),
  })
}

onMounted(() => {
  loadUsers()
})

const showAddForm = () => {
  isEditing.value = false
  editingId.value = null
  form.value = { name: '', email: '', role: '' }
  isFormVisible.value = true
}

const editUser = (user) => {
  isEditing.value = true
  editingId.value = user.id
  form.value = { ...user }
  isFormVisible.value = true
}

const saveUser = async () => {
  if (isEditing.value) {
    await $fetch(`${config.public.apiBase}/api/users/${editingId.value}`, {
      method: 'PUT',
      headers: getAuthHeader(),
      body: {
        name: form.value.name,
        email: form.value.email,
        role: form.value.role,
      },
    })
  } else {
    await $fetch(`${config.public.apiBase}/api/users`, {
      method: 'POST',
      headers: getAuthHeader(),
      body: {
        name: form.value.name,
        email: form.value.email,
        role: form.value.role,
      },
    })
  }
  cancelForm()
  await loadUsers()
}

const deleteUser = async (id) => {
  await $fetch(`${config.public.apiBase}/api/users/${id}`, {
    method: 'DELETE',
    headers: getAuthHeader(),
  })
  await loadUsers()
}

const cancelForm = () => {
  isFormVisible.value = false
  form.value = { name: '', email: '', role: '' }
}
</script>

<style scoped>
/* Additional styles if needed */
</style>