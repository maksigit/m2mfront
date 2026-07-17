import React, {useState} from "react";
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
        background: '#fff',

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

const Contacts = ({seo}) => {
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
            <main className='main-contacts bg-and-border'>
                <div className='container'>
                    <h1 className='fz16'>{t('Contacts')}</h1>
                    <div className='fz36'>{t('Forma')}</div>
                    <div className='fz36'>{t('Forma2')}</div>

                    <form className='wrap-form-page-contacts' onSubmit={handleSubmit(onSubmit)}>
                        <div className='wrap-field'>
                            <Controller
                                name="name"
                                control={control}
                                rules={{
                                    required : 'Обовязкове поле',
                                    validate: value => /^[A-ZА-ЯЁ]{2,100}$/i.test(value) || 'Введіть коррекно імя'
                                }}
                                render={({ field }) =>
                                    <CssTextField
                                        id="outlined-basic"
                                        label={t('Namee')}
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
                                        id="outlined-basic"
                                        label={t('Mail')}
                                        variant="outlined"
                                        value={email}
                                        helperText={errors.hasOwnProperty('email') && errors.email.message}
                                        autoComplete='off'
                                        {...field}
                                        error={errors.hasOwnProperty('email')}
                                    />
                                }
                            />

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
                                    label={t('Number ph')}
                                    variant="outlined"
                                    value={phone}
                                    helperText={validPhone && t('Please enter your phone correctly')}
                                    autoComplete='off'
                                />}
                            </InputMask>
                        </div>

                        <CssTextField
                            fullWidth id="outlined-basic"
                            label={t('Message')}
                            multiline={true}
                            rows={5}
                            variant="outlined"
                        />
                        <div className='single-btn2 single-btn2__medium'>
                            <input className='fz16' type="submit" value={t('Contact with me')}/>
                        </div>

                        {/*<div className='single-btn2 single-btn2__medium'>*/}
                        {/*    <a className='fz16' onClick={onSubmit}>{t('Call me')}</a>*/}
                        {/*</div>*/}
                    </form>


                </div>
            </main>
            <Footer t={t}/>
        </div>
    )
}

export default Contacts
