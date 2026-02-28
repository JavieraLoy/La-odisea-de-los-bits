<template>
  <div class="container mt-5">
    <h1>🏹 Carcaj de Artemisa</h1>
    <p>Filtros recibidos desde la URL:</p>
    <div class="alert alert-info">
      <p><strong>Tipo:</strong> {{ tipo || 'No especificado' }}</p>
      <p><strong>Cantidad:</strong> {{ cantidad || 'No especificado' }}</p>
      <p><strong>Poder:</strong> {{ poder || 'No especificado' }}</p>
    </div>
    <h4>🔍 Filtros Activos</h4>
    <ul class="list-group">
      <li class="list-group-item" v-for="(valor, clave) in filtros" :key="clave">
        {{ clave }} = {{ valor }}
      </li>
      <li v-if="Object.keys(filtros).length === 0" class="list-group-item text-muted">
        No hay filtros activos
      </li>
    </ul>

    <router-link to="/" class="btn btn-secondary mt-3">
      ⬅ Volver al Olimpo
    </router-link>
  </div>
</template>

<script setup>
import { useRoute } from 'vue-router'
import { computed } from 'vue'

const route = useRoute();

const tipo = computed(() => route.query.tipo)
const cantidad = computed(() => route.query.cantidad)
const poder = computed(() => route.query.poder)

const filtros = computed(() => route.query)
</script>