<script setup>
// กรอบมือถือใช้รูป bg-card.png (ครอปจาก bg.png ให้ขอบ 4 ด้านสมมาตรเป๊ะ)
// ลายข้าวหลามตัดสีม่วงอยู่บน .page-outer และเว้นขอบรอบกรอบเท่ากันทั้งบน-ล่าง-ซ้าย-ขวา
// fit = true  → สูงพอดีจอ ไม่เลื่อน (ขอบบน-ล่างเท่ากันเป๊ะ)
// fit = false → กรอบยาวตามเนื้อหา แล้วเลื่อนอ่านทั้งหน้า
defineProps({
  fit: { type: Boolean, default: false }
})
</script>

<template>
  <div class="page-outer" :class="{ 'page-outer--fit': fit }">
    <div class="frame">
      <slot />
    </div>
  </div>
</template>

<style scoped>
.page-outer {
  min-height: 100dvh;
  width: 100%;
  padding: 14px;
  display: flex;
  justify-content: center;
  align-items: stretch;
  background-color: #ffffff;
  background-image:
    linear-gradient(45deg, rgba(181, 175, 244, 0.35) 25%, transparent 25%),
    linear-gradient(-45deg, rgba(181, 175, 244, 0.35) 25%, transparent 25%),
    linear-gradient(45deg, transparent 75%, rgba(181, 175, 244, 0.35) 75%),
    linear-gradient(-45deg, transparent 75%, rgba(181, 175, 244, 0.35) 75%);
  background-size: 36px 36px;
  background-position: 0 0, 0 18px, 18px -18px, -18px 0;
}

.page-outer--fit {
  height: 100dvh;
  overflow: hidden;
}

.frame {
  /* bg-card.png กว้าง 1137px → สเกลตามความกว้างกรอบจริง (สูงสุด 402px + padding 28px = 430px) */
  --s: calc(min(100vw - 28px, 402px) / 1137);

  width: 100%;
  max-width: 402px;
  flex: 1;
  display: flex;
  flex-direction: column;

  /* ระยะจากขอบนอกรูปถึงเส้นประด้านใน — บน/ล่างและซ้าย/ขวาสมมาตรกัน */
  border-style: solid;
  border-width: calc(105 * var(--s)) calc(96 * var(--s)) calc(105 * var(--s));

  /* ตัด 9 ส่วนสมมาตรจาก bg-card.png (1137 x 2331) */
  border-image-source: url('/assets/ui/bg-card.png');
  border-image-slice: 210 210 210 210 fill;
  border-image-width: calc(210 * var(--s)) calc(210 * var(--s)) calc(210 * var(--s));
  border-image-repeat: round;
}
</style>
