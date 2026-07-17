import React from "react"
import Footer from "../../modules/footer/footer";
import MainHead from "../../components/main-head/main-head";
import Link from "next/link";
import Header from "../../modules/header/header";
import {useTranslation} from "react-i18next";

export default function Custom404() {

    const {t} = useTranslation();

    const toggleForm = () => {
        setOpenForm(!openForm)
    }

    return <>
        <MainHead
            title='Not Found'
            desc='Not Found'
            ogImg=''
        />
        <Header
            toggleForm={toggleForm}
        />
        <main className='main-not-found'>
            <section className='text-with-bg bg-and-border'>
                <div className="container">
                    <div className='wrap-img'>
                        <img src="/think.png" alt="think"/>
                    </div>
                    <div className='fz16'>{t('404 error')}</div>
                    <div className='fz36'>{t('Page not found')}</div>
                    <div className='fz16 regular'>{t('Sorry, the page')}</div>
                    <div className="single-btn2 single-btn2__medium">
                        <Link href={'/'}><a className="fz16">{t('Go back to the main page')}</a></Link>
                    </div>
                </div>
            </section>
            <Footer t={t}/>
        </main>
    </>

}