import React from 'react';
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";


const SliderCenterMode = ({t}) => {
    const settings = {
        className: "center",
        arrows: false,
        dots: true,
        centerMode: true,
        infinite: true,
        centerPadding: "400px",
        slidesToShow: 1,
        speed: 500,
        responsive: [
            {
                breakpoint: 1200,
                settings: {
                    centerPadding: "330px",
                }
            },
            {
                breakpoint: 1000,
                settings: {
                    centerPadding: "260px",
                }
            },
            {
                breakpoint: 800,
                settings: {
                    centerPadding: "0",
                }
            }
        ]
    };

    return (
        <section className='slider-center-mode'>
            <div className='container'>
                <div className='fz16 animate-text animation-text-bottom'>{t('Vidguk')}</div>
                <div className='fz36 animate-text animation-text-bottom'>{t('Our customer')}
                </div>
                <div className='animate-text animation-text-bottom'>
                    <Slider {...settings}>
                        <div className='slick-item'>
                            <div className='wrap-img'>
                                <img src={'/Mask group.png'} alt="video"/>
                                <svg width="92" height="92" viewBox="0 0 92 92" fill="none"
                                     xmlns="http://www.w3.org/2000/svg">
                                    <path
                                        d="M46.0096 5H46C37.891 5 29.964 7.40461 23.2216 11.9097C16.4792 16.4149 11.2241 22.8182 8.12095 30.31C5.01776 37.8017 4.20583 46.0455 5.78782 53.9987C7.36981 61.9519 11.2747 69.2574 17.0086 74.9914C22.7426 80.7253 30.0481 84.6302 38.0013 86.2122C45.9545 87.7942 54.1983 86.9822 61.69 83.879C69.1818 80.7758 75.5851 75.5208 80.0903 68.7784C84.5954 62.036 87 54.109 87 46L87 45.9904C86.9792 35.1255 82.6538 24.7115 74.9712 17.0288C67.2885 9.34615 56.8745 5.02084 46.0096 5ZM42.6923 39.0849L53.065 46L42.6923 52.9151V39.0849Z"
                                        fill="#26B4FE" stroke="white" strokeWidth="10"/>
                                </svg>
                            </div>
                            <div className='fz24'>Тим Кук</div>
                            <div className='fz16'>Генеральный директор Apple</div>
                        </div>
                        <div className='slick-item'>
                            <div className='wrap-img'>
                                <img src={'/Mask group.png'} alt="video"/>
                                <svg width="92" height="92" viewBox="0 0 92 92" fill="none"
                                     xmlns="http://www.w3.org/2000/svg">
                                    <path
                                        d="M46.0096 5H46C37.891 5 29.964 7.40461 23.2216 11.9097C16.4792 16.4149 11.2241 22.8182 8.12095 30.31C5.01776 37.8017 4.20583 46.0455 5.78782 53.9987C7.36981 61.9519 11.2747 69.2574 17.0086 74.9914C22.7426 80.7253 30.0481 84.6302 38.0013 86.2122C45.9545 87.7942 54.1983 86.9822 61.69 83.879C69.1818 80.7758 75.5851 75.5208 80.0903 68.7784C84.5954 62.036 87 54.109 87 46L87 45.9904C86.9792 35.1255 82.6538 24.7115 74.9712 17.0288C67.2885 9.34615 56.8745 5.02084 46.0096 5ZM42.6923 39.0849L53.065 46L42.6923 52.9151V39.0849Z"
                                        fill="#26B4FE" stroke="white" strokeWidth="10"/>
                                </svg>
                            </div>
                            <div className='fz24'>Тим Кук</div>
                            <div className='fz16'>Генеральный директор Apple</div>
                        </div>
                        <div className='slick-item'>
                            <div className='wrap-img'>
                                <img src={'/Mask group.png'} alt="video"/>
                                <svg width="92" height="92" viewBox="0 0 92 92" fill="none"
                                     xmlns="http://www.w3.org/2000/svg">
                                    <path
                                        d="M46.0096 5H46C37.891 5 29.964 7.40461 23.2216 11.9097C16.4792 16.4149 11.2241 22.8182 8.12095 30.31C5.01776 37.8017 4.20583 46.0455 5.78782 53.9987C7.36981 61.9519 11.2747 69.2574 17.0086 74.9914C22.7426 80.7253 30.0481 84.6302 38.0013 86.2122C45.9545 87.7942 54.1983 86.9822 61.69 83.879C69.1818 80.7758 75.5851 75.5208 80.0903 68.7784C84.5954 62.036 87 54.109 87 46L87 45.9904C86.9792 35.1255 82.6538 24.7115 74.9712 17.0288C67.2885 9.34615 56.8745 5.02084 46.0096 5ZM42.6923 39.0849L53.065 46L42.6923 52.9151V39.0849Z"
                                        fill="#26B4FE" stroke="white" strokeWidth="10"/>
                                </svg>
                            </div>
                            <div className='fz24'>Тим Кук</div>
                            <div className='fz16'>Генеральный директор Apple</div>
                        </div>
                    </Slider>
                </div>
            </div>
        </section>
    )
}
export default SliderCenterMode;
