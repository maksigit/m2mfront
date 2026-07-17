import React from 'react';
import {withTranslation} from "react-i18next";
import Head from "next/head";
import {useRouter} from "next/router";


const MainHead = ({title, desc, ogImg, t, keywords}) => {
    const router = useRouter();

    return (
        <Head>
            <title>{t(title)}</title>
            <meta name="description" content={desc}/>
            <meta name="Keywords" content={keywords}/>
            <meta name="theme-color" content="#0054a6"/>
            <meta httpEquiv="Content-Type" content="text/html; charset=utf-8"/>
            <link rel="icon" href="/favicon.ico"/>
            <meta property="og:image" content={ogImg}/>
            <meta itemProp="image" content={ogImg}/>

            <meta name="twitter:image" content={ogImg}/>
            <meta name="twitter:card" content="summary_large_image"/>
            <meta name="twitter:title" content={t(title)}/>

            <meta property="og:description" content={desc}/>
            <meta property="og:title" content={t(title)}/>
            <meta property="og:type" content="website"/>
            <meta property="og:url" content={router.asPath}/>
            <meta property="og:site_name" content="OVERSEER"/>
            <meta property="og:image:width" content="1300"/>
            <meta property="og:image:height" content="861"/>

            <meta name="facebook-domain-verification" content="syycb6xp0x8nrucgfw266d66j8vmiz"/>

            <meta name="viewport" content="width=device-width"/>
        </Head>
    );

}

export default withTranslation()(MainHead)