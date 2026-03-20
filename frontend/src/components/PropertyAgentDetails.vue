<script setup lang="ts">
import type { PropertyAgent } from "../types/propertyAgent";

defineProps<{
  agent: PropertyAgent | null;
}>();
</script>

<template>
  <section v-if="agent">
    <h2>Selected Agent</h2>
    <p><strong>ID:</strong> {{ agent.id }}</p>
    <p><strong>Name:</strong> {{ agent.firstName }} {{ agent.lastName }}</p>
    <p><strong>Email:</strong> {{ agent.email }}</p>
    <p><strong>Mobile:</strong> {{ agent.mobileNumber }}</p>
    <p><strong>Created At:</strong> {{ new Date(agent.createdAt).toLocaleString() }}</p>
    <p><strong>Updated At:</strong> {{ new Date(agent.updatedAt).toLocaleString() }}</p>
  </section>
</template>