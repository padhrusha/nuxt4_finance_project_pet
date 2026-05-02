<template>
  <div>
    <div class="mb-4">
      <UFormField
        label="Current avatar"
        class="w-full"
        help="This would be blank by default"
      >
        <ClientOnly>
          <UAvatar
            :src="url"
            size="3xl"
          ></UAvatar>
          <template #fallback>
            <UAvatar size="3xl" />
          </template>
        </ClientOnly>
      </UFormField>
    </div>
    <div class="mb-4">
      <UFormField
        label="New avatar"
        class="w-full"
        name="avatar"
        help="After choosing an image click Save to actually upload the new avatar"
      >
        <UInput type="file" @change="onFileChange"></UInput>
      </UFormField>
    </div>
    <UButton
      type="submit"
      color="neutral"
      variant="solid"
      label="Save"
      :loading="uploading"
      @click="saveAvatar"
    ></UButton>
  </div>
</template>

<script setup>
const supabase = useSupabaseClient();
const {
  data: { user },
} = await supabase.auth.getUser();
const { toastSuccess, toastError } = useAppToast();

const {url} = useAvatarUrl();
console.log("url",url);

const uploading = ref(false);
const fileInput = ref(null);

const onFileChange = (event) => {
  const files = event.target?.files ?? event;
  fileInput.value = files?.[0] ?? null;
};

const saveAvatar = async () => {
  const file = fileInput.value;
  if (!file) {
    toastError({
      title: "Select a file to upload first",
    });
    return;
  }

  const fileExt = file.name.split(".").pop();
  const fileName = `${new Date().getTime()}.${fileExt}`;

  try {
    uploading.value = true;

    const currentAvatarUrl = user?.user_metadata?.avatar_url;
    const { error } = await supabase.storage
      .from("avatars")
      .upload(fileName, file);

    if (error) throw error;

    await supabase.auth.updateUser({
      data: {
        avatar_url: fileName,
      },
    });
    await supabase.auth.refreshSession();


    if(currentAvatarUrl) {
      const {error} = supabase.storage.from('avatars').remove([currentAvatarUrl])

      if(error) throw error;
    }



    fileInput.value = null;
    toastSuccess({
      title: "Avatar uploaded",
    });
  } catch (error) {
    toastError({
      title: "Error uploading avatar",
      description: error.message,
    });
  } finally {
    uploading.value = false;
  }
};
</script>
