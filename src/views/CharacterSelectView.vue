<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import MobileFrame from '@/components/MobileFrame.vue'
import { FALLBACK_CHARACTERS, loadCharacters } from '@/data/characters'
import { selectCharacter } from '@/stores/game'

const router = useRouter()

const characters = ref(FALLBACK_CHARACTERS)
const activeIndex = ref(0)
const chosenMessage = ref('')

onMounted(async () => {
  characters.value = await loadCharacters()
})

// Drag / swipe state สำหรับสไลด์ตัวละครซ้าย-ขวา
const stageRef = ref(null)
const isDragging = ref(false)
const startX = ref(0)
const startTime = ref(0)
const dragOffsetPx = ref(0)
let pointerMoved = false

const currentChar = computed(() => characters.value[activeIndex.value] || FALLBACK_CHARACTERS[0])
const canPrev = computed(() => activeIndex.value > 0)
const canNext = computed(() => activeIndex.value < characters.value.length - 1)

// แต่ละสไลด์กว้าง 68% ของเวที และเว้นขอบซ้าย 16% ให้ตัวปัจจุบันอยู่กลางจอ + เห็นตัวถัดไปโผล่ด้านข้าง
const SLIDE_WIDTH_PCT = 68
const CENTER_OFFSET_PCT = (100 - SLIDE_WIDTH_PCT) / 2

const trackStyle = computed(() => {
  const stageWidth = stageRef.value?.clientWidth || 320
  const dragPct = (dragOffsetPx.value / stageWidth) * 100
  const translatePct = CENTER_OFFSET_PCT - activeIndex.value * SLIDE_WIDTH_PCT + dragPct
  return {
    transform: `translate3d(${translatePct}%, 0, 0)`,
    transition: isDragging.value
      ? 'none'
      : 'transform 360ms cubic-bezier(0.22, 1, 0.36, 1)'
  }
})

function goTo(index) {
  const clamped = Math.max(0, Math.min(characters.value.length - 1, index))
  activeIndex.value = clamped
  chosenMessage.value = ''
}

function prev() {
  if (canPrev.value) goTo(activeIndex.value - 1)
}

function next() {
  if (canNext.value) goTo(activeIndex.value + 1)
}

function onPointerDown(e) {
  isDragging.value = true
  pointerMoved = false
  startX.value = e.clientX
  startTime.value = performance.now()
  dragOffsetPx.value = 0
  e.currentTarget.setPointerCapture?.(e.pointerId)
}

function onPointerMove(e) {
  if (!isDragging.value) return
  const rawDx = e.clientX - startX.value
  if (Math.abs(rawDx) > 5) pointerMoved = true

  const atEdge =
    (activeIndex.value === 0 && rawDx > 0) ||
    (activeIndex.value === characters.value.length - 1 && rawDx < 0)
  dragOffsetPx.value = atEdge ? rawDx * 0.32 : rawDx
}

function onPointerUp(e) {
  if (!isDragging.value) return
  isDragging.value = false

  const dx = e.clientX - startX.value
  const elapsed = Math.max(1, performance.now() - startTime.value)
  const velocity = dx / elapsed

  const stageWidth = stageRef.value?.clientWidth || 320
  const threshold = stageWidth * 0.16

  if ((dx <= -threshold || velocity < -0.45) && canNext.value) {
    goTo(activeIndex.value + 1)
  } else if ((dx >= threshold || velocity > 0.45) && canPrev.value) {
    goTo(activeIndex.value - 1)
  }

  dragOffsetPx.value = 0
}

function onSlideClick(idx) {
  if (!pointerMoved && idx !== activeIndex.value) {
    goTo(idx)
  }
}

function handleChoose() {
  selectCharacter(currentChar.value)
  chosenMessage.value = `เลือก "${currentChar.value.name}" แล้ว! (เกรด ${currentChar.value.grade} / เงิน ${currentChar.value.money})`
}
</script>

<template>
  <MobileFrame fit>
    <div class="relative flex-1 min-h-0 flex flex-col items-center justify-between pb-1 select-none">
      <!-- Ribbon เลือกตัวละคร ทับเส้นขอบกรอบด้านบน -->
      <img
        src="/assets/ui/choose.png"
        alt="เลือกตัวละคร"
        class="w-[66%] -mt-9 relative z-10 shrink-0 pointer-events-none"
      />

      <!-- ปุ่มย้อนกลับ แยกแถวเองพร้อมเว้นระยะบน-ล่าง ไม่ให้ทับริบบิ้นและปุ่มตัวละคร -->
      <div class="w-[96%] flex justify-start mt-1.5 mb-2 shrink-0">
        <button
          type="button"
          class="px-2.5 py-0.5 rounded-full bg-[#fff6e8] border-2 border-cocoa text-cocoa text-[11px] font-bold cursor-pointer active:scale-95 transition-transform"
          @click="router.push('/how-to-play')"
        >
          ‹ กลับ
        </button>
      </div>

      <!-- แถวปุ่มสี่เหลี่ยม 6 ตัวละคร (กดเลือกตัวไหนก็ได้) -->
      <div class="grid grid-cols-6 gap-1.5 w-[96%] shrink-0">
        <button
          v-for="(char, idx) in characters"
          :key="char.id"
          type="button"
          class="relative rounded-xl transition-all duration-200 cursor-pointer focus:outline-none"
          :class="
            idx === activeIndex
              ? 'opacity-100 scale-105 -translate-y-0.5 drop-shadow-[0_2px_0_rgba(77,55,46,0.3)]'
              : 'opacity-45 hover:opacity-80 scale-95'
          "
          :aria-label="`เลือก ${char.name}`"
          @click="goTo(idx)"
        >
          <img :src="char.icon_url" :alt="char.name" class="w-full aspect-square object-contain block" />
        </button>
      </div>

      <!-- ชื่อตัวละคร + แถบไฮไลต์สีเหลือง -->
      <div class="relative inline-flex items-center justify-center px-6 mt-0.5 shrink-0">
        <img
          src="/assets/ui/highlight.png"
          alt=""
          class="absolute inset-x-0 bottom-0.5 w-full h-[58%] object-fill pointer-events-none"
        />
        <h2 class="relative font-cute font-bold text-[21px] text-[#563b2f] tracking-tight leading-snug">
          {{ currentChar.name }}
        </h2>
      </div>

      <!-- เวทีสไลด์ตัวละคร -->
      <div
        ref="stageRef"
        class="relative flex-1 min-h-0 w-[108%] -mx-[4%] overflow-hidden flex items-center touch-pan-y cursor-grab active:cursor-grabbing"
        @pointerdown="onPointerDown"
        @pointermove="onPointerMove"
        @pointerup="onPointerUp"
        @pointercancel="onPointerUp"
      >
        <div class="flex items-center w-full h-full will-change-transform" :style="trackStyle">
          <div
            v-for="(char, idx) in characters"
            :key="char.id"
            class="relative h-full shrink-0 flex flex-col items-center justify-center px-2 transition-all duration-300"
            :style="{ width: `${SLIDE_WIDTH_PCT}%` }"
            :class="idx === activeIndex ? 'opacity-100 scale-100' : 'opacity-45 scale-[0.88]'"
            @click="onSlideClick(idx)"
          >
            <template v-if="idx === activeIndex">
              <img
                src="/assets/ui/vink-g.png"
                alt=""
                class="absolute left-[10%] top-[10%] w-5 pointer-events-none animate-pulse"
              />
              <img
                src="/assets/ui/vink-p.png"
                alt=""
                class="absolute right-[14%] top-[8%] w-3.5 pointer-events-none"
              />
            </template>

            <img
              :src="char.image_url"
              :alt="char.name"
              draggable="false"
              class="relative z-10 max-h-[88%] max-w-[86%] object-contain pointer-events-none select-none drop-shadow-sm"
            />

            <div class="w-[54%] h-3 -mt-1.5 rounded-[50%] bg-[#dcd5f8]/70 shrink-0" />
          </div>
        </div>
      </div>

      <!-- กล่องคำอธิบาย (text-box.png) -->
      <div class="relative w-[96%] shrink-0">
        <img src="/assets/ui/text-box.png" alt="" class="w-full block pointer-events-none" />
        <div class="absolute inset-0 flex items-center justify-center px-[9%] py-[6%] text-center">
          <p class="font-cute font-semibold text-[12px] leading-[1.42] text-[#5b3e31]">
            {{ currentChar.description }}
          </p>
        </div>
      </div>

      <!-- ป้ายเกรดตั้งต้น & เงินตั้งต้น -->
      <div class="grid grid-cols-2 gap-2 w-[98%] mt-1.5 shrink-0">
        <div class="relative">
          <img src="/assets/ui/Initial-grade.png" alt="เกรดตั้งต้น" class="w-full block pointer-events-none" />
          <span
            class="absolute inset-y-0 left-[69.6%] w-[26%] flex items-center justify-center font-cute font-bold text-[13.5px] text-[#5b3e31] tabular-nums"
          >
            {{ currentChar.grade }}
          </span>
        </div>

        <div class="relative">
          <img src="/assets/ui/Initial-money.png" alt="เงินตั้งต้น" class="w-full block pointer-events-none" />
          <span
            class="absolute inset-y-0 left-[69.6%] w-[26.6%] flex items-center justify-center font-cute font-bold text-[13.5px] text-[#5b3e31] tabular-nums"
          >
            {{ currentChar.money }}
          </span>
        </div>
      </div>

      <p
        v-if="chosenMessage"
        class="text-[11px] font-bold text-[#2d785e] mt-0.5 shrink-0 animate-pop-in"
      >
        {{ chosenMessage }}
      </p>

      <!-- แถบปุ่มล่าง -->
      <div class="flex items-center justify-between gap-2 w-[96%] mt-1.5 shrink-0">
        <button
          type="button"
          class="w-[16%] transition-all"
          :class="canPrev ? 'cursor-pointer active:scale-90 opacity-100' : 'opacity-40 cursor-default'"
          :disabled="!canPrev"
          aria-label="ตัวละครก่อนหน้า"
          @click="prev"
        >
          <img src="/assets/ui/Btn-Left.png" alt="ก่อนหน้า" class="w-full object-contain block" />
        </button>

        <button
          type="button"
          class="w-[62%] cursor-pointer active:scale-95 transition-transform"
          aria-label="เลือกตัวนี้"
          @click="handleChoose"
        >
          <img src="/assets/ui/Btn-Choose.png" alt="เลือกตัวนี้" class="w-full object-contain block" />
        </button>

        <button
          type="button"
          class="w-[16%] transition-all"
          :class="canNext ? 'cursor-pointer active:scale-90 opacity-100' : 'opacity-40 cursor-default'"
          :disabled="!canNext"
          aria-label="ตัวละครถัดไป"
          @click="next"
        >
          <img src="/assets/ui/Btn-Right.png" alt="ถัดไป" class="w-full object-contain block" />
        </button>
      </div>
    </div>
  </MobileFrame>
</template>
