import { Link, useParams } from 'react-router-dom'
import { workDetailData } from './workDetailData.js'
import './WorkDetail.css'

function OtherWorkDetail() {
  const { slug } = useParams()
  const work = workDetailData[slug]
  const categoryLinks = {
    ALL: 'all',
    GRAPHICS: 'graphics',
    PROJECTS: 'projects',
    HOBBY: 'hobby',
  }

  if (!work) {
    return (
      <main className='work-detail-page work-detail-not-found'>
        <h1>作品が見つかりません</h1>
        <Link to='/works' className='work-detail-back'>← 一覧に戻る</Link>
      </main>
    )
  }

  const hasProcessImages = Array.isArray(work.process) && work.process.length > 0
  const hasProcessText = Array.isArray(work.processText) && work.processText.length > 0
  const showProcess = work.process !== false && (hasProcessImages || hasProcessText)

  return (
    <main className='work-detail-page'>
      <nav className='work-detail-category' aria-label='作品カテゴリへ戻る'>
        {work.category.split('/').map((category, index) => {
          const label = category.trim()
          const filter = categoryLinks[label] ?? 'all'

          return (
            <span key={label}>
              {index > 0 && <span aria-hidden='true'>/</span>}
              <Link to={`/works?category=${filter}`}>{label}</Link>
            </span>
          )
        })}
      </nav>

      <section className='work-detail-hero'>
        <div className='work-detail-intro'>
          <h1>{work.title}</h1>
          <p>{work.description}</p>
          <dl>
            <div><dt>作成日</dt><dd>{work.date}</dd></div>
            <div><dt>使用ツール</dt><dd>{work.tools}</dd></div>
          </dl>
        </div>
        <img src={work.mainImage} className='work-detail-main-image' alt={`${work.title}のメインビジュアル`} />
      </section>

      {work.gallery.length > 0 && (
        <section className='work-detail-gallery' aria-label={`${work.title}の作品画像`}>
          {work.gallery.map((image, index) => (
            <img key={image} src={image} alt={`${work.title}の作品画像 ${index + 1}`} />
          ))}
        </section>
      )}

      {work.layout === 'hopo' && (
        <section className='hopo-detail-showcase' aria-label='hopoの制作物'>
          <div className='hopo-detail-block'>
            <h2>アプリ紹介動画</h2>
            <video className='hopo-intro-video' src={work.introVideo} controls preload='metadata'>
              お使いのブラウザでは動画を再生できません。
            </video>
          </div>

          <div className='hopo-detail-block'>
            <h2>アプリプロトタイプ</h2>
            <div className='hopo-prototype-grid'>
              <video src={work.prototype[0]} controls muted preload='metadata'>
                お使いのブラウザでは動画を再生できません。
              </video>
              {work.prototype.slice(1).map((image, index) => (
                <img key={image} src={image} alt={`hopoのプロトタイプ ${index + 2}`} />
              ))}
            </div>
          </div>

          <div className='hopo-detail-block'>
            <h2>コンテスト発表資料</h2>
            <div className='hopo-presentation-grid'>
              {work.presentation.map((image, index) => (
                <img key={image} src={image} alt={`hopoの発表資料 ${index + 1}`} />
              ))}
            </div>
          </div>

          <div className='hopo-results-grid'>
            {work.results.map((image, index) => (
              <img key={image} src={image} alt={`hopoのコンテスト結果 ${index + 1}`} />
            ))}
          </div>
        </section>
      )}

      {work.layout === 'cookcat' && (
        <section className='hopo-detail-showcase cookcat-detail-showcase' aria-label='cookcatの制作物'>
          <div className='hopo-detail-block'>
            <h2>アプリ紹介動画</h2>
            <video className='hopo-intro-video' src={work.introVideo} controls preload='metadata'>
              お使いのブラウザでは動画を再生できません。
            </video>
          </div>

          <div className='hopo-detail-block'>
            <h2>アプリプロトタイプ</h2>
            <div className='hopo-prototype-grid cookcat-prototype-grid'>
              {work.prototype.map((image, index) => (
                <img key={image} src={image} alt={`cookcatのプロトタイプ ${index + 1}`} />
              ))}
            </div>
          </div>

          <div className='hopo-detail-block'>
            <h2>コンテスト発表資料</h2>
            <div className='hopo-presentation-grid'>
              {work.presentation.map((image, index) => (
                <img key={image} src={image} alt={`cookcatの発表資料 ${index + 1}`} />
              ))}
            </div>
          </div>

          <div className='hopo-results-grid'>
            {work.results.map((image, index) => (
              <img key={image} src={image} alt={`cookcatのコンテスト結果 ${index + 1}`} />
            ))}
          </div>
        </section>
      )}

      {work.layout === 'fuurin' && (
        <section className='fuurin-detail-showcase' aria-label='fuurinの制作物'>
          <div className='fuurin-detail-block'>
            <h2>ブース</h2>
            <img className='fuurin-booth-main' src={work.booth[0]} alt='fuurinのブース全景' />
            <div className='fuurin-booth-sub'>
              {work.booth.slice(1).map((image, index) => (
                <img key={image} src={image} alt={`fuurinのブース写真 ${index + 2}`} />
              ))}
            </div>
          </div>

          <div className='fuurin-detail-block'>
            <h2>Instagram投稿</h2>
            <img className='fuurin-instagram' src={work.instagram} alt='fuurinのInstagram投稿' />
          </div>
        </section>
      )}

      {work.layout === 'webdesign' && (
        <section className='webdesign-detail-showcase' aria-label='Webデザインの制作物'>
          {work.webPages.map((image, index) => (
            <img key={image} src={image} alt={`Webデザイン成果物 ${index + 1}`} />
          ))}
        </section>
      )}

      {work.layout === 'editorial' && (
        <section className='webdesign-detail-showcase editorial-detail-showcase' aria-label='エディトリアルデザインの制作物'>
          {work.editorialPages.map((image, index) => (
            <img key={image} src={image} alt={`エディトリアルデザイン成果物 ${index + 1}`} />
          ))}
        </section>
      )}

      {work.layout === 'hobby' && (
        <section className={`hobby-detail-showcase hobby-detail-showcase--${slug}`} aria-label={`${work.title}の完成画像`}>
          {work.detailImages.map((image, index) => (
            <img key={image} src={image} alt={`${work.title}の完成画像 ${index + 1}`} />
          ))}
        </section>
      )}

      {showProcess && (
        <section className='work-detail-process'>
          <div className='work-detail-heading'>
            <div className='stripe-line' aria-hidden='true'></div>
            <div>
              <h2>PROCESS</h2>
              <p>作品ができるまで</p>
            </div>
          </div>

          <div className={`work-detail-generic-process${!hasProcessImages ? ' no-images' : ''}${!hasProcessText ? ' no-text' : ''}`}>
            {hasProcessImages && (
              <div className='work-detail-process-gallery'>
                {work.process.map((image, index) => (
                  <img key={image} src={image} alt={`${work.title}の制作過程 ${index + 1}`} />
                ))}
              </div>
            )}
            {hasProcessText && (
              <div className='work-detail-process-text'>
                {work.processText.map((text, index) => (
                  <p key={`${work.title}-${index}`}>{text}</p>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      <Link to='/works' className='work-detail-back'>← 一覧に戻る</Link>
    </main>
  )
}

export default OtherWorkDetail
