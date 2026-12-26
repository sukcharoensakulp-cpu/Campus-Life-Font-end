// ข้อมูลตั้งต้น 6 ตัวละคร (ใช้เป็นค่าสำรองหากโหลดเน็ตไม่ทัน และจับคู่ไอคอนปุ่มสี่เหลี่ยม Btn-01..06)
import { supabaseSelect, hasSupabase } from '@/lib/supabase'

// ลำดับปุ่มสี่เหลี่ยมบนหน้าเลือกตัวละครตามดีไซน์ (Btn-01 ถึง Btn-06)
const SLIDE_META_BY_ID = {
  3: { order: 1, icon_url: '/assets/ui/Btn-01.png' }, // เด็กสายกิจกรรม
  1: { order: 2, icon_url: '/assets/ui/Btn-02.png' }, // เด็กสายกีฬา
  4: { order: 3, icon_url: '/assets/ui/Btn-03.png' }, // เด็กหลังห้อง
  2: { order: 4, icon_url: '/assets/ui/Btn-04.png' }, // สายคาเฟ่
  5: { order: 5, icon_url: '/assets/ui/Btn-05.png' }, // ประธานนักเรียน
  6: { order: 6, icon_url: '/assets/ui/Btn-06.png' }  // เด็กทุน
}

export const FALLBACK_CHARACTERS = [
  {
    id: 3,
    name: 'เด็กสายกิจกรรม',
    description: '"ชีวิตอยู่ที่ลานกิจกรรม ค่าเสื้อ ค่าป้าย ค่าข้าวกลุ่มหมดไปกับงาน ส่วนชีทเรียนไว้ค่อยอ่านทีหลัง!"',
    grade: 20,
    money: 30,
    icon_url: '/assets/ui/Btn-01.png',
    image_url: '/assets/char/เด็กสายกิจกรรม-1.png'
  },
  {
    id: 1,
    name: 'เด็กสายกีฬา',
    description: '"ซ้อมเช้า เรียนบ่าย เกรดพอไหว ยอมจ่ายค่าอุปกรณ์และโปรตีนเต็มที่ เพราะร่างกายคือทุนชีวิต!"',
    grade: 70,
    money: 50,
    icon_url: '/assets/ui/Btn-02.png',
    image_url: '/assets/char/เด็กสายกีฬา.png'
  },
  {
    id: 4,
    name: 'เด็กหลังห้อง',
    description: '"ไม่เน้นเข้าเรียน เน้นเก็งข้อสอบ ยอมจ่ายค่าชีทติวแพงกว่าค่าข้าว เพื่อเซฟเวลาไปนอน!"',
    grade: 90,
    money: 10,
    icon_url: '/assets/ui/Btn-03.png',
    image_url: '/assets/char/เด็กหลังห้อง.png'
  },
  {
    id: 2,
    name: 'สายคาเฟ่',
    description: '"กาแฟแก้วละ 160 คือค่าเช่าโต๊ะอ่านหนังสือ นั่งทั้งวันแต่เปิดหนังสือครึ่งชั่วโมง แต่บรรยากาศดีมาก!"',
    grade: 50,
    money: 90,
    icon_url: '/assets/ui/Btn-04.png',
    image_url: '/assets/char/เด็กสายคาเฟ่.png'
  },
  {
    id: 5,
    name: 'ประธานนักเรียน',
    description: '"ต้องดูดีทั้งในห้องและบนเวที เลยลงทุนกับชุดและของใช้ให้ภาพลักษณ์ดี แต่เงินเดือนนี้ชักไม่ไหวแล้ว!"',
    grade: 70,
    money: 50,
    icon_url: '/assets/ui/Btn-05.png',
    image_url: '/assets/char/เด็กสายกิจกรรม.png'
  },
  {
    id: 6,
    name: 'เด็กทุน',
    description: '"ตัวแม่ห้องสมุด จดเลกเชอร์สวยกว่าอาจารย์ แต่มื้อเที่ยงคือมาม่า ทุกบาททุกสตางค์ต้องคุ้ม!"',
    grade: 80,
    money: 30,
    icon_url: '/assets/ui/Btn-06.png',
    image_url: '/assets/char/นักเรียนทุน.png'
  }
]

export async function loadCharacters() {
  if (!hasSupabase) return FALLBACK_CHARACTERS
  try {
    const rows = await supabaseSelect('characters', 'select=*&order=id.asc')
    if (!Array.isArray(rows) || !rows.length) return FALLBACK_CHARACTERS
    return rows
      .map((row) => {
        const meta = SLIDE_META_BY_ID[row.id] || { order: 99 + row.id, icon_url: '/assets/ui/Btn-01.png' }
        return {
          ...row,
          icon_url: meta.icon_url,
          _order: meta.order
        }
      })
      .sort((a, b) => a._order - b._order)
  } catch {
    return FALLBACK_CHARACTERS
  }
}
