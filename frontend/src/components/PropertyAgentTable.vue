<script setup lang="ts">
import type { PropertyAgent } from "../types/propertyAgent";

defineProps<{
  agents: PropertyAgent[];
}>();

const emit = defineEmits<{
  (e: "edit", agent: PropertyAgent): void;
  (e: "view", agent: PropertyAgent): void;
  (e: "delete", agent: PropertyAgent): void;
}>();
</script>

<template>
  <section>
    <h2>Property Agents</h2>

    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Email</th>
          <th>Mobile</th>
          <th>Updated</th>
          <th>Actions</th>
        </tr>
      </thead>

      <tbody>
        <tr v-for="agent in agents" :key="agent.id">
          <td>{{ agent.firstName }} {{ agent.lastName }}</td>
          <td>{{ agent.email }}</td>
          <td>{{ agent.mobileNumber }}</td>
          <td>{{ new Date(agent.updatedAt).toLocaleString() }}</td>
          <td>
            <button @click="$emit('view', agent)">View</button>
            <button @click="$emit('edit', agent)">Edit</button>
            <button @click="$emit('delete', agent)">Delete</button>
          </td>
        </tr>
      </tbody>
    </table>
  </section>
</template>