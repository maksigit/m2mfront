import React from 'react';
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Link from "next/link";


const SliderSimple = ({imgArr}) => {

    const settings = {
        infinite: true,
        className: "partners",
        slidesToShow: 4,
        touchMove: false,
        arrows: false,
        dots: true,
        speed: 800,
        responsive: [
            {
                breakpoint: 900,
                variableWidth: true,
                centerMode: true,
                settings: {
                    slidesToShow: 3,
                    arrows: true,
                    dots: false
                }
            },
            {
                breakpoint: 600,
                variableWidth: true,
                centerMode: true,
                settings: {
                    slidesToShow: 2,
                    arrows: true,
                    dots: false
                }
            },
        ]
    };

    return (
        <div className='wrap-slider-contacts-us animate-text animation-text-bottom'>
            <Slider {...settings}>
                {
                    imgArr && imgArr.map((item, i) => {
                        return <div className='slick__item' key={i}>
                            {
                                item.url ? <Link href={`${item.url}`}>
                                    <a className='wrap-img item-partners'>
                                        <img src={item.imgSlider} alt="partners"/>
                                    </a></Link> : <div className='wrap-img item-partners'>
                                    <img src={item.imgSlider} alt="partners"/>
                                </div>
                            }
                        </div>
                    })
                }
            </Slider>
        </div>
    );
};
export default SliderSimple;
