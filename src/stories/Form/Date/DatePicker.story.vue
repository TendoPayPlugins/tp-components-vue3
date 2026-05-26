<template>
  <Story>
    <Variant title="Default">
      <date-picker
        v-model="date"
        label="Label"
        :disable-date="dDate"
      />
    </Variant>

    <Variant title="Inside modal (with teleport)">
      <p class="tc-mb-3 tc-text-sm tc-text-gray-600">
        Without <code>:teleport="true"</code> the date selector gets trapped
        below the modal's stacking context. Enabling <code>teleport</code>
        renders the panel into <code>&lt;body&gt;</code> so it appears on top.
      </p>
      <form-button @click="modalOpen = true">
        Open modal
      </form-button>

      <modal-popup
        v-if="modalOpen"
        :buttons="false"
        size="md"
        @close="modalOpen = false"
      >
        <template #title>
          DatePicker inside modal
        </template>
        <template #content>
          <div class="tc-py-6 tc-space-y-4">
            <date-picker
              v-model="modalDate"
              label="With teleport (renders above modal)"
              :teleport="true"
            />
          </div>
        </template>
      </modal-popup>
    </Variant>
  </Story>
</template>

<script setup>
import { DatePicker, ModalPopup, FormButton } from '@/components'
import { ref } from 'vue'
import dayjs from 'dayjs'

const date = ref(dayjs().format('YYYY-MM-DD'))
const modalDate = ref(dayjs().format('YYYY-MM-DD'))
const modalOpen = ref(false)

function dDate(date) {
  return date > new Date(2026, 6, 1)
}
</script>
