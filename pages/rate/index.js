import React, {useEffect, useState} from "react";
import Header from "../../modules/header/header";
import Footer from "../../modules/footer";
import MainHead from "../../components/main-head";
import {useTranslation} from "react-i18next";
import {API_ROOT} from "../../helpers/constants";
import InputMask from "react-input-mask";
import {styled} from "@mui/material/styles";
import TextField from "@mui/material/TextField";
import axios from "axios";
import {useForm, Controller} from "react-hook-form";
import Link from "next/link";
import SectionFaqRate from "../../components/section-faq-rate";
import SectionOurPartners from "../../components/section-our-partners";
import FormOrderCall from "../../components/form-order-call";
import {partners} from "../../helpers/data";


// export const getServerSideProps = async (ctx) => {
//     const res = await fetch(`${API_ROOT}/pages?name=/contacts&lang=${changeLng(ctx.locale)}`)
//     const seo = await res.json()
//
//     return {props: {seo}}
// }

const CssTextField = styled(TextField)({
    '& input': {
        color: '#5F6D7F',
        padding: '16px 8px',
        background: '#fff',
        width: 250,
    },
    '& label': {
        color: '#5F6D7F',
        fontFamily: "Inter Medium, sans-serif"
    },
    '& label.Mui-focused': {
        borderRadius: '8px',
        ['@media (max-width:768px)']: {
            borderRadius: '8px',
        },
    },
    '& .MuiOutlinedInput-root': {
        fontFamily: "Inter Medium, sans-serif",

        '& fieldset': {
            border: '1px solid #A4BFD7',

            borderRadius: '8px',
            ['@media (max-width:768px)']: {
                borderRadius: '8px',
            },
        },
        '&.Mui-focused fieldset': {
            borderRadius: '8px',
            ['@media (max-width:768px)']: {
                borderRadius: '8px',
            },
        },
        '&.Mui-error': {
            borderRadius: '8px',
            ['@media (max-width:768px)']: {
                borderRadius: '8px',
            },
        },
    },
});

const Rate = ({seo}) => {
    const {control, handleSubmit, formState: {errors}} = useForm({
        defaultValues: {
            name: '',
            email: '',
        }
    });

    const onSubmit = data => console.log(data);

    const [openForm, setOpenForm] = useState(false);
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [validName, setValidName] = useState(false);

    const [phone, setPhone] = useState('');
    const [validPhone, setValidPhone] = useState(false);


    const getPhone = (e) => {
        if (!e.target.value) {
            setValidPhone(true)
        } else {
            setValidPhone(false)
        }

        setPhone(e.target.value)
    }


    // const handleSubmit = (event) => {
    //     event.preventDefault();
    //     if (validate(phone, name)) {
    //         axios.post(`https://overseer.bitrix24.ua/rest/166/4jk1rn0enic8j7ev/crm.lead.add.json?FIELDS[NAME]=${name}&FIELDS[PHONE][0][VALUE]=${phone}&FIELDS[ASSIGNED_BY_ID]=7`)
    //             .then(res => {
    //                 if (res.status === 200) {
    //                     setName('')
    //                     setPhone('')
    //                 }
    //             }).catch(() => {
    //             setValidName(true)
    //             setValidPhone(true)
    //         })
    //     } else {
    //         console.log(2)
    //     }
    // }

    const toggleForm = () => {
        setOpenForm(!openForm)
    }
    const {t} = useTranslation();

    useEffect(() => {

        function scrollAnimation() {
            let sliderImages = document.querySelectorAll('body .animate-text');
            let windowHeight = window.innerHeight;
            let windowTopPosition = window.pageYOffset;
            let windowBottomPosition = (windowTopPosition + windowHeight);

            sliderImages.forEach(function (element) {
                let elementHeight = element.offsetHeight;
                let elementTopPosition = element.offsetTop;

                if ((windowBottomPosition - 200) > elementTopPosition) {
                    element.classList.add('in-view')
                }
            });
        }


        if (window.innerWidth > 768) {
            window.addEventListener('scroll', scrollAnimation);
            scrollAnimation()
        }

        return () => {
            window.removeEventListener("scroll", scrollAnimation);
        }
    }, []);

    return (
        <div>
            <MainHead
                title={seo && seo[0].title}
                desc={seo && seo[0].description}
                ogImg={API_ROOT.slice(0, -4) + (seo && seo[0].preview_image)}
            />
            <Header
                toggleForm={toggleForm}
            />
            <main className='main-rate main-support'>
                <section className='rate  bg-and-border'>
                    <div className='container'>
                        <div className='fz16 animate-text animation-text-bottom'>{t('TARIF')}</div>
                        <h1 className='fz36 animate-text animation-text-bottom'>{t('Indiv tar plan')}</h1>
                        <ul className='wrap-rate animate-text animation-text-bottom'>
                            <li>
                                <div className='wrap-svg'>
                                    <svg width="36" height="36" viewBox="0 0 36 36" fill="none"
                                         xmlns="http://www.w3.org/2000/svg">
                                        <path
                                            d="M22.5141 5.625C20.2133 5.62497 17.9579 6.26564 16.0007 7.47523C14.0435 8.68482 12.4618 10.4155 11.4328 12.4734C10.5739 14.1741 10.1259 16.0526 10.125 17.9578C10.1299 18.2475 10.0256 18.5285 9.83275 18.7447C9.63993 18.961 9.37275 19.0968 9.08437 19.125C8.9297 19.1366 8.77429 19.1162 8.6279 19.0649C8.48152 19.0135 8.34733 18.9325 8.23375 18.8269C8.12018 18.7212 8.02968 18.5932 7.96795 18.4509C7.90621 18.3086 7.87456 18.1551 7.875 18C7.87557 16.428 8.12717 14.8661 8.62031 13.3734C8.65322 13.2783 8.65998 13.176 8.63987 13.0773C8.61976 12.9786 8.57353 12.8872 8.506 12.8124C8.43847 12.7377 8.35212 12.6825 8.25597 12.6526C8.15982 12.6226 8.05739 12.619 7.95937 12.6422C6.00872 13.1258 4.27605 14.2483 3.03745 15.831C1.79886 17.4136 1.12561 19.3653 1.125 21.375C1.125 26.325 5.31563 30.375 10.2516 30.375H22.5C25.7821 30.3769 28.9304 29.0749 31.2525 26.7554C33.5746 24.436 34.8802 21.2891 34.882 18.007C34.8839 14.725 33.5819 11.5766 31.2624 9.25453C28.943 6.93244 25.7961 5.62686 22.5141 5.625Z"
                                            fill="#26B4FE"/>
                                    </svg>
                                </div>
                                <div className='fz18'>Бесплатный тариф</div>
                                <div className='fz16'>Для частных лиц, малого бизнеса и для знакомства с сервисом
                                    Подключение до 5 объектов
                                </div>
                                <div className='fz16 free'>Бесплатно</div>
                                <div className="single-btn2 single-btn__small"><a className="fz16">Регистрация</a></div>
                            </li>
                            <li>
                                <div className='wrap-svg'>
                                    <svg width="36" height="36" viewBox="0 0 36 36" fill="none"
                                         xmlns="http://www.w3.org/2000/svg">
                                        <path
                                            d="M31.7674 22.95L31.8096 22.8094C32.8975 19.6954 32.8975 16.3046 31.8096 13.1906L31.7674 13.05C30.7446 10.2183 28.8743 7.77047 26.411 6.03936C23.9477 4.30826 21.011 3.37796 18.0003 3.375C14.9895 3.37796 12.0528 4.30826 9.58948 6.03936C7.12618 7.77047 5.25591 10.2183 4.23307 13.05L4.19088 13.1906C3.10304 16.3046 3.10304 19.6954 4.19088 22.8094L4.23307 22.95C5.25939 25.7794 7.13053 28.225 9.59305 29.9556C12.0556 31.6861 14.9905 32.618 18.0003 32.625C21.011 32.622 23.9477 31.6917 26.411 29.9606C28.8743 28.2295 30.7446 25.7817 31.7674 22.95ZM18.0003 6.4125C19.6384 8.09761 20.8656 10.1381 21.5862 12.375H14.4143C15.1349 10.1381 16.3621 8.09761 18.0003 6.4125ZM14.4143 23.625H21.5862C20.8656 25.8619 19.6384 27.9024 18.0003 29.5875C16.3621 27.9024 15.1349 25.8619 14.4143 23.625ZM13.8237 21.375C13.3926 19.1457 13.3926 16.8543 13.8237 14.625H22.1768C22.608 16.8543 22.608 19.1457 22.1768 21.375H13.8237ZM24.469 14.625H29.9112C30.5301 16.8324 30.5301 19.1676 29.9112 21.375H24.469C24.844 19.1406 24.844 16.8594 24.469 14.625ZM29.0253 12.375H23.9628C23.2861 10.0059 22.1329 7.79991 20.5737 5.89219C22.374 6.28091 24.0658 7.06394 25.5272 8.18492C26.9886 9.30589 28.1833 10.7369 29.0253 12.375ZM20.5737 30.1078C22.1329 28.2001 23.2861 25.9941 23.9628 23.625H29.0253C28.1833 25.2631 26.9886 26.6941 25.5272 27.8151C24.0658 28.9361 22.374 29.7191 20.5737 30.1078Z"
                                            fill="#26B4FE"/>
                                    </svg>
                                </div>
                                <div className='fz18'>Бесплатный тариф</div>
                                <div className='fz16'>Для частных лиц, малого бизнеса и для знакомства с сервисом
                                    Подключение до 5 объектов
                                </div>
                                <div className='fz20'>3,7 у.е. <span className='fz16'>/ объект</span></div>
                                <div className="single-btn2 single-btn__small"><a className="fz16">Регистрация</a></div>
                            </li>
                            <li>
                                <div className='wrap-svg'>
                                    <svg width="36" height="36" viewBox="0 0 36 36" fill="none"
                                         xmlns="http://www.w3.org/2000/svg">
                                        <path
                                            d="M24.75 4.5C23.4401 4.5 22.1482 4.80497 20.9766 5.39077C19.805 5.97657 18.7859 6.8271 18 7.875C16.9375 6.45829 15.4561 5.41181 13.7658 4.88379C12.0755 4.35577 10.2618 4.37298 8.58183 4.93298C6.90182 5.49299 5.4406 6.56739 4.40514 8.00401C3.36969 9.44062 2.8125 11.1666 2.8125 12.9375C2.8125 23.0484 16.8609 31.0219 17.4516 31.3594C17.6189 31.4534 17.808 31.5019 18 31.5C18.1921 31.5033 18.3816 31.4547 18.5484 31.3594C21.1355 29.8469 23.5621 28.0753 25.7906 26.0719C30.6984 21.6562 33.1875 17.2406 33.1875 12.9375C33.1875 10.6997 32.2986 8.55362 30.7162 6.97129C29.1339 5.38895 26.9878 4.5 24.75 4.5Z"
                                            fill="#26B4FE"/>
                                    </svg>
                                </div>
                                <div className='fz18'>Бесплатный тариф</div>
                                <div className='fz16'>Для частных лиц, малого бизнеса и для знакомства с сервисом
                                    Подключение до 5 объектов
                                </div>
                                <div className='fz20'>2 у.е. <span className='fz16'>/ объект</span></div>
                                <div className="single-btn2 single-btn__small"><a className="fz16">Регистрация</a></div>
                            </li>
                            <li>
                                <div className='wrap-svg'>
                                    <svg width="36" height="36" viewBox="0 0 36 36" fill="none"
                                         xmlns="http://www.w3.org/2000/svg">
                                        <path
                                            d="M14.0625 16.3828C14.234 16.2821 14.3762 16.1383 14.4749 15.9656C14.5736 15.7929 14.6254 15.5974 14.625 15.3984V5.27345C14.6266 5.09222 14.5843 4.9133 14.5019 4.75191C14.4195 4.59052 14.2993 4.45143 14.1515 4.34649C14.0037 4.24154 13.8328 4.17385 13.6533 4.14916C13.4738 4.12447 13.2909 4.14352 13.1203 4.2047C10.2721 5.21929 7.80709 7.0893 6.0626 9.55878C4.31811 12.0283 3.37941 14.9765 3.375 18C3.37652 18.8959 3.45652 19.7899 3.61406 20.6719C3.64786 20.8481 3.7228 21.0138 3.83277 21.1555C3.94273 21.2972 4.08462 21.411 4.24688 21.4875C4.39661 21.5581 4.5595 21.5964 4.725 21.6C4.92284 21.5988 5.11686 21.5454 5.2875 21.4453L14.0625 16.3828ZM12.375 6.97501V14.7516L5.63906 18.6469C5.625 18.4219 5.625 18.2109 5.625 18C5.62932 15.7197 6.26148 13.4846 7.45215 11.5398C8.64282 9.59508 10.346 8.01574 12.375 6.97501Z"
                                            fill="#26B4FE"/>
                                        <path
                                            d="M30.6982 10.7438C30.6837 10.7281 30.6739 10.7085 30.6701 10.6875L30.6138 10.6172C29.3268 8.41359 27.4851 6.58551 25.2721 5.3149C23.059 4.04428 20.5517 3.37546 17.9998 3.375C17.7014 3.375 17.4153 3.49353 17.2043 3.7045C16.9933 3.91548 16.8748 4.20163 16.8748 4.5V17.3531L5.75135 23.7797C5.6217 23.8513 5.50768 23.9482 5.41601 24.0645C5.32434 24.1809 5.25687 24.3144 5.21756 24.4572C5.17825 24.6001 5.16791 24.7493 5.18712 24.8962C5.20634 25.0431 5.25474 25.1846 5.32947 25.3125V25.3406L5.37166 25.4109C6.99383 28.1878 9.48608 30.3526 12.4627 31.5702C15.4392 32.7878 18.7341 32.9903 21.8374 32.1465C24.9407 31.3026 27.6793 29.4594 29.6294 26.902C31.5795 24.3447 32.6322 21.216 32.6248 18C32.6282 15.4544 31.9639 12.9524 30.6982 10.7438Z"
                                            fill="#26B4FE"/>
                                    </svg>
                                </div>
                                <div className='fz18'>Бесплатный тариф</div>
                                <div className='fz16'>Для частных лиц, малого бизнеса и для знакомства с сервисом
                                    Подключение до 5 объектов
                                </div>
                                <div className='fz16 free'>Стоимость по запросу</div>
                                <div className="single-btn2 single-btn__small"><a onClick={toggleForm} className="fz16">Заказать просчет</a></div>
                            </li>
                        </ul>
                    </div>
                </section>
                <section className='personal'>
                    <div className='container'>
                        <div className='fz16 animate-text animation-text-bottom'>{t('Indiv')}</div>
                        <div className='fz36 animate-text animation-text-bottom'>{t('Potr indiv tar')}</div>
                        <div className='wrap-hint animate-text animation-text-bottom'>
                            <div className='fz16'>{t('BUX')}</div>
                            <div className='fz16'> {t('BUX2')}</div>
                            <div className='fz16'> {t('BUX3')}</div>
                        </div>
                        <div className="single-btn2 single-btn__small animate-text animation-text-bottom"><a onClick={toggleForm} className="fz16">{t('Cost is')}</a></div>
                    </div>
                </section>
                <SectionFaqRate/>
                <SectionOurPartners t={t}
                    title={'Our cl'}
                    subtitle={'Doverie'}
                    arrImgs={partners}
                />
                <section className='section-form bg-and-border'>
                    <div className='container'>
                        <div className='fz16 animate-text animation-text-bottom'>{t('Personal dem')}</div>
                        <h1 className='fz36 animate-text animation-text-bottom'>{t('Time')}</h1>
                        <div className='fz16 regular animate-text animation-text-bottom'>{t('Demonst')}</div>

                        <form className='wrap-form-page-contacts animate-text animation-text-bottom' onSubmit={handleSubmit(onSubmit)}>
                            <div className='wrap-field wrap-field-support'>
                                <Controller
                                    name="name"
                                    control={control}
                                    rules={{
                                        required : 'Обовязкове поле',
                                        validate: value => /^[A-ZА-ЯЁ]{2,100}$/i.test(value) || 'Введіть коррекно імя'
                                    }}
                                    render={({ field }) =>
                                        <CssTextField
                                            label={t('Name')}
                                            variant="outlined"
                                            value={name}
                                            helperText={errors.hasOwnProperty('name') && errors.name.message}
                                            autoComplete='off'
                                            {...field }
                                            error={errors.hasOwnProperty('name')}
                                        />
                                    }
                                />
                                <Controller
                                    name="email"
                                    control={control}
                                    rules={{
                                        required : 'Обовязкове поле',
                                        validate: value => /\S+@\S+\.\S+/.test(value) || 'Введіть коррекно Email'
                                    }}
                                    render={({ field }) =>
                                        <CssTextField
                                            label={t('Your mai')}
                                            variant="outlined"
                                            value={email}
                                            helperText={errors.hasOwnProperty('email') && errors.email.message}
                                            autoComplete='off'
                                            {...field}
                                            error={errors.hasOwnProperty('email')}
                                        />
                                    }
                                />
                            </div>
                            <div className='wrap-field wrap-field-support'>
                                <InputMask
                                    mask="+38(099)999-99-99"
                                    value={phone}
                                    disabled={false}
                                    onChange={getPhone}
                                    maskChar=" "
                                >
                                    {() => <CssTextField
                                        error={validPhone}
                                        id="outlined-basic"
                                        label={t('TEL')}
                                        variant="outlined"
                                        value={phone}
                                        helperText={validPhone && t('Please enter your phone correctly')}
                                        autoComplete='off'
                                    />}
                                </InputMask>
                                <Controller
                                    name="company"
                                    control={control}
                                    rules={{
                                        required : 'Обовязкове поле',
                                        validate: value => /\S+@\S+\.\S+/.test(value) || 'Введіть коррекно Email'
                                    }}
                                    render={({ field }) =>
                                        <CssTextField
                                            label={t('Name comp')}
                                            variant="outlined"
                                            value={email}
                                            helperText={errors.hasOwnProperty('email') && errors.email.message}
                                            autoComplete='off'
                                            {...field}
                                            error={errors.hasOwnProperty('email')}
                                        />
                                    }
                                />
                            </div>
                            <div className='single-btn2 single-btn2__medium'>
                                <input className='fz16' type="submit" value={t('Tel me')}/>
                            </div>
                        </form>
                    </div>
                </section>
            </main>
            <Footer t={t}/>

            {
                openForm && <FormOrderCall t={t}
                    title={'REQUEST A CALL'}
                    toggleForm={toggleForm}
                />
            }
        </div>
    )
}

export default Rate
