<script setup lang="ts">
import { computed } from 'vue'
import { useData } from 'vitepress'
import { homeData } from '../data/home'
import HomeHeroBadge from './HomeHeroBadge.vue'
import HomeHeroActions from './HomeHeroActions.vue'
import DeviceMock from './DeviceMock.vue'

const { localeIndex } = useData()
const data = computed(() => homeData[localeIndex.value === 'zh' ? 'zh' : 'root'])
</script>

<template>
  <div class="agr-hero VPHomeHero">
    <div class="agr-hero-inner">
      <div class="agr-hero-copy">
        <HomeHeroBadge />
        <h1 class="agr-hero-name">
          <span>{{ data.heroName }}</span>
          <span class="visually-hidden"> - {{ data.heroText }}</span>
        </h1>
        <p class="agr-hero-text" aria-hidden="true">{{ data.heroText }}</p>
        <p class="agr-hero-tagline">{{ data.heroTagline }}</p>
        <HomeHeroActions />
      </div>
      <div class="agr-hero-visual">
        <div class="agr-hero-glow" aria-hidden="true"></div>
        <DeviceMock
          class="agr-hero-desktop"
          src="/screenshots/gallery-macos.webp"
          :alt="localeIndex === 'zh' ? 'Agr Reader macOS 桌面端双栏阅读界面' : 'Agr Reader on macOS - dual-pane AI RSS reader'"
          kind="desktop"
          :width="1400"
          :height="1078"
          eager
        />
        <DeviceMock
          class="agr-hero-phone"
          src="/screenshots/gallery-iphone.webp"
          :alt="localeIndex === 'zh' ? 'Agr Reader iPhone 端 AI 阅读体验' : 'Agr Reader on iPhone - AI-powered RSS reading experience'"
          kind="phone"
          :width="720"
          :height="1486"
          eager
        />
      </div>
    </div>
  </div>
</template>
