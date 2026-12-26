import { reactive } from 'vue'

export const gameState = reactive({
  nickname: '',
  selectedCharacter: null,
  grade: 50,
  money: 50
})

export function setNickname(name) {
  gameState.nickname = name.trim()
}

export function selectCharacter(character) {
  gameState.selectedCharacter = character
  gameState.grade = character.grade
  gameState.money = character.money
}
