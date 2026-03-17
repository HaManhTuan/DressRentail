<template>
  <div class="min-h-screen bg-cream py-12">
    <div class="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
      <!-- Account Header -->
      <div class="mb-12 rounded-2xl bg-white p-8 shadow-md">
        <div class="flex items-center gap-6">
          <div
            class="h-20 w-20 rounded-full bg-rose-gold flex items-center justify-center text-3xl text-white font-bold"
          >
            JD
          </div>
          <div>
            <h1 class="font-display text-3xl font-bold text-charcoal">Jane Doe</h1>
            <p class="text-taupe">jane@example.com</p>
          </div>
        </div>
      </div>

      <!-- Account Sections -->
      <div class="grid gap-8 sm:grid-cols-2">
        <!-- Profile Info -->
        <div class="rounded-2xl bg-white p-6 shadow-md">
          <h2 class="mb-4 font-display text-2xl font-bold text-charcoal">Personal Information</h2>
          <div class="space-y-4">
            <div>
              <label class="block text-sm font-semibold text-charcoal">Name</label>
              <input
                type="text"
                class="mt-1 w-full rounded-lg border border-champagne-dark/20 px-4 py-2"
                value="Jane Doe"
              />
            </div>
            <div>
              <label class="block text-sm font-semibold text-charcoal">Email</label>
              <input
                type="email"
                class="mt-1 w-full rounded-lg border border-champagne-dark/20 px-4 py-2"
                value="jane@example.com"
              />
            </div>
            <button
              type="button"
              class="w-full cursor-pointer rounded-2xl bg-rose-gold px-4 py-2 font-semibold text-white transition-colors duration-200 hover:shadow-luxury focus:outline-none focus:ring-2 focus:ring-rose-gold focus:ring-offset-2"
            >
              Save Changes
            </button>
          </div>
        </div>

        <!-- Rental History -->
        <div class="rounded-2xl bg-white p-6 shadow-md">
          <h2 class="mb-4 font-display text-2xl font-bold text-charcoal">Recent Rentals</h2>
          <div class="space-y-4">
            <div
              v-for="rental in recentRentals"
              :key="rental.id"
              class="border-b border-champagne-dark/20 pb-4 last:border-b-0"
            >
              <p class="font-semibold text-charcoal">{{ rental.title }}</p>
              <p class="text-sm text-taupe">{{ rental.date }}</p>
              <p class="text-xs text-taupe">{{ rental.status }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Addresses -->
      <div class="mt-8 rounded-2xl bg-white p-6 shadow-md">
        <h2 class="mb-6 font-display text-2xl font-bold text-charcoal">Saved Addresses</h2>
        <div class="grid gap-6 sm:grid-cols-2">
          <div
            v-for="address in addresses"
            :key="address.id"
            class="rounded-lg border-2 border-champagne-dark/20 p-4"
          >
            <p class="font-semibold text-charcoal">{{ address.label }}</p>
            <p class="text-sm text-taupe">{{ address.street }}</p>
            <p class="text-sm text-taupe">
              {{ address.city }}, {{ address.state }} {{ address.zip }}
            </p>
          </div>
          <button
            type="button"
            class="flex cursor-pointer items-center justify-center rounded-lg border-2 border-dashed border-rose-gold text-rose-gold transition-colors duration-200 hover:bg-rose-gold/5 focus:outline-none focus:ring-2 focus:ring-rose-gold/40"
          >
            + Add Address
          </button>
        </div>
      </div>

      <!-- Preferences -->
      <div class="mt-8 rounded-2xl bg-white p-6 shadow-md">
        <h2 class="mb-6 font-display text-2xl font-bold text-charcoal">Preferences</h2>
        <div class="space-y-4">
          <label class="flex items-center gap-3">
            <input type="checkbox" class="rounded" checked />
            <span class="font-body text-charcoal"
              >Receive email notifications about new collections</span
            >
          </label>
          <label class="flex items-center gap-3">
            <input type="checkbox" class="rounded" checked />
            <span class="font-body text-charcoal">Receive special offers and promotions</span>
          </label>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const recentRentals = [
  {
    id: 1,
    title: 'Crystal Evening Gown',
    date: 'March 10-12, 2026',
    status: 'Returned',
  },
  {
    id: 2,
    title: 'Silk Blend Cocktail Dress',
    date: 'February 28 - March 2, 2026',
    status: 'Returned',
  },
]

const addresses = [
  {
    id: 1,
    label: 'Home',
    street: '123 Luxury Lane',
    city: 'New York',
    state: 'NY',
    zip: '10001',
  },
  {
    id: 2,
    label: 'Work',
    street: '456 Fashion District',
    city: 'Los Angeles',
    state: 'CA',
    zip: '90001',
  },
]
</script>
