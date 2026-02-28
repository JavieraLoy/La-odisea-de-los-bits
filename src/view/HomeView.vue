<template>
  <div class="container mt-5 text-center">
    <h1>🏛️ Bienvenido al Olimpo</h1>
    <p>Selecciona un dios para visitar su reino</p>

    <div class="row mt-4">
      <div class="col-md-3" v-for="dios in dioses" :key="dios.id">
        <router-link :to="`/reino/${dios.id}`" class="btn btn-outline-primary w-100 mb-2">
          {{ dios.icono }} {{ dios.nombre }}
        </router-link>        
      </div>
      <div class="col-md-3">
        <router-link to="/carcaj" class="btn btn-outline-success w-100 mb-3">
          🏹 Carcaj de Artemisa
        </router-link>
      </div>
    </div>
    <div class="mt-4 d-flex justify-content-center">
        <div class="card p-3" style="width: 750px;">
            <h4>🕊️ Sandalias de Hermes</h4>
            <button class="btn btn-danger mb-2" @click="irInframundo">
               ☠️ Ir al Inframundo
            </button>
            <button class="btn btn-dark" @click="router.push('/eliseo')">
                🌟 Intentar entrar al Elíseo
            </button>
            <div class="mt-3">
               <input 
                v-model="busqueda"
                class="form-control mb-2"
                placeholder="Buscar por poder divino..."
               />
                <button class="btn btn-warning" @click="busquedaDivina">
                  🔍 Búsqueda Divina
                </button>
            </div>
        </div>
    </div>
    
  </div>
  
</template>

<script setup>
import {ref} from 'vue';
import { useRouter } from 'vue-router';

const dioses = [
  { id: 'zeus', nombre: 'Zeus', icono: '⚡' },
  { id: 'hades', nombre: 'Hades', icono: '💀' },
  { id: 'poseidon', nombre: 'Poseidón', icono: '🌊' },
]
const router= useRouter();
const busqueda= ref("");
const irInframundo= ()=>{
    router.push('/reino/hades')
}
const busquedaDivina=()=>{
    router.push({
        path:'/carcaj',
        query:{
            poder: busqueda.value
        }
    });
}
</script>