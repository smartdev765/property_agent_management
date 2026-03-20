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
  selectedAgent.value = agent;
  errorMessage.value = "";
  successMessage.value = "";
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
  <main class="page-shell">
    <section class="page-header">
      <div>
        <h1>Property Agent Management</h1>
        <p>Manage property agents for the rental operations platform.</p>
      </div>
    </section>

    <div v-if="successMessage" class="alert alert-success">
      {{ successMessage }}
    </div>

    <div v-if="errorMessage" class="alert alert-error">
      {{ errorMessage }}
    </div>

    <section class="dashboard-grid">
      <div class="card">
        <div class="card-header">
          <h2>{{ editingAgent ? "Edit Agent" : "Create Agent" }}</h2>
          <p>
            {{
              editingAgent
                ? "Update the selected agent details."
                : "Add a new property agent to the system."
            }}
          </p>
        </div>

        <PropertyAgentForm
          :editing-agent="editingAgent"
          :loading="loading"
          @submit="handleSubmit"
          @cancel="handleCancelEdit"
        />
      </div>

      <div class="card">
        <div class="card-header">
          <h2>Selected Agent</h2>
          <p>View the currently selected agent details.</p>
        </div>

        <PropertyAgentDetails :agent="selectedAgent" />
      </div>
    </section>

    <section class="card table-card">
      <div class="card-header">
        <h2>Property Agents</h2>
        <p>Browse, review, and manage all agents.</p>
      </div>

      <PropertyAgentTable
        :agents="agents"
        @edit="handleEdit"
        @view="handleView"
        @delete="handleDelete"
      />
    </section>
  </main>
</template>