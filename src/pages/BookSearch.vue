<template>
    <div class="p-6">
        <h1>Books Search</h1>
        <form @submit.prevent="fetchTodo">
            <input
            v-model="bookId"
            type="number"
            placeholder="Search books..."
            class="border p-2 rounded w-full mb-4"
            />
            <button type="submit" class="bg-black-500 text-black p-2 rounded">Search</button>
        </form>

        <div class="mt-6">
            <div v-if="loading" class="text-black-500">Loading...</div>
            <div v-else-if="error" class="text-red-500">{{ error }}</div>
            <div v-else-if="book" class="border p-4 rounded">
                <h2 class="text-xl font-bold mb-2">Book ID: {{ book.id }}</h2>
                <p class="mb-2">Title: {{ book.title }}</p>
                <p>Status: <span :class="todo.completed ? 'text-green-500' : 'text-red-500'">{{ todo.completed ? 'Completed' : 'Pending' }}</span></p>
            </div>
            <div v-else class="text-red-500">No Book found.</div>
    </div>
    </div>
</template>

<script setup>

import { ref } from 'vue';

const bookId = ref('');
const book = ref(null);
const loading = ref(false);
const error = ref(null);

async function fetchTodo() {
    if (!todoId.value) {
        error.value = 'Please enter a book ID.';
        todo.value = null;
        return;
    }

    loading.value = true;
    error.value = null;
    todo.value = null;

    try {
        const res = await fetch(`https://jsonplaceholder.typicode.com/todos/${bookId.value}`);

        if (!res.ok) {
            throw new Error('Book not found');
        }
        todo.value = await response.json();
    } catch (err) {
        error.value = err.message;
    } finally {
        loading.value = false;
    }
}
</script>