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
import SectionUsefulInfo from "../../components/section-useful-info";
import {getAllNews} from "../../services/action";
import {changeLng} from "../../helpers/helpers";


// export const getServerSideProps = async (ctx) => {
//     const res = await fetch(`${API_ROOT}/pages?name=/contacts&lang=${changeLng(ctx.locale)}`)
//     const seo = await res.json()
//
//     return {props: {seo}}
// }

const CssTextField = styled(TextField) ({
    '& input': {
        color: '#5F6D7F',
        padding: '16px 8px',
        background: '#fff',
        width: '100%',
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

const Support = ({seo}) => {
    const { control, handleSubmit, formState: {errors} } = useForm({
        defaultValues: {
            name: '',
            email: '',
        }
    });

    console.log(errors)

    const onSubmit = data => console.log(data);

    const [openForm, setOpenForm] = useState(false);
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [validName, setValidName] = useState(false);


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
            <main className='main-support'>
                <section className='section-form bg-and-border'>
                    <div className='container'>
                        <h1 className='fz16 animate-text animation-text-bottom'>{t('SUP')}</h1>
                        <div className='fz36 animate-text animation-text-bottom'>{t('Question')}</div>
                        <div className='fz36 animate-text animation-text-bottom'>
                            {t('answer')}</div>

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

                            <CssTextField
                                fullWidth
                                label={t('Messag')}
                                multiline={true}
                                rows={5}
                                variant="outlined"
                            />
                            <div className='single-btn2 single-btn2__medium'>
                                <input className='fz16' type="submit" value={t('Tel me')}/>
                            </div>
                        </form>

                        <div className='question-by-email animate-text animation-text-bottom'>
                            <div className='fz18'>{t('Zapyt')}</div>
                            <svg width="25" height="24" viewBox="0 0 25 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M21.5 4.5H3.5C3.30109 4.5 3.11032 4.57902 2.96967 4.71967C2.82902 4.86032 2.75 5.05109 2.75 5.25V18C2.75 18.3978 2.90804 18.7794 3.18934 19.0607C3.47064 19.342 3.85218 19.5 4.25 19.5H20.75C21.1478 19.5 21.5294 19.342 21.8107 19.0607C22.092 18.7794 22.25 18.3978 22.25 18V5.25C22.25 5.05109 22.171 4.86032 22.0303 4.71967C21.8897 4.57902 21.6989 4.5 21.5 4.5ZM9.75312 12L4.25 17.0438V6.95625L9.75312 12ZM10.8594 13.0219L11.9937 14.0531C12.132 14.1796 12.3126 14.2498 12.5 14.2498C12.6874 14.2498 12.868 14.1796 13.0062 14.0531L14.1406 13.0219L19.5687 18H5.43125L10.8594 13.0219ZM15.2469 12L20.75 6.95625V17.0438L15.2469 12Z" fill="#26B4FE"/>
                            </svg>
                            <a href="mailto:support@m2m.eu" className='fz16'>support@m2m.eu</a>
                        </div>
                    </div>
                </section>
                <SectionUsefulInfo t={t}
                title={'Inf'}
                subtitle={'Doc'}
                />
                <section className='connect-to-us bg-and-border'>
                    <div className='container'>
                        <div className='fz18 animate-text animation-text-bottom'>
                            Присоединяйтесь к сообществу М2М в соцсетях
                        </div>
                        <div className='social animate-text animation-text-bottom'>
                            <ul className='social__icon'>
                                <li>
                                    <a href="https://www.facebook.com/overseergrp" target="_blank">
                                        <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M28.9972 16.0009C28.9908 19.177 27.8251 22.2416 25.7192 24.6191C23.6132 26.9966 20.7118 28.5237 17.5597 28.9134C17.4894 28.9203 17.4183 28.9126 17.3511 28.8908C17.2839 28.8689 17.2219 28.8334 17.1691 28.7864C17.1163 28.7395 17.0737 28.6821 17.0442 28.6179C17.0146 28.5537 16.9986 28.4841 16.9972 28.4134V19.0009H19.9972C20.1339 19.0012 20.2693 18.9734 20.3949 18.9193C20.5205 18.8652 20.6336 18.7859 20.7274 18.6863C20.8211 18.5867 20.8934 18.469 20.9398 18.3403C20.9862 18.2117 21.0057 18.0749 20.9972 17.9384C20.9751 17.6798 20.8557 17.4393 20.6631 17.2653C20.4706 17.0913 20.2192 16.9968 19.9597 17.0009H16.9972V14.0009C16.9972 13.4705 17.2079 12.9618 17.583 12.5867C17.9581 12.2116 18.4668 12.0009 18.9972 12.0009H20.9972C21.1339 12.0012 21.2693 11.9734 21.3949 11.9193C21.5205 11.8652 21.6336 11.7859 21.7274 11.6863C21.8211 11.5867 21.8934 11.469 21.9398 11.3403C21.9862 11.2117 22.0057 11.0749 21.9972 10.9384C21.9751 10.6798 21.8557 10.4393 21.6631 10.2653C21.4706 10.0913 21.2192 9.99682 20.9597 10.0009H18.9972C17.9363 10.0009 16.9189 10.4224 16.1688 11.1725C15.4186 11.9226 14.9972 12.9401 14.9972 14.0009V17.0009H11.9972C11.8604 17.0007 11.7251 17.0284 11.5995 17.0826C11.4739 17.1367 11.3608 17.216 11.267 17.3156C11.1733 17.4151 11.101 17.5329 11.0546 17.6615C11.0082 17.7902 10.9886 17.9269 10.9972 18.0634C11.0193 18.322 11.1387 18.5626 11.3313 18.7366C11.5238 18.9106 11.7752 19.005 12.0347 19.0009H14.9972V28.4134C14.9975 28.4835 14.9832 28.5529 14.955 28.6171C14.9268 28.6812 14.8854 28.7388 14.8335 28.7859C14.7817 28.8331 14.7205 28.8688 14.6539 28.8907C14.5874 28.9127 14.5169 28.9204 14.4472 28.9134C7.8472 28.1134 2.74719 22.3759 3.00969 15.5134C3.15705 12.1244 4.62326 8.92721 7.09536 6.60431C9.56747 4.2814 12.8496 3.01679 16.2413 3.08041C19.6329 3.14404 22.8653 4.53085 25.2485 6.94484C27.6318 9.35883 28.9771 12.6088 28.9972 16.0009Z" fill="#26B4FE"/>
                                        </svg>
                                    </a>
                                </li>
                                <li>
                                    <a href="https://www.linkedin.com/company/overseer-gps" target="_blank">
                                        <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M26.5 3.5H5.5C4.96957 3.5 4.46086 3.71071 4.08579 4.08579C3.71071 4.46086 3.5 4.96957 3.5 5.5V26.5C3.5 27.0304 3.71071 27.5391 4.08579 27.9142C4.46086 28.2893 4.96957 28.5 5.5 28.5H26.5C27.0304 28.5 27.5391 28.2893 27.9142 27.9142C28.2893 27.5391 28.5 27.0304 28.5 26.5V5.5C28.5 4.96957 28.2893 4.46086 27.9142 4.08579C27.5391 3.71071 27.0304 3.5 26.5 3.5ZM12 22C12 22.2652 11.8946 22.5196 11.7071 22.7071C11.5196 22.8946 11.2652 23 11 23C10.7348 23 10.4804 22.8946 10.2929 22.7071C10.1054 22.5196 10 22.2652 10 22V14C10 13.7348 10.1054 13.4804 10.2929 13.2929C10.4804 13.1054 10.7348 13 11 13C11.2652 13 11.5196 13.1054 11.7071 13.2929C11.8946 13.4804 12 13.7348 12 14V22ZM11 11.5C10.7033 11.5 10.4133 11.412 10.1666 11.2472C9.91997 11.0824 9.72771 10.8481 9.61418 10.574C9.50065 10.2999 9.47094 9.99834 9.52882 9.70736C9.5867 9.41639 9.72956 9.14912 9.93934 8.93934C10.1491 8.72956 10.4164 8.5867 10.7074 8.52882C10.9983 8.47094 11.2999 8.50065 11.574 8.61418C11.8481 8.72771 12.0824 8.91997 12.2472 9.16665C12.412 9.41332 12.5 9.70333 12.5 10C12.5 10.3978 12.342 10.7794 12.0607 11.0607C11.7794 11.342 11.3978 11.5 11 11.5ZM23 22C23 22.2652 22.8946 22.5196 22.7071 22.7071C22.5196 22.8946 22.2652 23 22 23C21.7348 23 21.4804 22.8946 21.2929 22.7071C21.1054 22.5196 21 22.2652 21 22V17.5C21 16.837 20.7366 16.2011 20.2678 15.7322C19.7989 15.2634 19.163 15 18.5 15C17.837 15 17.2011 15.2634 16.7322 15.7322C16.2634 16.2011 16 16.837 16 17.5V22C16 22.2652 15.8946 22.5196 15.7071 22.7071C15.5196 22.8946 15.2652 23 15 23C14.7348 23 14.4804 22.8946 14.2929 22.7071C14.1054 22.5196 14 22.2652 14 22V14C13.9993 13.7539 14.0894 13.5162 14.253 13.3324C14.4166 13.1485 14.6423 13.0315 14.8868 13.0036C15.1313 12.9758 15.3775 13.039 15.5783 13.1814C15.7791 13.3237 15.9203 13.535 15.975 13.775C16.6516 13.3163 17.4405 13.0506 18.2567 13.0064C19.073 12.9622 19.8859 13.1412 20.6081 13.5242C21.3303 13.9071 21.9346 14.4796 22.356 15.18C22.7774 15.8805 23 16.6825 23 17.5V22Z" fill="#26B4FE"/>
                                        </svg>
                                    </a>
                                </li>
                                <li>
                                    <a href="https://www.youtube.com/channel/UCrFpqVS7ieNp5xOXVrHDsLQ" target="_blank">
                                        <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M29.2875 8.72188C29.1726 8.26103 28.9477 7.83492 28.632 7.48006C28.3163 7.12519 27.9193 6.85217 27.475 6.68438C23.2 5.03438 16.375 5.04688 16 5.04688C15.625 5.04688 8.8 5.03438 4.525 6.68438C4.08068 6.85217 3.68366 7.12519 3.36799 7.48006C3.05231 7.83492 2.82739 8.26103 2.7125 8.72188C2.3875 9.95938 2 12.2344 2 15.9969C2 19.7594 2.3875 22.0344 2.7125 23.2719C2.82739 23.7327 3.05231 24.1588 3.36799 24.5137C3.68366 24.8686 4.08068 25.1416 4.525 25.3094C8.625 26.8969 15.05 26.9469 15.9125 26.9469H16.0875C16.95 26.9469 23.375 26.8969 27.475 25.3094C27.9193 25.1416 28.3163 24.8686 28.632 24.5137C28.9477 24.1588 29.1726 23.7327 29.2875 23.2719C29.6125 22.0344 30 19.7594 30 15.9969C30 12.2344 29.6125 9.95938 29.2875 8.72188ZM20.275 16.4094L14.275 20.4094C14.1954 20.4679 14.0988 20.4987 14 20.4969C13.9172 20.4938 13.8361 20.4724 13.7625 20.4344C13.6826 20.3928 13.6158 20.3299 13.5694 20.2527C13.5231 20.1755 13.4991 20.0869 13.5 19.9969V11.9969C13.4991 11.9068 13.5231 11.8183 13.5694 11.741C13.6158 11.6638 13.6826 11.6009 13.7625 11.5594C13.8422 11.5169 13.932 11.4967 14.0222 11.5011C14.1124 11.5055 14.1998 11.5343 14.275 11.5844L20.275 15.5844C20.3447 15.6283 20.4022 15.6892 20.442 15.7613C20.4818 15.8334 20.5027 15.9145 20.5027 15.9969C20.5027 16.0793 20.4818 16.1603 20.442 16.2325C20.4022 16.3046 20.3447 16.3655 20.275 16.4094Z" fill="#26B4FE"/>
                                        </svg>
                                    </a>
                                </li>
                                <li>
                                    <a href="https://www.instagram.com/overseer_gps" target="_blank">
                                        <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M16 20C18.2091 20 20 18.2091 20 16C20 13.7909 18.2091 12 16 12C13.7909 12 12 13.7909 12 16C12 18.2091 13.7909 20 16 20Z" fill="#26B4FE"/>
                                            <path d="M21.5 3.5H10.5C8.64348 3.5 6.86301 4.2375 5.55025 5.55025C4.2375 6.86301 3.5 8.64348 3.5 10.5V21.5C3.5 23.3565 4.2375 25.137 5.55025 26.4497C6.86301 27.7625 8.64348 28.5 10.5 28.5H21.5C23.3565 28.5 25.137 27.7625 26.4497 26.4497C27.7625 25.137 28.5 23.3565 28.5 21.5V10.5C28.5 8.64348 27.7625 6.86301 26.4497 5.55025C25.137 4.2375 23.3565 3.5 21.5 3.5ZM16 22C14.8133 22 13.6533 21.6481 12.6666 20.9888C11.6799 20.3295 10.9108 19.3925 10.4567 18.2961C10.0026 17.1997 9.88378 15.9933 10.1153 14.8295C10.3468 13.6656 10.9182 12.5965 11.7574 11.7574C12.5965 10.9182 13.6656 10.3468 14.8295 10.1153C15.9933 9.88378 17.1997 10.0026 18.2961 10.4567C19.3925 10.9108 20.3295 11.6799 20.9888 12.6666C21.6481 13.6533 22 14.8133 22 16C22 17.5913 21.3679 19.1174 20.2426 20.2426C19.1174 21.3679 17.5913 22 16 22ZM22.5 11C22.2033 11 21.9133 10.912 21.6666 10.7472C21.42 10.5824 21.2277 10.3481 21.1142 10.074C21.0007 9.79994 20.9709 9.49834 21.0288 9.20736C21.0867 8.91639 21.2296 8.64912 21.4393 8.43934C21.6491 8.22956 21.9164 8.0867 22.2074 8.02882C22.4983 7.97094 22.7999 8.00065 23.074 8.11418C23.3481 8.22771 23.5824 8.41997 23.7472 8.66665C23.912 8.91332 24 9.20333 24 9.5C24 9.89782 23.842 10.2794 23.5607 10.5607C23.2794 10.842 22.8978 11 22.5 11Z" fill="#26B4FE"/>
                                        </svg>
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </div>
                </section>
            </main>
            <Footer t={t}/>
        </div>
    )
}

export default Support
