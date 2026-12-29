import { useState, useEffect, useRef } from 'react'
import { PhoneGalaxy, pic, usePageLock, usePhone } from './phone'
import { trackEvent, trackProject, useTrackProject } from './analytics'
import bgImage from './imports/___.jpg'
import loopAnim from './imports/_K__.gif'
import sig1Anim from './imports/signature_20260810_171103-1.gif'
import scrollGif from './imports/_K_20260810_171141.gif'
import filmD1 from './imports/_____20260725122220_82_2.png'
import filmD2 from './imports/m2.png'
import novelW1 from './imports/w1.png'
import novelW2 from './imports/w2.png'
import photoS1 from './imports/s1.png'
import photoS2 from './imports/s2.png'
import comicC1 from './imports/c1.png'
import comicC2 from './imports/c2.png'
import illusP1 from './imports/p1.png'
import illusP2 from './imports/p2.png'
import paint1 from './imports/______.jpg'
import paint2 from './imports/____.jpg'
import paint3 from './imports/___-1.jpg'
import paint4 from './imports/___-2.jpg'
import GW1  from './imports/GW1.jpg'
import GW2  from './imports/GW2.jpg'
import GW3  from './imports/GW3.jpg'
import GW4  from './imports/GW4.jpg'
import GW5  from './imports/GW5.jpg'
import GW6  from './imports/GW6.jpg'
import GW7  from './imports/GW7.jpg'
import GW8  from './imports/GW8.jpg'
import GW9  from './imports/GW9.jpg'
import GW10 from './imports/GW10.jpg'
import GW11 from './imports/GW11.jpg'
import GW12 from './imports/GW12.jpg'
import MC1 from './imports/MC1.jpg'
import MC2 from './imports/MC2.jpg'
import MC3 from './imports/MC3.jpg'
import MC4 from './imports/MC4.jpg'
import expeditionDreams from './imports/expedition_DREAMS.jpg'
import photo1 from './imports/_____20260721205939_15_2.jpg'
import photo2 from './imports/_____20260721205941_16_2.jpg'
import photo3 from './imports/_____20260721205945_17_2.jpg'
import photo4 from './imports/_____20260721205949_19_2.jpg'
import photo5 from './imports/_____20260721205952_20_2-1.jpg'
import photo6 from './imports/_____20260721205955_21_2-1.jpg'
import photo7 from './imports/_____20260725152708_99_2.jpg'
import photo8  from './imports/_____20260721205935_14_2-2.jpg'
import photo10 from './imports/_____20260721205959_22_2-2.jpg'
import photo11 from './imports/_____20260725152702_97_2.jpg'
import photo12 from './imports/_____20260725152707_98_2.jpg'
import photo13 from './imports/_____20260725152714_101_2.jpg'
import photo14 from './imports/_____20260721205948_18_2-2.jpg'
import photo15 from './imports/_____20260725152710_100_2-1.jpg'
import photo16 from './imports/_____20260725152716_102_2.jpg'
import photo17 from './imports/_____20260725152717_103_2-1.jpg'
import photo18 from './imports/_____20260725152720_104_2.jpg'
import photo19 from './imports/_____20260725152723_105_2.jpg'
import photo20 from './imports/_____20260725152853_106_2-1.jpg'
import photo21 from './imports/_____20260725152854_107_2-1.jpg'
import photo22 from './imports/_____20260725152855_108_2-1.jpg'
import photo23 from './imports/_____20260725152856_109_2-1.jpg'
import photo24 from './imports/_____20260725152857_110_2-1.jpg'
import photo25 from './imports/_____20260725152858_111_2-1.jpg'
import photo26 from './imports/_____20260725152859_112_2-1.jpg'
import photo27 from './imports/_____20260725152900_113_2-1.jpg'
import photo28 from './imports/_____20260725152901_114_2-1.jpg'
import novel1 from './imports/1.jpg'
import novel2 from './imports/w2-1.png'
import novel3 from './imports/w3.jpg'
import film1 from './imports/coverhfls.jpg'
import film2 from './imports/_____20260724103121_29_2-1.png'
import film3 from './imports/cover_eureka_.jpg'
import film4 from './imports/_____20260724103158_54_2-1.jpg'
import film5 from './imports/cover.jpg'
import apu1 from './imports/_____20260724103121_29_2.png'
import apu3 from './imports/_____20260724103123_30_2.png'
import apu4 from './imports/_____20260724103124_31_2.png'
import apu5 from './imports/_____20260724103125_32_2.png'
import apu6 from './imports/_____20260724103126_33_2.png'
import apu7 from './imports/_____20260724103129_35_2.png'
import apu9 from './imports/_____20260724103130_36_2.png'
import apu11 from './imports/_____20260724103131_37_2.png'
import apu12 from './imports/_____20260724103133_38_2.jpg'
import apu13 from './imports/_____20260724103138_42_2.png'
import apu14 from './imports/_____20260724103140_43_2.png'
import apu15 from './imports/_____20260724103144_46_2.png'
import koi1 from './imports/_____20260724103153_50_2.jpg'
import koi2 from './imports/_____20260724103154_51_2.jpg'
import koi3 from './imports/_____20260724103156_52_2.jpg'
import koi4 from './imports/_____20260724103157_53_2.jpg'
import koi5 from './imports/_____20260724103158_54_2.jpg'
import koi6 from './imports/_____20260724103159_55_2.jpg'
import koi7 from './imports/_____20260724103200_56_2.jpg'
import still1 from './imports/_____20260724103432_59_2.jpg'
import still2 from './imports/_____20260724103433_60_2.jpg'
import still3 from './imports/_____20260724103438_62_2.jpg'
import still4 from './imports/_____20260724103439_63_2.jpg'
import still5 from './imports/_____20260724103440_64_2.jpg'
import still6 from './imports/_____20260724103441_65_2.jpg'
import still7 from './imports/_____20260724103442_66_2.jpg'
import still8 from './imports/_____20260724103443_67_2.jpg'

type ProjectType = 'image' | 'youtube' | 'spotify'

export interface Project {
  id: string
  title: string
  chineseTitle?: string
  type: ProjectType
  url: string
  thumbnail: string
  year?: number
  duration?: string
  description?: string
  stills?: string[]
  wordCount?: string
  pages?: string[]
  imagePages?: string[]
}

export interface GalaxyData {
  id: string
  discipline: string
  accent: string
  glow: string
  x: number
  y: number
  projects: Project[]
}

const GALAXIES: GalaxyData[] = [
  {
    id: 'film',
    discipline: 'Film',
    accent: '#F0A500',
    glow: 'rgba(240,165,0,0.28)',
    x: 15,
    y: 1500,
    projects: [
      { id: 'f1', title: 'HFLS-Man', type: 'youtube', url: 'https://youtu.be/C6YYPbPjl8E?si=r3a4tcFdZwE9Wazy', thumbnail: film1, year: 2021, duration: '36 min', description: 'Welcome to watch HFLS-Man, the original superhero micro film directed and acted by middle school students and shot in Hangzhou Foreign Language School!\n\nThere is a story about a superhero named Jack in campus. He can beat four or five people with his bare hands, which makes the criminal gang of the school terrified. Jon, a young junior, is a big fan of Jack. By chance, he discovers that he can do some extraordinary things. With the help of his friend Dennis, he gradually begins to master these so-called super powers and begins to investigate the source of this power. In an operation, Jack is captured by a group of people because of his negligence, which undoubtedly brings a big blow to Jon, but also leads to a huge conspiracy behind...' },
      { id: 'f2', title: 'Aliens in APU', type: 'youtube', url: 'https://youtu.be/dPuK0P_WxAs?si=iPvKBVKZFtDoxmlj', thumbnail: film2, year: 2024, duration: '2 hr 13 min', description: 'This is a science fiction movie I directed with other students who come from 14 countries. I participated in all the production process as a director and writer, from the casting, to screenplay writing, then filming and editing and finally promoting for the screening event on campus. I believe this film would symbolize not only my leadership skills and artistic practice, but also my endeavor in producing films and my creative goal.\n\nIn this film, first-year student Luke\'s life takes an unexpected turn when he encounters an alien on campus and becomes possessed. Suddenly sharing his body with an extraterrestrial being, Luke is thrust into an interstellar war. As he navigates the chaos of a conflict beyond Earth, he must also confront his struggles with social interaction and the fast-paced demands of university life. Through this surreal journey, Luke learns to balance two minds within one body, discovering the power of trust, cooperation, and self-growth as he fights to protect both worlds and finds his place among his peers.', stills: [apu1, apu3, apu4, apu5, apu6, apu7, apu9, apu11, apu12, apu13, apu14, apu15] },
      { id: 'f3', title: 'EUREKA!', type: 'youtube', url: 'https://youtu.be/RameGzvU3BA?si=wdm3bGrDWIHBNVQ8', thumbnail: film3, year: 2024, duration: '15 min', description: 'This science fiction film, blending elements of mockumentary, explores themes of lost friendship and the feeling of alienation experienced by foreigners living in another country. Filmed in Beppu City, Japan, I took on the roles of director, writer, actor, and editor.\n\nThe story follows Lily, a fourth-year college student nearing graduation but struggling with career uncertainty and lingering disconnection from her high school best friend, Miyu. One day, Lily encounters an alien on the beach—an event that has been widely reported by local news. To her surprise, the alien looks exactly like Miyu. Determined to keep her on Earth, Lily tries to stop her from returning to space. Meanwhile, an American director, Wilson, arrives in town to create an intriguing story about the alien sightings. As the investigation unfolds, Lily must decide whether to help her extraterrestrial friend. But when Wilson uncovers claims that the alien sightings are a government hoax to boost tourism, Lily is left questioning whether Miyu, the alien, is truly real.' },
      { id: 'f4', title: "Koi's Orb", type: 'youtube', url: 'https://youtu.be/FWm24laeTaI', thumbnail: film4, year: 2025, duration: '28 min', description: "When a rookie alien sent to Earth to harvest \"human seeds\" for his species falls for the lonely university student he was assigned to target, he begins questioning everything his civilization taught him about intimacy, love, and connection. As his experienced partner struggles with her own hidden feelings toward humanity, the two extraterrestrials must decide whether emotional attachment is a dangerous weakness — or the very thing their species has been missing.", stills: [koi1, koi2, koi3, koi4, koi5, koi6, koi7] },
      { id: 'f5', title: 'COME BACK', type: 'youtube', url: 'https://youtu.be/ju-NhB0uDiE', thumbnail: film5, year: 2026, duration: '13 min', description: 'Haunted by a collapsing relationship, a young man journeys through a dreamlike subconscious landscape where a Snow Woman consumes his memories, forcing him to choose between erasing the pain of love or returning to reality and confronting the emotions he has tried to escape.', stills: [still1, still2, still3, still4, still5, still6, still7, still8] },
    ],
  },
  {
    id: 'illustration',
    discipline: 'Illustration',
    accent: '#FF6B9D',
    glow: 'rgba(255,107,157,0.28)',
    x: 69,
    y: 3050,
    projects: [
      { id: 'i1', title: 'LET GO',              chineseTitle: '难以割舍之物', type: 'image', url: '', thumbnail: paint1, year: 2022 },
      { id: 'i2', title: 'ELEPHANT ON FLAME',   chineseTitle: '海底淘象',     type: 'image', url: '', thumbnail: paint2, year: 2023 },
      { id: 'i3', title: 'BLOSSOM FLOATING',    chineseTitle: '眠花浮',       type: 'image', url: '', thumbnail: paint3, year: 2024 },
      { id: 'i4', title: 'CLOUD HUNTING',       chineseTitle: '猎云记',       type: 'image', url: '', thumbnail: paint4, year: 2025 },
    ],
  },
  {
    id: 'comics',
    discipline: 'Comics',
    accent: '#FF6B35',
    glow: 'rgba(255,107,53,0.28)',
    x: 66,
    y: 4600,
    projects: [
      { id: 'c1', title: 'The Goulmanger War',    type: 'image', url: '', thumbnail: GW7, imagePages: [GW1, GW2, GW3, GW4, GW5, GW6, GW7, GW8, GW9, GW10, GW11, GW12] },
      { id: 'c2', title: 'The Moon Climber',      type: 'image', url: '', thumbnail: MC1, imagePages: [MC1, MC2, MC3, MC4] },
      { id: 'c3', title: 'The Expedition Dream',  type: 'image', url: '', thumbnail: expeditionDreams, imagePages: [expeditionDreams] },
    ],
  },
  {
    id: 'photography',
    discipline: 'Photography',
    accent: '#22D3EE',
    glow: 'rgba(34,211,238,0.25)',
    x: 27,
    y: 6100,
    projects: [
      { id: 'p1',  title: 'Photo I',       type: 'image', url: '', thumbnail: photo1 },
      { id: 'p2',  title: 'Photo II',      type: 'image', url: '', thumbnail: photo2 },
      { id: 'p3',  title: 'Photo III',     type: 'image', url: '', thumbnail: photo3 },
      { id: 'p4',  title: 'Photo IV',      type: 'image', url: '', thumbnail: photo4 },
      { id: 'p5',  title: 'Photo V',       type: 'image', url: '', thumbnail: photo5 },
      { id: 'p6',  title: 'Photo VI',      type: 'image', url: '', thumbnail: photo6 },
      { id: 'p7',  title: 'Photo VII',     type: 'image', url: '', thumbnail: photo7 },
      { id: 'p8',  title: 'Photo VIII',    type: 'image', url: '', thumbnail: photo8 },
      { id: 'p10', title: 'Photo X',       type: 'image', url: '', thumbnail: photo10 },
      { id: 'p11', title: 'Photo XI',      type: 'image', url: '', thumbnail: photo11 },
      { id: 'p12', title: 'Photo XII',     type: 'image', url: '', thumbnail: photo12 },
      { id: 'p13', title: 'Photo XIII',    type: 'image', url: '', thumbnail: photo13 },
      { id: 'p14', title: 'Photo XIV',     type: 'image', url: '', thumbnail: photo14 },
      { id: 'p15', title: 'Photo XV',      type: 'image', url: '', thumbnail: photo15 },
      { id: 'p16', title: 'Photo XVI',     type: 'image', url: '', thumbnail: photo16 },
      { id: 'p17', title: 'Photo XVII',    type: 'image', url: '', thumbnail: photo17 },
      { id: 'p18', title: 'Photo XVIII',   type: 'image', url: '', thumbnail: photo18 },
      { id: 'p19', title: 'Photo XIX',     type: 'image', url: '', thumbnail: photo19 },
      { id: 'p20', title: 'Photo XX',      type: 'image', url: '', thumbnail: photo20 },
      { id: 'p21', title: 'Photo XXI',     type: 'image', url: '', thumbnail: photo21 },
      { id: 'p22', title: 'Photo XXII',    type: 'image', url: '', thumbnail: photo22 },
      { id: 'p23', title: 'Photo XXIII',   type: 'image', url: '', thumbnail: photo23 },
      { id: 'p24', title: 'Photo XXIV',    type: 'image', url: '', thumbnail: photo24 },
      { id: 'p25', title: 'Photo XXV',     type: 'image', url: '', thumbnail: photo25 },
      { id: 'p26', title: 'Photo XXVI',    type: 'image', url: '', thumbnail: photo26 },
      { id: 'p27', title: 'Photo XXVII',   type: 'image', url: '', thumbnail: photo27 },
      { id: 'p28', title: 'Photo XXVIII',  type: 'image', url: '', thumbnail: photo28 },
    ],
  },
  {
    id: 'novel',
    discipline: 'Novel',
    accent: '#FCD34D',
    glow: 'rgba(252,211,77,0.22)',
    x: 19,
    y: 7550,
    projects: [
      { id: 'n1', title: 'The Gift of Luna', type: 'image', url: 'https://www.studiocla.org/china', thumbnail: novel1, year: 2022, wordCount: '5,000 words', description: 'Join Princess Shun as she journeys away from the comforts of her home, into an enchanted land of deceit and mystical creatures…' },
      { id: 'n2', title: 'The Shape of Goodbye', type: 'image', url: 'https://drive.google.com/file/d/1hQaAUrZBPsoJm9GDLnDcTpTEgNQvGkGa/view?usp=drive_link', thumbnail: novel2, year: 2021, wordCount: '~104,000 words', description: 'In the stratified metropolis of Golden Dragon City, the impoverished Tail District is a forgotten wasteland, while the glittering Capital District hoards wealth and opportunity. Fred, a middle-aged factory driver trapped in the Tail District, has two secret dreams: winning the lottery to escape his dead-end life, and reuniting with Sarah, his childhood sweetheart now married to his boss.\n\nWhen Fred unexpectedly wins a municipal lottery, he believes his fortunes have changed. Instead of cash, he receives a forced commission: to represent the city on a dangerous exchange mission to outer space. As he navigates the Capital District\'s towering skyscrapers, he encounters Ladon, a charismatic tech mogul implanting bio-chips into citizens; Lenny, an ambivalent government secretary; and X, an alien "Visitor" hiding in a psychiatric hospital.\n\nX reveals a devastating truth: Fred\'s destination is not an exchange but an erasure. In that parallel world, his consciousness will be permanently consumed by his "resonator"—a hunter of escaped programs. Meanwhile, Fred uncovers Ladon\'s secret: the city\'s political chaos is engineered to enable mass mind-control through bio-chips, transforming people into obedient robots.\n\nArmed with this knowledge, Fred faces an impossible choice: flee to safety, or march into oblivion to expose the conspiracy. His final decision—and the parting message he leaves for Sarah—redefines what it means to be a "back view" in a world that consumes human souls for progress.' },
      { id: 'n3', title: 'The Survivor', type: 'image', url: 'https://drive.google.com/file/d/1UTansXa61NRf3Tqg1Ouv-Ohtf9qiaxj7/view?usp=drive_link', thumbnail: novel3, year: 2022, wordCount: '~13,000 words', description: 'In the near future, renowned physicist Dr. Eleanor Bates revolutionizes space exploration by inventing a warp engine capable of opening wormholes to distant galaxies. Her dream of reaching the mysterious Seventh Constellation is abandoned after political opposition, but decades later her former admirer, Kaether, uses her research to lead an ambitious expedition from the exoplanet Fahr. When Bates is invited to advise the project, she discovers that the wormhole experiments have unleashed dangerous anomalies, transforming the planet and exposing humanity to an unknown force.\n\nAs scientists race to stabilize the gateway using a newly discovered element called Cerium, strange phenomena spread through the station. A lonely officer, Wade, befriends an enigmatic alien creature named Will, whose existence challenges humanity\'s assumptions about intelligence and survival. Meanwhile, evidence reveals that the wormhole is triggering catastrophic waves that corrupt both worlds—and eventually humanity itself.\n\nWith the station descending into chaos and Kaether refusing to abandon his lifelong dream, Bates must confront the consequences of her own invention. Faced with the choice between preserving humanity\'s future or pursuing unlimited exploration, she risks everything to close the gateway.' },
    ],
  },
]


function seededRand(seed: number) {
  const x = Math.sin(seed) * 10000
  return x - Math.floor(x)
}

const STARS = Array.from({ length: 220 }, (_, i) => ({
  id: i,
  x: seededRand(i * 3.71 + 1) * 100,
  y: seededRand(i * 5.13 + 2) * 100,
  size: seededRand(i * 2.31 + 3) * 1.7 + 0.35,
  delay: seededRand(i * 7.93 + 4) * 7,
  duration: seededRand(i * 4.17 + 5) * 3 + 2,
  opacity: seededRand(i * 6.53 + 6) * 0.65 + 0.12,
}))

function getOrbitPositions(count: number) {
  const radius = count <= 3 ? 350 : count <= 4 ? 365 : count <= 5 ? 380 : 395
  return Array.from({ length: count }, (_, i) => {
    const angle = (i / count) * 2 * Math.PI - Math.PI / 2
    return {
      x: Math.cos(angle) * radius,
      y: Math.sin(angle) * radius,
      delay: `${(i * 0.52).toFixed(2)}s`,
    }
  })
}

function OrbitThumb({
  project, accent, glow, pos, onFilmClick,
}: {
  project: Project; accent: string; glow: string
  pos: { x: number; y: number; delay: string }
  onFilmClick?: (p: Project) => void
}) {
  const [hovered, setHovered] = useState(false)

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (onFilmClick) { onFilmClick(project); return }
    const href = project.type === 'image'
      ? project.thumbnail.replace('w=400&h=280', 'w=1600&h=1000')
      : project.url
    window.open(href, '_blank', 'noopener,noreferrer')
  }

  return (
    <div
      style={{
        position: 'absolute', top: '50%', left: '50%',
        width: '240px', height: '240px',
        marginTop: `${pos.y - 120}px`, marginLeft: `${pos.x - 120}px`,
        cursor: 'pointer', zIndex: hovered ? 10 : 1,
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={handleClick}
    >
      <div style={{
        width: '100%', height: '100%',
        transform: hovered ? 'scale(1.5)' : 'scale(1)',
        transition: 'transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)',
      }}>
        <div style={{ width: '100%', height: '100%', animation: `floatThumb 3.6s ${pos.delay} ease-in-out infinite` }}>
          <div style={{
            position: 'relative', width: '100%', height: '100%',
            borderRadius: '50%', overflow: 'hidden',
            border: `2.5px solid ${accent}`,
            boxShadow: hovered
              ? `0 0 0 4px ${accent}55, 0 0 44px ${glow}, 0 0 88px ${glow}`
              : `0 0 24px ${glow}, 0 0 48px ${glow}`,
            backgroundColor: '#080618',
            transition: 'box-shadow 0.3s ease',
          }}>
            <img src={project.thumbnail} alt={project.title} style={{
              width: '100%', height: '100%', objectFit: 'cover',
              opacity: hovered ? 1 : 0.85, transition: 'opacity 0.25s ease',
            }} />
            {project.type !== 'image' && (
              <div style={{
                position: 'absolute', inset: 0,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                backgroundColor: hovered ? 'rgba(0,0,0,0.15)' : 'rgba(0,0,0,0.35)',
                transition: 'background-color 0.25s ease',
              }}>
                {project.type === 'youtube' ? (
                  <div style={{ width: 0, height: 0, borderTop: '10px solid transparent', borderBottom: '10px solid transparent', borderLeft: '17px solid white', transform: 'translateX(2px)' }} />
                ) : (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
                    <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/>
                  </svg>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

function SpinningThumb({
  project, accent, glow, radius, duration, delay, onFilmClick,
}: {
  project: Project; accent: string; glow: string
  radius: number; duration: number; delay: number
  onFilmClick?: (p: Project) => void
}) {
  const [hovered, setHovered] = useState(false)

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (onFilmClick) { onFilmClick(project); return }
    const href = project.type === 'image'
      ? project.thumbnail.replace('w=400&h=280', 'w=1600&h=1000')
      : project.url
    window.open(href, '_blank', 'noopener,noreferrer')
  }

  const anim = `${duration}s linear infinite`
  const delayStr = `${delay}s`

  return (
    <div style={{
      position: 'absolute', top: '50%', left: '50%',
      width: 0, height: 0,
      animation: `orbitSpin ${anim}`,
      animationDelay: delayStr,
      pointerEvents: 'none',
    }}>
      <div style={{
        position: 'absolute',
        left: `${radius}px`, top: '-120px',
        width: '240px', height: '240px',
        animation: `orbitSpinReverse ${anim}`,
        animationDelay: delayStr,
        pointerEvents: 'all', cursor: 'pointer',
        zIndex: hovered ? 10 : 1,
      }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onClick={handleClick}
      >
        <div style={{
          width: '100%', height: '100%',
          transform: hovered ? 'scale(1.5)' : 'scale(1)',
          transition: 'transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)',
        }}>
          <div style={{ width: '100%', height: '100%', animation: 'floatThumb 3.6s ease-in-out infinite' }}>
            <div style={{
              position: 'relative', width: '100%', height: '100%',
              borderRadius: '50%', overflow: 'hidden',
              border: `2.5px solid ${accent}`,
              boxShadow: hovered
                ? `0 0 0 4px ${accent}55, 0 0 44px ${glow}, 0 0 88px ${glow}`
                : `0 0 24px ${glow}, 0 0 48px ${glow}`,
              backgroundColor: '#080618',
              transition: 'box-shadow 0.3s ease',
            }}>
              <img src={project.thumbnail} alt={project.title} style={{
                width: '100%', height: '100%', objectFit: 'cover',
                opacity: hovered ? 1 : 0.85, transition: 'opacity 0.25s ease',
              }} />
              {project.type !== 'image' && (
                <div style={{
                  position: 'absolute', inset: 0,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  backgroundColor: hovered ? 'rgba(0,0,0,0.15)' : 'rgba(0,0,0,0.35)',
                  transition: 'background-color 0.25s ease',
                }}>
                  {project.type === 'youtube' ? (
                    <div style={{ width: 0, height: 0, borderTop: '10px solid transparent', borderBottom: '10px solid transparent', borderLeft: '17px solid white', transform: 'translateX(2px)' }} />
                  ) : (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
                      <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/>
                    </svg>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

const PLANET_CONFIGS = [
  { radius: 355, size: 138, duration: 22, delay:   0 },
  { radius: 450, size: 164, duration: 32, delay:  -8 },
  { radius: 275, size: 112, duration: 16, delay:  -5 },
  { radius: 520, size: 128, duration: 42, delay: -20 },
  { radius: 390, size: 150, duration: 27, delay: -12 },
  { radius: 318, size: 106, duration: 19, delay:  -3 },
  { radius: 480, size: 144, duration: 36, delay: -14 },
  { radius: 293, size: 118, duration: 14, delay:  -7 },
  { radius: 430, size: 160, duration: 29, delay: -18 },
  { radius: 365, size: 122, duration: 24, delay:  -1 },
  { radius: 540, size: 136, duration: 46, delay: -22 },
  { radius: 332, size: 110, duration: 18, delay:  -9 },
  { radius: 462, size: 152, duration: 34, delay: -16 },
  { radius: 378, size: 120, duration: 25, delay:  -4 },
  { radius: 500, size: 130, duration: 38, delay: -11 },
  { radius: 306, size: 116, duration: 17, delay:  -6 },
  { radius: 404, size: 146, duration: 31, delay: -19 },
  { radius: 572, size: 126, duration: 50, delay: -25 },
  { radius: 345, size: 108, duration: 21, delay:  -2 },
  { radius: 546, size: 140, duration: 44, delay: -13 },
  { radius: 323, size: 116, duration: 20, delay:  -8 },
  { radius: 488, size: 132, duration: 37, delay: -17 },
  { radius: 410, size: 114, duration: 26, delay:  -5 },
  { radius: 579, size: 148, duration: 48, delay: -23 },
  { radius: 302, size: 110, duration: 15, delay: -10 },
  { radius: 514, size: 126, duration: 41, delay: -28 },
  { radius: 371, size: 138, duration: 23, delay:  -3 },
  { radius: 598, size: 118, duration: 52, delay: -35 },
]

function GalaxyCluster({ galaxy, onClick, onFilmClick }: { galaxy: GalaxyData; onClick: () => void; onFilmClick?: (p: Project) => void }) {
  const positions = getOrbitPositions(galaxy.projects.length)
  const [sectionHovered, setSectionHovered] = useState(false)
  const [photoLightbox, setPhotoLightbox] = useState<Project | null>(null)
  const [pausedPlanet, setPausedPlanet] = useState<string | null>(null)
  useTrackProject('Photography', photoLightbox)
  const isFilm = galaxy.id === 'film'
  const isNovel = galaxy.id === 'novel'
  const isPhoto = galaxy.id === 'photography'
  const isComic = galaxy.id === 'comics'
  const isIllus = galaxy.id === 'illustration'
  const hasCenter = isFilm || isNovel || isPhoto || isComic || isIllus
  const centerImg1 = isFilm ? filmD1 : isPhoto ? photoS1 : isComic ? comicC1 : isIllus ? illusP1 : novelW1
  const centerImg2 = isFilm ? filmD2 : isPhoto ? photoS2 : isComic ? comicC2 : isIllus ? illusP2 : novelW2
  const centerSize = isNovel ? 380 : isFilm ? 360 : isComic ? 500 : isIllus ? 480 : 280
  const centerHalf = centerSize / 2

  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setSectionHovered(true)}
      onMouseLeave={() => setSectionHovered(false)}
      style={{ position: 'relative', width: 'min(1100px, 96vw)', height: 'min(1100px, 96vw)', cursor: 'pointer', overflow: 'visible' }}
    >
      {/* Outer orbit ring */}
      <div style={{ position: 'absolute', top: '50%', left: '50%', width: '920px', height: '920px', marginTop: '-460px', marginLeft: '-460px', borderRadius: '50%', border: `1px solid ${galaxy.accent}`, opacity: 0.14, pointerEvents: 'none' }} />
      {/* Inner orbit ring */}
      <div style={{ position: 'absolute', top: '50%', left: '50%', width: '580px', height: '580px', marginTop: '-290px', marginLeft: '-290px', borderRadius: '50%', border: `1px solid ${galaxy.accent}`, opacity: 0.07, pointerEvents: 'none' }} />
      {/* Central glow */}
      <div style={{ position: 'absolute', top: '50%', left: '50%', width: hasCenter ? '280px' : '140px', height: hasCenter ? '280px' : '140px', marginTop: hasCenter ? '-140px' : '-70px', marginLeft: hasCenter ? '-140px' : '-70px', borderRadius: '50%', background: `radial-gradient(circle, ${galaxy.accent}44, transparent 68%)`, filter: 'blur(18px)', animation: 'galaxyPulse 3.8s ease-in-out infinite', pointerEvents: 'none' }} />

      {/* Central core */}
      {hasCenter ? (
        <div style={{
          position: 'absolute', top: '50%', left: '50%',
          width: `${centerSize}px`, height: `${centerSize}px`,
          marginTop: `-${centerHalf}px`, marginLeft: `-${centerHalf}px`,
          borderRadius: isPhoto ? '0px' : 'none',
          overflow: isPhoto ? 'hidden' : 'visible',
          border: isPhoto && sectionHovered ? `2px solid rgba(34,211,238,0.55)` : 'none',
          backgroundColor: 'transparent', pointerEvents: 'none',
          transform: sectionHovered ? (isComic ? 'scale(1.45)' : isNovel ? 'scale(2.0)' : isIllus ? 'scale(1.5)' : 'scale(1.15)') : 'scale(1)',
          transition: 'transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
        }}>
          <img src={centerImg1} alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: isPhoto ? 'cover' : 'contain', mixBlendMode: isPhoto ? 'normal' : 'multiply', opacity: sectionHovered ? 0 : 1, transition: 'opacity 0.4s ease' }} />
          <img src={centerImg2} alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: isPhoto ? 'cover' : 'contain', mixBlendMode: isPhoto ? 'normal' : 'multiply', opacity: sectionHovered ? 1 : 0, transition: 'opacity 0.4s ease' }} />
        </div>
      ) : (
        <div style={{ position: 'absolute', top: '50%', left: '50%', width: '68px', height: '68px', marginTop: '-34px', marginLeft: '-34px', borderRadius: '50%', background: `radial-gradient(circle, #fff 0%, ${galaxy.accent} 40%, ${galaxy.accent}55 70%, transparent 100%)`, boxShadow: `0 0 30px ${galaxy.glow}, 0 0 60px ${galaxy.glow}`, pointerEvents: 'none' }} />
      )}

      {/* Photography: spinning planet orbits */}
      {isPhoto ? (
        <>
          {galaxy.projects.map((project, i) => {
            const cfg = PLANET_CONFIGS[i] || PLANET_CONFIGS[0]
            const paused = pausedPlanet === project.id
            return (
              <div key={project.id} style={{ position: 'absolute', top: '50%', left: '50%', width: 0, height: 0, animation: `orbitSpin ${cfg.duration}s linear infinite`, animationDelay: `${cfg.delay}s`, animationPlayState: paused ? 'paused' : 'running', pointerEvents: 'none' }}>
                <div
                  onClick={(e) => { e.stopPropagation(); if (paused) { setPausedPlanet(null); setPhotoLightbox(null) } else { setPausedPlanet(project.id); setPhotoLightbox(project) } }}
                  style={{ position: 'absolute', width: `${cfg.size}px`, height: `${cfg.size}px`, left: `${cfg.radius}px`, top: `${-cfg.size / 2}px`, borderRadius: '50%', overflow: 'hidden', cursor: 'pointer', pointerEvents: 'all', animation: `orbitSpinReverse ${cfg.duration}s linear infinite`, animationDelay: `${cfg.delay}s`, animationPlayState: paused ? 'paused' : 'running', border: `2px solid ${galaxy.accent}55`, boxShadow: paused ? `0 0 24px ${galaxy.glow}, 0 0 48px ${galaxy.glow}` : `0 0 10px ${galaxy.glow}`, transform: paused ? 'scale(1.12)' : 'scale(1)', transition: 'box-shadow 0.3s ease, transform 0.3s ease' }}
                >
                  <img src={project.thumbnail} alt={project.title} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                </div>
              </div>
            )
          })}
          {photoLightbox && (
            <div onClick={(e) => { e.stopPropagation(); setPausedPlanet(null); setPhotoLightbox(null) }} style={{ position: 'fixed', inset: 0, zIndex: 250, background: 'rgba(0,0,0,0.88)', backdropFilter: 'blur(12px)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <img src={photoLightbox.thumbnail} alt={photoLightbox.title} onClick={(e) => e.stopPropagation()} style={{ maxWidth: '88vw', maxHeight: '88vh', objectFit: 'contain', borderRadius: '4px', boxShadow: '0 0 60px rgba(34,211,238,0.3)', animation: 'filmModalIn 0.25s ease' }} />
              <button onClick={(e) => { e.stopPropagation(); setPausedPlanet(null); setPhotoLightbox(null) }} style={{ position: 'absolute', top: '24px', right: '32px', background: 'none', border: '2px solid rgba(34,211,238,0.5)', borderRadius: '100px', color: '#22D3EE', fontFamily: "'Comfortaa', cursive", fontWeight: 700, fontSize: '0.68rem', letterSpacing: '0.18em', padding: '7px 20px', cursor: 'pointer', transition: 'transform 0.2s, box-shadow 0.2s', textTransform: 'uppercase' }} onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.07)'; e.currentTarget.style.boxShadow = '0 0 16px rgba(34,211,238,0.4)' }} onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.boxShadow = 'none' }}>CLOSE</button>
              <p style={{ position: 'absolute', bottom: '32px', left: '50%', transform: 'translateX(-50%)', color: '#22D3EE', fontFamily: "'Orbitron', monospace", fontSize: '0.6rem', letterSpacing: '0.25em', opacity: 0.7 }}>{photoLightbox.title}</p>
            </div>
          )}
        </>
      ) : isFilm ? (
        positions.map((pos, i) => (
          <OrbitThumb key={galaxy.projects[i].id} project={galaxy.projects[i]} accent={galaxy.accent} glow={galaxy.glow} pos={pos} onFilmClick={onFilmClick} />
        ))
      ) : (
        galaxy.projects.map((project, i) => {
          const count = galaxy.projects.length
          const radius = count <= 3 ? 350 : count <= 4 ? 365 : count <= 5 ? 380 : 395
          const duration = 30
          const delay = -(i / count) * duration
          return (
            <SpinningThumb key={project.id} project={project} accent={galaxy.accent} glow={galaxy.glow} radius={radius} duration={duration} delay={delay} onFilmClick={isNovel || isComic || isIllus ? onFilmClick : undefined} />
          )
        })
      )}
    </div>
  )
}

// The two centre drawings of each galaxy, for the phone layout.
const CENTER_DRAWINGS: Record<string, [string, string]> = {
  film: [filmD1, filmD2],
  illustration: [illusP1, illusP2],
  comics: [comicC1, comicC2],
  photography: [photoS1, photoS2],
  novel: [novelW1, novelW2],
}

function ProjectCard({ project, accent, glow, onClick }: { project: Project; accent: string; glow: string; onClick: () => void }) {
  const phone = usePhone()
  const [hovered, setHovered] = useState(false)
  return (
    <div onClick={onClick} onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)} style={{ cursor: 'pointer', overflow: 'hidden', border: `1px solid ${accent}20`, backgroundColor: '#050714', transform: hovered ? 'translateY(-5px)' : 'translateY(0)', boxShadow: hovered ? `0 14px 42px ${glow}` : `0 0 0 0 ${glow}`, transition: 'transform 0.24s ease, box-shadow 0.24s ease' }}>
      <div style={{ position: 'relative', aspectRatio: '4/3', backgroundColor: '#0d0a2e' }}>
        <img src={pic(project.thumbnail, 'thumb', phone)} loading={phone ? 'lazy' : undefined} alt={project.title} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', opacity: hovered ? 1 : 0.82, transition: 'opacity 0.24s ease' }} />
        {project.type !== 'image' && (
          <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', background: hovered ? 'rgba(0,0,0,0.3)' : 'rgba(0,0,0,0.5)', transition: 'background 0.24s ease' }}>
            <div style={{ width: '52px', height: '52px', borderRadius: '50%', border: '2px solid white', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(255,255,255,0.1)', transform: hovered ? 'scale(1.1)' : 'scale(1)', transition: 'transform 0.2s ease' }}>
              {project.type === 'youtube' ? (
                <div style={{ width: 0, height: 0, borderTop: '9px solid transparent', borderBottom: '9px solid transparent', borderLeft: '16px solid white', transform: 'translateX(2px)' }} />
              ) : (
                <svg width="23" height="23" viewBox="0 0 24 24" fill="white"><path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/></svg>
              )}
            </div>
          </div>
        )}
        <div style={{ position: 'absolute', top: '9px', right: '9px', padding: '3px 8px', fontSize: '0.48rem', fontFamily: "'Orbitron', monospace", letterSpacing: '0.15em', textTransform: 'uppercase', backgroundColor: accent, color: '#050714', fontWeight: 700 }}>
          {project.type === 'youtube' ? 'Film' : project.type === 'spotify' ? 'Music' : 'Visual'}
        </div>
      </div>
      <div style={{ padding: '0.9rem 1rem' }}>
        <p style={{ fontFamily: "'Rajdhani', sans-serif", fontSize: '0.92rem', fontWeight: 500, color: 'rgba(255,255,255,0.88)', margin: 0, lineHeight: 1.35 }}>{project.title}</p>
        {project.type !== 'image' && (
          <p style={{ fontFamily: "'Orbitron', monospace", fontSize: '0.48rem', color: accent, opacity: 0.6, letterSpacing: '0.14em', textTransform: 'uppercase', margin: '0.38rem 0 0' }}>
            {project.type === 'youtube' ? '↗ Watch on YouTube' : '↗ Listen on Spotify'}
          </p>
        )}
      </div>
    </div>
  )
}

function ExpandedGalaxy({ galaxy, onClose, onProjectClick }: { galaxy: GalaxyData; onClose: () => void; onProjectClick: (p: Project) => void }) {
  return (
    <div className="nv-grid-overlay" onClick={onClose} style={{ position: 'fixed', inset: 0, zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(2,3,10,0.88)', backdropFilter: 'blur(26px)', WebkitBackdropFilter: 'blur(26px)' }}>
      <div className="nv-grid-panel" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '940px', width: '90vw', maxHeight: '84vh', overflowY: 'auto', padding: 'clamp(1.5rem,4vw,3rem)', background: 'rgba(7,5,28,0.97)', border: `1px solid ${galaxy.accent}24`, boxShadow: `0 0 80px ${galaxy.glow}, 0 0 160px ${galaxy.glow}`, scrollbarWidth: 'thin' as const, scrollbarColor: `${galaxy.accent}44 transparent` }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '2.5rem', paddingBottom: '1.5rem', borderBottom: `1px solid ${galaxy.accent}16` }}>
          <div>
            <div style={{ fontFamily: "'Orbitron', monospace", fontSize: '0.52rem', letterSpacing: '0.38em', color: galaxy.accent, opacity: 0.6, marginBottom: '0.65rem', textTransform: 'uppercase' }}>Creative Discipline</div>
            <h2 style={{ fontFamily: "'Orbitron', monospace", fontSize: 'clamp(1.6rem,4vw,2.8rem)', fontWeight: 700, color: 'white', letterSpacing: '0.1em', margin: 0, textShadow: `0 0 28px ${galaxy.accent}80` }}>{galaxy.discipline}</h2>
          </div>
          <button className="nv-grid-close" onClick={onClose} style={{ background: 'none', border: `1px solid ${galaxy.accent}44`, color: galaxy.accent, fontFamily: "'Orbitron', monospace", fontSize: '0.52rem', letterSpacing: '0.22em', padding: '0.6rem 1.2rem', cursor: 'pointer', textTransform: 'uppercase', opacity: 0.8, transition: 'opacity 0.18s', flexShrink: 0, marginLeft: '1.5rem' }} onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.opacity = '1' }} onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.opacity = '0.8' }}>✕ Close</button>
        </div>
        <div className="nv-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1.25rem' }}>
          {galaxy.projects.map((project) => (
            <ProjectCard key={project.id} project={project} accent={galaxy.accent} glow={galaxy.glow} onClick={() => onProjectClick(project)} />
          ))}
        </div>
      </div>
    </div>
  )
}

function Lightbox({ project, onClose }: { project: Project; onClose: () => void }) {
  const phone = usePhone()
  return (
    <div onClick={onClose} style={{ position: 'fixed', inset: 0, zIndex: 200, display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(0,0,0,0.96)', backdropFilter: 'blur(14px)', WebkitBackdropFilter: 'blur(14px)', padding: '2rem' }}>
      <div onClick={(e) => e.stopPropagation()} style={{ maxWidth: '90vw' }}>
        <img src={pic(project.thumbnail.replace('w=400&h=280', 'w=1600&h=1000'), 'large', phone)} alt={project.title} style={{ maxWidth: '88vw', maxHeight: '74vh', objectFit: 'contain', display: 'block' }} />
        <div style={{ marginTop: '1.25rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <p style={{ fontFamily: "'Rajdhani', sans-serif", color: 'rgba(255,255,255,0.72)', fontSize: '1rem', letterSpacing: '0.04em', margin: 0 }}>{project.title}</p>
          <button className="nv-lightbox-close" onClick={onClose} style={{ background: 'none', border: '1px solid rgba(255,255,255,0.22)', color: 'rgba(255,255,255,0.45)', fontFamily: "'Orbitron', monospace", fontSize: '0.48rem', letterSpacing: '0.2em', padding: '0.48rem 0.95rem', cursor: 'pointer', textTransform: 'uppercase', marginLeft: '2rem', transition: 'color 0.18s, border-color 0.18s' }} onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.color = 'rgba(255,255,255,0.8)'; (e.currentTarget as HTMLButtonElement).style.borderColor = 'rgba(255,255,255,0.5)' }} onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.color = 'rgba(255,255,255,0.45)'; (e.currentTarget as HTMLButtonElement).style.borderColor = 'rgba(255,255,255,0.22)' }}>Close</button>
        </div>
      </div>
    </div>
  )
}

function GalaxySection({ galaxy, onClick, onFilmClick }: { galaxy: GalaxyData; onClick: () => void; onFilmClick?: (p: Project) => void }) {
  const ref = useRef<HTMLDivElement>(null)
  const phone = usePhone()
  const [popped, setPopped] = useState(false)
  const [sectionOpacity, setSectionOpacity] = useState(0)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const onScroll = () => {
      const rect = el.getBoundingClientRect()
      const vh = window.innerHeight
      const centre = rect.top + rect.height / 2
      const distFromCentre = Math.abs(centre - vh / 2)
      const fadeRadius = vh * 0.75
      const opacity = fadeRadius > 0 ? Math.max(0, Math.min(1, 1 - distFromCentre / fadeRadius)) : 0
      setSectionOpacity(opacity)
      if (opacity > 0.3 && !popped) setPopped(true)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [popped])

  return (
    <div ref={ref} className="nv-section" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '6vh 4vw', position: 'relative', boxSizing: 'border-box', opacity: sectionOpacity, transition: 'opacity 0.15s ease-out' }}>
      <div className="nv-section-glow" style={{ position: 'absolute', width: '1100px', height: '1100px', borderRadius: '50%', background: `radial-gradient(circle, ${galaxy.glow}, transparent 70%)`, filter: 'blur(90px)', pointerEvents: 'none', opacity: popped ? 1 : 0, transition: 'opacity 1s ease-out' }} />
      <div style={{ transform: popped ? 'scale(1)' : 'scale(0.35)', opacity: popped ? 1 : 0, transition: 'transform 0.75s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.45s ease-out', overflow: 'visible' }}>
        {phone ? (
          <PhoneGalaxy galaxy={galaxy} phone={phone} center={CENTER_DRAWINGS[galaxy.id]} active={sectionOpacity > 0.7} onOpenAll={onClick} onProject={onFilmClick} />
        ) : (
          <GalaxyCluster galaxy={galaxy} onClick={onClick} onFilmClick={onFilmClick} />
        )}
      </div>
    </div>
  )
}

function Footer() {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting && !visible) setVisible(true) }, { threshold: 0.3 })
    observer.observe(el)
    return () => observer.disconnect()
  }, [visible])

  return (
    <div ref={ref} style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '6vh 2rem 4rem', position: 'relative' }}>
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 60%, rgba(109,40,217,0.12) 0%, transparent 70%)', pointerEvents: 'none' }} />
      <div style={{ position: 'relative', width: '280px', height: '280px', marginBottom: '3rem' }}>
        {visible && (
          <img src={loopAnim} alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'contain', opacity: 0, animation: 'footerLoopIn 2.4s ease forwards' }} />
        )}
      </div>
      <div style={{ width: '120px', height: '1px', background: 'linear-gradient(to right, transparent, rgba(167,139,250,0.4), transparent)', marginBottom: '2.4rem' }} />
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
        <p style={{ fontFamily: "'Orbitron', monospace", fontSize: '0.65rem', color: 'rgba(167,139,250,0.85)', letterSpacing: '0.35em', textTransform: 'uppercase', margin: 0, textShadow: '0 0 12px rgba(167,139,250,0.5)' }}>Find me in the cosmos</p>
        <a href="mailto:sparkllen007@gmail.com" style={{ fontFamily: "'Rajdhani', sans-serif", fontSize: '1.2rem', fontWeight: 600, color: '#e8d8ff', letterSpacing: '0.08em', textDecoration: 'none', textShadow: '0 0 18px rgba(167,139,250,0.45)', transition: 'color 0.2s, text-shadow 0.2s' }} onMouseEnter={e => { (e.target as HTMLElement).style.color = '#fff'; (e.target as HTMLElement).style.textShadow = '0 0 24px rgba(167,139,250,0.9)' }} onMouseLeave={e => { (e.target as HTMLElement).style.color = '#e8d8ff'; (e.target as HTMLElement).style.textShadow = '0 0 18px rgba(167,139,250,0.45)' }}>
          sparkllen007@gmail.com
        </a>
        <div className="nv-footer-links" style={{ display: 'flex', gap: '2.5rem', marginTop: '0.6rem' }}>
          <a href="https://www.youtube.com/@nuitvoyager-007" target="_blank" rel="noopener noreferrer" style={{ fontFamily: "'Rajdhani', sans-serif", fontSize: '1.1rem', fontWeight: 600, color: '#e8d8ff', letterSpacing: '0.06em', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem', textShadow: '0 0 12px rgba(167,139,250,0.3)', transition: 'color 0.2s, text-shadow 0.2s' }} onMouseEnter={e => { e.currentTarget.style.color = '#FF6B6B'; e.currentTarget.style.textShadow = '0 0 20px rgba(255,107,107,0.6)' }} onMouseLeave={e => { e.currentTarget.style.color = '#e8d8ff'; e.currentTarget.style.textShadow = '0 0 12px rgba(167,139,250,0.3)' }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1C24 15.9 24 12 24 12s0-3.9-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z"/></svg>
            @nuitvoyager-007
          </a>
          <a href="https://www.instagram.com/nuit_voyager007" target="_blank" rel="noopener noreferrer" style={{ fontFamily: "'Rajdhani', sans-serif", fontSize: '1.1rem', fontWeight: 600, color: '#e8d8ff', letterSpacing: '0.06em', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem', textShadow: '0 0 12px rgba(167,139,250,0.3)', transition: 'color 0.2s, text-shadow 0.2s' }} onMouseEnter={e => { e.currentTarget.style.color = '#FF6B9D'; e.currentTarget.style.textShadow = '0 0 20px rgba(255,107,157,0.6)' }} onMouseLeave={e => { e.currentTarget.style.color = '#e8d8ff'; e.currentTarget.style.textShadow = '0 0 12px rgba(167,139,250,0.3)' }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.2c3.2 0 3.6 0 4.9.1 3.3.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8 0 3.2 0 3.6-.1 4.8-.1 3.2-1.7 4.8-4.9 4.9-1.3.1-1.6.1-4.9.1-3.2 0-3.6 0-4.8-.1-3.3-.1-4.8-1.7-4.9-4.9C2.2 15.6 2.2 15.2 2.2 12c0-3.2 0-3.6.1-4.8C2.4 3.9 4 2.3 7.2 2.3c1.2-.1 1.6-.1 4.8-.1zM12 0C8.7 0 8.3 0 7.1.1 2.7.3.3 2.7.1 7.1.0 8.3 0 8.7 0 12c0 3.3 0 3.7.1 4.9.2 4.4 2.6 6.8 7 7C8.3 24 8.7 24 12 24c3.3 0 3.7 0 4.9-.1 4.4-.2 6.8-2.6 7-7 .1-1.2.1-1.6.1-4.9 0-3.3 0-3.7-.1-4.9C23.7 2.7 21.3.3 16.9.1 15.7 0 15.3 0 12 0zm0 5.8a6.2 6.2 0 1 0 0 12.4A6.2 6.2 0 0 0 12 5.8zm0 10.2a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.4-11.8a1.4 1.4 0 1 0 0 2.8 1.4 1.4 0 0 0 0-2.8z"/></svg>
            nuit_voyager007
          </a>
        </div>
      </div>
      <p style={{ fontFamily: "'Orbitron', monospace", fontSize: '0.42rem', color: 'rgba(99,102,241,0.25)', letterSpacing: '0.28em', textTransform: 'uppercase', marginTop: '3rem', marginBottom: 0 }}>
        Nuit Voyager · {new Date().getFullYear()}
      </p>
    </div>
  )
}

function FilmModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const phone = usePhone()

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [onClose])

  return (
    <div className="nv-modal" onClick={onClose} style={{ position: 'fixed', inset: 0, zIndex: 200, display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(3,1,14,0.82)', backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)', padding: '2rem', animation: 'filmModalIn 0.35s cubic-bezier(0.34, 1.56, 0.64, 1) forwards' }}>
      <div className="nv-panel" onClick={e => e.stopPropagation()} style={{ display: 'flex', flexDirection: 'row', width: '100%', maxWidth: '860px', maxHeight: '92vh', borderRadius: '16px', overflow: 'hidden', border: '1px solid rgba(240,165,0,0.18)', boxShadow: '0 0 80px rgba(240,165,0,0.12), 0 0 160px rgba(240,165,0,0.06)', backgroundColor: 'rgba(8,6,24,0.92)' }}>
        <div className="nv-media" style={{ flex: '0 0 auto', position: 'relative', display: 'flex', alignItems: 'stretch' }}>
          <img src={pic(project.thumbnail, 'large', phone)} alt={project.title} style={{ display: 'block', maxWidth: '420px', maxHeight: '92vh', width: 'auto', height: 'auto', objectFit: 'contain' }} />
          <div style={{ position: 'absolute', top: 0, right: 0, width: '60px', height: '100%', background: 'linear-gradient(to right, transparent, rgba(8,6,24,0.92))', pointerEvents: 'none' }} />
        </div>
        <div className="nv-text" style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '2.8rem 2.4rem 2.2rem', gap: '1.2rem', overflowY: 'auto' }}>
          <h2 style={{ fontFamily: "'Orbitron', monospace", fontSize: 'clamp(1.2rem, 2.6vw, 1.75rem)', fontWeight: 700, color: '#fff', margin: 0, letterSpacing: '0.04em', lineHeight: 1.2, textShadow: '0 0 28px rgba(240,165,0,0.35)' }}>{project.title}</h2>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            {project.year && <span style={{ fontFamily: "'Orbitron', monospace", fontSize: '0.65rem', fontWeight: 700, letterSpacing: '0.38em', textTransform: 'uppercase', color: '#F0A500', opacity: 0.85 }}>{project.year}</span>}
            {project.duration && <span style={{ fontFamily: "'Rajdhani', sans-serif", fontSize: '0.78rem', fontWeight: 500, letterSpacing: '0.12em', color: 'rgba(240,165,0,0.6)' }}>{project.duration}</span>}
          </div>
          <div style={{ width: '48px', height: '2px', background: 'linear-gradient(to right, #F0A500, transparent)', borderRadius: '1px' }} />
          <p style={{ fontFamily: "'Rajdhani', sans-serif", fontSize: '1rem', fontWeight: 400, color: 'rgba(220,210,255,0.82)', lineHeight: 1.75, margin: 0, flex: 1, whiteSpace: 'pre-line' }}>{project.description ?? 'No description available.'}</p>
          {project.stills && project.stills.length > 0 && (
            <div style={{ marginTop: '0.8rem' }}>
              <p style={{ fontFamily: "'Orbitron', monospace", fontSize: '0.55rem', fontWeight: 700, letterSpacing: '0.3em', textTransform: 'uppercase', color: 'rgba(240,165,0,0.55)', margin: '0 0 0.7rem' }}>Film Stills</p>
              <div className="nv-stills" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '6px' }}>
                {project.stills.map((src, i) => (
                  <img key={i} src={pic(src, 'thumb', phone)} alt={`Still ${i + 1}`} style={{ width: '100%', aspectRatio: '16/9', objectFit: 'cover', borderRadius: '5px', border: '1px solid rgba(240,165,0,0.12)', cursor: 'zoom-in', transition: 'transform 0.2s, border-color 0.2s' }} onMouseEnter={e => { (e.currentTarget as HTMLImageElement).style.transform = 'scale(1.04)'; (e.currentTarget as HTMLImageElement).style.borderColor = 'rgba(240,165,0,0.4)' }} onMouseLeave={e => { (e.currentTarget as HTMLImageElement).style.transform = 'scale(1)'; (e.currentTarget as HTMLImageElement).style.borderColor = 'rgba(240,165,0,0.12)' }} />
                ))}
              </div>
            </div>
          )}
          <div className="nv-action" style={{ marginTop: 'auto', paddingTop: '1.2rem' }}>
            {project.url ? (
              <a href={project.url} onClick={() => trackEvent('watch_film', project)} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', fontFamily: "'Orbitron', monospace", fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.22em', textTransform: 'uppercase', color: '#F0A500', textDecoration: 'none', border: '1px solid rgba(240,165,0,0.35)', padding: '0.65rem 1.2rem', borderRadius: '6px', transition: 'background 0.2s, box-shadow 0.2s' }} onMouseEnter={e => { e.currentTarget.style.background = 'rgba(240,165,0,0.1)'; e.currentTarget.style.boxShadow = '0 0 20px rgba(240,165,0,0.25)' }} onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.boxShadow = 'none' }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
                Watch Film
              </a>
            ) : (
              <span style={{ fontFamily: "'Rajdhani', sans-serif", fontSize: '0.8rem', color: 'rgba(255,255,255,0.3)', letterSpacing: '0.08em' }}>Link coming soon</span>
            )}
          </div>
        </div>
        <button className="nv-close" onClick={onClose} style={{ position: 'absolute', top: '1rem', right: '1rem', background: 'none', border: '2px solid rgba(240,165,0,0.5)', borderRadius: '50%', color: 'rgba(255,255,255,0.7)', cursor: 'pointer', fontSize: '1rem', width: '36px', height: '36px', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'transform 0.2s, border-color 0.2s, color 0.2s', fontFamily: "'Comfortaa', cursive" }} onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.12)'; e.currentTarget.style.borderColor = 'rgba(240,165,0,0.9)'; e.currentTarget.style.color = '#fff' }} onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.borderColor = 'rgba(240,165,0,0.5)'; e.currentTarget.style.color = 'rgba(255,255,255,0.7)' }} aria-label="Close">✕</button>
      </div>
    </div>
  )
}

function ComicReader({ project, onClose }: { project: Project; onClose: () => void }) {
  const pages = project.imagePages ?? []
  const [page, setPage] = useState(0)
  const phone = usePhone()
  const swipeFrom = useRef<number | null>(null)

  // Swipe to turn the page. Ignored while zoomed in, so you can pan around.
  const onTouchStart = (e: React.TouchEvent) => {
    const zoomed = (window.visualViewport?.scale ?? 1) > 1.05
    swipeFrom.current = e.touches.length === 1 && !zoomed ? e.touches[0].clientX : null
  }
  const onTouchEnd = (e: React.TouchEvent) => {
    if (swipeFrom.current === null) return
    const moved = e.changedTouches[0].clientX - swipeFrom.current
    swipeFrom.current = null
    if (moved < -45) setPage(p => Math.min(p + 1, pages.length - 1))
    if (moved > 45) setPage(p => Math.max(p - 1, 0))
  }

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight' || e.key === ' ') setPage(p => Math.min(p + 1, pages.length - 1))
      if (e.key === 'ArrowLeft') setPage(p => Math.max(p - 1, 0))
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [onClose, pages.length])

  if (pages.length === 0) return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 300, background: 'rgba(0,0,0,0.95)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: '1rem' }}>
      <p style={{ color: '#FF6B35', fontFamily: "'Orbitron', monospace", fontSize: '0.8rem', letterSpacing: '0.2em' }}>PAGES COMING SOON</p>
      <button onClick={onClose} style={{ background: 'none', border: '1px solid rgba(255,107,53,0.6)', borderRadius: '100px', color: '#FF6B35', fontFamily: "'Comfortaa', cursive", fontSize: '0.65rem', letterSpacing: '0.2em', padding: '6px 18px', cursor: 'pointer' }}>CLOSE</button>
    </div>
  )

  return (
    <div className="nv-comic" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd} onClick={e => { const x = e.clientX / window.innerWidth; if (x > 0.5) setPage(p => Math.min(p + 1, pages.length - 1)); else setPage(p => Math.max(p - 1, 0)) }} style={{ position: 'fixed', inset: 0, zIndex: 300, background: '#000', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <img key={page} className="nv-comic-page" src={pic(pages[page], 'large', phone)} alt={`${project.title} page ${page + 1}`} style={{ maxWidth: '100vw', maxHeight: '100vh', objectFit: 'contain', animation: 'filmModalIn 0.18s ease', userSelect: 'none' }} onClick={e => e.stopPropagation()} />
      <div onClick={e => { e.stopPropagation(); setPage(p => Math.max(p - 1, 0)) }} style={{ position: 'absolute', left: 0, top: 0, width: '50%', height: '100%' }} />
      <div onClick={e => { e.stopPropagation(); setPage(p => Math.min(p + 1, pages.length - 1)) }} style={{ position: 'absolute', right: 0, top: 0, width: '50%', height: '100%' }} />
      {page > 0 && <div style={{ position: 'absolute', left: 18, top: '50%', transform: 'translateY(-50%)', color: '#FF6B35', fontSize: '2rem', opacity: 0.5, pointerEvents: 'none' }}>‹</div>}
      {page < pages.length - 1 && <div style={{ position: 'absolute', right: 18, top: '50%', transform: 'translateY(-50%)', color: '#FF6B35', fontSize: '2rem', opacity: 0.5, pointerEvents: 'none' }}>›</div>}
      <div className="nv-comic-bar" style={{ position: 'absolute', bottom: 0, left: 0, right: 0, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 28px', background: 'linear-gradient(transparent, rgba(0,0,0,0.85))', pointerEvents: 'none' }}>
        <span style={{ color: '#FF6B35', fontFamily: "'Orbitron', monospace", fontSize: '0.6rem', letterSpacing: '0.22em', opacity: 0.8 }}>{project.title.toUpperCase()}</span>
        <span style={{ color: '#FF6B35', fontFamily: "'Orbitron', monospace", fontSize: '0.6rem', letterSpacing: '0.18em', opacity: 0.7 }}>{page + 1} / {pages.length}</span>
        <button onClick={e => { e.stopPropagation(); onClose() }} style={{ pointerEvents: 'all', background: 'none', border: '2px solid rgba(255,107,53,0.7)', borderRadius: '100px', color: '#FF6B35', fontFamily: "'Comfortaa', cursive", fontWeight: 700, fontSize: '0.75rem', letterSpacing: '0.2em', padding: '10px 30px', cursor: 'pointer', transition: 'transform 0.2s, box-shadow 0.2s', textTransform: 'uppercase' }} onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.08)'; e.currentTarget.style.boxShadow = '0 0 18px rgba(255,107,53,0.5)' }} onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.boxShadow = 'none' }}>CLOSE</button>
      </div>
    </div>
  )
}

function NovelReader({ project, onClose }: { project: Project; onClose: () => void }) {
  const [page, setPage] = useState(0)
  const pages = project.pages ?? ['No content yet.']
  const total = pages.length

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight' || e.key === ' ') setPage(p => Math.min(p + 1, total - 1))
      if (e.key === 'ArrowLeft') setPage(p => Math.max(p - 1, 0))
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [onClose, total])

  return (
    <div onClick={e => { const x = e.clientX; const mid = window.innerWidth / 2; if (x > mid) setPage(p => Math.min(p + 1, total - 1)); else setPage(p => Math.max(p - 1, 0)) }} style={{ position: 'fixed', inset: 0, zIndex: 300, backgroundColor: 'rgba(4,2,16,0.97)', backdropFilter: 'blur(16px)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', cursor: page < total - 1 ? 'e-resize' : 'default', userSelect: 'none' }}>
      <div style={{ width: '100%', maxWidth: '680px', padding: '0 3rem', flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <p key={page} style={{ fontFamily: "'Rajdhani', sans-serif", fontSize: 'clamp(1rem, 1.6vw, 1.18rem)', fontWeight: 400, color: 'rgba(230,220,255,0.9)', lineHeight: 2, whiteSpace: 'pre-wrap', margin: 0, textAlign: 'justify', animation: 'welcomeFade 0.5s ease forwards', animationFillMode: 'none' }}>{pages[page]}</p>
      </div>
      <div onClick={e => e.stopPropagation()} style={{ width: '100%', padding: '1.2rem 3rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px solid rgba(252,211,77,0.1)' }}>
        <span style={{ fontFamily: "'Orbitron', monospace", fontSize: '0.6rem', color: 'rgba(252,211,77,0.5)', letterSpacing: '0.3em', textTransform: 'uppercase' }}>{project.title}</span>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <button onClick={() => setPage(p => Math.max(p - 1, 0))} disabled={page === 0} style={{ background: 'none', border: 'none', color: page === 0 ? 'rgba(252,211,77,0.2)' : 'rgba(252,211,77,0.7)', cursor: page === 0 ? 'default' : 'pointer', fontSize: '1rem', padding: '0 0.3rem' }}>‹</button>
          <span style={{ fontFamily: "'Rajdhani', sans-serif", fontSize: '0.8rem', color: 'rgba(252,211,77,0.55)', letterSpacing: '0.1em' }}>{page + 1} / {total}</span>
          <button onClick={() => setPage(p => Math.min(p + 1, total - 1))} disabled={page === total - 1} style={{ background: 'none', border: 'none', color: page === total - 1 ? 'rgba(252,211,77,0.2)' : 'rgba(252,211,77,0.7)', cursor: page === total - 1 ? 'default' : 'pointer', fontSize: '1rem', padding: '0 0.3rem' }}>›</button>
        </div>
        <button onClick={onClose} style={{ background: 'none', border: '2px solid rgba(252,211,77,0.5)', borderRadius: '100px', color: 'rgba(255,255,255,0.6)', cursor: 'pointer', fontSize: '0.7rem', fontFamily: "'Comfortaa', cursive", fontWeight: 700, letterSpacing: '0.15em', padding: '7px 22px', transition: 'transform 0.2s, border-color 0.2s, color 0.2s' }} onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.07)'; e.currentTarget.style.borderColor = 'rgba(252,211,77,0.9)'; e.currentTarget.style.color = '#fff' }} onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.borderColor = 'rgba(252,211,77,0.5)'; e.currentTarget.style.color = 'rgba(255,255,255,0.6)' }}>CLOSE</button>
      </div>
      {page > 0 && <div style={{ position: 'absolute', left: '1.5rem', top: '50%', transform: 'translateY(-50%)', color: 'rgba(252,211,77,0.2)', fontSize: '2rem', pointerEvents: 'none' }}>‹</div>}
      {page < total - 1 && <div style={{ position: 'absolute', right: '1.5rem', top: '50%', transform: 'translateY(-50%)', color: 'rgba(252,211,77,0.2)', fontSize: '2rem', pointerEvents: 'none' }}>›</div>}
    </div>
  )
}

function NovelModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const [readerOpen, setReaderOpen] = useState(false)

  const phone = usePhone()

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => { if (e.key === 'Escape' && !readerOpen) onClose() }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [onClose, readerOpen])

  if (readerOpen) return <NovelReader project={project} onClose={() => setReaderOpen(false)} />

  return (
    <div className="nv-modal" onClick={onClose} style={{ position: 'fixed', inset: 0, zIndex: 200, display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(3,1,14,0.82)', backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)', padding: '2rem', animation: 'filmModalIn 0.35s cubic-bezier(0.34, 1.56, 0.64, 1) forwards' }}>
      <div className="nv-panel" onClick={e => e.stopPropagation()} style={{ display: 'flex', flexDirection: 'row', width: '100%', maxWidth: '820px', maxHeight: '90vh', borderRadius: '16px', overflow: 'hidden', border: '1px solid rgba(252,211,77,0.18)', boxShadow: '0 0 80px rgba(252,211,77,0.1), 0 0 160px rgba(252,211,77,0.05)', backgroundColor: 'rgba(8,6,24,0.94)', position: 'relative' }}>
        <div className="nv-media" style={{ flex: '0 0 auto', position: 'relative', display: 'flex', alignItems: 'stretch' }}>
          <img src={pic(project.thumbnail, 'large', phone)} alt={project.title} style={{ display: 'block', maxWidth: '360px', maxHeight: '90vh', width: 'auto', height: 'auto', objectFit: 'contain' }} />
          <div style={{ position: 'absolute', top: 0, right: 0, width: '60px', height: '100%', background: 'linear-gradient(to right, transparent, rgba(8,6,24,0.94))', pointerEvents: 'none' }} />
        </div>
        <div className="nv-text" style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '2.8rem 2.4rem 2.2rem', gap: '1rem', overflowY: 'auto' }}>
          <h2 style={{ fontFamily: "'Orbitron', monospace", fontSize: 'clamp(1.1rem, 2.4vw, 1.6rem)', fontWeight: 700, color: '#fff', margin: 0, letterSpacing: '0.04em', lineHeight: 1.2, textShadow: '0 0 28px rgba(252,211,77,0.35)' }}>{project.title}</h2>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.2rem', flexWrap: 'wrap' }}>
            {project.year && <span style={{ fontFamily: "'Orbitron', monospace", fontSize: '0.65rem', fontWeight: 700, letterSpacing: '0.35em', textTransform: 'uppercase', color: '#FCD34D', opacity: 0.85 }}>{project.year}</span>}
            {project.wordCount && <span style={{ fontFamily: "'Rajdhani', sans-serif", fontSize: '0.8rem', color: 'rgba(252,211,77,0.6)', letterSpacing: '0.1em' }}>{project.wordCount} words</span>}
          </div>
          <div style={{ width: '48px', height: '2px', background: 'linear-gradient(to right, #FCD34D, transparent)', borderRadius: '1px' }} />
          <p style={{ fontFamily: "'Rajdhani', sans-serif", fontSize: '1rem', fontWeight: 400, color: 'rgba(220,210,255,0.82)', lineHeight: 1.75, margin: 0, flex: 1, whiteSpace: 'pre-line' }}>{project.description ?? 'Synopsis coming soon.'}</p>
          <div className="nv-action" style={{ marginTop: 'auto', paddingTop: '1.2rem' }}>
            <button onClick={() => { trackEvent('read_novel', project); if (project.url) window.open(project.url, '_blank', 'noopener,noreferrer'); else setReaderOpen(true) }} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', fontFamily: "'Orbitron', monospace", fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.22em', textTransform: 'uppercase', color: '#FCD34D', background: 'none', border: '1px solid rgba(252,211,77,0.35)', padding: '0.65rem 1.4rem', borderRadius: '6px', cursor: 'pointer', transition: 'background 0.2s, box-shadow 0.2s' }} onMouseEnter={e => { e.currentTarget.style.background = 'rgba(252,211,77,0.1)'; e.currentTarget.style.boxShadow = '0 0 20px rgba(252,211,77,0.2)' }} onMouseLeave={e => { e.currentTarget.style.background = 'none'; e.currentTarget.style.boxShadow = 'none' }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z"/></svg>
              Read
            </button>
          </div>
        </div>
        <button className="nv-close" onClick={onClose} style={{ position: 'absolute', top: '1rem', right: '1rem', background: 'none', border: '2px solid rgba(252,211,77,0.5)', borderRadius: '50%', color: 'rgba(255,255,255,0.7)', cursor: 'pointer', fontSize: '1rem', width: '36px', height: '36px', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'transform 0.2s, border-color 0.2s, color 0.2s', fontFamily: "'Comfortaa', cursive" }} onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.12)'; e.currentTarget.style.borderColor = 'rgba(252,211,77,0.9)'; e.currentTarget.style.color = '#fff' }} onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.borderColor = 'rgba(252,211,77,0.5)'; e.currentTarget.style.color = 'rgba(255,255,255,0.7)' }}>✕</button>
      </div>
    </div>
  )
}

export default function App() {
  const [activeGalaxy, setActiveGalaxy] = useState<GalaxyData | null>(null)
  const [lightboxProject, setLightboxProject] = useState<Project | null>(null)
  const [filmModal, setFilmModal] = useState<Project | null>(null)
  const [novelModal, setNovelModal] = useState<Project | null>(null)
  const [comicReader, setComicReader] = useState<Project | null>(null)
  const [illusLightbox, setIllusLightbox] = useState<Project | null>(null)
  const [sigVisible, setSigVisible] = useState(false)
  const [showWelcome, setShowWelcome] = useState(false)
  const [welcomeFadeOut, setWelcomeFadeOut] = useState(false)
  const [showGhost, setShowGhost] = useState(false)
  const idleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const ghostActiveRef = useRef(false)
  const phone = usePhone()
  usePageLock(phone !== null && !!(activeGalaxy || lightboxProject || filmModal || novelModal || comicReader || illusLightbox))

  useEffect(() => {
    const t1 = setTimeout(() => setSigVisible(true), 1500)
    const t3 = setTimeout(() => setShowWelcome(true), 4500)
    return () => { clearTimeout(t1); clearTimeout(t3) }
  }, [])

  useEffect(() => {
    const onScroll = () => { if (window.scrollY > 5) setWelcomeFadeOut(true) }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    function play() {
      if (ghostActiveRef.current) return
      ghostActiveRef.current = true
      setShowGhost(true)
      setTimeout(() => { ghostActiveRef.current = false; setShowGhost(false); arm(15000 + Math.random() * 20000) }, 1000)
    }
    function arm(delay: number) {
      if (idleTimerRef.current) clearTimeout(idleTimerRef.current)
      idleTimerRef.current = setTimeout(play, delay)
    }
    const onActivity = () => arm(10000)
    const events = ['mousemove', 'keydown', 'scroll', 'click', 'touchstart'] as const
    events.forEach(e => window.addEventListener(e, onActivity, { passive: true }))
    arm(10000)
    return () => {
      events.forEach(e => window.removeEventListener(e, onActivity))
      if (idleTimerRef.current) clearTimeout(idleTimerRef.current)
    }
  }, [])

  useTrackProject('Film', filmModal)
  useTrackProject('Novel', novelModal)
  useTrackProject('Comics', comicReader)
  useTrackProject('Illustration', illusLightbox)
  useTrackProject(activeGalaxy?.discipline ?? 'Project', lightboxProject)

  const handleProjectClick = (project: Project) => {
    if (project.type === 'image') setLightboxProject(project)
    else {
      trackProject(activeGalaxy?.discipline ?? 'Project', project)
      trackEvent('watch_film', project)
      window.open(project.url, '_blank', 'noopener,noreferrer')
    }
  }

  return (
    <>
      <img className="nv-bg" src={pic(bgImage, 'large', phone)} alt="" aria-hidden="true" style={{ position: 'fixed', inset: 0, zIndex: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top' }} />
      <div style={{ position: 'fixed', inset: 0, zIndex: 1, background: 'rgba(3,1,14,0.28)' }} />
      <div style={{ position: 'fixed', inset: 0, zIndex: 2, pointerEvents: 'none' }}>
        {(phone ? STARS.slice(0, 110) : STARS).map((star) => (
          <div key={star.id} style={{ position: 'absolute', left: `${star.x}%`, top: `${star.y}%`, width: `${star.size}px`, height: `${star.size}px`, borderRadius: '50%', backgroundColor: 'white', opacity: star.opacity, animation: `twinkle ${star.duration}s ${star.delay}s infinite ease-in-out` }} />
        ))}
      </div>

      {showGhost && (
        <div style={{ position: 'fixed', top: '30vh', left: '-4vw', zIndex: 60, pointerEvents: 'none', animation: 'gifSlideLeft 1s ease-in-out forwards' }}>
          <img src={scrollGif} alt="" style={{ width: '22vmin', height: '22vmin', objectFit: 'contain', mixBlendMode: 'screen' }} />
        </div>
      )}

      <div style={{ position: 'relative', zIndex: 3, overflowX: 'hidden' }}>
        <div className="nv-hero" style={{ height: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-start', textAlign: 'center', padding: '11vh 2rem 0', position: 'relative' }}>

          <div className="nv-signature" style={{ height: '200px', display: 'flex', alignItems: 'flex-end', justifyContent: 'center', pointerEvents: 'none' }}>
            {sigVisible && (
              <img src={sig1Anim} alt="" style={{ width: 'min(260px, 44vw)', height: 'auto', display: 'block', mixBlendMode: 'screen', animation: 'sigFadePlay 3s linear forwards' }} />
            )}
          </div>

          <div className="nv-title-gap" style={{ height: '5rem' }} />

          <h1 className="nv-title" style={{ fontFamily: "'Comfortaa', cursive", fontSize: 'clamp(2.4rem,7.5vw,6rem)', fontWeight: 300, letterSpacing: '0.28em', textTransform: 'uppercase', margin: 0, lineHeight: 1.0, background: 'linear-gradient(105deg, rgba(255,255,255,0.75) 0%, #dfc8ff 20%, #fff 42%, #c4a0ff 62%, #fff 80%, rgba(255,255,255,0.75) 100%)', backgroundSize: '250% auto', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', filter: 'drop-shadow(0 0 22px rgba(200,150,255,0.7)) drop-shadow(0 0 55px rgba(139,92,246,0.45))', opacity: 0, animation: 'titlePop 0.5s 1s ease-out both, titleShimmer 4s 1.8s linear infinite' }}>
            {phone ? <>Nuit<br />Voyager</> : <>Nuit&nbsp;Voyager</>}
          </h1>

          <div className="nv-title-line" style={{ width: '140px', height: '1px', background: 'linear-gradient(to right, transparent, rgba(200,150,255,0.5), transparent)', margin: '2.8rem auto', opacity: 0, animation: 'titlePop 0.5s 1s ease-out forwards' }} />

          {showWelcome && (
            <p className="nv-welcome" style={{ fontFamily: "'Rajdhani', sans-serif", fontSize: 'clamp(0.85rem,2.2vw,1.2rem)', color: '#e0c8ff', letterSpacing: '0.5em', textTransform: 'uppercase', margin: 0, fontWeight: 300, ...(welcomeFadeOut ? { opacity: 0, transition: 'opacity 2s ease', animation: 'none' } : { animation: 'welcomeIn 2s ease forwards' }) }}>
              Welcome to My Universe
            </p>
          )}

          <div className="nv-caret" style={{ marginTop: '5rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px', animation: 'scrollCaret 2s ease-in-out infinite' }}>
            <div style={{ width: '1px', height: '44px', background: 'linear-gradient(to bottom, transparent, rgba(167,139,250,0.7))' }} />
            <div style={{ width: '7px', height: '7px', borderRight: '1px solid rgba(167,139,250,0.7)', borderBottom: '1px solid rgba(167,139,250,0.7)', transform: 'rotate(45deg)' }} />
          </div>
        </div>

        {GALAXIES.map((galaxy) => (
          <GalaxySection key={galaxy.id} galaxy={galaxy} onClick={() => setActiveGalaxy(galaxy)} onFilmClick={galaxy.id === 'film' ? (p) => setFilmModal(p) : galaxy.id === 'novel' ? (p) => setNovelModal(p) : galaxy.id === 'comics' ? (p) => setComicReader(p) : galaxy.id === 'illustration' ? (p) => setIllusLightbox(p) : undefined} />
        ))}

        <Footer />
      </div>

      {activeGalaxy && <ExpandedGalaxy galaxy={activeGalaxy} onClose={() => setActiveGalaxy(null)} onProjectClick={handleProjectClick} />}
      {lightboxProject && <Lightbox project={lightboxProject} onClose={() => setLightboxProject(null)} />}
      {filmModal && <FilmModal project={filmModal} onClose={() => setFilmModal(null)} />}
      {novelModal && <NovelModal project={novelModal} onClose={() => setNovelModal(null)} />}
      {comicReader && <ComicReader project={comicReader} onClose={() => setComicReader(null)} />}

      {illusLightbox && (
        <div className="nv-illus" onClick={() => setIllusLightbox(null)} style={{ position: 'fixed', inset: 0, zIndex: 250, background: 'rgba(0,0,0,0.92)', backdropFilter: 'blur(16px)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '1.6rem', padding: '2.5rem 2rem' }}>
          <div onClick={e => e.stopPropagation()} style={{ textAlign: 'center' }}>
            <p style={{ fontFamily: "'Noto Serif SC', serif", fontSize: '1.5rem', fontWeight: 300, color: 'rgba(255,220,255,0.95)', margin: '0 0 0.35rem', letterSpacing: '0.06em', textShadow: '0 0 20px rgba(255,107,157,0.5)' }}>{illusLightbox.chineseTitle}</p>
            <p style={{ fontFamily: "'Comfortaa', cursive", fontSize: '0.75rem', fontWeight: 700, color: 'rgba(255,107,157,0.9)', letterSpacing: '0.3em', textTransform: 'uppercase', margin: '0 0 0.2rem', textShadow: '0 0 12px rgba(255,107,157,0.4)' }}>{illusLightbox.title}</p>
            {illusLightbox.year && <p style={{ fontFamily: "'Comfortaa', cursive", fontSize: '0.6rem', color: 'rgba(255,255,255,0.4)', letterSpacing: '0.25em', margin: 0 }}>{illusLightbox.year}</p>}
          </div>
          <img src={pic(illusLightbox.thumbnail, 'large', phone)} alt={illusLightbox.title} onClick={e => e.stopPropagation()} style={{ maxWidth: '82vw', maxHeight: '68vh', objectFit: 'contain', borderRadius: '3px', boxShadow: '0 0 60px rgba(255,107,157,0.2)', animation: 'filmModalIn 0.25s ease' }} />
          <button onClick={() => setIllusLightbox(null)} style={{ fontFamily: "'Comfortaa', cursive", fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.18em', color: '#FF6B9D', background: 'none', border: '2px solid #FF6B9D', borderRadius: '100px', padding: '9px 28px', cursor: 'pointer', transition: 'transform 0.2s, box-shadow 0.2s', textTransform: 'uppercase' }} onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.07)'; e.currentTarget.style.boxShadow = '0 0 18px rgba(255,107,157,0.45)' }} onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.boxShadow = 'none' }}>Close</button>
        </div>
      )}
    </>
  )
}
