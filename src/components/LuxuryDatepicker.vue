<template>
  <div class="relative">
    <input
      :id="inputId"
      type="date"
      class="peer w-full border-0 border-b-2 border-champagne-dark/30 bg-transparent pb-2 pt-6 text-sm text-charcoal placeholder-transparent focus:border-rose-gold focus:outline-none"
      :class="{ 'border-rose-gold': hasValue || isFocused }"
      :value="modelValue"
      :min="min"
      :max="max"
      :required="required"
      @input="onInput"
      @focus="isFocused = true"
      @blur="isFocused = false"
    />
    <label
      :for="inputId"
      class="pointer-events-none absolute left-0 origin-left text-taupe transition-all duration-200"
      :class="(hasValue || isFocused) ? '-top-0.5 text-xs text-rose-gold' : 'top-4 text-sm'"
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
    min?: string
    max?: string
    required?: boolean
  }>(),
  {
    min: undefined,
    max: undefined,
    required: false,
  }
)

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()

const inputId = `lux-date-${Math.random().toString(36).slice(2, 9)}`
const isFocused = ref(false)
const hasValue = computed(() => String(props.modelValue ?? '').trim().length > 0)

function onInput(event: Event) {
  const target = event.target as HTMLInputElement
  emit('update:modelValue', target.value)
}
</script>

