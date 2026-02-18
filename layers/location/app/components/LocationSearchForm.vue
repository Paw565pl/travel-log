<script lang="ts" setup>
import { ICONS } from "@/constants/icons";
import { searchLocationSchema } from "@@/layers/location/app/schemas/search-location-schema";
import type { SearchLocationResult } from "@@/layers/location/app/types/search-location-result";
import { useForm } from "@tanstack/vue-form";

const { onSearchResultSelected } = defineProps<{
  onSearchResultSelected: (searchResult: SearchLocationResult) => void;
}>();

const query = ref<string>("");
const {
  data: searchResults,
  isFetching,
  isError,
  refetch,
} = useFetchSearchLocations(query, {
  enabled: false,
});

const form = useForm({
  defaultValues: {
    query: "",
  },
  validators: {
    onSubmit: searchLocationSchema,
  },
  onSubmit: ({ value: formData }) => {
    query.value = formData.query;
    refetch();
  },
});

const handleSearchResultClick = (searchResult: SearchLocationResult) => {
  form.reset();
  query.value = "";

  onSearchResultSelected(searchResult);
};
</script>

<template>
  <form class="w-full" @submit.prevent="form.handleSubmit">
    <form.Field name="query">
      <template #default="{ field }">
        <UiField :data-invalid="field.state.meta.isTouched && !field.state.meta.isValid">
          <div class="flex items-center gap-2">
            <UiInputGroup>
              <UiInputGroupInput
                :id="field.name"
                aria-label="Search for a location"
                placeholder="Search for a location"
                :name="field.name"
                :model-value="field.state.value"
                :aria-invalid="field.state.meta.isTouched && !field.state.meta.isValid"
                @blur="field.handleBlur"
                @input="field.handleChange($event.target.value)"
              />
              <UiInputGroupAddon>
                <Icon :name="ICONS.locationSearch" />
              </UiInputGroupAddon>
            </UiInputGroup>

            <form.Subscribe>
              <template #default="{ isSubmitting }">
                <UiButton
                  type="submit"
                  variant="secondary"
                  :aria-disabled="isSubmitting || isFetching"
                >
                  <UiSpinner v-if="isSubmitting || isFetching" />
                  Search
                </UiButton>
              </template>
            </form.Subscribe>
          </div>

          <UiFieldError
            v-if="field.state.meta.isTouched && !field.state.meta.isValid"
            :errors="field.state.meta.errors"
          />
          <UiFieldError
            v-else-if="isError"
            :errors="['An unexpected error occurred while searching for locations.']"
          />
        </UiField>
      </template>
    </form.Field>
  </form>

  <ul v-if="searchResults && searchResults.length > 0" class="w-full space-y-1">
    <li
      v-for="searchResult in searchResults"
      :key="searchResult.place_id"
      class="flex cursor-pointer items-center gap-2 hover:underline"
      @click="handleSearchResultClick(searchResult)"
    >
      <Icon :name="ICONS.searchLocationResult" />
      {{ searchResult.display_name }}
    </li>
  </ul>

  <p v-else-if="searchResults" class="text-sm text-muted-foreground">No results found.</p>
</template>
