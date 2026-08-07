import maingraphicImg from '../../assets/maingraphic.webp'
import profileNowImg from '../../assets/profile-now.webp'
import profileYoungImg from '../../assets/profile-young.webp'
import strengthImg01 from '../../assets/strength-1.webp'
import strengthImg02 from '../../assets/strength-2.webp'
import strengthImg03 from '../../assets/strength-3.webp'
import './Profile.css'

function Profile() {
    return (
        <>
            <section className="introduction">
                <div className="introduction-name">
                    <h2 className="p-large">鈴木楓可</h2>
                    <p>Suzuki Fuka</p>
                </div>
                <p>
                    2008年、宮城県利府町生まれ。<br />
                    物心ついた頃から、折り紙・工作に没頭。<br />
                    自分の作ったもので周りの人を喜ばせられるのが、嬉しくて、時間を忘れて取り組む。<br />
                    15歳で地元を離れ、神山まるごと高専に入学。<br />
                    もっと多くの人の笑顔を引き出すために、<br />
                    今日も元気に学び、活動しております。<br />
                </p>
                <div className='introduction-img-wrapper'>
                    <img src={profileNowImg} className='profile-now-img' alt='鈴木楓可のプロフィール写真'></img>
                </div>
            </section>

            <section className="purpus">
                <div className="purpus-text">
                    <h2 className="p-large">
                        きもちを<br />
                        かたちにするデザイン
                    </h2>
                    <p>
                        伝えたいこと、思い、雰囲気。<br />
                        言葉では言い表せない情報がたくさんある。<br />
                        それらの意図を読み取って、手を加えてデザインとして<br />
                        落とし込んで、見ている人に届ける。<br />
                        <br />
                        包んで、届けて。包んで、届けて。<br />
                        なんだか梱包業者みたいですね。<br />
                    </p>
                </div>
                <img src={maingraphicImg} className='profile-maingraphic-img' alt='メイングラフィック'></img>
            </section>

            <section className='experience'>
                <div className='caption'>
                    <div className="stripe-line" aria-hidden="true"></div>
                    <div className='caption-text'>
                        <h2 className='caption-title'>EXPERIENCE</h2>
                        <h3 className='caption-smalltitle'>原体験</h3>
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
                        <button className='detail'>PROFILEへ</button>
                    </div>
                    <div className='profile-img-wrapper'>
                        <img src={profileYoungImg} className='profileyoung-img' alt='幼い頃の写真'></img>
                    </div>
                </div>
            </section>

            <section className='skill'>
                <div className='strengths'>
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
                                    デザインを通して伝えたい気持ちや雰囲気をすくいとり、<br />
                                    見る人が触れられるような表現を大切にしています。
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
                                    くすっと笑えるようなさりげない遊び心のある<br />
                                    温かいデザインを心がけています。
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
                <div className='tools'>
                    <div className='caption'>
                        <div className="stripe-line" aria-hidden="true"></div>
                        <div className='caption-text'>
                            <h2 className='caption-title'>TOOLS</h2>
                            <h3 className='caption-smalltitle'>使えるツール</h3>
                        </div>
                    </div>
                    <div className='tools-text'>
                        <div className='element-text'>
                            <h2 className='p-large'>
                                Adobe Illustrator
                            </h2>
                            <p>
                                チラシ / ロゴ / グラフィック
                            </p>
                        </div>
                        <div className='element-text'>
                            <h2 className='p-large'>
                                Figma
                            </h2>
                            <p>
                                webデザイン / アプリプロトタイプ / スライド制作
                            </p>
                        </div>
                        <div className='element-text'>
                            <h2 className='p-large'>
                                Fusion
                            </h2>
                            <p>
                                メカ設計 / モデリング
                            </p>
                        </div>
                        <div className='element-text'>
                            <h2 className='p-large'>
                                HTML・CSS
                            </h2>
                            <p>
                                web実装
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <section className='greeting'>
                    <h1 className='title'>
                        THANKS FOR VISITING
                    </h1>
                    <p className='subtitle'>
                        またお会いできますように
                    </p>
            </section>
        </>
    )
}

export default Profile
