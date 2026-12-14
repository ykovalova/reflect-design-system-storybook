<script setup lang="ts">
import Button from "../Button/Button.vue";

/**
 * Figma "Link Button" page (`Button/Tertiary/{Medium|Small}/{State}`): a text-style action
 * with no background or padding that underlines on hover and pressed.
 * Built on `Button` (`variant="link"`) so states, loading and icons behave the same.
 */
withDefaults(
  defineProps<{
    label?: string;
    size?: "medium" | "small";
    state?: "default" | "hover" | "pressed" | "focused" | "disabled" | "loading";
    leadingIcon?: "none" | "plus" | "close" | "arrow-right";
    trailingIcon?: "none" | "plus" | "close" | "arrow-right";
    disabled?: boolean;
    ariaLabel?: string;
  }>(),
  {
    label: "Link",
    size: "medium",
    state: "default",
    leadingIcon: "none",
    trailingIcon: "none",
    disabled: false,
    ariaLabel: undefined
  }
);
</script>

<template>
  <Button
    variant="link"
    :label="label"
    :size="size"
    :state="state"
    :leading-icon="leadingIcon"
    :trailing-icon="trailingIcon"
    :disabled="disabled"
    :aria-label="ariaLabel ?? label"
  >
    <template v-if="$slots['leading-icon']" #leading-icon><slot name="leading-icon" /></template>
    <template v-if="$slots['trailing-icon']" #trailing-icon><slot name="trailing-icon" /></template>
  </Button>
</template>
