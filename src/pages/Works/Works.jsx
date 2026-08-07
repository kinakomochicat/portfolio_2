import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import mamechiyoImg from '../../assets/works/mamechiyo/mamechiyo-top.webp'
import pcn2024Img from '../../assets/works/pcn2024/pcn2024-top.webp'
import pcn2025Img from '../../assets/works/pcn2025/pcn2025-top.webp'
import fuurinImg from '../../assets/works/fuurin/fuurin-top.webp'
import hopoImg from '../../assets/works/hopo/hopo-top.webp'
import cookcatImg from '../../assets/works/cookcat/cookcat-top.webp'
import nengajoImg from '../../assets/works/nengajo/nengajo-top.webp'
import webdesignImg from '../../assets/works/webdesign/webdesign-top.webp'
import editorialImg from '../../assets/works/editorial/editorial-top.webp'
import desktopImg from '../../assets/works/desktop/desktop-top.webp'
import licenseImg from '../../assets/works/license/license-top.webp'

import './Works.css'

const categories = [
  { id: 'all', label: 'ALL' },
  { id: 'graphics', label: 'GRAPHICS' },
  { id: 'projects', label: 'PROJECTS' },
  { id: 'hobby', label: 'HOBBY' },
]

const works = [
  {
    id: 1,
    slug: 'mamechiyo',
    category: 'graphics',
    tags: ['授業課題', 'ポスター'],
    title: '水出しアイスコーヒーポスター / 豆ちよ焙煎所',
    image: mamechiyoImg,
  },
  {
    id: 2,
    slug: 'pcn2024',
    category: 'graphics',
    tags: ['イベントバナー', 'Webデザイン'],
    title: 'プチプログラマー体験バナー / PCN神山',
    image: pcn2024Img,
  },
  {
    id: 3,
    slug: 'pcn2025',
    category: 'graphics',
    tags: ['イベントバナー', 'チラシ'],
    title: '神山アイデアファクトリー / PCN神山',
    image: pcn2025Img,
  },
  {
    id: 4,
    slug: 'fuurin',
    category: 'projects',
    tags: ['個人プロジェクト', 'ハンドメイド', 'ブランディング'],
    title: 'fuurin',
    image: fuurinImg,
  },
  {
    id: 5,
    slug: 'hopo',
    category: 'projects',
    tags: ['アプリ', 'ロゴ', '企画', 'プログラミングコンテスト'],
    title: 'hopo',
    image: hopoImg,
  },
  {
    id: 6,
    slug: 'cookcat',
    category: 'projects',
    tags: ['アプリ', 'ロゴ', '企画', 'プログラミングコンテスト'],
    title: 'cookcat',
    image: cookcatImg,
  },
  {
    id: 7,
    slug: 'nengajo',
    category: 'hobby',
    tags: ['カード', '遊び心'],
    title: '年賀状2026「うまくいく」',
    image: nengajoImg,
  },
  {
    id: 8,
    slug: 'webdesign',
    category: 'graphics',
    tags: ['授業課題', 'webデザイン'],
    title: 'webデザイン授業成果物',
    image: webdesignImg,
  },
  {
    id: 9,
    slug: 'editorial',
    category: 'graphics',
    tags: ['授業課題', 'エディトリアル'],
    title: 'エディトリアルデザイン授業成果物',
    image: editorialImg,
  },
  {
    id: 10,
    slug: 'desktop',
    category: 'hobby',
    tags: ['遊び心', '猫'],
    title: '壁紙',
    image: desktopImg,
  },
  {
    id: 11,
    slug: 'license',
    category: 'hobby',
    tags: ['遊び心', '猫'],
    title: 'ウチの猫の免許証',
    image: licenseImg,
  },
]

function Works() {
  const [searchParams] = useSearchParams()
  const requestedCategory = searchParams.get('category')
  const initialCategory = categories.some((item) => item.id === requestedCategory)
    ? requestedCategory
    : 'all'
  const initialWorks = initialCategory === 'all'
    ? works
    : works.filter((work) => work.category === initialCategory)
  const [category, setCategory] = useState(initialCategory)
  const [activeWork, setActiveWork] = useState(initialWorks[0])

  useEffect(() => {
    document.body.classList.add('works-page-active')

    return () => {
      document.body.classList.remove('works-page-active')
    }
  }, [])

  const filteredWorks = useMemo(() => {
    if (category === 'all') return works
    return works.filter((work) => work.category === category)
  }, [category])

  const changeCategory = (nextCategory) => {
    const nextWorks = nextCategory === 'all'
      ? works
      : works.filter((work) => work.category === nextCategory)

    setCategory(nextCategory)
    setActiveWork(nextWorks[0])
  }

  return (
    <main className='works-page'>
      <h1 className='works-title'><span aria-hidden='true'>—</span> WORKS</h1>

      <div className='works-filter' aria-label='作品カテゴリ'>
        {categories.map((item) => (
          <button
            key={item.id}
            type='button'
            className={category === item.id ? 'is-active' : ''}
            onClick={() => changeCategory(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className='works-browser'>
        <div key={category} className='works-list'>
          {filteredWorks.map((work) => (
            <Link
              key={work.id}
              to={`/works/${work.slug}`}
              className={`work-row ${activeWork?.id === work.id ? 'is-active' : ''}`}
              onMouseEnter={() => setActiveWork(work)}
              onFocus={() => setActiveWork(work)}
            >
              <img
                className='work-row-image'
                src={work.image}
                alt={`${work.title}の制作イメージ`}
              />
              <span className='work-row-text'>
                <span className='work-tags'>
                  {work.tags.map((tag) => `#${tag}`).join('  ')}
                </span>
                <span className='work-title'>{work.title}</span>
              </span>
            </Link>
          ))}
        </div>

        <div className='work-preview' aria-live='polite'>
          {activeWork && (
            <>
              <img
                key={`image-${activeWork.id}`}
                src={activeWork.image}
                alt={`${activeWork.title}の制作イメージ`}
              />
              <p key={`title-${activeWork.id}`}>{activeWork.title}</p>
            </>
          )}
        </div>
      </div>
    </main>
  )
}

export default Works
