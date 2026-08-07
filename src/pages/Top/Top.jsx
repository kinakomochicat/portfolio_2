import { Link } from 'react-router-dom'
import maingraphicImg from '../../assets/maingraphic.webp'
import strengthImg01 from '../../assets/strength-1.webp'
import strengthImg02 from '../../assets/strength-2.webp'
import strengthImg03 from '../../assets/strength-3.webp'
import profileYoungImg from '../../assets/profile-young.webp'
import downIcon from '../../assets/icon-down.webp'
import Gallery from '../../components/Gallery/Gallery.jsx'
import "./Top.css";

function Top() {
    return (
        <>
            <section className='firstview'>
                <h1 className='title'>
                    <span><strong>きもち</strong>を</span>
                    <span><strong>かたち</strong>にする</span>
                    <span>デザイン</span>
                </h1>
                <img src={maingraphicImg} className='maingraphic' alt="メイングラフィック"></img>
                <div className='scroll'>
                    scroll
                </div>
            </section>

            <main>
                <section className='profile'>
                    <div className='caption'>
                        <div className="stripe-line" aria-hidden="true"></div>
                        <div className='caption-text'>
                            <h2 className='caption-title'>PROFILE</h2>
                            <h3 className='caption-smalltitle'>わたしのこと</h3>
                        </div>
                    </div>
                    <div className='profile-body'>
                        <div className='profile-body-text'>
                            <h2 className='p-large'>
                                <span>きもち</span>を<span>かたち</span>にするデザインを心がけています
                            </h2>
                            <p>
                                昔から少し照れ屋な私。<br />
                                ごめんの形もありがとうの形も、<br />
                                言葉ではなく、モノ、そして行動でした。<br />
                                感情を伝えるためにはちょっぴり工夫が必要。<br />
                                その工夫が私の現在のデザインのかたちとなっているのです。<br />
                            </p>
                            <Link to='/profile' className='detail'>PROFILEへ</Link>
                        </div>
                        <div className='profile-img-wrapper'>
                            <img src={profileYoungImg} className='profileyoung-img' alt='幼い頃の写真'></img>
                        </div>
                    </div>
                </section>

                <section className='guide'>
                    <h2 className='p-large'>きもちとそのかたちを覗く</h2>
                    <img src={downIcon} className='guide-down-icon' alt='' />
                </section>

                <Gallery />

                <section className='gap'></section>

                <section className='strengths'>
                    <div className='caption'>
                        <div className="stripe-line" aria-hidden="true"></div>
                        <div className='caption-text'>
                            <h2 className='caption-title'>STRENGTHS</h2>
                            <h3 className='caption-smalltitle'>強み</h3>
                        </div>
                    </div>
                    <div className='strength-body'>
                        <div className='strength-body-element'>
                            <img src={strengthImg01} className='strength-icon' alt='もくもくのアイコン'></img>
                            <div className='element-text'>
                                <h2 className='p-large'>
                                    気持ちを形にする力
                                </h2>
                                <p>
                                    デザインを通して伝えたい気持ちや
                                    雰囲気をすくいとり、見る人が触れられるような表現を大切にしています。
                                </p>
                            </div>
                        </div>
                        <div className='strength-body-element'>
                            <img src={strengthImg02} className='strength-icon' alt='手のアイコン'></img>
                            <div className='element-text'>
                                <h2 className='p-large'>
                                    丁寧・こだわり
                                </h2>
                                <p>
                                    丁寧に、納得がいくまでとことん突き詰めます。
                                </p>
                            </div>
                        </div>
                        <div className='strength-body-element'>
                            <img src={strengthImg03} className='strength-icon' alt='電球のアイコン'></img>
                            <div className='element-text'>
                                <h2 className='p-large'>
                                    ユニークさ
                                </h2>
                                <p>
                                    くすっと笑えるようなさりげない遊び心のある温かいデザインを心がけています。
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

            </main>
        </>
    )
}

export default Top;
