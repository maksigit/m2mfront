import React from 'react';

import MainForm from "../main-form";

const FormOrderCall = ({toggleForm, t, title}) => {

    return (
        <div className='wrap-form'>
            <div className='wrap-form-bg'>
                <MainForm t={t}
                    close={true}
                    toggleForm={toggleForm}
                />
            </div>
        </div>
    );
};
export default FormOrderCall;
