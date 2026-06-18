<script setup>
import { ref } from 'vue';
import { InputSwitch } from '@/components'

import {ChevronLeftIcon, ChevronRightIcon} from "@heroicons/vue/24/solid";

const basicState = ref(false);
const textState = ref(true);
const disabledState = ref(false);
const iconState = ref(false);
const errorState = ref(false);

const MockIcon = {
  template: '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="10" /></svg>'
};

const mockErrorV = {
  $invalid: true,
  $silentErrors: [
    { $uid: 'err-1', $message: 'Required.' },
    { $uid: 'err-2', $message: 'Please accept the terms.' }
  ]
};
</script>

<template>
  <Story title="InputSwitch">
    <Variant title="Basic">
      <div class="tc-p-4">
        <InputSwitch
          v-model="basicState"
          data-test="switch-basic"
        />
      </div>
    </Variant>

    <Variant title="Text labels">
      <div class="tc-p-4">
        <InputSwitch
          v-model="textState"
          disabled-text="Disabled"
          enabled-text="Enabled"
          data-test="switch-text"
        />
      </div>
    </Variant>


    <Variant title="Disabled">
      <div class="tc-p-4">
        <InputSwitch
          v-model="disabledState"
          disabled
          disabled-text="Inactive"
          enabled-text="Active"
          data-test="switch-disabled"
        />
      </div>
    </Variant>
    
    <Variant title="Icons">
      <div class="tc-p-4">
        <InputSwitch
          v-model="iconState"
          :disabled-icon="ChevronLeftIcon"
          :enabled-icon="ChevronRightIcon"
          data-test="switch-icons"
        />
      </div>
    </Variant>
    
    <Variant title="Error">
      <div class="tc-p-4">
        <InputSwitch
          v-model="errorState"
          :v="mockErrorV"
          disabled-text="No"
          enabled-text="Yes"
          data-test="switch-error"
        />
      </div>
    </Variant>
  </Story>
</template>