<script setup lang="ts">
import { reactive, watch } from "vue";
import type { PropertyAgent, PropertyAgentPayload } from "../types/propertyAgent";

const props = defineProps<{
  editingAgent: PropertyAgent | null;
  loading: boolean;
}>();

const emit = defineEmits<{
  (e: "submit", payload: PropertyAgentPayload): void;
  (e: "cancel"): void;
}>();

const form = reactive<PropertyAgentPayload>({
  firstName: "",
  lastName: "",
  email: "",
  mobileNumber: "",
});

watch(
  () => props.editingAgent,
  (agent) => {
    if (agent) {
      form.firstName = agent.firstName;
      form.lastName = agent.lastName;
      form.email = agent.email;
      form.mobileNumber = agent.mobileNumber;
    } else {
      form.firstName = "";
      form.lastName = "";
      form.email = "";
      form.mobileNumber = "";
    }
  },
  { immediate: true }
);

const onSubmit = () => {
  emit("submit", {
    firstName: form.firstName,
    lastName: form.lastName,
    email: form.email,
    mobileNumber: form.mobileNumber,
  });
};

const onCancel = () => {
  emit("cancel");
};
</script>

<template>
  <section>
    <h2>{{ editingAgent ? "Edit Agent" : "Create Agent" }}</h2>

    <form @submit.prevent="onSubmit">
      <div>
        <label>First Name</label>
        <input v-model="form.firstName" type="text" />
      </div>

      <div>
        <label>Last Name</label>
        <input v-model="form.lastName" type="text" />
      </div>

      <div>
        <label>Email</label>
        <input v-model="form.email" type="email" />
      </div>

      <div>
        <label>Mobile Number</label>
        <input v-model="form.mobileNumber" type="text" />
      </div>

      <button type="submit" :disabled="loading">
        {{ loading ? "Saving..." : editingAgent ? "Update Agent" : "Create Agent" }}
      </button>

      <button v-if="editingAgent" type="button" @click="onCancel">
        Cancel
      </button>
    </form>
  </section>
</template>