<template>
  <UForm @submit.prevent="saveProfile()" :state="state" :schema="schema">
    <UFormField class="mb-4" label="name" name="name">
      <UInput v-model="state.name"></UInput>
    </UFormField>
    <UFormField
      label="email"
      name="email"
      class="mb-4"
      description="You will receive a confirmation email on both the old and new addresses if you modified email address"
    >
      <UInput v-model="state.email"></UInput>
    </UFormField>
    <UButton
      type="submit"
      color="neutral"
      variant="solid"
      label="Save"
      :loading="pending"
    ></UButton>
  </UForm>
</template>

<script setup>
import { z } from "zod";

const supabase = useSupabaseClient();
const user = useSupabaseUser();

const { toastSuccess, toastError } = useAppToast();

const pending = ref(false);

const state = ref({
  name: user.value.user_metadata?.full_name,
  email: user.value.email,
});

const schema = z.object({
  name: z.string(),
  email: z.email(),
});

const saveProfile = async () => {
  pending.value = true;

  try {
    const { error } = await supabase.auth.updateUser({
      data: {
        full_name: state.value.name,
      },
    });

    if (error) throw error;

    toastSuccess({
      title: "Profile updated",
      description: "Your profile has been updated",
    });
  } catch (err) {
    toastError({
      title: "Error updating profile",
      description: err.message,
    });
  } finally {
    pending.value = false;
  }
};
</script>
