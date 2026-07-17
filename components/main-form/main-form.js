import React, {useState} from 'react';
import axios from "axios";
import TextField from '@mui/material/TextField';
import {styled} from '@mui/material/styles';
import InputMask from 'react-input-mask'


const CssTextField = styled(TextField)({
    '& label.Mui-focused': {
        color: '#5F6D7F',
    },
    '& label': {
        color: '#5F6D7F',
        fontFamily: "Inter Medium, sans-serif"
    },
    '& input': {
        background: "#fff",
    },
    '& .MuiInput-underline:after': {
        borderBottomColor: '#26B4FE',
    },
    '& .MuiOutlinedInput-root': {
        '& fieldset': {
            borderColor: '#A4BFD7',
        },
        '&:hover fieldset': {
            borderColor: '#A4BFD7',
        },
        '&.Mui-focused fieldset': {
            borderColor: '#26B4FE',
        },
    },
    input: {
        color: "#5F6D7F"
    },
});

const MainForm = ({close, toggleForm, t}) => {

    const [name, setName] = useState('');
    const [validName, setValidName] = useState(false);

    const [phone, setPhone] = useState('');
    const [validPhone, setValidPhone] = useState(false);

    const getName = (e) => {
        let name = /^[A-ZА-ЯЁ]{2,100}$/i.test(e.target.value)
        if (!name) {
            setValidName(true)
        } else {
            setValidName(false)
        }

        setName(e.target.value)
    }

    const getPhone = (e) => {
        if (!e.target.value) {
            setValidPhone(true)
        } else {
            setValidPhone(false)
        }

        setPhone(e.target.value)
    }

    const isEmpty = (str) => {
        return str.trim() == ''
    }

    const checkArray = (my_arr) => {
        for (let i = 0; i < my_arr.length; i++) {
            if (my_arr[i] === ' ')
                return false;
        }
        return true;
    }

    const validate = (phone, name) => {
        const arr = phone.split('')
        if (isEmpty(name) && checkArray(arr)) {
            setValidName(true)
            setValidPhone(true)
            return false
        } else if (isEmpty(name)) {
            setValidName(true)
            return false
        } else if (!checkArray(arr)) {
            setValidPhone(true)
            return false
        } else return true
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

    return (
        <div className='wrap-form-contact-us-bitrix'>
            <div className='fz24'>{t('Zayvka')}</div>
            <div className='fz24'>{t('Zayvka2')}</div>

            <form className='wrap-form-contact-us'>
                <CssTextField
                    error={validName}
                    id="outlined-basic"
                    label={t('name')}
                    variant="outlined"
                    value={name}
                    onChange={getName}
                    helperText={validName && t('Please enter your name correctly')}
                    autoComplete='off'
                    style={{marginBottom: '20px'}}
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
                        label={t('tel number')}
                        variant="outlined"
                        value={phone}
                        helperText={validPhone && t('Please enter your phone correctly')}
                        autoComplete='off'
                    />}
                </InputMask>
                <div className='single-btn2'>
                    <a className='fz16'
                       // onClick={handleSubmit}
                    >{t('Cost is')}</a>
                </div>
            </form>
            {
                close && <div className='close' onClick={toggleForm}>
                    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M21.875 6.125L6.125 21.875" stroke="#647698" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M21.875 21.875L6.125 6.125" stroke="#647698" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>                </div>
            }
        </div>
    );
};
export default MainForm;
