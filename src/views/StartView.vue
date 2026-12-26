<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import MobileFrame from '@/components/MobileFrame.vue'
import { gameState, setNickname } from '@/stores/game'

const router = useRouter()
const nickname = ref(gameState.nickname || '')
const error = ref('')

function handleStart() {
  const name = nickname.value.trim()
  if (!name) {
    error.value = 'กรุณากรอกชื่อเล่นก่อนเริ่มเกมนะ'
    return
  }
  error.value = ''
  setNickname(name)
  router.push('/how-to-play')
}
</script>

<template>
  <!-- fit: พอดีจอ ไม่เลื่อน -->
  <MobileFrame fit>
    <div class="flex-1 min-h-0 flex flex-col items-center justify-center gap-[2.5%] py-2 text-center">
      <!-- Logo -->
      <img src="/assets/ui/logo.png" alt="Campus Life" class="w-[70%] max-h-[20%] object-contain shrink-0" />

      <!-- Capybara + sparkles (ย่อตามพื้นที่ที่เหลือ) -->
      <div class="relative w-full flex-1 min-h-0 max-h-[42%] flex justify-center">
        <img src="/assets/ui/vink-g.png" alt="" class="absolute left-[12%] top-[4%] w-5" />
        <img src="/assets/ui/vink-p.png" alt="" class="absolute right-[12%] top-[22%] w-4" />
        <img src="/assets/ui/vink-g.png" alt="" class="absolute right-[18%] bottom-[6%] w-5" />
        <img src="/assets/ui/vink-p.png" alt="" class="absolute left-[22%] bottom-[14%] w-3" />
        <img
          src="/assets/capybara/Cover.png"
          alt="Campus Life Capybara"
          class="h-full max-w-[70%] object-contain animate-capy-bob"
        />
      </div>

      <!-- Nickname input (name-box.png + Line 80.png) -->
      <form class="w-full flex flex-col items-center shrink-0" @submit.prevent="handleStart">
        <label class="relative w-[88%] block">
          <img src="/assets/ui/name-box.png" alt="" class="w-full block" />
          <div class="absolute inset-0 flex items-center pl-[9%] pr-[16%]">
            <div class="relative w-full">
              <input
                v-model="nickname"
                type="text"
                maxlength="20"
                placeholder="พิมพ์ชื่อเล่นตรงนี้..."
                class="w-full bg-transparent text-center font-cute font-semibold text-[17px] text-cocoa placeholder:text-[#bfa99e] focus:outline-none pb-1"
              />
              <img src="/assets/ui/Line 80.png" alt="" class="absolute left-0 right-0 -bottom-0.5 w-full h-[3px]" />
            </div>
          </div>
          <img
            src="/assets/ui/pencil-icon.png"
            alt=""
            class="absolute right-[7%] top-1/2 -translate-y-1/2 w-[7%] pointer-events-none"
          />
        </label>

        <p class="mt-2 text-[11px] h-4" :class="error ? 'text-[#d94a6a] font-semibold' : 'text-[#9b8173]'">
          {{ error || 'ชื่อนี้จะไปโชว์บนจอใหญ่ด้วยนะ' }}
        </p>

        <button
          type="submit"
          class="mt-3 w-[80%] cursor-pointer active:scale-95 transition-transform"
          aria-label="เริ่มเลย!"
        >
          <img src="/assets/ui/Btn-Start.png" alt="เริ่มเลย!" class="w-full" />
        </button>
      </form>

      <p class="text-[10px] text-[#a0877a] shrink-0">Campus Life : GPAดี แต่บัญชีติดลบ</p>
    </div>
  </MobileFrame>
</template>
