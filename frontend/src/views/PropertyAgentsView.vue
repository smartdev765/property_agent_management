<script setup lang="ts">
import { onMounted, ref } from "vue";
import PropertyAgentForm from "../components/PropertyAgentForm.vue";
import PropertyAgentTable from "../components/PropertyAgentTable.vue";
import PropertyAgentDetails from "../components/PropertyAgentDetails.vue";
import type { PropertyAgent, PropertyAgentPayload } from "../types/propertyAgent";
import {
  createPropertyAgent,
  deletePropertyAgent,
  getPropertyAgents,
  updatePropertyAgent,
} from "../services/propertyAgentApi";

const agents = ref<PropertyAgent[]>([]);
const selectedAgent = ref<PropertyAgent | null>(null);
const editingAgent = ref<PropertyAgent | null>(null);
const loading = ref(false);
const errorMessage = ref("");
const successMessage = ref("");

const loadAgents = async () => {
  try {
    errorMessage.value = "";
    agents.value = await getPropertyAgents();
  } catch {
    errorMessage.value = "Failed to load agents.";
  }
};

const handleSubmit = async (payload: PropertyAgentPayload) => {
  try {
    loading.value = true;
    errorMessage.value = "";
    successMessage.value = "";

    if (editingAgent.value) {
      const updated = await updatePropertyAgent(editingAgent.value.id, payload);
      successMessage.value = "Agent updated successfully.";
      selectedAgent.value = updated;
      editingAgent.value = null;
    } else {
      const created = await createPropertyAgent(payload);
      successMessage.value = "Agent created successfully.";
      selectedAgent.value = created;
    }

    await loadAgents();
  } catch (error: any) {
    errorMessage.value =
      error?.response?.data?.message || "Failed to save agent.";
  } finally {
    loading.value = false;
  }
};

const handleEdit = (agent: PropertyAgent) => {
  editingAgent.value = agent;
  successMessage.value = "";
  errorMessage.value = "";
};

const handleView = (agent: PropertyAgent) => {
  selectedAgent.value = agent;
};

const handleDelete = async (agent: PropertyAgent) => {
  const confirmed = window.confirm(
    `Delete ${agent.firstName} ${agent.lastName}?`
  );
  if (!confirmed) return;

  try {
    loading.value = true;
    errorMessage.value = "";
    successMessage.value = "";

    await deletePropertyAgent(agent.id);
    successMessage.value = "Agent deleted successfully.";

    if (selectedAgent.value?.id === agent.id) {
      selectedAgent.value = null;
    }

    if (editingAgent.value?.id === agent.id) {
      editingAgent.value = null;
    }

    await loadAgents();
  } catch (error: any) {
    errorMessage.value =
      error?.response?.data?.message || "Failed to delete agent.";
  } finally {
    loading.value = false;
  }
};

const handleCancelEdit = () => {
  editingAgent.value = null;
};

onMounted(loadAgents);
</script>

<template>
  <main>
    <h1>Property Agent Management</h1>

    <p v-if="errorMessage">{{ errorMessage }}</p>
    <p v-if="successMessage">{{ successMessage }}</p>

    <PropertyAgentForm
      :editing-agent="editingAgent"
      :loading="loading"
      @submit="handleSubmit"
      @cancel="handleCancelEdit"
    />

    <PropertyAgentTable
      :agents="agents"
      @edit="handleEdit"
      @view="handleView"
      @delete="handleDelete"
    />

    <PropertyAgentDetails :agent="selectedAgent" />
  </main>
</template>