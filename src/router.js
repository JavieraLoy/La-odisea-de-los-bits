import {createRouter, createWebHistory} from 'vue-router';
import HomeView from './view/HomeView.vue';
import ReinoDios from './view/ReinoDios.vue';
import CarcajView from './view/CarcajView.vue';
import EliseoView from './view/EliseoView.vue';
import EntradaInframundo from './view/EntradaInframundo.vue';



const router=createRouter({
    routes:[
        {
            path: '/',
            name: 'home',
            component: HomeView
        },
        {
            path:'/reino/:id',
            name:'reino',
            component: ReinoDios
        },
        {
            path:'/carcaj',
            name:'carcaj',
            component: CarcajView
        },
        {
            path:'/eliseo',
            name: 'eliseo',
            component: EliseoView
        },
        {
            path:'/entrada-inframundo',
            component: EntradaInframundo
        }
    ],
    history: createWebHistory(),

});

export default router;