import { ref } from 'vue'

/**
 * Mengelola ekspresi dan dialog singkat karakter Bima di seluruh aktivitas game.
 * Ekspresi yang didukung: 'happy' | 'confused' | 'thinking' | 'excited' | 'calm' | 'praise'
 */
export function useCharacter(
  initialExpression = 'happy',
  initialDialogue = 'Halo! Yuk, kita belajar bersama!'
) {
  const expression = ref(initialExpression)
  const dialogue = ref(initialDialogue)

  function setState(nextExpression, nextDialogue) {
    if (nextExpression) {
      expression.value = nextExpression
    }
    if (typeof nextDialogue === 'string') {
      dialogue.value = nextDialogue
    }
  }

  function greet() {
    setState('happy', 'Halo! Yuk, kita belajar bersama!')
  }

  function encourage() {
    setState('calm', 'Kamu sudah mencoba. Tidak apa-apa, kita bisa mencoba lagi.')
  }

  function celebrate(customText) {
    setState('praise', customText || 'Hebat! Kamu berhasil menyelesaikan misi!')
  }

  return {
    expression,
    dialogue,
    setState,
    greet,
    encourage,
    celebrate
  }
}
