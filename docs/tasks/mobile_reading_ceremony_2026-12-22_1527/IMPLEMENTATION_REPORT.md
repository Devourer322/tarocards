# Ceremony UX — mobile practices

**Date:** 2026-12-22

## Проблема

После нажатия «Выполнить» — индикатор загрузки и резкий текст ответа, без ощущения гадания.

## Решение

- Полноэкранный `ReadingCeremonyModal` по категории (таро / нум / астр / руны)
- Минимум ~3.6 с подготовки + стадии текста (как web `preparation`)
- Нумерология и руны: фаза «spin» с бегущими числами / рунами, затем lock
- Таро: пульсирующая рубашка колоды
- Ответ: typewriter (`useTypewriter`) после закрытия оверлея

## Файлы

- `mobile/src/components/reading/ReadingCeremonyModal.tsx`
- `mobile/src/components/reading/ReadingCeremonyVisual.tsx`
- `mobile/src/lib/reading/ceremony-copy.ts`
- `mobile/src/hooks/useTypewriter.ts`
- `mobile/src/screens/PracticeScreen.tsx`