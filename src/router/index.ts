import { createMemoryHistory, createRouter } from 'vue-router'

import DataTable from '../components/DataTable.vue'
import Login from '../pages/Login.vue'

const routes = [
    {
        path: "",
        redirect: "/login"
    },
    {
        path: '/login',
        component: Login
    },
    {
        path: '/table',
        component: DataTable
    },
]

export const router = createRouter({
    history: createMemoryHistory(),
    routes
})