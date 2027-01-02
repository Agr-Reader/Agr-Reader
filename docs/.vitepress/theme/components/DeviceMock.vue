<script setup lang="ts">
interface Props {
  src: string
  alt: string
  kind?: 'phone' | 'desktop'
  caption?: string
  eager?: boolean
  width?: number
  height?: number
}
withDefaults(defineProps<Props>(), { kind: 'phone', eager: false })
</script>

<template>
  <figure class="agr-device" :class="`agr-device-${kind}`">
    <div class="agr-device-frame">
      <img
        :src="src"
        :alt="alt"
        :width="width"
        :height="height"
        :loading="eager ? 'eager' : 'lazy'"
        :fetchpriority="eager ? 'high' : undefined"
        :decoding="eager ? 'sync' : 'async'"
        data-zoomable
        class="image_screenshot medium-zoom-image"
      />
    </div>
    <figcaption v-if="caption" class="agr-device-caption">{{ caption }}</figcaption>
  </figure>
</template>
