<template>
  <div class="relative">
    <input
      :id="inputId"
      :type="type"
      :value="modelValue"
      :required="required"
      :autocomplete="autocomplete"
      class="peer w-full border-0 border-b-2 border-champagne-dark/30 bg-transparent pb-2 pt-6 text-sm text-charcoal placeholder-transparent focus:border-rose-gold focus:outline-none"
      :class="{ 'border-rose-gold': hasValue || isFocused }"
      @input="emit('update:modelValue', ($event.target as HTMLInputElement).value)"
      @focus="isFocused = true"
      @blur="isFocused = false"
    />
    <label
      :for="inputId"
      class="pointer-events-none absolute left-0 origin-left text-taupe transition-all duration-200"
      :class="
        hasValue || isFocused
          ? '-top-0.5 text-xs text-rose-gold'
          : 'top-4 text-sm'
      "
    >
      {{ label }}
    </label>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'

const props = withDefaults(
  defineProps<{
    modelValue: string
    label: string
    type?: string
    required?: boolean
    autocomplete?: string
  }>(),
  { type: 'text', required: false, autocomplete: undefined }
)

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()

const inputId = `auth-field-${Math.random().toString(36).slice(2, 9)}`
const isFocused = ref(false)
const hasValue = computed(() => String(props.modelValue ?? '').trim().length > 0)
</script>
