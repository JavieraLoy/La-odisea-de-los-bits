<template>
  <div class="container text-center mt-5">
    <h1>🌟 Bienvenido al Elíseo</h1>
    <p>Solo los héroes con moneda de oro pueden entrar.</p>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { onMounted } from 'vue'

const tieneMonedaOro = false;

const router = useRouter();

onMounted(() => {
  if (!tieneMonedaOro) {
    router.replace('/entrada-inframundo')
  }
});
</script>