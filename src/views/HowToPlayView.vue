<script setup>
import { useRouter } from 'vue-router'
import MobileFrame from '@/components/MobileFrame.vue'

const router = useRouter()

function handleUnderstand() {
  router.push('/characters')
}
</script>

<template>
  <MobileFrame>
    <div class="flex-1 flex flex-col items-center pb-4">
      <!-- Ribbon วิธีเล่น ทับเส้นขอบกรอบด้านบน -->
      <img src="/assets/ui/HowToPlay.png" alt="วิธีเล่น" class="w-[66%] -mt-9 relative z-10" />

      <!-- ปุ่มย้อนกลับเล็กๆ -->
      <div class="w-full mt-1">
        <button
          type="button"
          class="px-3 py-0.5 rounded-full bg-[#fff6e8] border-2 border-cocoa text-cocoa text-xs font-bold cursor-pointer active:scale-95 transition-transform"
          @click="router.push('/')"
        >
          ‹ ย้อนกลับ
        </button>
      </div>

      <!-- เนื้อหาวิธีเล่น 4 ข้อ: ยาวเท่าไหร่ กรอบก็ยาวตาม แล้วเลื่อนลงอ่าน -->
      <img src="/assets/ui/HowPage.png" alt="วิธีเล่น 4 ข้อ" class="w-full mt-2" />

      <button
        type="button"
        class="w-[75%] mt-4 cursor-pointer active:scale-95 transition-transform"
        @click="handleUnderstand"
      >
        <img src="/assets/ui/Btn-Understan.png" alt="เข้าใจแล้ว!" class="w-full" />
      </button>
    </div>
  </MobileFrame>
</template>
