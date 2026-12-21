<script setup lang="ts">
import { computed } from "vue";

type FloatingButtonAppearance = "closed" | "opened";
type FloatingButtonSize = "medium" | "small";
type FloatingButtonState = "default" | "hover" | "pressed" | "focused" | "disabled" | "loading";

const props = withDefaults(
  defineProps<{
    /** Figma "Appearance": closed = purple, opened = neutral. Opened rotates the icon 45 degrees. */
    appearance?: FloatingButtonAppearance;
    size?: FloatingButtonSize;
    /** Forces a visual state for documentation; real hover, press and focus work without it. */
    state?: FloatingButtonState;
    disabled?: boolean;
    /** The button has no visible label, so it needs one: it describes the action (for example "Add step"). */
    ariaLabel: string;
  }>(),
  {
    appearance: "closed",
    size: "medium",
    state: "default",
    disabled: false
  }
);

const isLoading = computed(() => props.state === "loading");
const isDisabled = computed(() => props.disabled || props.state === "disabled" || isLoading.value);
const iconSize = computed(() => (props.size === "small" ? 20 : 24));
/* Figma "Add" icon: Medium = 21.56px lines with a 3px stroke in a 24px box, Small = 17.97px lines with a 2px stroke in a 20px box. */
const plusGeometry = computed(() =>
  props.size === "small" ? { start: 1.02, end: 18.98, stroke: 2 } : { start: 1.22, end: 22.78, stroke: 3 }
);
</script>

<template>
  <button
    :class="['floating-button', `floating-button-${appearance}`, `floating-button-${size}`]"
    :data-state="state"
    :disabled="isDisabled"
    :aria-label="ariaLabel"
    type="button"
  >
    <!-- Figma "loading arrows" spinner: two arcs with arrowheads, 24px in Medium and 20px in Small. -->
    <svg
      v-if="isLoading"
      class="floating-button-spinner"
      :width="iconSize"
      :height="iconSize"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <g stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M3.4 9.9C4.6 6.3 8.1 3 12.2 3c3.3 0 6.3 1.9 7.9 4.8" />
        <path d="M2.6 6.6l.8 3.3 3.2-.8" />
        <path d="M20.6 14.1c-1.2 3.6-4.7 6.9-8.8 6.9-3.3 0-6.3-1.9-7.9-4.8" />
        <path d="M21.4 17.4l-.8-3.3-3.2.8" />
      </g>
    </svg>
    <span v-else class="floating-button-icon" aria-hidden="true">
      <!-- Any icon from the Figma Icon set can replace the default plus. -->
      <slot>
        <svg :width="iconSize" :height="iconSize" :viewBox="`0 0 ${iconSize} ${iconSize}`" fill="none">
          <g stroke="currentColor" :stroke-width="plusGeometry.stroke" stroke-linecap="round">
            <path :d="`M${iconSize / 2} ${plusGeometry.start}V${plusGeometry.end}`" />
            <path :d="`M${plusGeometry.start} ${iconSize / 2}H${plusGeometry.end}`" />
          </g>
        </svg>
      </slot>
    </span>
  </button>
</template>

<style scoped>
.floating-button {
  --fb-size: 3.75rem;
  --fb-background: var(--color-bg-action-primary-default);
  --fb-border: var(--color-border-action-primary-default);
  --fb-color: var(--color-icon-on-solid);
  --fb-rotation: 0deg;

  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  inline-size: var(--fb-size);
  block-size: var(--fb-size);
  padding: 0;
  border: 1px solid var(--fb-border);
  border-radius: 50%;
  background: var(--fb-background);
  color: var(--fb-color);
  box-shadow: var(--shadow-elevation-0);
  cursor: pointer;
  transition:
    background-color 160ms ease,
    border-color 160ms ease;
}

.floating-button:disabled {
  cursor: not-allowed;
}

.floating-button-small {
  --fb-size: 2.5rem;
}

.floating-button-icon {
  display: inline-flex;
  transform: rotate(var(--fb-rotation));
}

.floating-button-spinner {
  animation: floating-button-spin 900ms linear infinite;
}

/* Opened: neutral fill, icon rotated 45deg so the plus reads as close. */
.floating-button-opened {
  --fb-background: var(--color-bg-action-secondary-default);
  --fb-border: var(--color-border-action-secondary-default);
  --fb-color: var(--color-icon-regular);
  --fb-rotation: 45deg;
}

.floating-button-closed[data-state="hover"]:not(:disabled),
.floating-button-closed:not(:disabled):hover {
  --fb-background: var(--color-bg-action-primary-hover);
  --fb-border: var(--color-border-action-primary-hover);
}

.floating-button-closed[data-state="pressed"]:not(:disabled),
.floating-button-closed:not(:disabled):active {
  --fb-background: var(--color-bg-action-primary-pressed);
  --fb-border: var(--color-border-action-primary-pressed);
}

.floating-button-opened[data-state="hover"]:not(:disabled),
.floating-button-opened:not(:disabled):hover {
  --fb-background: var(--color-bg-action-secondary-hover);
  --fb-border: var(--color-border-action-secondary-hover);
}

.floating-button-opened[data-state="pressed"]:not(:disabled),
.floating-button-opened:not(:disabled):active {
  --fb-background: var(--color-bg-action-secondary-pressed);
  --fb-border: var(--color-border-action-secondary-pressed);
}

.floating-button:disabled:not([data-state="loading"]),
.floating-button[data-state="disabled"] {
  --fb-background: var(--color-bg-action-disabled);
  --fb-border: var(--color-border-action-disabled);
  --fb-color: var(--color-icon-disabled);
}

/* Focus ring: 2px stroke with a 3px offset from the button edge (outline-offset 1px + 2px stroke). */
.floating-button:focus-visible:not(:disabled),
.floating-button[data-state="focused"] {
  outline: 2px solid var(--color-border-focus-ring);
  outline-offset: 1px;
  box-shadow: none;
}

/* Figma Opened / Focused has only the outer focus ring, no button border. */
.floating-button-opened:focus-visible:not(:disabled),
.floating-button-opened[data-state="focused"] {
  --fb-border: transparent;
}

@keyframes floating-button-spin {
  to {
    transform: rotate(360deg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .floating-button-spinner {
    animation-duration: 3s;
  }
}
</style>
