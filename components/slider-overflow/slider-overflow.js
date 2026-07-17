import React from 'react';
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";


const SliderOverflow = ({arrOffice, indexMarker, t, onToggleOpen}) => {

    const settings = {
        infinite: false,
        slidesToShow: arrOffice.length,
        slidesToScroll: 1,
        swipeToSlide: true,
        arrows: false,
        dots: false,
        variableWidth: true,
        responsive: [
            {
                breakpoint: 768,
                settings: {
                    slidesToShow: 1,
                }
            },
        ]
    };

    return (
        <div className='wrap-slider-overflow animate-text animation-text-bottom' onClick={onToggleOpen}>
            <Slider {...settings}>
                {
                    arrOffice.map((item, index) => {
                        return <div className='slick__item' key={index}>
                            <div key={index} id={item.index}
                                className={indexMarker === item.index ? 'fz14 active-office-title' : 'fz14'}>{t(item.case)}</div>
                        </div>
                    })
                }
            </Slider>
        </div>
    );
};
export default SliderOverflow;
