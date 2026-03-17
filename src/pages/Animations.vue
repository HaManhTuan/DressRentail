<template>
  <div class="space-y-8">
    <!-- Title -->
    <div class="bg-white rounded-lg shadow-lg p-8 animate-fade-in-up">
      <h2 class="text-3xl font-bold text-gray-900 mb-4">Animation Examples</h2>
      <p class="text-gray-600 text-lg">
        Explore the built-in animation utilities and common animation patterns available in this
        boilerplate.
      </p>
    </div>

    <!-- Animation Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
      <!-- Fade In -->
      <div class="border-l-4 border-blue-500 pl-6 py-4">
        <h3 class="text-xl font-semibold mb-4">Fade In</h3>
        <div class="animate-fade-in bg-blue-100 text-blue-800 p-6 rounded-lg font-medium">
          Fading in...
        </div>
      </div>

      <!-- Fade In Up -->
      <div class="border-l-4 border-green-500 pl-6 py-4">
        <h3 class="text-xl font-semibold mb-4">Fade In Up</h3>
        <div class="animate-fade-in-up bg-green-100 text-green-800 p-6 rounded-lg font-medium">
          Sliding up with fade...
        </div>
      </div>

      <!-- Slide In Right -->
      <div class="border-l-4 border-purple-500 pl-6 py-4">
        <h3 class="text-xl font-semibold mb-4">Slide In Right</h3>
        <div
          class="animate-slide-in-right bg-purple-100 text-purple-800 p-6 rounded-lg font-medium"
        >
          Sliding from right...
        </div>
      </div>

      <!-- Scale In -->
      <div class="border-l-4 border-pink-500 pl-6 py-4">
        <h3 class="text-xl font-semibold mb-4">Scale In</h3>
        <div class="animate-scale-in bg-pink-100 text-pink-800 p-6 rounded-lg font-medium">
          Scaling in...
        </div>
      </div>

      <!-- Bounce -->
      <div class="border-l-4 border-yellow-500 pl-6 py-4">
        <h3 class="text-xl font-semibold mb-4">Bounce</h3>
        <div class="animate-bounce bg-yellow-100 text-yellow-800 p-6 rounded-lg font-medium">
          Bouncing...
        </div>
      </div>

      <!-- Spin Slow -->
      <div class="border-l-4 border-red-500 pl-6 py-4">
        <h3 class="text-xl font-semibold mb-4">Spin Slow</h3>
        <div
          class="animate-spin-slow bg-red-100 text-red-800 p-6 rounded-lg font-medium inline-block"
        >
          ⟳ Spinning...
        </div>
      </div>

      <!-- Pulse Slow -->
      <div class="border-l-4 border-orange-500 pl-6 py-4">
        <h3 class="text-xl font-semibold mb-4">Pulse Slow</h3>
        <div class="pulse-slow bg-orange-100 text-orange-800 p-6 rounded-lg font-medium">
          Pulsing...
        </div>
      </div>

      <!-- Hover Effects -->
      <div class="border-l-4 border-cyan-500 pl-6 py-4">
        <h3 class="text-xl font-semibold mb-4">Hover Lift</h3>
        <div class="hover-lift bg-cyan-100 text-cyan-800 p-6 rounded-lg font-medium cursor-pointer">
          Hover over me!
        </div>
      </div>
    </div>

    <!-- Stagger List Example -->
    <div class="bg-white rounded-lg shadow-lg p-8 animate-fade-in-up animate-delay-200">
      <h3 class="text-2xl font-bold text-gray-900 mb-6">Staggered List Animation</h3>
      <ul class="space-y-3">
        <li
          v-for="(item, index) in items"
          :key="index"
          class="animate-fade-in-up bg-indigo-50 p-4 rounded-lg"
          :style="{ animationDelay: `${index * 0.1}s` }"
        >
          <span class="font-semibold text-indigo-600">{{ index + 1 }}.</span>
          {{ item }}
        </li>
      </ul>
    </div>

    <!-- Animation Info -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div class="bg-white rounded-lg shadow-lg p-8 animate-fade-in-up animate-delay-300">
        <h4 class="text-lg font-bold text-gray-900 mb-4">Common Classes</h4>
        <ul class="space-y-2 text-sm text-gray-600 font-mono">
          <li>• animate-fade-in</li>
          <li>• animate-fade-in-up</li>
          <li>• animate-slide-in-right</li>
          <li>• animate-scale-in</li>
          <li>• animate-bounce</li>
          <li>• transition-smooth</li>
        </ul>
      </div>

      <div class="bg-white rounded-lg shadow-lg p-8 animate-fade-in-up animate-delay-400">
        <h4 class="text-lg font-bold text-gray-900 mb-4">Delay Modifiers</h4>
        <ul class="space-y-2 text-sm text-gray-600 font-mono">
          <li>• animate-delay-50 to 100ms</li>
          <li>• animate-delay-150 to 300ms</li>
          <li>• animate-delay-500</li>
          <li>• animate-duration-300</li>
          <li>• animate-duration-*</li>
          <li>• Multiple timing options</li>
        </ul>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const items = [
  'Fade animations with delays',
  'Slide and scale transformations',
  'Bounce and pulse effects',
  'Smooth transitions and easing',
  'Hover and interactive effects',
  'Stagger animations for lists',
]
</script>
