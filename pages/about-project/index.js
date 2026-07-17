import React, {useEffect, useState} from "react";
import {useDispatch, useSelector} from 'react-redux'
import Header from "../../modules/header/header";
import Footer from "../../modules/footer";
import MainHead from "../../components/main-head";
import {getAllNews, getFilterNews, setCurrentPageNews} from "../../services/action";
import {API_ROOT} from "../../helpers/constants";
import {useRouter} from "next/router";
import {changeLng} from "../../helpers/helpers";
import {useTranslation} from "react-i18next";
import Link from "next/link";
import SectionRequirements from "../../components/section-requirements";
import SectionSliderWithText from "../../components/section-slider-with-text";
import SectionOurPartners from "../../components/section-our-partners";
import SectionOurHistory from "../../components/section-our-history";
import {partners} from '/helpers/data'

const AboutProject = ({seo}) => {
    const [openForm, setOpenForm] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const [preloader, setPreloader] = useState(true);
    const [activeFilter, setActiveFilter] = useState('');
    const {currentPageNews} = useSelector(state => state.newsReducer);
    const {pagesNews} = useSelector(state => state.newsReducer);
    const router = useRouter();
    const [t] = useTranslation();

    const getPage = () => {
        dispatch(getAllNews(1, 3 * (currentPage + 1), changeLng(router.locale), activeFilter))
        setCurrentPage((prev) => prev + 1)
    }

    const toggleForm = () => {
        setOpenForm(!openForm)
    }

    const dispatch = useDispatch();
    const {allNews} = useSelector(state => state.newsReducer);

    useEffect(() => {
        dispatch(getAllNews(1, 3, changeLng(router.locale)));

        function scrollAnimation() {
            let sliderImages = document.querySelectorAll('body .animate-text');
            let windowHeight = window.innerHeight;
            let windowTopPosition = window.pageYOffset;
            let windowBottomPosition = (windowTopPosition + windowHeight);

            sliderImages.forEach(function (element) {
                let elementHeight = element.offsetHeight;
                let elementTopPosition = element.offsetTop;

                if ((windowBottomPosition - 200) > elementTopPosition) {
                    element.classList.add('in-view')
                }
            });
        }


        if (window.innerWidth > 768) {
            window.addEventListener('scroll', scrollAnimation);
            scrollAnimation()
        }

        return () => {
            window.removeEventListener("scroll", scrollAnimation);
        }
    }, []);


    return (
        <div>
            <MainHead
                title={seo && seo[0].title}
                desc={seo && seo[0].description}
                ogImg={API_ROOT.slice(0, -4) + (seo && seo[0].preview_image.slice(0, -1))}
            />
            <Header
                toggleForm={toggleForm}
            />
            <main className='main-about-project'>
                <section className='banner-about-project bg-and-border'>
                    <div className='container'>
                        <div className='tabs-info'>
                            <div className='left-col'>
                                <div className='fz48 animate-text animation-text-bottom'>{t('About proj')}</div>
                                <div
                                    className='fz16 animate-text animation-text-bottom'>{t('Our GPS monitoring system allows')}
                                </div>
                            </div>
                            <div className='wrap-img animate-text animation-text-bottom'>
                                <img src="/about-project.webp" alt="about"/>
                            </div>
                        </div>
                    </div>
                </section>
                <section className='section-mission'>
                    <div className='container'>
                        <div className='fz16 animate-text animation-text-bottom'>{t('Our mis')}</div>
                        <div className='tabs-info'>
                            <div className='left-col'>
                                <div className='fz36 animate-text animation-text-bottom'>{t('We strive')}
                                </div>
                            </div>
                            <div className='wrap-img'>
                                <div className='fz16 animate-text animation-text-bottom'>
                                    {
                                        t('Thanks to the implementation')}<br/><br/>
                                    {
                                        t('M2M has flexible settings')
                                    } <br/><br/>
                                    {
                                        t('The API allows users to')
                                    }
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                <SectionRequirements t={t}/>
                <SectionOurPartners t={t}
                                    title={'Our clients'}
                                    subtitle={'Relationships are built on trust'}
                                    arrImgs={partners}
                />
                <SectionOurHistory t={t}/>
                <SectionSliderWithText t={t}/>
                <section className='section-news'>
                    <div className='container'>
                        <div className='fz16 animate-text animation-text-bottom'>{t('News')}</div>
                        <div className='fz36 animate-text animation-text-bottom'>{t('Oper info')}
                        </div>

                        <ul className='list-news animate-text animation-text-bottom'>
                            {
                                allNews.map((item, i) => {
                                    return <li key={i}>
                                        <a href={`https://overseer.ua/news/${item.slug}`} target='_blank'>
                                            <div className='wrap-img'>
                                                <img src={API_ROOT.slice(0, -4) + item.image_url} alt="news"/>
                                            </div>
                                            <div className='wrap-desc'>
                                                <div className='fz22'>{item.title}</div>
                                                <div className='fz16'>{item.description}</div>
                                            </div>
                                        </a>
                                    </li>
                                })
                            }
                        </ul>
                        {
                            !(pagesNews === 1) &&
                            <div className="single-btn single-btn__small animate-text animation-text-bottom"><a
                                className="fz18" onClick={getPage}>Загрузить
                                еще</a></div>
                        }
                    </div>
                </section>
            </main>
            <Footer t={t}/>
        </div>
    )
}

// export const getServerSideProps = async (ctx) => {
//     const res = await fetch(`${API_ROOT}/pages?name=/news`)
//     const seo = await res.json()
//
//     return {props: {seo}}
// }

export default AboutProject