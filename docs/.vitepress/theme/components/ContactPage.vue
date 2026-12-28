<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useData } from 'vitepress'
import { contactData } from '../data/contact'

const { localeIndex } = useData()
const data = computed(() => contactData[localeIndex.value === 'zh' ? 'zh' : 'root'])
const emailId = 'agr-contact-email'
const mailtoHref = computed(() => `mailto:${data.value.email}`)

const statusRef = ref<HTMLElement | null>(null)
const buttonRef = ref<HTMLButtonElement | null>(null)

let resetTimer: number | undefined
let lastMessage = ''
let useNativeCommand = false

function legacyCopy(text: string): boolean {
  const previousFocus = document.activeElement as HTMLElement | null
  const field = document.createElement('textarea')
  field.value = text
  field.setAttribute('readonly', '')
  field.style.cssText = 'position:fixed;inset-block-start:0;opacity:0'
  document.body.append(field)
  field.select()
  try {
    return document.execCommand('copy')
  } finally {
    field.remove()
    previousFocus?.focus({ preventScroll: true })
  }
}

function report(button: HTMLButtonElement, ok: boolean) {
  const tip = statusRef.value
  if (!tip) return
  window.clearTimeout(resetTimer)
  button.removeAttribute('data-copied')
  button.removeAttribute('data-failed')

  let message = ok ? data.value.copiedText : data.value.copyFailedText
  if (message === lastMessage) {
    message += '\u00A0'
  }
  lastMessage = message

  tip.textContent = ''
  void button.offsetWidth
  button.setAttribute(ok ? 'data-copied' : 'data-failed', '')
  requestAnimationFrame(() => {
    tip.textContent = message
  })

  resetTimer = window.setTimeout(() => {
    button.removeAttribute('data-copied')
    button.removeAttribute('data-failed')
    tip.textContent = ''
  }, 2000)
}

async function copyFromTarget(button: HTMLButtonElement, target: HTMLElement) {
  const text = target.innerText.trim()
  if (!text) return
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text)
    } else if (!legacyCopy(text)) {
      throw new Error('Copy failed')
    }
    report(button, true)
  } catch {
    try {
      if (!legacyCopy(text)) throw new Error('Copy failed')
      report(button, true)
    } catch {
      report(button, false)
    }
  }
}

function onCommandEvent(event: Event) {
  const cmdEvent = event as Event & {
    command?: string
    source?: Element | null
    target?: EventTarget | null
  }
  if (cmdEvent.command !== '--copy') return
  const button = cmdEvent.source
  const target = cmdEvent.target
  if (button === buttonRef.value && target instanceof HTMLElement) {
    void copyFromTarget(button, target)
  }
}

function onFallbackClick(event: MouseEvent) {
  if (event.defaultPrevented) return
  const el = (event.target as Element | null)?.closest('button[command="--copy"]')
  if (!el || el !== buttonRef.value) return
  const targetId = el.getAttribute('commandfor')
  const target = targetId ? document.getElementById(targetId) : null
  if (target) {
    void copyFromTarget(el as HTMLButtonElement, target)
  }
}

onMounted(() => {
  useNativeCommand = 'CommandEvent' in window
  if (useNativeCommand) {
    document.addEventListener('command', onCommandEvent, true)
  } else {
    document.addEventListener('click', onFallbackClick)
  }
})

onBeforeUnmount(() => {
  window.clearTimeout(resetTimer)
  if (useNativeCommand) {
    document.removeEventListener('command', onCommandEvent, true)
  } else {
    document.removeEventListener('click', onFallbackClick)
  }
})
</script>

<template>
  <div class="agr-contact">
    <div class="agr-contact-header">
      <h1 class="agr-contact-title">{{ data.title }}</h1>
      <p class="agr-contact-subtitle">{{ data.subtitle }}</p>
    </div>

    <section class="agr-contact-card" :aria-label="data.emailLabel">
      <div class="agr-contact-email-group">
        <span class="agr-contact-label">{{ data.emailLabel }}</span>
        <a :id="emailId" :href="mailtoHref" class="agr-contact-email">
          {{ data.email }}
        </a>
      </div>

      <div class="agr-contact-actions">
        <a :href="mailtoHref" class="agr-contact-btn agr-contact-btn-primary">
          <svg
            class="agr-contact-icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <rect x="2" y="4" width="20" height="16" rx="2" />
            <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
          </svg>
          <span>{{ data.sendButtonText }}</span>
        </a>

        <span class="agr-copy-wrap">
          <button
            ref="buttonRef"
            type="button"
            class="agr-contact-btn agr-copy-btn"
            command="--copy"
            :commandfor="emailId"
            :aria-label="data.copyAriaLabel"
          >
            <svg
              class="agr-contact-icon agr-icon-copy"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <rect x="9" y="9" width="13" height="13" rx="2" />
              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
            </svg>
            <svg
              class="agr-contact-icon agr-icon-check"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2.5"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="M20 6 9 17l-5-5" />
            </svg>
            <span>{{ data.copyButtonText }}</span>
          </button>
          <span ref="statusRef" class="agr-copy-tip" role="status"></span>
        </span>
      </div>
    </section>

    <div class="agr-contact-footer-note">
      <div class="agr-contact-more-links">
        <span>{{ data.otherLabel }}</span>
        <template v-for="(link, idx) in data.otherLinks" :key="link.href">
          <span v-if="idx > 0" aria-hidden="true">·</span>
          <a
            :href="link.href"
            :target="link.external ? '_blank' : undefined"
            :rel="link.external ? 'noopener noreferrer' : undefined"
          >
            {{ link.label }}
          </a>
        </template>
      </div>
      <p>{{ data.officialNotice }}</p>
    </div>
  </div>
</template>
