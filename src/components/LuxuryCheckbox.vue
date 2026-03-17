<template>
  <label class="inline-flex items-center gap-3 cursor-pointer select-none">
    <span class="relative flex h-5 w-5 items-center justify-center">
      <input
        :id="id"
        type="checkbox"
        class="absolute inset-0 h-full w-full cursor-pointer opacity-0"
        :checked="modelValue"
        :disabled="disabled"
        @change="onChange"
      />
      <span
        class="flex h-5 w-5 items-center justify-center rounded-md border bg-cream transition-colors duration-200"
        :class="[
          disabled ? 'border-champagne-dark/40 text-taupe bg-cream' : 'border-champagne-dark/70 text-rose-gold',
          modelValue ? 'bg-rose-gold text-cream border-rose-gold' : 'hover:border-rose-gold/70'
        ]"
      >
        <svg
          v-if="modelValue"
          class="h-3.5 w-3.5"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            d="M5 13l4 4L19 7"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </span>
    </span>

    <span
      v-if="label"
      class="text-sm text-charcoal"
    >
      {{ label }}
    </span>
  </label>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    modelValue: boolean
    label?: string
    disabled?: boolean
    id?: string
  }>(),
  {
    disabled: false,
    id: undefined,
  }
)

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
}>()

function onChange(event: { target: unknown }) {
  const target = event.target as { checked?: boolean } | null
  if (!target) return
  emit('update:modelValue', Boolean(target.checked))
}
</script>

