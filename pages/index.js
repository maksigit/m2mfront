import React, {useEffect, useState} from 'react';
import Header from "../modules/header/header";
import Banner from "../components/banner";
import Footer from "../modules/footer";
import FormOrderCall from "../components/form-order-call";
import MainHead from "../components/main-head";
import {API_ROOT} from "../helpers/constants";
import {changeLng} from "../helpers/helpers";
import {useTranslation} from "react-i18next";
import SectionDetailService from "../components/section-detail-service";
import SectionTextVideo from "../components/section-text-video";
import SectionSliderCustomPagination from "../components/section-slider-custom-pagination";
import SectionSliderCustomPaginationRevers from "../components/section-slider-custom-pagination-revers";
import SectionCapabilities from "../components/section-capabilities";
import SectionWeOffer from "../components/section-we-offer";
import SectionGuide from "../components/section-guide";
import Link from "next/link";
import SliderCenterMode from "../components/slider-center-mode";
import SectionRequirements from "../components/section-requirements";
import SectionTabsServices from "../components/section-tabs-services";
import SectionTabsFaq from "../components/section-tabs-faq";
import SectionScrollAnimation from "../components/section-scroll-animation";


export const getServerSideProps = async (ctx) => {
    const res = await fetch(`${API_ROOT}/pages?name=/main&lang=${changeLng(ctx.locale)}`)
    const seo = await res.json()

    return {props: {seo}}
}

export default function Home({seo}) {
    const [openForm, setOpenForm] = useState(false);
    const [openFormOrder, setOpenFormOrder] = useState(false);

    const {i18n, t} = useTranslation();

    const toggleForm = () => {
        setOpenForm(!openForm)
    }
    const toggleFormOrder = () => {
        setOpenFormOrder(!openFormOrder)
    }

    useEffect(() => {
        let header = document.querySelector('.main-header');
        header.classList.add('scroll-on')

        function scrollAnimation () {
            let sliderImages = document.querySelectorAll('body .animate-text');
            let windowHeight = window.innerHeight;
            let windowTopPosition = window.pageYOffset;
            let windowBottomPosition = (windowTopPosition + windowHeight);

            if (windowTopPosition > 0) {
                header.classList.add('scroll-on-main-page')
            } else {
                header.classList.remove('scroll-on-main-page')
            }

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
                ogImg={API_ROOT.slice(0, -4) + (seo && seo[0].preview_image)}
            />
            <Header
                toggleForm={toggleForm}
            />
            <main className='main'>
                <Banner
                    toggleForm={toggleForm} t={t}
                />
                <SectionDetailService t={t}/>
                <SectionTextVideo t={t}/>
                <SectionSliderCustomPagination t={t}/>
                <SectionSliderCustomPaginationRevers t={t}/>
                <SectionCapabilities t={t}/>
                <SectionWeOffer t={t}/>
                <SectionGuide t={t}/>
                <section className='wrap-video bg-and-border'>
                    <div className='container animate-text animation-text-bottom'>
                        <svg width="156" height="156" viewBox="0 0 156 156" fill="none"
                             xmlns="http://www.w3.org/2000/svg">
                            <path
                                d="M78 0C62.5731 0 47.4926 4.57462 34.6656 13.1454C21.8385 21.7161 11.8411 33.8981 5.93743 48.1507C0.0337962 62.4033 -1.51086 78.0865 1.49878 93.217C4.50843 108.348 11.9372 122.246 22.8457 133.154C33.7542 144.063 47.6525 151.492 62.783 154.501C77.9135 157.511 93.5967 155.966 107.849 150.063C122.102 144.159 134.284 134.162 142.855 121.334C151.425 108.507 156 93.4269 156 78C155.96 57.3253 147.73 37.5087 133.111 22.8895C118.491 8.27021 98.6747 0.0396448 78 0ZM105.3 83.025L69.3 107.025C68.3071 107.639 67.1675 107.976 66 108C65.0105 107.999 64.0348 107.768 63.15 107.325C62.1908 106.807 61.3907 106.038 60.8358 105.1C60.2808 104.162 59.9919 103.09 60 102V54C59.9919 52.91 60.2808 51.8384 60.8358 50.9002C61.3907 49.962 62.1908 49.1927 63.15 48.675C64.1132 48.1875 65.1865 47.9588 66.2647 48.0114C67.3429 48.064 68.3889 48.396 69.3 48.975L105.3 72.975C106.136 73.5202 106.822 74.2653 107.297 75.1427C107.773 76.0201 108.021 77.0022 108.021 78C108.021 78.9978 107.773 79.9799 107.297 80.8573C106.822 81.7347 106.136 82.4798 105.3 83.025Z"
                                fill="#26B4FE"/>
                        </svg>
                    </div>
                </section>
                <section className='lets-begin'>
                    <div className='container'>
                        <div className='fz36 animate-text animation-text-bottom'>{t('Start now')}</div>
                        <div className='single-btn2 single-btn__large animate-text animation-text-bottom'>
                            <Link href={'/solutions'}><a className='fz18'>{t('No pay reg')}</a></Link>
                        </div>
                    </div>
                </section>
                <SliderCenterMode t={t}/>
                <SectionRequirements t={t}/>
                <SectionTabsServices t={t}/>
                <section className='lets-begin-with-btns bg-and-border'>
                    <div className='container'>
                        <div className='fz36 animate-text animation-text-bottom'>{t('MM')}</div>
                        <div className='wrap-btns animate-text animation-text-bottom'>
                            <div className='single-btn single-btn__large'>
                                <a onClick={toggleForm} className='fz18'>{t('MMM')}</a>
                            </div>
                            <div className='single-btn2 single-btn__large'>
                                <Link href={'/solutions'}><a className='fz18'>{t('MMN')}</a></Link>
                            </div>
                        </div>
                    </div>
                </section>
                <SectionTabsFaq t={t}/>
                {/*<SectionScrollAnimation/>*/}

                {
                    openForm && <FormOrderCall
                        title={'REQUEST A CALL'}
                        toggleForm={toggleForm}
                    />
                }
                {
                    openFormOrder && <FormOrderCall
                        title={'ORDER DETAILED CALCULATION'}
                        toggleForm={toggleFormOrder}
                    />
                }
            </main>
            <Footer t={t}/>
        </div>
    )
}

