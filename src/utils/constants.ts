import type { Weather, WeatherEffect, BerryType, GrowthStage, Personality, DayNight, DayNightEffect } from '@/types/game'

export const ATTR_MIN = 0
export const ATTR_MAX = 100
export const DEATH_THRESHOLD = 10

export const STAGE_DURATION: Record<Exclude<GrowthStage, 'adult'>, number> = {
  egg: 1,
  chick: 2,
  juvenile: 2,
  subadult: 1,
}

export const STAGE_NAMES: Record<GrowthStage, string> = {
  egg: '🥚 蛋',
  chick: '🐣 雏鸟',
  juvenile: '🐥 幼鸟',
  subadult: '🦜 亚成鸟',
  adult: '🐦 成鸟',
}

export const STAGE_EMOJI: Record<GrowthStage, string> = {
  egg: '🥚',
  chick: '🐣',
  juvenile: '🐥',
  subadult: '🦜',
  adult: '🐦',
}

export const FOOD_NEED_MULTIPLIER: Record<Exclude<GrowthStage, 'egg'>, number> = {
  chick: 1.5,
  juvenile: 1.2,
  subadult: 1.0,
  adult: 0.8,
}

export const HUNGER_DECAY_RATE = 1.5
export const FEAR_DECAY_RATE = 0.8
export const HEALTH_RECOVERY_RATE = 0.5

export const BERRY_SPAWN_INTERVAL = 4000
export const BERRY_MAX_COUNT = 8
export const BERRY_LIFETIME = 20000

export const BERRY_VALUES: Record<BerryType, number> = {
  red: 10,
  blue: 15,
  golden: 25,
}

export const BERRY_COLORS: Record<BerryType, string> = {
  red: '#C41E3A',
  blue: '#4169E1',
  golden: '#FFD700',
}

export const BERRY_EMOJI: Record<BerryType, string> = {
  red: '🍒',
  blue: '🫐',
  golden: '✨',
}

export const WEATHER_CHANGE_INTERVAL = 25000

export const WEATHER_EFFECTS: Record<Weather, WeatherEffect> = {
  sunny: { hungerMod: 1.0, fearMod: 0.8, healthMod: 1.0 },
  rainy: { hungerMod: 1.3, fearMod: 1.5, healthMod: 0.9, awayChance: 0.08 },
  snowy: { hungerMod: 1.5, fearMod: 1.2, healthMod: 0.7, sickChance: 0.12 },
  stormy: { hungerMod: 1.2, fearMod: 2.0, healthMod: 0.6, awayChance: 0.2, sickChance: 0.18 },
}

export const WEATHER_NAMES: Record<Weather, string> = {
  sunny: '☀️ 晴天',
  rainy: '🌧️ 雨天',
  snowy: '❄️ 雪天',
  stormy: '🌪️ 暴风',
}

export const WEATHER_COLORS: Record<Weather, string> = {
  sunny: 'from-amber-300/30 to-yellow-200/20',
  rainy: 'from-blue-400/40 to-gray-500/30',
  snowy: 'from-blue-100/40 to-white/30',
  stormy: 'from-gray-600/50 to-purple-800/40',
}

export const PERSONALITY_NAMES: Record<Personality, string> = {
  bold: '勇敢大胆',
  shy: '胆小害羞',
  gentle: '温柔恬静',
  curious: '好奇活泼',
  stubborn: '倔强独立',
}

export const PERSONALITY_EMOJI: Record<Personality, string> = {
  bold: '💪',
  shy: '🥺',
  gentle: '🌸',
  curious: '🌟',
  stubborn: '😤',
}

export const DAY_DURATION = 60000
export const INITIAL_FOOD = 30
export const MIN_EGGS = 2
export const MAX_EGGS = 4
export const MAX_BREEDING_ROUNDS = 2

export const BIRD_NAMES = [
  '毛毛', '豆豆', '啾啾', '喳喳', '花花', '点点', '果果', '泡泡',
  '糖糖', '圆圆', '小米', '小麦', '云朵', '星星', '月亮', '太阳',
  '小橘', '小蓝', '小绿', '小红', '阿黄', '阿白', '阿黑', '阿灰',
]

export const DAYNIGHT_PHASE_THRESHOLDS: Record<DayNight, [number, number]> = {
  dawn: [0, 0.15],
  day: [0.15, 0.55],
  dusk: [0.55, 0.65],
  night: [0.65, 1.0],
}

export const DAYNIGHT_EFFECTS: Record<DayNight, DayNightEffect> = {
  dawn: { hungerMod: 0.9, fearMod: 0.7, healthMod: 1.1, berrySpawnMod: 1.0 },
  day: { hungerMod: 1.0, fearMod: 0.8, healthMod: 1.0, berrySpawnMod: 1.2 },
  dusk: { hungerMod: 1.1, fearMod: 1.0, healthMod: 0.9, berrySpawnMod: 0.8 },
  night: { hungerMod: 0.7, fearMod: 1.4, healthMod: 0.6, berrySpawnMod: 0.3, exploreChance: 0.06, nightmareChance: 0.04 },
}

export const DAYNIGHT_NAMES: Record<DayNight, string> = {
  dawn: '🌅 黎明',
  day: '☀️ 白天',
  dusk: '🌇 黄昏',
  night: '🌙 夜晚',
}

export const DAYNIGHT_COLORS: Record<DayNight, string> = {
  dawn: 'from-orange-300/20 via-pink-200/15 to-amber-100/10',
  day: 'from-amber-200/10 via-transparent to-yellow-100/10',
  dusk: 'from-orange-400/25 via-rose-300/15 to-purple-400/20',
  night: 'from-indigo-900/50 via-blue-900/40 to-purple-900/50',
}

export const DAYNIGHT_SKY_COLORS: Record<DayNight, [string, string]> = {
  dawn: ['#FFB347', '#FF6B6B'],
  day: ['#87CEEB', '#98FB98'],
  dusk: ['#FF6B6B', '#4B0082'],
  night: ['#0C1445', '#1A1A4E'],
}

export const DAYNIGHT_EVENTS: Record<DayNight, string[]> = {
  dawn: [
    '🌅 晨光初照，小鸟们开始苏醒~',
    '🌱 清晨的露水让森林焕发生机',
    '🎶 悦耳的鸟鸣声响彻林间',
  ],
  day: [
    '☀️ 阳光明媚，正是觅食好时光！',
    '🦋 一只蝴蝶飞过鸟巢，小鸟们好奇地张望',
    '🌿 温暖的午后，小鸟们精神饱满',
  ],
  dusk: [
    '🌇 夕阳西下，小鸟们开始回巢',
    '🍂 晚风渐起，树叶沙沙作响',
    '🔥 最后一缕阳光洒在鸟巢上',
  ],
  night: [
    '🌙 夜幕降临，小鸟们蜷缩在巢中',
    '✨ 星空下，巢中传来细碎的梦呓',
    '🦉 远处传来猫头鹰的叫声，小鸟们有些不安',
    '🍃 夜风吹过树梢，发出低沉的呢喃',
  ],
}
