import React, {useState} from 'react';
import SliderOverflow from "../slider-overflow";


const SectionTabsServices = ({videos, t}) => {

    const [indexMarker, setIndex] = useState(0);
    const [openForm, setOpenForm] = useState(false);

    const onToggleOpen = (e) => {
        setIndex(+e.target.getAttribute('id'));
    };

    const arrOffice = [
        {
            index: 0,
            case: 'Keys1',
        },
        {
            index: 1,
            case: 'Keys2',
        },
        {
            index: 2,
            case: 'Keys3',
        },
        {
            index: 3,
            case: 'Keys4',
        }
    ]

    return (
        <section className='tabs'>
            <div className='container'>
                <div className='fz16 animate-text animation-text-bottom'>{t('Keysy')}</div>
                <div className='fz36 animate-text animation-text-bottom'>{t('Use on practic')}</div>

                <SliderOverflow
                    t={t}
                    arrOffice={arrOffice}
                    onToggleOpen={onToggleOpen}
                    indexMarker={indexMarker}
                    videos={videos}
                />

                {indexMarker === 0 && <div className={'tabs-info'}>
                    <div className='left-col'>
                        <div className='fz22'>{t('Keys11')}</div>
                        <div className='fz16'>
                            {t('Keys111')}<br/>
                            {t('Keys11111')}<br/>
                            {t('Keys111111')}<br/>
                            {t('Keys1111111')}<br/>
                        </div>
                        <a href="">{t('detail')} <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M6 3L11 8L6 13" stroke="#26B4FE" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg></a>
                    </div>
                    <div className='wrap-img'>
                        <img src="/sl3.webp" alt="cars"/>
                    </div>
                </div>
                }
                {indexMarker === 1 && <div className={'tabs-info'}>
                    <div className='left-col'>
                        <div className='fz22'>{t('Keys22')}
                        </div>
                        <div className='fz16'>
                            {t('Keys222')}<br/>
                            {t('Keys2222')}<br/>
                            {t('Keys22222')}<br/>
                        </div>
                        <a href="">{t('detail')} <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M6 3L11 8L6 13" stroke="#26B4FE" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg></a>
                    </div>
                    <div className='wrap-img'>
                        <img src="/sl3.webp" alt="cars"/>
                    </div>
                </div>
                }
                {indexMarker === 2 && <div className={'tabs-info'}>
                    <div className='left-col'>
                        <div className='fz22'>{t('Keys33')}
                        </div>
                        <div className='fz16'>
                            {t('Keys333')}<br/>
                            {t('Keys3333')}<br/>
                            {t('Keys33333')}<br/>
                        </div>
                        <a href="">{t('detail')} <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M6 3L11 8L6 13" stroke="#26B4FE" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg></a>
                    </div>
                    <div className='wrap-img'>
                        <img src="/sl3.webp" alt="cars"/>
                    </div>
                </div>
                }
                {indexMarker === 3 && <div className={'tabs-info'}>
                    <div className='left-col'>
                        <div className='fz22'>{t('Keys44')}
                        </div>
                        <div className='fz16'>
                            {t('Keys444')}<br/>
                            {t('Keys4444')}<br/>
                            {t('Keys44444')}<br/>
                        </div>
                        <a href="">{t('detail')} <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M6 3L11 8L6 13" stroke="#26B4FE" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg></a>
                    </div>
                    <div className='wrap-img'>
                        <img src="/sl3.webp" alt="cars"/>
                    </div>
                </div>
                }
            </div>
        </section>

    );
}

export default SectionTabsServices;
