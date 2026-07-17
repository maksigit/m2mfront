import React, {useEffect, useRef, useState} from 'react';
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const SectionSliderCustomPagination = ({t}) => {

    const [active, setActive] = useState(0);

    const sliderRef = useRef();

    const imgs = [
        {
            title: 'Owners',
            desc: 'In order to increase profitability',
            img: '/s1.webp',
        },
        {
            title: 'Manager',
            desc: 'Analyst',
            img: '/s2.webp',
        },
        {
            title: 'Drivers',
            desc: 'To choose optimal routes',
            img: '/s3.webp',
        },
    ]

    const handleSlide = (e) => {
        sliderRef.current.slickGoTo(+e.currentTarget.id);
        setActive(+e.currentTarget.id)
    }

    const settings = {
        dots: true,
        infinite: false,
        arrows: false,
        speed: 800,
        slidesToShow: 1,
        slidesToScroll: 1,
        afterChange: (e) => setActive(e),
        responsive: []
    };

    useEffect(() => {
        let slickListDiv = document.getElementsByClassName('slider-one')[0]
        slickListDiv.addEventListener('wheel', event => {

            if (event.deltaY > 0) {
                if (sliderRef.current.innerSlider.track.props.currentSlide == 2) {

                } else {
                    event.preventDefault()
                    sliderRef.current.slickNext()
                }

            } else {
                if (sliderRef.current.innerSlider.track.props.currentSlide == 0) {

                } else {
                    event.preventDefault()
                    sliderRef.current.slickPrev()
                }
            }
        })
    }, []);

    return (
        <section className='main-slider-custom-pagination bg-and-border slider-one'>
            <div className='container'>
                <div className='fz16 animate-text animation-text-bottom'>{t('Optimal cost2')}</div>
                <div className='fz36 animate-text animation-text-bottom'>{t('Who needs a M2M monitoring system?')}</div>
                <div className='wrap-slider-desc animate-text animation-text-bottom'>
                    <div className='wrap-slider animate-text animation-text-bottom'>
                        <Slider {...settings} ref={sliderRef}>
                            {
                                imgs.map((item, i) => {
                                    return <div id={active} className='slick-item' key={i}>

                                        <div className='wrap-img'>
                                            <img src={item.img} alt=""/>
                                        </div>
                                    </div>
                                })
                            }
                        </Slider>
                    </div>

                    <ul className='slider-desc '>
                        <li className={active === 0 ? 'active-slider' : ''} id={0} onClick={handleSlide}>
                            <div className='fz22'>{t('Owners')}</div>
                            <div className='fz16'>{t('In order to increase profitability')}</div>
                        </li>
                        <li className={active === 1 ? 'active-slider' : ''} id={1} onClick={handleSlide}>
                            <div className='fz22'>{t('Manager')}</div>
                            <div className='fz16'>{t('Analyst')}</div>
                        </li>
                        <li className={active === 2 ? 'active-slider' : ''} id={2} onClick={handleSlide}>
                            <div className='fz22'>{t('Drivers')}</div>
                            <div className='fz16'>{t('To choose optimal routes')}</div>
                        </li>
                    </ul>
                </div>
                <ul className='wrap-slider-mob'>
                    {
                        imgs.map((item, i) => {
                            return <div className='slick-item' key={i}>
                                <div className='wrap-img'>
                                    <img src={item.img} alt=""/>
                                </div>
                                <div className='fz18'>{t(item.title)}</div>
                                <div className='fz16'>{t(item.desc)}</div>
                            </div>
                        })
                    }
                </ul>

            </div>
        </section>
    )
}

export default SectionSliderCustomPagination