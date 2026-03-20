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
  <div class="table-wrapper">
    <table v-if="agents.length" class="agents-table">
      <thead>
        <tr>
          <th>Name</th>
          <th>Email</th>
          <th>Mobile</th>
          <th>Updated</th>
          <th class="actions-col">Actions</th>
        </tr>
      </thead>

      <tbody>
        <tr v-for="agent in agents" :key="agent.id">
          <td>{{ agent.firstName }} {{ agent.lastName }}</td>
          <td>{{ agent.email }}</td>
          <td>{{ agent.mobileNumber }}</td>
          <td>{{ new Date(agent.updatedAt).toLocaleString() }}</td>
          <td class="actions">
            <button class="btn btn-ghost" @click="emit('view', agent)">View</button>
            <button class="btn btn-secondary" @click="emit('edit', agent)">Edit</button>
            <button class="btn btn-danger" @click="emit('delete', agent)">Delete</button>
          </td>
        </tr>
      </tbody>
    </table>

    <div v-else class="empty-state">
      <p>No agents found.</p>
      <span>Create your first property agent to get started.</span>
    </div>
  </div>
</template>