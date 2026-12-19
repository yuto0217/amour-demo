/**
 * 宿の写真。本物の写真が届くまでの見本として、AI（Figma の画像生成）で作ったイメージ写真を使っている。
 * 実在の宿の写真ではないので、本番公開前にすべて宿からいただいた写真に差し替える（WebP・横幅 1200〜1536px）
 * 写真の枠（キー）はページで使う場所の名前で、どの宿でも同じ（テンプレートをコピーしたら、写真のファイルとこの対応だけを変える）。
 * どの写真を入れたかは CLAUDE.md の「写真」
 */
import hero from './hero.webp'
import exterior from './exterior.webp'
import welcome from './welcome.webp'
import lounge from './lounge.webp'
import room1 from './room1.webp'
import room2 from './room2.webp'
import meal1 from './meal1.webp'
import meal2 from './meal2.webp'
import food from './food.webp'
import meadow from './meadow.webp'
import spot1 from './spot1.webp'
import spot2 from './spot2.webp'

/** 写真の枠。bath1・bath2 は温泉・お風呂のページ（sitePages に 'onsen' がある宿）だけで使う */
type PhotoSet = {
  hero: string
  exterior: string
  welcome: string
  lounge: string
  room1: string
  room2: string
  meal1: string
  meal2: string
  food: string
  /** お食事のページの「お料理の例」の写真。省けば food。food が料理の写真でない宿は null にして写真を出さない */
  dish?: string | null
  meadow: string
  spot1: string
  spot2: string
  bath1?: string
  bath2?: string
}

export const photos: PhotoSet = {
  /** トップの大きな写真・宿泊プランのページの上（森の中の木の建物。ライブラリの 外観/exterior-log-pension-summer） */
  hero,
  /** 外観・玄関（アクセス・ご利用案内・お知らせのページの上。ライブラリの 外観/entrance-log-garden） */
  exterior,
  /** トップの WELCOME の2枚目の写真（パンの朝食。ライブラリの 料理/breakfast-omelette-bread） */
  welcome,
  /** 薪ストーブのリビングの代わり（暖炉と本のある部屋。ライブラリの 館内/lounge-fireplace-books） */
  lounge,
  /** 客室（ツイン・トップの客室のカード。ライブラリの 客室/room-log-twin） */
  room1,
  /** 客室（トリプル・客室のページの上。ライブラリの 客室/room-log-triple） */
  room2,
  /** 食堂（お料理のページの上・夕食。ライブラリの 館内/dining-log-checkered） */
  meal1,
  /** 朝食の焼きたてパン・パン作り体験のカード（ライブラリの 料理/breakfast-omelette-bread） */
  meal2,
  /** 高原野菜（お料理のページの下。ライブラリの 料理/vegetables-highland-field） */
  food,
  /** 清里の高原（土地の魅力の1枚目。ライブラリの 景色/meadow-larch-summer） */
  meadow,
  /** 高原のスキー場（周辺観光・土地の魅力の2枚目。ライブラリの 景色/ski-slope-summer-green） */
  spot1,
  /** 山の星空（周辺観光のページの上・土地の魅力の3枚目。ライブラリの 景色/stars-milkyway-mountains） */
  spot2,
}
