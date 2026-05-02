export const useAvatarUrl = () => {
  const supabase = useSupabaseClient();
  const user = useSupabaseUser();

  const url = computed(() => {
    const path = user.value?.user_metadata?.avatar_url;
    if (!path) return null;
    return supabase.storage.from("avatars").getPublicUrl(path).data.publicUrl;
  });

  return { url };
};
