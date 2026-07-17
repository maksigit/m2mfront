import React, {useEffect, useState} from "react";
import {useDispatch, useSelector} from 'react-redux'
import Header from "../../modules/header/header";
import Footer from "../../modules/footer";
import MainHead from "../../components/main-head";
import {getAllNews} from "../../services/action";
import {API_ROOT} from "../../helpers/constants";
import {useRouter} from "next/router";
import {changeLng} from "../../helpers/helpers";
import {useTranslation} from "react-i18next";
import Link from "next/link";

const News = ({seo}) => {
    const [openForm, setOpenForm] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const [preloader, setPreloader] = useState(true);
    const [activeFilter, setActiveFilter] = useState('');
    const {currentPageNews} = useSelector(state => state.newsReducer);
    const {pagesNews} = useSelector(state => state.newsReducer);
    const router = useRouter();
    const [t] = useTranslation();

    const getPage = () => {
        dispatch(getAllNews( 1, 6 * (currentPage + 1), changeLng(router.locale), activeFilter))
        setCurrentPage((prev) => prev + 1 )
    }

    const toggleForm = () => {
        setOpenForm(!openForm)
    }

    const dispatch = useDispatch();
    const {allNews} = useSelector(state => state.newsReducer);

    useEffect(() => {
        dispatch(getAllNews(1, 6, changeLng(router.locale)));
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
            <main className='main-news'>
                <section className='news-banner bg-and-border'>
                    <div className='container'>
                        <div className='fz16'>{t('News')}</div>
                        <h1 className='fz36'>{t('Oper info')}</h1>
                    </div>
                </section>
                <section className='section-news'>
                    <div className='container'>
                        <ul className='list-news'>
                            {
                                allNews && allNews.map((item, i) => {
                                    return <li key={i}>
                                        <Link href={item.slug ?
                                            {
                                                pathname: '/news/[id]',
                                                query: {id: item.slug},
                                            } : {
                                                pathname: '/news/[id]',
                                                query: {id: item.id},
                                            }
                                        }
                                        ><a>
                                            <div className='wrap-img'>
                                                <img src={API_ROOT.slice(0, -4) + item.image_url} alt="news"/>
                                            </div>
                                            <div className='wrap-desc'>
                                                <div className='fz22'>{item.title}</div>
                                                <div className='fz16'>{item.description}</div>
                                            </div>
                                        </a></Link>
                                    </li>
                                })
                            }
                        </ul>
                        {
                            !(pagesNews === 1) && <div className="single-btn single-btn__small"><a className="fz18" onClick={getPage}>{t('ZAv')}</a></div>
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

export default News