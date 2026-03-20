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
    firstName: form.firstName.trim(),
    lastName: form.lastName.trim(),
    email: form.email.trim(),
    mobileNumber: form.mobileNumber.trim(),
  });
};
</script>

<template>
  <form class="agent-form" @submit.prevent="onSubmit">
    <div class="form-group">
      <label for="firstName">First Name</label>
      <input id="firstName" v-model="form.firstName" type="text" placeholder="Enter first name" />
    </div>

    <div class="form-group">
      <label for="lastName">Last Name</label>
      <input id="lastName" v-model="form.lastName" type="text" placeholder="Enter last name" />
    </div>

    <div class="form-group">
      <label for="email">Email</label>
      <input id="email" v-model="form.email" type="email" placeholder="Enter email address" />
    </div>

    <div class="form-group">
      <label for="mobileNumber">Mobile Number</label>
      <input id="mobileNumber" v-model="form.mobileNumber" type="text" placeholder="Enter mobile number" />
    </div>

    <div class="form-actions">
      <button class="btn btn-primary" type="submit" :disabled="loading">
        {{ loading ? "Saving..." : editingAgent ? "Update Agent" : "Create Agent" }}
      </button>

      <button
        v-if="editingAgent"
        class="btn btn-secondary"
        type="button"
        @click="$emit('cancel')"
      >
        Cancel
      </button>
    </div>
  </form>
</template>