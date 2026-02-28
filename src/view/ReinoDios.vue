<template>
  <div class="container mt-5 text-center">
    <h2>👑 Bienvenido al reino de {{ id }}</h2>
    <button class="btn btn-primary mt-3" @click="cambiarReino">
      🔄 Cambiar de reino
    </button>
    <br/>

    <router-link to="/" class="btn btn-secondary mt-3">
      ⬅ Volver al Olimpo
    </router-link>
  </div>
</template>

<script setup>
import { 
  computed,
  onBeforeMount,
  onMounted,
  onBeforeUpdate,
  onUpdated,
  onBeforeUnmount,
  onUnmounted
} from 'vue';

import { useRoute, useRouter } from 'vue-router';

const route = useRoute();
const router= useRouter();
const id = computed(() => route.params.id);
const reinos = ['zeus', 'hades', 'poseidon'];

const cambiarReino = () => {
  const disponibles = reinos.filter(r => r !== id.value)

  const nuevoReino =
    disponibles[Math.floor(Math.random() * disponibles.length)]

  router.push(`/reino/${nuevoReino}`)
}


//antes de montar
onBeforeMount(()=>{
  console.log("1- onBeforeMount- El se está preparando")
});

//Montado
onMounted(()=>{
  console.log("2- onMounted- El reino ya está visible")
});

//antes de actualizar
onBeforeUpdate(()=>{
  console.log("3- onBeforeUpdate- el reino cambiará")
});

//despues de actualizar
onUpdated(()=>{
  console.log("4- onUpdated- El reino se atualizó")
});

//antes de desmontar
onBeforeUnmount(()=>{
  console.log("5- onBeforeUnmount- Saliendo del reino")
});

//desmontado
onUnmounted(() => {
  console.log("6- onUnmounted - El reino fue destruido")
});
</script>