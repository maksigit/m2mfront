import React, {useEffect, useState} from "react";
import Header from "../../modules/header/header";
import Footer from "../../modules/footer";
import FormOrderCall from "../../components/form-order-call/form-order-call";
import MainHead from "../../components/main-head";
import dateFormat from "dateformat";
import {API_ROOT} from "../../helpers/constants";
import ReactPlayer from "react-player";
import {useTranslation} from "react-i18next";
import {changeLng} from "../../helpers/helpers";
import {useRouter} from "next/router";
import Dialog from "@mui/material/Dialog";
import Link from "next/link";
import {useDispatch, useSelector} from "react-redux";
import {getAllNews} from "../../services/action";
// import RelatedNews from "../../components/related-news";


const SingleNew = (props) => {
    const [openForm, setOpenForm] = useState(false);
    const [videoSrc, setVideoSrc] = useState([]);
    const {i18n} = useTranslation();
    const router = useRouter();
    const [open, setOpen] = useState(false);
    const [currentImg, setCurrentImg] = useState('');

    const handleClickOpen = (url) => {
        setOpen(true);
        setCurrentImg(url);
    };

    const handleClose = (value) => {
        setOpen(false);
    };

    const url = `${API_ROOT.slice(0, -4)}${router.asPath}`;

    const getAllVideoURL = (arrVideo) => {
        let arry = [...arrVideo]
        return arry.map((item) => {
            return item.src
        })
    }

    const toggleForm = () => {
        setOpenForm(!openForm)
    }

    const getCurrentGroup = (arr, lng) => {
        let group = arr.hasOwnProperty('post') ? arr.post.find((item) => item.language === lng) : arr
        return group ? group : ''
    }

    const dispatch = useDispatch();
    const {allNews} = useSelector(state => state.newsReducer);

    useEffect(() => {
        const span = document.querySelectorAll(".content span");
        for (let i = 0; i < span.length; i++) {
            if (span[i].childNodes[0].nodeName === "IMG") {
                span[i].style.maxWidth = span[i].childNodes[0].attributes.hasOwnProperty('width') ? span[i].childNodes[0].attributes.width.nodeValue + 'px' : ''
                span[i].style.display = span[i].childNodes[0].attributes.hasOwnProperty('width') ? 'block' : ''
                span[i].style.margin = span[i].childNodes[0].attributes.hasOwnProperty('width') ? 'auto' : ''
                span[i].childNodes[0].onclick = () => {
                    handleClickOpen(span[i].childNodes[0].src)
                }
            }
        }

        let div = document.createElement('div');
        div.innerHTML = props.news.content;
        let allVideo = div.getElementsByTagName('iframe')
        let video = allVideo ? getAllVideoURL(allVideo) : []
        setVideoSrc(video)
        dispatch(getAllNews(0, 0, changeLng(router.locale)));
    }, [i18n.language])

    console.log(props)

    return (
        <div>
            <MainHead
                title={getCurrentGroup(props.group, changeLng(i18n.language)).title}
                desc={`${getCurrentGroup(props.group, changeLng(i18n.language)).description} | OVERSEER`}
                ogImg={API_ROOT.slice(0, -4) + getCurrentGroup(props.group, changeLng(i18n.language)).image_url}
            />
            <Header
                toggleForm={toggleForm}
            />
            <main className='main-single-new'>
                <section className='banner-single-news bg-and-border'>
                    <div className="container">
                        <div
                            className='fz16'>{dateFormat(new Date(getCurrentGroup(props.group, changeLng(i18n.language)).created_at), 'dd/mm/yyyy')}</div>
                        <h1 className='fz36'>{getCurrentGroup(props.group, changeLng(i18n.language)).title}</h1>
                        <div className='wrap-img'>
                            <img
                                src={API_ROOT.slice(0, -4) + getCurrentGroup(props.group, changeLng(i18n.language)).image_url}
                                alt="news"/>
                        </div>
                    </div>
                </section>
                <section className='content-new'>
                    <div className='container'>
                        <div
                            className='fz18 content'>{getCurrentGroup(props.group, changeLng(i18n.language)).description}</div>
                        <div className='fz16 content'
                             dangerouslySetInnerHTML={{__html: getCurrentGroup(props.group, changeLng(i18n.language)).content}}/>
                        {videoSrc && <div
                            className='wrap-video-news'>
                            {
                                videoSrc.map((item, i) => {
                                    return <div key={i}>
                                        <ReactPlayer
                                            className='react-player react-player-news'
                                            controls={true}
                                            url={item}
                                            key={i}
                                            onStart={(e) => console.log(e)}
                                        />

                                    </div>
                                })
                            }
                        </div>}
                    </div>
                </section>
                <section className='social-shared-news'>
                    <div className='container'>
                        <ul className='social-shared'>
                            <li>
                                <a href={`https://www.facebook.com/sharer.php?u=${url}`} target="_blank">
                                    <svg width="32" height="32" viewBox="0 0 32 32" fill="none"
                                         xmlns="http://www.w3.org/2000/svg">
                                        <path
                                            d="M28.9972 16.0009C28.9908 19.177 27.8251 22.2416 25.7192 24.6191C23.6132 26.9966 20.7118 28.5237 17.5597 28.9134C17.4894 28.9203 17.4183 28.9126 17.3511 28.8908C17.2839 28.8689 17.2219 28.8334 17.1691 28.7864C17.1163 28.7395 17.0737 28.6821 17.0442 28.6179C17.0146 28.5537 16.9986 28.4841 16.9972 28.4134V19.0009H19.9972C20.1339 19.0012 20.2693 18.9734 20.3949 18.9193C20.5205 18.8652 20.6336 18.7859 20.7274 18.6863C20.8211 18.5867 20.8934 18.469 20.9398 18.3403C20.9862 18.2117 21.0057 18.0749 20.9972 17.9384C20.9751 17.6798 20.8557 17.4393 20.6631 17.2653C20.4706 17.0913 20.2192 16.9968 19.9597 17.0009H16.9972V14.0009C16.9972 13.4705 17.2079 12.9618 17.583 12.5867C17.9581 12.2116 18.4668 12.0009 18.9972 12.0009H20.9972C21.1339 12.0012 21.2693 11.9734 21.3949 11.9193C21.5205 11.8652 21.6336 11.7859 21.7274 11.6863C21.8211 11.5867 21.8934 11.469 21.9398 11.3403C21.9862 11.2117 22.0057 11.0749 21.9972 10.9384C21.9751 10.6798 21.8557 10.4393 21.6631 10.2653C21.4706 10.0913 21.2192 9.99682 20.9597 10.0009H18.9972C17.9363 10.0009 16.9189 10.4224 16.1688 11.1725C15.4186 11.9226 14.9972 12.9401 14.9972 14.0009V17.0009H11.9972C11.8604 17.0007 11.7251 17.0284 11.5995 17.0826C11.4739 17.1367 11.3608 17.216 11.267 17.3156C11.1733 17.4151 11.101 17.5329 11.0546 17.6615C11.0082 17.7902 10.9886 17.9269 10.9972 18.0634C11.0193 18.322 11.1387 18.5626 11.3313 18.7366C11.5238 18.9106 11.7752 19.005 12.0347 19.0009H14.9972V28.4134C14.9975 28.4835 14.9832 28.5529 14.955 28.6171C14.9268 28.6812 14.8854 28.7388 14.8335 28.7859C14.7817 28.8331 14.7205 28.8688 14.6539 28.8907C14.5874 28.9127 14.5169 28.9204 14.4472 28.9134C7.8472 28.1134 2.74719 22.3759 3.00969 15.5134C3.15705 12.1244 4.62326 8.92721 7.09536 6.60431C9.56747 4.2814 12.8496 3.01679 16.2413 3.08041C19.6329 3.14404 22.8653 4.53085 25.2485 6.94484C27.6318 9.35883 28.9771 12.6088 28.9972 16.0009Z"
                                            fill="#1A2E47"/>
                                    </svg>
                                </a>
                            </li>
                            <li>
                                <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${url}`} target="_blank">
                                    <svg width="32" height="32" viewBox="0 0 32 32" fill="none"
                                         xmlns="http://www.w3.org/2000/svg">
                                        <path
                                            d="M26.5 3.5H5.5C4.96957 3.5 4.46086 3.71071 4.08579 4.08579C3.71071 4.46086 3.5 4.96957 3.5 5.5V26.5C3.5 27.0304 3.71071 27.5391 4.08579 27.9142C4.46086 28.2893 4.96957 28.5 5.5 28.5H26.5C27.0304 28.5 27.5391 28.2893 27.9142 27.9142C28.2893 27.5391 28.5 27.0304 28.5 26.5V5.5C28.5 4.96957 28.2893 4.46086 27.9142 4.08579C27.5391 3.71071 27.0304 3.5 26.5 3.5ZM12 22C12 22.2652 11.8946 22.5196 11.7071 22.7071C11.5196 22.8946 11.2652 23 11 23C10.7348 23 10.4804 22.8946 10.2929 22.7071C10.1054 22.5196 10 22.2652 10 22V14C10 13.7348 10.1054 13.4804 10.2929 13.2929C10.4804 13.1054 10.7348 13 11 13C11.2652 13 11.5196 13.1054 11.7071 13.2929C11.8946 13.4804 12 13.7348 12 14V22ZM11 11.5C10.7033 11.5 10.4133 11.412 10.1666 11.2472C9.91997 11.0824 9.72771 10.8481 9.61418 10.574C9.50065 10.2999 9.47094 9.99834 9.52882 9.70736C9.5867 9.41639 9.72956 9.14912 9.93934 8.93934C10.1491 8.72956 10.4164 8.5867 10.7074 8.52882C10.9983 8.47094 11.2999 8.50065 11.574 8.61418C11.8481 8.72771 12.0824 8.91997 12.2472 9.16665C12.412 9.41332 12.5 9.70333 12.5 10C12.5 10.3978 12.342 10.7794 12.0607 11.0607C11.7794 11.342 11.3978 11.5 11 11.5ZM23 22C23 22.2652 22.8946 22.5196 22.7071 22.7071C22.5196 22.8946 22.2652 23 22 23C21.7348 23 21.4804 22.8946 21.2929 22.7071C21.1054 22.5196 21 22.2652 21 22V17.5C21 16.837 20.7366 16.2011 20.2678 15.7322C19.7989 15.2634 19.163 15 18.5 15C17.837 15 17.2011 15.2634 16.7322 15.7322C16.2634 16.2011 16 16.837 16 17.5V22C16 22.2652 15.8946 22.5196 15.7071 22.7071C15.5196 22.8946 15.2652 23 15 23C14.7348 23 14.4804 22.8946 14.2929 22.7071C14.1054 22.5196 14 22.2652 14 22V14C13.9993 13.7539 14.0894 13.5162 14.253 13.3324C14.4166 13.1485 14.6423 13.0315 14.8868 13.0036C15.1313 12.9758 15.3775 13.039 15.5783 13.1814C15.7791 13.3237 15.9203 13.535 15.975 13.775C16.6516 13.3163 17.4405 13.0506 18.2567 13.0064C19.073 12.9622 19.8859 13.1412 20.6081 13.5242C21.3303 13.9071 21.9346 14.4796 22.356 15.18C22.7774 15.8805 23 16.6825 23 17.5V22Z"
                                            fill="#1A2E47"/>
                                    </svg>
                                </a>
                            </li>

                            <li onClick={() => {
                                navigator.clipboard.writeText(`${API_ROOT.slice(0, -4)}${router.asPath}`)
                            }}>
                                <svg width="32" height="32" viewBox="0 0 32 32" fill="none"
                                     xmlns="http://www.w3.org/2000/svg">
                                    <path fillRule="evenodd" clipRule="evenodd"
                                          d="M3 16C3 8.8203 8.8203 3 16 3C23.1797 3 29 8.8203 29 16C29 23.1797 23.1797 29 16 29C8.8203 29 3 23.1797 3 16ZM21.6864 10.0754C21.3479 9.73459 20.9453 9.46413 20.5018 9.27957C20.0583 9.09501 19.5827 9 19.1024 9C18.622 9 18.1464 9.09501 17.703 9.27957C17.2595 9.46413 16.8569 9.73459 16.5184 10.0754L15.1262 11.4676C15.0293 11.5746 14.9772 11.7147 14.9807 11.8591C14.9843 12.0034 15.0432 12.1409 15.1453 12.243C15.2474 12.3451 15.3849 12.404 15.5292 12.4076C15.6736 12.4111 15.8137 12.359 15.9207 12.2621L17.3129 10.8699C17.7885 10.3972 18.4318 10.1318 19.1024 10.1318C19.7729 10.1318 20.4163 10.3972 20.8918 10.8699C21.1276 11.1045 21.3147 11.3833 21.4424 11.6904C21.57 11.9975 21.6357 12.3268 21.6357 12.6594C21.6357 12.9919 21.57 13.3212 21.4424 13.6283C21.3147 13.9354 21.1276 14.2142 20.8918 14.4488L18.902 16.4387C18.4264 16.9114 17.7831 17.1767 17.1125 17.1767C16.442 17.1767 15.7987 16.9114 15.3231 16.4387C15.2719 16.3822 15.2098 16.3367 15.1405 16.305C15.0713 16.2732 14.9963 16.2559 14.9201 16.254C14.8439 16.2521 14.7682 16.2658 14.6974 16.2941C14.6266 16.3223 14.5624 16.3647 14.5085 16.4186C14.4546 16.4725 14.4122 16.5367 14.384 16.6075C14.3557 16.6782 14.342 16.754 14.3439 16.8302C14.3458 16.9064 14.3631 16.9814 14.3949 17.0506C14.4266 17.1199 14.4721 17.182 14.5286 17.2332C15.2141 17.918 16.1435 18.3027 17.1125 18.3027C18.0816 18.3027 19.011 17.918 19.6965 17.2332L21.6864 15.2433C22.0272 14.9048 22.2976 14.5022 22.4822 14.0588C22.6667 13.6153 22.7617 13.1397 22.7617 12.6594C22.7617 12.179 22.6667 11.7034 22.4822 11.2599C22.2976 10.8165 22.0272 10.4139 21.6864 10.0754ZM14.53 20.8156L15.9222 19.4234C16.0292 19.3265 16.1694 19.2744 16.3137 19.2779C16.4581 19.2815 16.5955 19.3404 16.6976 19.4425C16.7997 19.5446 16.8587 19.6821 16.8622 19.8264C16.8658 19.9708 16.8137 20.111 16.7167 20.218L15.3245 21.6101C14.9894 21.9679 14.5858 22.2546 14.1376 22.4532C13.6895 22.6518 13.206 22.7582 12.7159 22.7662C12.2258 22.7742 11.739 22.6836 11.2847 22.4997C10.8303 22.3158 10.4175 22.0424 10.0709 21.6958C9.72428 21.3492 9.45091 20.9364 9.26702 20.4821C9.08313 20.0277 8.99249 19.541 9.00049 19.0508C9.00848 18.5607 9.11494 18.0772 9.31355 17.6291C9.51215 17.1809 9.79884 16.7773 10.1566 16.4422L12.1464 14.4523C12.832 13.7675 13.7614 13.3828 14.7304 13.3828C15.6994 13.3828 16.6288 13.7675 17.3144 14.4523C17.4113 14.5593 17.4634 14.6995 17.4599 14.8439C17.4563 14.9882 17.3974 15.1257 17.2953 15.2278C17.1932 15.3299 17.0557 15.3888 16.9114 15.3924C16.767 15.3959 16.6269 15.3438 16.5199 15.2469C16.0443 14.7741 15.401 14.5088 14.7304 14.5088C14.0598 14.5088 13.4165 14.7741 12.9409 15.2469L10.9511 17.2367C10.4932 17.7147 10.2407 18.353 10.2478 19.0149C10.2549 19.6768 10.521 20.3096 10.989 20.7777C11.4571 21.2457 12.0899 21.5118 12.7518 21.5189C13.4137 21.526 14.052 21.2735 14.53 20.8156Z"
                                          fill="#1A2E47"/>
                                </svg>
                            </li>
                        </ul>
                    </div>
                </section>
                <section className='section-news'>
                    <div className='container'>
                        <div className='fz36'>Схожі статті</div>
                        <ul className='list-news'>
                            {
                                allNews && allNews.map((item) => {
                                    return getCurrentGroup(props.group, changeLng(i18n.language)).similar_articles &&
                                        JSON.parse(getCurrentGroup(props.group, changeLng(i18n.language)).similar_articles).map((item2, i) => {
                                            if (item.id === +item2) {
                                                return item.published && <li key={i}>
                                                    <Link href={item.slug ?
                                                        {
                                                            pathname: '/news/[id]',
                                                            query: {id: item.slug},
                                                        } : {
                                                            pathname: '/news/[id]',
                                                            query: {id: item.id},
                                                        }
                                                    }
                                                    ><a>
                                                        <div className='wrap-img'>
                                                            <img src={API_ROOT.slice(0, -4) + item.image_url}
                                                                 alt="news"/>
                                                        </div>
                                                        <div className='wrap-desc'>
                                                            <div className='fz22'>{item.title}</div>
                                                            <div className='fz16'>{item.description}</div>
                                                        </div>
                                                    </a></Link>
                                                </li>
                                            }
                                        })
                                })
                            }
                        </ul>
                    </div>
                </section>

                {/*<RelatedNews props={getCurrentGroup(props.group, changeLng(i18n.language))}/>)*/}

                {
                    openForm && <FormOrderCall
                        toggleForm={toggleForm}
                    />
                }
            </main>
            <Footer t={t}/>
            <Dialog onClose={handleClose} open={open}
                    sx={{
                        '& .MuiPaper-root': {
                            maxWidth: 'unset',
                        }
                    }}
            >
                <img
                    className="image"
                    src={currentImg}
                    alt="no image"
                />
            </Dialog>
        </div>
    )
}

SingleNew.getInitialProps = async (ctx) => {

    const res = await fetch(`${API_ROOT}/blog/post/${ctx.query.id}`)
    const json = await res.json()

    const resGroup = json.group_id === null ? await fetch(`${API_ROOT}/blog/post/${ctx.query.id}`) : await fetch(`${API_ROOT}/blog/post/group/${json.group_id}`)
    const jsonGroup = await resGroup.json()

    return {
        news: json,
        group: jsonGroup
    }
}


export default SingleNew
