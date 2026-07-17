import React from 'react';
import Link from "next/link";

const Banner = ({t, toggleForm}) => {

    return (
        <section className='main-banner'>
            <video
                className="bg-section-video"
                loop
                autoPlay
                muted
                playsInline
                // onLoadedData={() => {
                //     setLoadedVideo(false)
                // }}
                src={'/main-banner.mp4'}
            >
            </video>
            <div className='container'>
                <div className='wrap-title animate-text animation-text-left'>
                    <div className='fz16'>{t('Prosta')}</div>
                    <h1 className='fz64'
                        dangerouslySetInnerHTML={{__html: t('System GPS')}}>
                    </h1>
                    <div className='fz18'>{t('No pay monitiring')}</div>
                    <div className='fz18'>{t('Shirikiy dostyp')}</div>
                    <div className='fz18'>{t('Proste pidlysheny')}</div>
                    <div className='wrap-btn'>
                        <div className='single-btn single-btn__medium'>
                            <a onClick={toggleForm} className='fz18'>{t('Consalt')}</a>
                        </div>
                        <div className='single-btn2 single-btn__medium'>
                            <Link href={'/solutions'}><a className='fz18'>{t('Pidkyshenny')}</a></Link>
                        </div>
                    </div>
                </div>
                <div className='wrap-img animate-text animation-text-bottom'>
                    <img src={'/top-banner.webp'} alt="monitoring"/>
                </div>
            </div>
        </section>
    )
}

export default Banner