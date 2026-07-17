import React from 'react';
import Link from 'next/link';
import SliderSimple from "../slider-simple";
import Slider from "react-slick";

const SectionOurPartners = ({title, subtitle, arrImgs, t}) => {

    const settings = {
        className: "center",
        arrows: false,
        centerMode: true,
        infinite: true,
        centerPadding: "100px",
        slidesToShow: 1,
        speed: 500,
        responsive: [
            {
                breakpoint: 500,
                settings: {
                    centerPadding: "60px",
                }
            }]
    };

    return (
        <section className='our-partners'>
            <div className='container'>
                <div className='fz16 animate-text animation-text-bottom'>{t(title)}</div>
                <div className='fz36 animate-text animation-text-bottom'>{t(subtitle)}</div>
                <SliderSimple
                    imgArr={arrImgs}
                />

                <div className='wrap-slider-center-mode-our-partners animate-text animation-text-bottom'>
                    <Slider {...settings}>
                        {
                            arrImgs && arrImgs.map((item, i) => {
                                return <div key={i}>
                                    <div className='slick-item slick-item-partners'>
                                        {/*<Link href={`${item.url}`}>*/}
                                        <a className='wrap-img item-partners'>
                                            <img src={item.imgSlider} alt="partners"/>
                                        </a>
                                        {/*</Link>*/}
                                    </div>
                                </div>
                            })
                        }
                    </Slider>
                </div>
            </div>

        </section>
    );
}

export default SectionOurPartners;
