<script setup lang="ts">
import type { PropertyAgent } from "../types/propertyAgent";

defineProps<{
  agent: PropertyAgent | null;
}>();
</script>

<template>
  <div v-if="agent" class="details-panel">
    <div class="detail-row">
      <span>ID</span>
      <strong>{{ agent.id }}</strong>
    </div>
    <div class="detail-row">
      <span>Name</span>
      <strong>{{ agent.firstName }} {{ agent.lastName }}</strong>
    </div>
    <div class="detail-row">
      <span>Email</span>
      <strong>{{ agent.email }}</strong>
    </div>
    <div class="detail-row">
      <span>Mobile</span>
      <strong>{{ agent.mobileNumber }}</strong>
    </div>
    <div class="detail-row">
      <span>Created At</span>
      <strong>{{ new Date(agent.createdAt).toLocaleString() }}</strong>
    </div>
    <div class="detail-row">
      <span>Updated At</span>
      <strong>{{ new Date(agent.updatedAt).toLocaleString() }}</strong>
    </div>
  </div>

  <div v-else class="empty-state">
    <p>No agent selected.</p>
    <span>Select an agent from the table to view details.</span>
  </div>
</template>