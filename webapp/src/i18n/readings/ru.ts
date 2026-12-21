import type { ReadingsUiMessages } from "@/i18n/readings/types";
import { readingScreensRu } from "@/i18n/readings/screens-ru";

export const readingsUiRu: ReadingsUiMessages = {
  common: {
    close: "Закрыть",
    closeCityPicker: "Закрыть выбор города",
    continue: "Продолжить",
    birthDate: "Дата рождения",
    birthTime: "Время рождения",
    birthPlace: "Место рождения",
    selectCity: "Выбрать",
    pickCityTitle: "Место рождения",
    pickCityHeadline: "Выберите город",
    name: "Имя",
    nameFull: "Имя и фамилия",
    namePlaceholder: "Имя и фамилия",
    firstPerson: "Первый человек",
    secondPerson: "Второй человек",
    meaningLabel: "Что это означает",
    interpretation: "Толкование",
    question: "Вопрос",
    yourQuestion: "Твой вопрос",
    cardBackAlt: "Рубашка карты",
    soulLine: "душа {soul} · личность {personality}",
    nameExample: "Например: Анна Иванова",
  },
  preparation: {
    waiting: "Слушаем ответ вселенной…",
    stages: {
      tarot: [
        "Раскладываем карты…",
        "Читаем символы колоды…",
        "Готовим послание для вас…",
      ],
      numerology: [
        "Считаем числа…",
        "Настраиваем вибрации…",
        "Готовим послание для вас…",
      ],
      astrology: [
        "Смотрим на звёзды…",
        "Соединяем созвездия…",
        "Готовим прогноз для вас…",
      ],
      runes: [
        "Тянем руны…",
        "Читаем древние знаки…",
        "Готовим послание для вас…",
      ],
    },
  },
  screens: readingScreensRu,
};