export const arcadeGames = {
  'boss-rush': {
    title: 'Boss Rush 2.0',
    cover: '/assets/portfolio/personal/boss-rush-2.gif',
    version: 'v1.0.249',
    engine: 'native',
  },
  'boss-rush-1': {
    title: 'Boss Rush 1.0',
    cover: '/assets/portfolio/scad/game121/boss-rush-title-menu.webp',
    version: 'v1.0.0',
    engine: 'native',
  },
  'village-vanguard': {
    title: 'Village Vanguard',
    cover: '/assets/portfolio/scad/game121/village-vanguard-preview.png',
    version: 'v0.587',
    engine: 'makecode',
  },
} as const;

export type ArcadeGame = keyof typeof arcadeGames;

export function arcadeLabels(zh: boolean) {
  return zh
    ? { start: '开始游戏', loading: '正在加载…', error: '游戏加载失败。', retry: '重试', pause: '暂停', resume: '继续', reset: '重置',
        debug: '调试模式', bullets: '子弹', back: '返回', fullscreen: '全屏', exitFullscreen: '退出全屏',
        controlSize: '大小', joystick: '摇杆', editLayout: '编辑按键位置和大小', editHint: '拖动调整按键', doneLayout: '完成并保存', cancelLayout: '取消', resetLayout: '恢复默认', confirmResetLayout: '再次点击确认恢复',
        mute: '静音', unmute: '取消静音', volume: '音量', soundControls: '声音控制' }
    : { start: 'Start Game', loading: 'Loading…', error: 'The game could not load.', retry: 'Try again', pause: 'Pause', resume: 'Resume', reset: 'Reset',
        debug: 'Debug', bullets: 'Bullets', back: 'Back', fullscreen: 'Fullscreen', exitFullscreen: 'Exit fullscreen',
        controlSize: 'size', joystick: 'Joystick', editLayout: 'Edit controls', editHint: 'Drag controls', doneLayout: 'Done & Save', cancelLayout: 'Cancel', resetLayout: 'Reset default', confirmResetLayout: 'Click again to reset',
        mute: 'Mute', unmute: 'Unmute', volume: 'Volume', soundControls: 'Sound controls' };
}
