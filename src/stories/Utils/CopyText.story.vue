<template>
  <Story class="tc-p-5">
    <Variant title="Default (icon)">
      <copy-text value="Hello, world!" />
    </Variant>

    <Variant title="With slot content">
      <copy-text value="Copied text via slot">
        Click to copy
      </copy-text>
    </Variant>

    <Variant title="Custom success message">
      <copy-text
        value="some-token-abc-123"
        success-message="Token copied!"
      />
    </Variant>

    <Variant title="Numeric value">
      <copy-text :value="1234567890" />
    </Variant>

    <Variant title="Longer timeout">
      <copy-text
        value="Stays visible longer"
        timeout="3000"
      />
    </Variant>
  </Story>
</template>

<script setup>
import { CopyText } from '@/components'
</script>
