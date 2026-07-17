import React from 'react';
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const SectionSliderWithText = ({t}) => {

    const imgs = [
        {
            img: '/sl1.webp',
        },
        {
            img: '/sl1.webp',
        },
        {
            img: '/sl1.webp',
        },
    ]


    const settings = {
        dots: true,
        infinite: true,
        arrows: false,
        speed: 800,
        slidesToShow: 1,
        slidesToScroll: 1,
        responsive: []
    };

    return (
        <section className='main-slider-custom-pagination bg-and-border'>
            <div className='container'>
                <div className='wrap-slider-desc'>
                    <div className='wrap-slider animate-text animation-text-bottom'>
                        <Slider {...settings}>
                            {
                                imgs.map((item, i) => {
                                    return <div className='slick-item' key={i}>

                                        <div className='wrap-img'>
                                            <img src={item.img} alt=""/>
                                        </div>
                                    </div>
                                })
                            }
                        </Slider>
                    </div>

                    <div className='slider-desc-without-action animate-text animation-text-bottom'>
                        <div className='fz16'>{t('Our comand')}</div>
                        <div className='fz36'>{t('Spesialist')}</div>
                        <div className='fz16'>{t('Vpovadzenya')}</div>
                        <div className="single-btn single-btn__medium"><a className="fz16">{t('To comand')}</a></div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default SectionSliderWithText