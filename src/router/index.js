<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css" rel="stylesheet" integrity="sha384-sRIl4kxILFvY47J16cr9ZwB07vP4J8+LH7qKQnuqkuIAvNWLzeN8tE5YBujZqJLB" 
crossorigin="anonymous"></link>


import { createRouter, createWebHistory } from 'vue-router'
import Home from '../pages/Home.vue'
import About from '../pages/About.vue'
import BookSearch from '../pages/BookSearch.vue'

const routes = [

    { path: '/', component: Home },
    { path: '/about', component: About },
    { path: '/book', component: BookSearch },
]

const router = createRouter({
history: createWebHistory(),
routes,

})

export default router;




