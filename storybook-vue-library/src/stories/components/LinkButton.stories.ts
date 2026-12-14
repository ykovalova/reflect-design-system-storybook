import type { Meta, StoryObj } from "@storybook/vue3-vite";

import LinkButton from "../../components/LinkButton/LinkButton.vue";

const meta = {
  title: "Components/Link Button",
  component: LinkButton,
  tags: ["autodocs"],
  argTypes: {
    label: { control: "text" },
    size: { control: "inline-radio", options: ["medium", "small"] },
    state: {
      control: "select",
      options: ["default", "hover", "pressed", "focused", "disabled", "loading"]
    },
    leadingIcon: { control: "select", options: ["none", "plus", "close", "arrow-right"] },
    trailingIcon: { control: "select", options: ["none", "plus", "close", "arrow-right"] },
    disabled: { control: "boolean" }
  },
  args: {
    label: "Learn more",
    size: "medium",
    state: "default",
    leadingIcon: "none",
    trailingIcon: "none",
    disabled: false
  }
} satisfies Meta<typeof LinkButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const VariantMatrix: Story = {
  render: () => ({
    components: { LinkButton },
    setup() {
      const states = ["default", "hover", "pressed", "focused", "disabled", "loading"] as const;
      const sizes = ["medium", "small"] as const;
      return { states, sizes };
    },
    template: `
      <div style="display: grid; grid-template-columns: 120px repeat(2, 160px); gap: 24px; align-items: center;">
        <span></span>
        <strong v-for="size in sizes" :key="size" style="text-transform: capitalize;">{{ size }}</strong>
        <template v-for="state in states" :key="state">
          <span style="text-transform: capitalize;">{{ state }}</span>
          <div v-for="size in sizes" :key="size">
            <LinkButton :state="state" :size="size" label="Button" />
          </div>
        </template>
      </div>
    `
  })
};

export const WithTrailingIcon: Story = {
  args: { label: "View details", trailingIcon: "arrow-right" }
};
